import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';

type Question = {
  num1: number;
  num2: number;
  operator: '+' | '-' | 'x';
};

type QuizCardProps = {
  question: Question;
  score: number;
  feedback: { message: string; isCorrect: boolean } | null;
  userAnswer: string;
  isAnswered: boolean;
  onAnswerChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onNextQuestion: () => void;
};

const QuizCard = ({
  question,
  score,
  feedback,
  userAnswer,
  isAnswered,
  onAnswerChange,
  onSubmit,
  onNextQuestion,
}: QuizCardProps) => {
  const feedbackIcon = feedback?.isCorrect ? (
    <CheckCircle className="h-5 w-5 text-green-400" />
  ) : (
    <XCircle className="h-5 w-5 text-red-400" />
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md rounded-2xl bg-slate-800/50 backdrop-blur-sm p-6 sm:p-8 shadow-2xl shadow-blue-500/10 border border-slate-700"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-blue-300">Math Quiz</h1>
        <div className="text-lg font-semibold bg-slate-700/50 px-4 py-1 rounded-full">
          Score: <span className="text-green-400">{score}</span>
        </div>
      </div>

      <div className="bg-slate-900/70 rounded-lg p-6 text-center mb-6">
        <p className="text-4xl sm:text-5xl font-bold tracking-wider text-slate-200">
          {question.num1} {question.operator} {question.num2} = ?
        </p>
      </div>

      <form onSubmit={onSubmit}>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <input
            type="number"
            value={userAnswer}
            onChange={onAnswerChange}
            placeholder="Sua resposta..."
            disabled={isAnswered}
            className="flex-grow bg-slate-700 border-2 border-slate-600 rounded-lg px-4 py-3 text-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition disabled:opacity-50"
            autoFocus
          />
          {!isAnswered ? (
            <button
              type="submit"
              className="bg-blue-600 text-white font-bold text-lg px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:bg-slate-600 disabled:cursor-not-allowed"
              disabled={!userAnswer.trim()}
            >
              Enviar
            </button>
          ) : (
            <button
              type="button"
              onClick={onNextQuestion}
              className="bg-green-600 text-white font-bold text-lg px-6 py-3 rounded-lg hover:bg-green-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900 flex items-center justify-center gap-2"
            >
              Próxima <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </form>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`mt-4 flex items-center justify-center gap-2 text-center text-md font-medium ${
              feedback.isCorrect ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {feedbackIcon}
            <span>{feedback.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default QuizCard;
