import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ListeningExercise from "@/components/ListeningExercise";

interface ListeningTrack {
  id: number;
  title: string;
  category: 'conversation' | 'news' | 'lecture' | 'interview' | 'story';
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  speaker: string;
  accent: string;
  description: string;
  isCompleted: boolean;
  score?: number;
}

export default function Listening() {
  const [selectedTrack, setSelectedTrack] = useState<ListeningTrack | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'conversation' | 'news' | 'lecture' | 'interview'>('all');

  const tracks: ListeningTrack[] = [
    {
      id: 1,
      title: "Business Meeting Discussion",
      category: "conversation",
      level: "intermediate",
      duration: "3:45",
      speaker: "Multiple speakers",
      accent: "American",
      description: "A team meeting about project deadlines and resource allocation",
      isCompleted: true,
      score: 85
    },
    {
      id: 2,
      title: "Technology News Report",
      category: "news",
      level: "intermediate",
      duration: "2:30",
      speaker: "News anchor",
      accent: "British",
      description: "Latest developments in artificial intelligence and automation",
      isCompleted: false
    },
    {
      id: 3,
      title: "History Lecture: World War II",
      category: "lecture",
      level: "advanced",
      duration: "15:20",
      speaker: "Professor Smith",
      accent: "American",
      description: "Academic lecture on the causes and consequences of World War II",
      isCompleted: false
    },
    {
      id: 4,
      title: "Job Interview Tips",
      category: "interview",
      level: "beginner",
      duration: "5:10",
      speaker: "HR manager",
      accent: "Canadian",
      description: "Professional advice for successful job interviews",
      isCompleted: true,
      score: 92
    }
  ];

  const categories = [
    { id: 'all', name: 'All Tracks', count: tracks.length },
    { id: 'conversation', name: 'Conversations', count: 1 },
    { id: 'news', name: 'News', count: 1 },
    { id: 'lecture', name: 'Lectures', count: 1 },
    { id: 'interview', name: 'Interviews', count: 1 }
  ];

  const filteredTracks = activeCategory === 'all'
    ? tracks
    : tracks.filter(track => track.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'conversation':
        return 'fas fa-comments';
      case 'news':
        return 'fas fa-newspaper';
      case 'lecture':
        return 'fas fa-chalkboard-teacher';
      case 'interview':
        return 'fas fa-user-tie';
      case 'story':
        return 'fas fa-book-open';
      default:
        return 'fas fa-headphones';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'conversation':
        return 'text-primary';
      case 'news':
        return 'text-secondary';
      case 'lecture':
        return 'text-success';
      case 'interview':
        return 'text-warning';
      case 'story':
        return 'text-purple-600';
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

  const getAccentFlag = (accent: string) => {
    switch (accent.toLowerCase()) {
      case 'american':
        return '🇺🇸';
      case 'british':
        return '🇬🇧';
      case 'canadian':
        return '🇨🇦';
      case 'australian':
        return '🇦🇺';
      default:
        return '🌍';
    }
  };

  if (selectedTrack) {
    return (
      <section className="p-6 pb-20 lg:pb-6">
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => setSelectedTrack(null)}
            className="mb-4"
          >
            <i className="fas fa-arrow-left mr-2"></i>Back to Listening
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedTrack.title}</h1>
          <p className="text-gray-600">{selectedTrack.description}</p>
        </div>

        <ListeningExercise />
      </section>
    );
  }

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Listening Practice</h1>
        <p className="text-gray-600">
          Improve your listening comprehension with authentic audio content and comprehension exercises.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Hours Listened</p>
                <p className="text-2xl font-bold text-primary">12.5</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-headphones text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg. Score</p>
                <p className="text-2xl font-bold text-success">89%</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-chart-line text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-2xl font-bold text-secondary">
                  {tracks.filter(t => t.isCompleted).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-check-circle text-secondary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Streak</p>
                <p className="text-2xl font-bold text-warning">5 days</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-fire text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Featured Exercise */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Featured Exercise</h2>
        <Card className="bg-gradient-to-r from-secondary to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Business Meeting Discussion</h3>
                <p className="text-white/90 mb-4">
                  Practice your listening skills with a real business meeting scenario.
                </p>
                <div className="flex items-center space-x-4 text-sm text-white/80">
                  <span>🇺🇸 American Accent</span>
                  <span>⏱️ 3:45</span>
                  <span>📊 Intermediate</span>
                </div>
              </div>
              <Button
                className="bg-white text-secondary hover:bg-gray-50"
                onClick={() => setSelectedTrack(tracks[0])}
              >
                <i className="fas fa-play mr-2"></i>Start Listening
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category.id as any)}
              className={activeCategory === category.id ? 'btn-primary' : ''}
            >
              {category.name} ({category.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Tracks List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          Listening Tracks ({filteredTracks.length})
        </h2>

        <div className="grid gap-4">
          {filteredTracks.map((track) => (
            <Card key={track.id} className="card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <i className={`${getCategoryIcon(track.category)} ${getCategoryColor(track.category)}`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{track.title}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor(track.level)}`}>
                          {track.level}
                        </span>
                        {track.isCompleted && (
                          <span className="flex items-center text-sm text-success">
                            <i className="fas fa-check-circle mr-1"></i>
                            {track.score}%
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-600 mb-3">{track.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <i className="fas fa-clock"></i>
                          <span>{track.duration}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <span>{getAccentFlag(track.accent)}</span>
                          <span>{track.accent}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <i className="fas fa-user"></i>
                          <span>{track.speaker}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-4 flex flex-col space-y-2">
                    <Button
                      onClick={() => setSelectedTrack(track)}
                      className={track.isCompleted ? "btn-success" : "btn-primary"}
                    >
                      <i className="fas fa-play mr-2"></i>
                      {track.isCompleted ? "Listen Again" : "Start"}
                    </Button>
                    {track.isCompleted && (
                      <div className="text-center">
                        <span className="text-xs text-gray-500">Best Score</span>
                        <div className="text-sm font-semibold text-success">{track.score}%</div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Listening Tips */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Listening Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-ear-listen text-blue-600"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Active Listening</h3>
                <p className="text-sm text-gray-600">
                  Focus completely on the speaker. Avoid distractions and give your full attention.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-repeat text-green-600"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Listen Multiple Times</h3>
                <p className="text-sm text-gray-600">
                  Don't worry if you don't understand everything the first time. Listen again!
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-sticky-note text-purple-600"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Take Notes</h3>
                <p className="text-sm text-gray-600">
                  Write down key words and phrases. This helps improve retention and comprehension.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
