/**
 * Begründungen pro falscher Antwortoption der A-Fragen: Frage-ID → { Optionsindex (Reihenfolge wie in der Frage): Begründung }.
 * Die richtige Option braucht keinen Eintrag (dafür gibt es `why`); «Keine der Antworten …» wird automatisch begründet.
 */
export const optionWhy: Record<string, Record<number, string>> = {};
