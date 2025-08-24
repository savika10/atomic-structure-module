import React from 'react';

const QuizQuestion = ({ 
  question, 
  currentQuiz, 
  totalQuestions, 
  quizScore, 
  showQuizResult, 
  lastAnswerCorrect, 
  onAnswerSelect 
}) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">
            Question {currentQuiz + 1} of {totalQuestions}
          </span>
          <span className="text-sm text-gray-500">
            Score: {quizScore}/{currentQuiz + (showQuizResult ? 1 : 0)}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuiz + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-6">{question.question}</h3>
      
      {showQuizResult ? (
        <div className={`p-6 rounded-lg text-center ${
          lastAnswerCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <p className={`text-lg font-medium ${lastAnswerCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {lastAnswerCorrect ? 'Correct!' : 'Incorrect!'}
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Correct answer: {question.options[question.correct]}
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => onAnswerSelect(index)}
              className="p-4 text-left border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;