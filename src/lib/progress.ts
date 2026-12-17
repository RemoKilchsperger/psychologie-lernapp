import { useCallback, useEffect, useState } from 'react';
import { nextEntry, type SrsEntry } from '../learn/srs';
import type { StudyPlan } from '../plan/model';

/** Ergebnis einer Prüfungssimulation */
export interface ExamResult {
  /** ISO-Zeitpunkt der Abgabe */
  at: string;
  /** Anteil Punkte 0..1 */
  score: number;
  questions: number;
  /** benötigte Zeit in Sekunden */
  seconds: number;
}

/** Lernfortschritt, gespeichert im localStorage des Browsers. */
export interface Progress {
  /** gelesene Abschnitte: "semester/fach/abschnitt" -> true */
  read: Record<string, boolean>;
  /** bestes Quiz-Ergebnis pro Fach: "semester/fach" -> Anteil 0..1 */
  quizBest: Record<string, number>;
  /** Selbsteinschätzung Leitfragen: key -> 'known' | 'again' */
  flags: Record<string, string>;
  /** Wiederholungsplan (Lernkartei) pro Karte / Frage: "kog:fc:Begriff" -> Fach und Fälligkeit */
  srs: Record<string, SrsEntry>;
  /** Prüfungssimulationen pro Lernmodul: "kog" -> Ergebnisse, neueste zuletzt */
  exams: Record<string, ExamResult[]>;
  /**
   * Zeitpunkt der letzten Änderung pro Eintrag (ms), z. B. "srs:kog:fc:Begriff".
   * Damit gewinnt beim Synchronisieren zwischen Geräten pro Karte der neuere Stand.
   */
  t: Record<string, number>;
  /** Zeitpunkt des letzten «Fortschritt zurücksetzen» (ms); ältere Einträge gelten als gelöscht */
  resetAt?: number;
  /** aktueller Lernplan (Zeitstempel in t.plan); abgehakte Kapitel stehen in `read` */
  plan?: StudyPlan;
}

export const empty = (): Progress => ({ read: {}, quizBest: {}, flags: {}, srs: {}, exams: {}, t: {} });

const KEY = 'psy-lernapp-progress-v1';
export const PROGRESS_EVENT = 'psy-progress-change';
const EVENT = PROGRESS_EVENT;

export function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...empty(), ...JSON.parse(raw) };
  } catch {
    /* localStorage nicht verfügbar */
  }
  return empty();
}

/** Speichert den Fortschritt lokal und benachrichtigt alle Ansichten (auch die Synchronisierung). */
export function save(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignorieren */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load);

  useEffect(() => {
    const sync = () => setProgress(load());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggleRead = useCallback((key: string) => {
    const p = load();
    p.read[key] = !p.read[key];
    p.t[`read:${key}`] = Date.now();
    save(p);
  }, []);

  const recordQuiz = useCallback((key: string, score: number) => {
    const p = load();
    p.quizBest[key] = Math.max(p.quizBest[key] ?? 0, score);
    p.t[`quizBest:${key}`] = Date.now();
    save(p);
  }, []);

  const setFlag = useCallback((key: string, value: string | null) => {
    const p = load();
    if (value === null) delete p.flags[key];
    else p.flags[key] = value;
    p.t[`flags:${key}`] = Date.now();
    save(p);
  }, []);

  /**
   * Antwort auf eine Karte oder Frage: setzt den Wiederholungsplan (Lernkartei) und
   * zusätzlich das bisherige Flag (z. B. 'known' / 'again' oder 'ok' / 'wrong') für die Übersichten.
   */
  const review = useCallback((key: string, ok: boolean, flag: string) => {
    const p = load();
    p.srs[key] = nextEntry(p.srs[key] ?? legacyEntry(p.flags[key]), ok);
    p.flags[key] = flag;
    p.t[`srs:${key}`] = p.t[`flags:${key}`] = Date.now();
    save(p);
  }, []);

  /** Mehrere Antworten auf einmal (Prüfungssimulation) */
  const reviewMany = useCallback((items: { key: string; ok: boolean; flag: string }[]) => {
    const p = load();
    for (const { key, ok, flag } of items) {
      p.srs[key] = nextEntry(p.srs[key] ?? legacyEntry(p.flags[key]), ok);
      p.flags[key] = flag;
      p.t[`srs:${key}`] = p.t[`flags:${key}`] = Date.now();
    }
    save(p);
  }, []);

  const recordExam = useCallback((deckId: string, result: ExamResult) => {
    const p = load();
    p.exams[deckId] = [...(p.exams[deckId] ?? []), result].slice(-20);
    save(p);
  }, []);

  /** Kapitel als gelernt markieren bzw. die Markierung entfernen (gleicher Schlüssel wie im Modul) */
  const setRead = useCallback((key: string, value: boolean) => {
    const p = load();
    if (!!p.read[key] === value) return;
    p.read[key] = value;
    p.t[`read:${key}`] = Date.now();
    save(p);
  }, []);

  /** Lernplan speichern, ändern oder löschen (null) */
  const setPlan = useCallback((plan: StudyPlan | null | ((prev: StudyPlan) => StudyPlan)) => {
    const p = load();
    if (typeof plan === 'function') {
      if (!p.plan) return;
      p.plan = plan(p.plan);
    } else if (plan) p.plan = plan;
    else delete p.plan;
    p.t.plan = Date.now();
    save(p);
  }, []);

  const reset = useCallback(() => save({ ...empty(), resetAt: Date.now() }), []);

  return { progress, toggleRead, setRead, recordQuiz, setFlag, review, reviewMany, recordExam, setPlan, reset };
}

/**
 * Karten, die vor der Lernkartei nur als «gewusst» / «nochmals» markiert wurden,
 * starten in Fach 2 bzw. 1 und sind sofort fällig.
 */
export function legacyEntry(flag: string | undefined): SrsEntry | undefined {
  if (flag === 'known' || flag === 'ok') return { box: 2, due: '0000-00-00' };
  if (flag === 'again' || flag === 'wrong') return { box: 1, due: '0000-00-00' };
  return undefined;
}

/** Aktueller Plan einer Karte / Frage (inkl. Übernahme alter Markierungen) */
export function srsEntry(p: Progress, key: string): SrsEntry | undefined {
  return p.srs[key] ?? legacyEntry(p.flags[key]);
}
