import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SpeakingPractice() {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [feedback, setFeedback] = useState<{
    accuracy: number;
    fluency: number;
    clarity: number;
  } | null>(null);

  const practiceText = "The weather is absolutely beautiful today.";

  const handleStartRecording = () => {
    setIsRecording(true);
    setHasRecorded(false);
    setFeedback(null);

    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false);
      setHasRecorded(true);
      
      // Simulate feedback after recording
      setTimeout(() => {
        setFeedback({
          accuracy: 85,
          fluency: 72,
          clarity: 90
        });
      }, 1000);
    }, 3000);
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardContent className="p-8 text-center">
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Pronunciation Practice</h3>
          <p className="text-gray-600 mb-6">
            Read the following sentence aloud and get instant feedback on your pronunciation.
          </p>

          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-8 mb-6">
            <p className="text-2xl font-medium text-gray-900">"{practiceText}"</p>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-6">
          <Button
            className={`w-24 h-24 rounded-full flex items-center justify-center shadow-lg transition-all ${
              isRecording
                ? "bg-red-500 hover:bg-red-600 animate-pulse"
                : "btn-secondary"
            }`}
            onClick={handleStartRecording}
            disabled={isRecording}
          >
            {isRecording ? (
              <i className="fas fa-stop text-white text-2xl"></i>
            ) : (
              <i className="fas fa-microphone text-white text-2xl"></i>
            )}
          </Button>

          <div className="text-center">
            {isRecording ? (
              <>
                <p className="text-sm text-gray-600 mb-2">Recording...</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                </div>
              </>
            ) : hasRecorded && !feedback ? (
              <>
                <p className="text-sm text-gray-600 mb-2">Analyzing...</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
              </>
            ) : (
              <p className="text-sm text-gray-600 mb-2">Click to start recording</p>
            )}
          </div>
        </div>

        {feedback && (
          <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl fade-in">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <i className="fas fa-check-circle text-success text-xl"></i>
              <h4 className="text-lg font-semibold text-success">Great pronunciation!</h4>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-success">{feedback.accuracy}%</p>
                <p className="text-sm text-gray-600">Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-warning">{feedback.fluency}%</p>
                <p className="text-sm text-gray-600">Fluency</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">{feedback.clarity}%</p>
                <p className="text-sm text-gray-600">Clarity</p>
              </div>
            </div>
            <div className="mt-4">
              <Button variant="outline" onClick={() => setFeedback(null)}>
                Try Again
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
