import type { Progress } from '../lib/progress';
import { srsEntry } from '../lib/progress';
import { deck as entwicklung } from '../features/entwicklung/deck';
import { deck as geschichte } from '../features/geschichte/deck';
import { deck as kognitiv } from '../features/kognitiv/deck';
import { deck as methoden } from '../features/methoden/deck';
import { deck as persoenlichkeit } from '../features/persoenlichkeit/deck';
import { deck as quant } from '../features/quant/deck';
import { cardKey, questionKey, type Deck, type DeckCard, type QuizQuestion } from './types';
import { isDue, today } from './srs';

/** Alle Lernmodule mit Karteikarten und Quiz. Neues Modul: deck.ts anlegen und hier eintragen. */
export const decks: Deck[] = [geschichte, entwicklung, kognitiv, persoenlichkeit, quant, methoden];

export type ReviewItem = { deck: Deck; kind: 'card'; key: string; card: DeckCard } | { deck: Deck; kind: 'question'; key: string; q: QuizQuestion };

/** Was heute in einem Modul ansteht */
export function dueOverview(deck: Deck, p: Progress) {
  const day = today();
  const cards = deck.cards.map((card) => ({ card, key: cardKey(deck, card.term) }));
  const qs = deck.quiz.map((q) => ({ q, key: questionKey(deck, q.id) }));
  const dueCards = cards.filter((c) => isDue(srsEntry(p, c.key), day));
  const newCards = cards.filter((c) => !srsEntry(p, c.key));
  const dueQs = qs.filter((x) => isDue(srsEntry(p, x.key), day));
  return {
    dueCards: dueCards.map((c): ReviewItem => ({ deck, kind: 'card', key: c.key, card: c.card })),
    newCards: newCards.map((c): ReviewItem => ({ deck, kind: 'card', key: c.key, card: c.card })),
    dueQuestions: dueQs.map((x): ReviewItem => ({ deck, kind: 'question', key: x.key, q: x.q })),
  };
}
