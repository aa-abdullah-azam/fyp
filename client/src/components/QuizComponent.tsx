import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { sampleQuiz } from "../data/mockData";
import { Quiz, QuizQuestion } from "../types";

interface QuizComponentProps {
  quiz?: Quiz;
  onQuizComplete?: (score: number) => void;
}

export default function QuizComponent({ quiz = sampleQuiz, onQuizComplete }: QuizComponentProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedAnswer;
    setAnswers(newAnswers);

    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      // Quiz completed
      const score = newAnswers.reduce((total, answer, index) => {
        return answer === quiz.questions[index].correctAnswer ? total + 1 : total;
      }, 0);
      setShowResult(true);
      onQuizComplete?.(score);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(answers[currentQuestionIndex - 1] ?? null);
    }
  };

  if (showResult) {
    const score = answers.reduce((total, answer, index) => {
      return answer === quiz.questions[index].correctAnswer ? total + 1 : total;
    }, 0);
    const percentage = Math.round((score / quiz.questions.length) * 100);

    return (
      <Card className="max-w-3xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-check text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Quiz Completed!</h3>
            <p className="text-gray-600">Great job on completing the quiz</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-success">{score}</p>
                <p className="text-sm text-gray-600">Correct</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-error">{quiz.questions.length - score}</p>
                <p className="text-sm text-gray-600">Incorrect</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">{percentage}%</p>
                <p className="text-sm text-gray-600">Score</p>
              </div>
            </div>
          </div>

          <Button className="btn-primary" onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-3xl mx-auto">
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500">
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </span>
            <Progress value={progress} className="w-48" />
          </div>
          <span className="text-sm text-gray-500">{quiz.category} Quiz</span>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            {currentQuestion.question}
          </h3>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedAnswer === index
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 hover:border-primary hover:bg-primary/5"
                }`}
              >
                <input
                  type="radio"
                  name="quiz-answer"
                  value={index}
                  checked={selectedAnswer === index}
                  onChange={() => handleAnswerSelect(index)}
                  className="text-primary focus:ring-primary mr-4"
                />
                <span className="font-medium text-gray-700">
                  {String.fromCharCode(65 + index)}) {option}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            <i className="fas fa-arrow-left mr-2"></i>Previous
          </Button>
          <Button
            className="btn-primary"
            onClick={handleNext}
            disabled={selectedAnswer === null}
          >
            {currentQuestionIndex === quiz.questions.length - 1 ? "Finish" : "Next"}
            <i className="fas fa-arrow-right ml-2"></i>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
