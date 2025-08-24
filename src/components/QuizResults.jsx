import React from 'react';

const QuizResults = ({ quizScore, totalQuestions, userAnswers, onReset }) => {
  const percentage = Math.round((quizScore / totalQuestions) * 100);
  
  const getScoreMessage = () => {
    if (quizScore === totalQuestions) {
      return { message: "Perfect Score! Excellent work!", color: "text-green-600" };
    } else if (quizScore >= totalQuestions / 2) {
      return { message: "Good job! Keep practicing!", color: "text-blue-600" };
    } else {
      return { message: "Keep studying! You'll get it next time!", color: "text-orange-600" };
    }
  };

  const scoreMessage = getScoreMessage();

  return (
    <div className="space-y-6">
      {/* Final Score */}
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <div className="text-6xl mb-4"></div>
        <h3 className="text-2xl font-bold mb-4">Quiz Complete!</h3>
        <div className="text-3xl font-bold mb-4">
          <span className={scoreMessage.color}>
            {quizScore}/{totalQuestions}
          </span>
        </div>
        <p className="text-xl mb-6">({percentage}%)</p>
        <div className="mb-6">
          <p className={`font-semibold ${scoreMessage.color}`}>
            {scoreMessage.message}
          </p>
        </div>
      </div>

      {/* Answer Summary */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h4 className="text-lg font-semibold mb-4 text-gray-800">Answer Summary</h4>
        <div className="space-y-4">
          {userAnswers.map((answer, index) => (
            <div key={index} className={`p-4 rounded-lg border-l-4 ${
              answer.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-800 mb-2">
                    Q{index + 1}: {answer.question}
                  </p>
                  <div className="text-sm space-y-1">
                    <p className={answer.isCorrect ? 'text-green-700' : 'text-red-700'}>
                      <strong>Your answer:</strong> {answer.userAnswer}
                    </p>
                    {!answer.isCorrect && (
                      <p className="text-green-700">
                        <strong>Correct answer:</strong> {answer.correctAnswer}
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-2xl ml-4">
                  {answer.isCorrect ? 'correct' : 'wrong'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <div className="text-center">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default QuizResults;