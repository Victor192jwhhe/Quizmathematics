import { useState, useEffect, useCallback } from 'react';
import QuizCard from './components/QuizCard';

type Question = {
  num1: number;
  num2: number;
  operator: '+' | '-' | 'x';
  answer: number;
};

function App() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const generateQuestion = useCallback(() => {
    const operators: Array<'+' | '-' | 'x'> = ['+', '-', 'x'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    let answer = 0;

    switch (operator) {
      case '+':
        answer = num1 + num2;
        break;
      case '-':
        // Garante que o resultado não seja negativo
        if (num1 < num2) {
          [num1, num2] = [num2, num1];
        }
        answer = num1 - num2;
        break;
      case 'x':
        num1 = Math.floor(Math.random() * 9) + 2; // números menores para multiplicação
        num2 = Math.floor(Math.random() * 9) + 2;
        answer = num1 * num2;
        break;
    }

    setQuestion({ num1, num2, operator, answer });
    setUserAnswer('');
    setFeedback(null);
    setIsAnswered(false);
  }, []);

  useEffect(() => {
    generateQuestion();
  }, [generateQuestion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim() || isAnswered) return;

    const isCorrect = parseInt(userAnswer, 10) === question?.answer;
    setIsAnswered(true);

    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback({ message: 'Correto!', isCorrect: true });
    } else {
      setFeedback({ message: `Incorreto! A resposta era ${question?.answer}`, isCorrect: false });
    }
  };

  const handleNextQuestion = () => {
    generateQuestion();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      {question && (
        <QuizCard
          question={question}
          score={score}
          feedback={feedback}
          userAnswer={userAnswer}
          isAnswered={isAnswered}
          onAnswerChange={(e) => setUserAnswer(e.target.value)}
          onSubmit={handleSubmit}
          onNextQuestion={handleNextQuestion}
        />
      )}
    </div>
  );
}

export default App;
