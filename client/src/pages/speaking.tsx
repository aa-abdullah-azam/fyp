import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SpeakingPractice from "@/components/SpeakingPractice";

interface SpeakingExercise {
  id: number;
  title: string;
  type: 'pronunciation' | 'conversation' | 'reading' | 'storytelling';
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  description: string;
  text?: string;
  isCompleted: boolean;
}

export default function Speaking() {
  const [selectedExercise, setSelectedExercise] = useState<SpeakingExercise | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'pronunciation' | 'conversation' | 'reading'>('all');

  const exercises: SpeakingExercise[] = [
    {
      id: 1,
      title: "Basic Pronunciation - TH Sounds",
      type: "pronunciation",
      level: "beginner",
      duration: "5 min",
      description: "Practice the 'th' sound with common words",
      text: "Think about the things that make you thankful. The weather is beautiful.",
      isCompleted: true
    },
    {
      id: 2,
      title: "Business Introduction",
      type: "conversation",
      level: "intermediate",
      duration: "10 min",
      description: "Practice introducing yourself in professional settings",
      isCompleted: false
    },
    {
      id: 3,
      title: "News Article Reading",
      type: "reading",
      level: "intermediate",
      duration: "8 min",
      description: "Read a news article aloud with proper intonation",
      text: "Scientists have discovered a new species of marine life in the Pacific Ocean...",
      isCompleted: false
    },
    {
      id: 4,
      title: "Tell Your Story",
      type: "storytelling",
      level: "advanced",
      duration: "15 min",
      description: "Practice storytelling by describing a memorable experience",
      isCompleted: false
    }
  ];

  const filteredExercises = activeTab === 'all' 
    ? exercises 
    : exercises.filter(exercise => exercise.type === activeTab);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pronunciation':
        return 'fas fa-volume-up';
      case 'conversation':
        return 'fas fa-comments';
      case 'reading':
        return 'fas fa-book-reader';
      case 'storytelling':
        return 'fas fa-theater-masks';
      default:
        return 'fas fa-microphone';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pronunciation':
        return 'text-primary';
      case 'conversation':
        return 'text-secondary';
      case 'reading':
        return 'text-success';
      case 'storytelling':
        return 'text-warning';
      default:
        return 'text-gray-600';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (selectedExercise) {
    return (
      <section className="p-6 pb-20 lg:pb-6">
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => setSelectedExercise(null)}
            className="mb-4"
          >
            <i className="fas fa-arrow-left mr-2"></i>Back to Speaking Practice
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedExercise.title}</h1>
          <p className="text-gray-600">{selectedExercise.description}</p>
        </div>

        <SpeakingPractice />
      </section>
    );
  }

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Speaking Practice</h1>
        <p className="text-gray-600">
          Improve your pronunciation and speaking confidence with AI-powered feedback.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Sessions</p>
                <p className="text-2xl font-bold text-primary">24</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-microphone text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg. Accuracy</p>
                <p className="text-2xl font-bold text-success">87%</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-bullseye text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Practice Time</p>
                <p className="text-2xl font-bold text-secondary">2h 15m</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-clock text-secondary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Improvement</p>
                <p className="text-2xl font-bold text-warning">+12%</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-chart-line text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Practice */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Practice</h2>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-microphone text-primary text-3xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Practice?</h3>
              <p className="text-gray-600 mb-6">
                Start with a quick pronunciation exercise to warm up your speaking skills.
              </p>
              <Button 
                className="btn-primary"
                onClick={() => setSelectedExercise(exercises[0])}
              >
                <i className="fas fa-play mr-2"></i>Start Quick Practice
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exercise Categories */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeTab === 'all' ? 'default' : 'outline'}
            onClick={() => setActiveTab('all')}
            className={activeTab === 'all' ? 'btn-primary' : ''}
          >
            All Exercises
          </Button>
          <Button
            variant={activeTab === 'pronunciation' ? 'default' : 'outline'}
            onClick={() => setActiveTab('pronunciation')}
            className={activeTab === 'pronunciation' ? 'btn-primary' : ''}
          >
            Pronunciation
          </Button>
          <Button
            variant={activeTab === 'conversation' ? 'default' : 'outline'}
            onClick={() => setActiveTab('conversation')}
            className={activeTab === 'conversation' ? 'btn-primary' : ''}
          >
            Conversation
          </Button>
          <Button
            variant={activeTab === 'reading' ? 'default' : 'outline'}
            onClick={() => setActiveTab('reading')}
            className={activeTab === 'reading' ? 'btn-primary' : ''}
          >
            Reading Aloud
          </Button>
        </div>
      </div>

      {/* Exercise List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          Practice Exercises ({filteredExercises.length})
        </h2>

        <div className="grid gap-4">
          {filteredExercises.map((exercise) => (
            <Card key={exercise.id} className="card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center`}>
                      <i className={`${getTypeIcon(exercise.type)} ${getTypeColor(exercise.type)}`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{exercise.title}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor(exercise.level)}`}>
                          {exercise.level}
                        </span>
                        {exercise.isCompleted && (
                          <span className="flex items-center text-sm text-success">
                            <i className="fas fa-check-circle mr-1"></i>Completed
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{exercise.description}</p>
                      
                      {exercise.text && (
                        <div className="bg-gray-50 rounded-lg p-3 mb-3">
                          <p className="text-sm text-gray-600 mb-1">Practice Text:</p>
                          <p className="text-gray-800 italic">"{exercise.text.substring(0, 100)}..."</p>
                        </div>
                      )}

                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <i className="fas fa-clock"></i>
                          <span>{exercise.duration}</span>
                        </span>
                        <span className="capitalize">{exercise.type}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    <Button
                      onClick={() => setSelectedExercise(exercise)}
                      className={exercise.isCompleted ? "btn-success" : "btn-primary"}
                    >
                      {exercise.isCompleted ? "Practice Again" : "Start Practice"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Speaking Tips */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Speaking Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="fas fa-lightbulb text-blue-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Practice Regularly</h3>
                  <p className="text-sm text-gray-600">
                    Consistent daily practice, even for just 5-10 minutes, is more effective than long, infrequent sessions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="fas fa-volume-up text-green-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Listen and Repeat</h3>
                  <p className="text-sm text-gray-600">
                    Listen to native speakers and try to mimic their pronunciation, intonation, and rhythm.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="fas fa-record-vinyl text-purple-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Record Yourself</h3>
                  <p className="text-sm text-gray-600">
                    Recording your speech helps you identify areas for improvement and track your progress over time.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="fas fa-smile text-orange-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Stay Confident</h3>
                  <p className="text-sm text-gray-600">
                    Don't worry about making mistakes. They're a natural part of learning and help you improve.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
