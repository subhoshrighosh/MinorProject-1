import React, { useState } from 'react';
import { BookOpen, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

const SecurityQuiz = () => {
  const questions = [
    {
      question: 'What is the most secure password practice?',
      options: [
        'Using the same password everywhere',
        'Using short, memorable passwords',
        'Using long, unique passwords with special characters',
        'Using your birthday as password'
      ],
      correct: 2
    },
    {
      question: 'Which of these is a sign of a phishing email?',
      options: [
        'Comes from a known contact',
        'Urgent action required with threats',
        'Contains company logo',
        'Has a specific greeting'
      ],
      correct: 1
    },
    {
      question: 'What should you do if you suspect a data breach?',
      options: [
        'Ignore it and wait',
        'Only change the affected password',
        'Share it on social media',
        'Change all passwords and enable 2FA'
      ],
      correct: 3
    },
    {
      question: 'Which is the most secure way to store sensitive documents?',
      options: [
        'In plain text on desktop',
        'Encrypted with strong password',
        'In email drafts',
        'On a public cloud without password'
      ],
      correct: 1
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
  };

  return (
    <div className="space-y-4">
      {!quizComplete ? (
        <>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-white flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-500" />
                Question {currentQuestion + 1} of {questions.length}
              </h4>
              <span className="text-gray-400">
                Score: {score}/{questions.length}
              </span>
            </div>
            
            <p className="text-white mb-4">
              {questions[currentQuestion].question}
            </p>

            <div className="space-y-2">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    showResult
                      ? index === questions[currentQuestion].correct
                        ? 'bg-green-900/50 text-green-400'
                        : index === selectedAnswer
                        ? 'bg-red-900/50 text-red-400'
                        : 'bg-gray-700 text-gray-400'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {showResult && (
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                {selectedAnswer === questions[currentQuestion].correct ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="text-green-400">Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-red-400" />
                    <span className="text-red-400">Incorrect</span>
                  </>
                )}
              </div>
              <button
                onClick={nextQuestion}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="bg-gray-800 p-6 rounded-lg text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Quiz Complete!
          </h3>
          <p className="text-gray-300 mb-6">
            Your score: {score} out of {questions.length}
            <br />
            ({Math.round((score / questions.length) * 100)}%)
          </p>
          <button
            onClick={resetQuiz}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default SecurityQuiz;