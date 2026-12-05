import { QuizView as SharedQuizView } from '../../../learn/QuizView';
import { deck } from '../deck';

export { qFlag } from '../deck';

/** Quiz dieses Moduls – Umsetzung in src/learn/QuizView.tsx */
export function QuizView(props: { fixedChapter?: string; onFullRun?: (score: number) => void; onExam?: () => void }) {
  return <SharedQuizView deck={deck} {...props} />;
}
