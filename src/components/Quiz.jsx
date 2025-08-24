import React, { useState } from 'react';
import QuizQuestion from './QuizQuestion';
import QuizResults from './QuizResults';
import { quizQuestions } from '../data/constants';

const Quiz = () => {
  const [quizScore, setQuizScore] = useState(0);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  const handleQuizAnswer = (selectedAnswer) => {
    const isCorrect = selectedAnswer === quizQuestions[currentQuiz].correct;
    setLastAnswerCorrect(isCorrect);
    
    const newAnswer = {
      question: quizQuestions[currentQuiz].question,
      userAnswer: quizQuestions[currentQuiz].options[selectedAnswer],
      correctAnswer: quizQuestions[currentQuiz].options[quizQuestions[currentQuiz].correct],
      isCorrect: isCorrect
    };
    setUserAnswers([...userAnswers, newAnswer]);
    
    if (isCorrect) setQuizScore(quizScore + 1);
    
    setShowQuizResult(true);
    
    setTimeout(() => {
      setShowQuizResult(false);
      if (currentQuiz < quizQuestions.length - 1) {
        setCurrentQuiz(currentQuiz + 1);
      } else {
        setQuizCompleted(true);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentQuiz(0);
    setQuizScore(0);
    setShowQuizResult(false);
    setLastAnswerCorrect(false);
    setQuizCompleted(false);
    setUserAnswers([]);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Knowledge Check</h2>
      
      {!quizCompleted ? (
        <QuizQuestion
          question={quizQuestions[currentQuiz]}
          currentQuiz={currentQuiz}
          totalQuestions={quizQuestions.length}
          quizScore={quizScore}
          showQuizResult={showQuizResult}
          lastAnswerCorrect={lastAnswerCorrect}
          onAnswerSelect={handleQuizAnswer}
        />
      ) : (
        <QuizResults
          quizScore={quizScore}
          totalQuestions={quizQuestions.length}
          userAnswers={userAnswers}
          onReset={resetQuiz}
        />
      )}
    </div>
  );
};

export default Quiz;