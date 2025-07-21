import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function WritingPractice() {
  const [essay, setEssay] = useState(
    `My favorite place to visit is the local library in my hometown. It's a quiet sanctuary where I can escape from the hustle and bustle of daily life. The library has tall windows that let in natural light, creating a peaceful atmosphere perfect for reading and studying.

What makes this place special is not just the thousands of books available, but also the sense of community it fosters. I often see familiar faces – students preparing for exams, elderly people reading newspapers, and children attending story time. The librarians are always helpful and knowledgeable, ready to assist with any question.

The library also holds special memories for me. It's where I discovered my love for literature and spent countless hours during my childhood. Every corner tells a story, and every visit feels like coming home.`
  );
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<{
    wordCount: number;
    grammarScore: string;
    spellingIssues: number;
    suggestions: string[];
  } | null>(null);

  const wordCount = essay.trim().split(/\s+/).length;
  const targetWords = 200;

  const handleSubmit = () => {
    setSubmitted(true);
    setFeedback({
      wordCount,
      grammarScore: "Good",
      spellingIssues: 2,
      suggestions: [
        'Consider using "Moreover" instead of "also" in paragraph 3 for better flow',
        'Great use of descriptive language in paragraph 1!'
      ]
    });
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardContent className="p-8">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Essay Writing</h3>
          <p className="text-gray-600 mb-4">
            Write a short essay (150-200 words) about the following topic:
          </p>
          <div className="bg-blue-50 border-l-4 border-primary p-4 mb-6">
            <p className="font-medium text-gray-900">
              "Describe your favorite place to visit and explain why it's special to you."
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <Textarea
            value={essay}
            onChange={(e) => setEssay(e.target.value)}
            className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Start writing your essay here..."
            disabled={submitted}
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>Words: {wordCount}/{targetWords}</span>
              {feedback && (
                <>
                  <span className="flex items-center space-x-1">
                    <i className="fas fa-check-circle text-success"></i>
                    <span>Grammar: {feedback.grammarScore}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <i className="fas fa-spell-check text-warning"></i>
                    <span>Spelling: {feedback.spellingIssues} suggestions</span>
                  </span>
                </>
              )}
            </div>
            {!submitted && (
              <Button 
                className="btn-primary"
                onClick={handleSubmit}
                disabled={wordCount < 50}
              >
                Submit Essay
              </Button>
            )}
          </div>
        </div>

        {submitted && feedback && (
          <div className="mt-6 space-y-4">
            {/* Success Message */}
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-success mb-2">
                <i className="fas fa-check-circle mr-2"></i>Essay Submitted Successfully!
              </h4>
              <p className="text-green-700 text-sm">
                Your essay has been analyzed and feedback is provided below.
              </p>
            </div>

            {/* Writing Suggestions */}
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold text-warning mb-2">
                <i className="fas fa-lightbulb mr-2"></i>Writing Suggestions
              </h4>
              <div className="space-y-2 text-sm">
                {feedback.suggestions.map((suggestion, index) => (
                  <p key={index} className="text-gray-700">• {suggestion}</p>
                ))}
              </div>
            </div>

            {/* Detailed Feedback */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
                <h5 className="font-semibold text-blue-900">Word Count</h5>
                <p className="text-2xl font-bold text-blue-600">{feedback.wordCount}</p>
                <p className="text-sm text-blue-700">
                  {feedback.wordCount >= 150 && feedback.wordCount <= 200 
                    ? "Perfect length!" 
                    : feedback.wordCount < 150 
                    ? "Could be longer" 
                    : "Slightly too long"}
                </p>
              </div>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <h5 className="font-semibold text-green-900">Grammar</h5>
                <p className="text-2xl font-bold text-green-600">{feedback.grammarScore}</p>
                <p className="text-sm text-green-700">Well structured sentences</p>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg text-center">
                <h5 className="font-semibold text-purple-900">Vocabulary</h5>
                <p className="text-2xl font-bold text-purple-600">Excellent</p>
                <p className="text-sm text-purple-700">Rich word choice</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
