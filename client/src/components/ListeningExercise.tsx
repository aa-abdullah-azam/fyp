import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function ListeningExercise() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(225); // 3:45 in seconds
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [submitted, setSubmitted] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "What is the main topic of the conversation?",
      options: [
        "Planning a business meeting",
        "Discussing project deadlines",
        "Introducing new team members"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "When is the deadline mentioned?",
      options: [
        "Next Friday",
        "End of the month",
        "Next Tuesday"
      ],
      correctAnswer: 2
    }
  ];

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
    
    if (!isPlaying) {
      // Simulate audio playback
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            clearInterval(interval);
            return duration;
          }
          return prev + 1;
        });
      }, 1000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: number, answerIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const getScore = () => {
    return questions.reduce((score, question) => {
      return answers[question.id] === question.correctAnswer ? score + 1 : score;
    }, 0);
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardContent className="p-8">
        <div className="mb-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Business Conversation</h3>
          <p className="text-gray-600 mb-6">
            Listen to the conversation and answer the questions below.
          </p>

          {/* Audio Player */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-center space-x-4">
              <Button
                className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-colors ${
                  isPlaying ? "btn-warning" : "btn-primary"
                }`}
                onClick={handlePlay}
              >
                <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
              </Button>
              <div className="flex-1 max-w-md">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  ></div>
                </div>
              </div>
              <span className="text-sm text-gray-600">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {questions.map((question) => (
            <div key={question.id}>
              <h4 className="font-semibold text-gray-900 mb-3">
                {question.id}. {question.question}
              </h4>
              <div className="space-y-2">
                {question.options.map((option, index) => (
                  <label
                    key={index}
                    className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                      answers[question.id] === index
                        ? "border-primary bg-primary/5"
                        : submitted && index === question.correctAnswer
                        ? "border-success bg-success/5"
                        : submitted && answers[question.id] === index && index !== question.correctAnswer
                        ? "border-red-500 bg-red-50"
                        : "border-gray-200 hover:border-primary hover:bg-primary/5"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={index}
                      checked={answers[question.id] === index}
                      onChange={() => handleAnswerChange(question.id, index)}
                      disabled={submitted}
                      className="text-primary focus:ring-primary mr-3"
                    />
                    <span className="text-gray-700">
                      {String.fromCharCode(65 + index)}) {option}
                    </span>
                    {submitted && index === question.correctAnswer && (
                      <i className="fas fa-check text-success ml-auto"></i>
                    )}
                    {submitted && answers[question.id] === index && index !== question.correctAnswer && (
                      <i className="fas fa-times text-red-500 ml-auto"></i>
                    )}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {submitted ? (
          <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl text-center">
            <h4 className="text-lg font-semibold text-blue-900 mb-2">
              Results: {getScore()}/{questions.length} correct
            </h4>
            <p className="text-blue-700">
              {getScore() === questions.length 
                ? "Perfect! Excellent listening skills!" 
                : "Good effort! Keep practicing to improve your listening comprehension."}
            </p>
          </div>
        ) : (
          <div className="mt-8 flex justify-center">
            <Button 
              className="btn-primary"
              onClick={handleSubmit}
              disabled={Object.keys(answers).length !== questions.length}
            >
              Submit Answers
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
