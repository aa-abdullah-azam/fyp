import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import WritingPractice from "@/components/WritingPractice";

interface WritingPrompt {
  id: number;
  title: string;
  type: 'essay' | 'letter' | 'report' | 'creative' | 'email';
  level: 'beginner' | 'intermediate' | 'advanced';
  timeLimit: string;
  wordCount: string;
  prompt: string;
  tips: string[];
  isCompleted: boolean;
  lastScore?: number;
}

export default function Writing() {
  const [selectedPrompt, setSelectedPrompt] = useState<WritingPrompt | null>(null);
  const [activeType, setActiveType] = useState<'all' | 'essay' | 'letter' | 'report' | 'email'>('all');

  const prompts: WritingPrompt[] = [
    {
      id: 1,
      title: "My Favorite Place",
      type: "essay",
      level: "intermediate",
      timeLimit: "30 min",
      wordCount: "150-200 words",
      prompt: "Describe your favorite place to visit and explain why it's special to you.",
      tips: [
        "Use descriptive adjectives",
        "Include sensory details",
        "Explain your emotional connection"
      ],
      isCompleted: true,
      lastScore: 85
    },
    {
      id: 2,
      title: "Formal Complaint Letter",
      type: "letter",
      level: "intermediate",
      timeLimit: "25 min",
      wordCount: "100-150 words",
      prompt: "Write a formal letter to a company about a defective product you purchased.",
      tips: [
        "Use formal language",
        "Include specific details",
        "State what action you want"
      ],
      isCompleted: false
    },
    {
      id: 3,
      title: "Business Report",
      type: "report",
      level: "advanced",
      timeLimit: "45 min",
      wordCount: "300-400 words",
      prompt: "Write a report analyzing the benefits and drawbacks of remote work.",
      tips: [
        "Use objective language",
        "Include data and examples",
        "Structure with clear sections"
      ],
      isCompleted: false
    },
    {
      id: 4,
      title: "Professional Email",
      type: "email",
      level: "beginner",
      timeLimit: "15 min",
      wordCount: "50-100 words",
      prompt: "Write an email to your colleague asking for help with a project.",
      tips: [
        "Use appropriate greeting",
        "Be clear and concise",
        "Include a polite closing"
      ],
      isCompleted: true,
      lastScore: 92
    }
  ];

  const writingTypes = [
    { id: 'all', name: 'All Types', count: prompts.length },
    { id: 'essay', name: 'Essays', count: 1 },
    { id: 'letter', name: 'Letters', count: 1 },
    { id: 'report', name: 'Reports', count: 1 },
    { id: 'email', name: 'Emails', count: 1 }
  ];

  const filteredPrompts = activeType === 'all'
    ? prompts
    : prompts.filter(prompt => prompt.type === activeType);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'essay':
        return 'fas fa-file-alt';
      case 'letter':
        return 'fas fa-envelope';
      case 'report':
        return 'fas fa-chart-bar';
      case 'email':
        return 'fas fa-at';
      case 'creative':
        return 'fas fa-feather-alt';
      default:
        return 'fas fa-pen';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'essay':
        return 'text-primary';
      case 'letter':
        return 'text-secondary';
      case 'report':
        return 'text-success';
      case 'email':
        return 'text-warning';
      case 'creative':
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

  if (selectedPrompt) {
    return (
      <section className="p-6 pb-20 lg:pb-6">
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => setSelectedPrompt(null)}
            className="mb-4"
          >
            <i className="fas fa-arrow-left mr-2"></i>Back to Writing
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedPrompt.title}</h1>
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
            <span>⏱️ {selectedPrompt.timeLimit}</span>
            <span>📝 {selectedPrompt.wordCount}</span>
            <span className={`px-2 py-1 rounded-full ${getLevelColor(selectedPrompt.level)}`}>
              {selectedPrompt.level}
            </span>
          </div>
        </div>

        <WritingPractice />
      </section>
    );
  }

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Writing Practice</h1>
        <p className="text-gray-600">
          Improve your writing skills with guided prompts and automated feedback.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Essays Written</p>
                <p className="text-2xl font-bold text-primary">18</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-pen-fancy text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg. Score</p>
                <p className="text-2xl font-bold text-success">86%</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-star text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Words Written</p>
                <p className="text-2xl font-bold text-secondary">3.2k</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-keyboard text-secondary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Improvement</p>
                <p className="text-2xl font-bold text-warning">+15%</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-trending-up text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Start */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Start</h2>
        <Card className="bg-gradient-to-r from-primary to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Daily Writing Challenge</h3>
                <p className="text-white/90 mb-4">
                  Complete today's writing prompt to maintain your streak.
                </p>
                <div className="flex items-center space-x-4 text-sm text-white/80">
                  <span>📝 Essay</span>
                  <span>⏱️ 30 minutes</span>
                  <span>📊 Intermediate</span>
                </div>
              </div>
              <Button
                className="bg-white text-primary hover:bg-gray-50"
                onClick={() => setSelectedPrompt(prompts[0])}
              >
                <i className="fas fa-play mr-2"></i>Start Writing
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Writing Type Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {writingTypes.map((type) => (
            <Button
              key={type.id}
              variant={activeType === type.id ? 'default' : 'outline'}
              onClick={() => setActiveType(type.id as any)}
              className={activeType === type.id ? 'btn-primary' : ''}
            >
              {type.name} ({type.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Writing Prompts */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          Writing Prompts ({filteredPrompts.length})
        </h2>

        <div className="grid gap-4">
          {filteredPrompts.map((prompt) => (
            <Card key={prompt.id} className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <i className={`${getTypeIcon(prompt.type)} ${getTypeColor(prompt.type)}`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{prompt.title}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor(prompt.level)}`}>
                          {prompt.level}
                        </span>
                        {prompt.isCompleted && (
                          <span className="flex items-center text-sm text-success">
                            <i className="fas fa-check-circle mr-1"></i>
                            {prompt.lastScore}%
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-700 mb-3 font-medium">"{prompt.prompt}"</p>
                      
                      <div className="bg-blue-50 rounded-lg p-3 mb-3">
                        <p className="text-sm font-medium text-blue-900 mb-1">Writing Tips:</p>
                        <ul className="text-sm text-blue-800 space-y-1">
                          {prompt.tips.map((tip, index) => (
                            <li key={index}>• {tip}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <i className="fas fa-clock"></i>
                          <span>{prompt.timeLimit}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <i className="fas fa-file-word"></i>
                          <span>{prompt.wordCount}</span>
                        </span>
                        <span className="capitalize">{prompt.type}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-4 flex flex-col space-y-2">
                    <Button
                      onClick={() => setSelectedPrompt(prompt)}
                      className={prompt.isCompleted ? "btn-success" : "btn-primary"}
                    >
                      <i className="fas fa-pen mr-2"></i>
                      {prompt.isCompleted ? "Write Again" : "Start Writing"}
                    </Button>
                    {prompt.isCompleted && prompt.lastScore && (
                      <div className="text-center">
                        <span className="text-xs text-gray-500">Last Score</span>
                        <div className="text-sm font-semibold text-success">{prompt.lastScore}%</div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Writing Resources */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Writing Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-book text-blue-600"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Grammar Guide</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Comprehensive guide to English grammar rules and usage.
                </p>
                <Button variant="outline" size="sm">View Guide</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-list text-green-600"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Essay Templates</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Pre-made templates for different types of essays and letters.
                </p>
                <Button variant="outline" size="sm">Browse Templates</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-spell-check text-purple-600"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Style Checker</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Tools to check grammar, style, and readability of your writing.
                </p>
                <Button variant="outline" size="sm">Use Checker</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
