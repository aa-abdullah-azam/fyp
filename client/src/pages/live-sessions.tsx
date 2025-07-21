import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { liveSessions } from "../data/mockData";

interface LiveSession {
  id: number;
  title: string;
  tutor: string;
  tutorAvatar: string;
  description: string;
  time: string;
  duration: string;
  status: 'upcoming' | 'live' | 'completed';
  participants: number;
  maxParticipants: number;
  level: string;
  topics: string[];
  price?: number;
}

export default function LiveSessions() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'live' | 'completed' | 'all'>('upcoming');
  const [showVideoCall, setShowVideoCall] = useState(false);

  const allSessions: LiveSession[] = [
    {
      id: 1,
      title: "Conversational English for Beginners",
      tutor: "Dr. James Wilson",
      tutorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      description: "Learn basic conversational skills and build confidence in speaking English.",
      time: "Today, 3:00 PM - 4:00 PM",
      duration: "1 hour",
      status: "live",
      participants: 8,
      maxParticipants: 12,
      level: "Beginner",
      topics: ["Greetings", "Introductions", "Daily Conversations"],
      price: 25
    },
    {
      id: 2,
      title: "Business English Masterclass",
      tutor: "Sarah Chen",
      tutorAvatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      description: "Advanced business communication skills for professional success.",
      time: "Tomorrow, 10:00 AM - 11:30 AM",
      duration: "1.5 hours",
      status: "upcoming",
      participants: 15,
      maxParticipants: 20,
      level: "Advanced",
      topics: ["Presentations", "Meetings", "Negotiations"],
      price: 40
    },
    {
      id: 3,
      title: "IELTS Speaking Preparation",
      tutor: "Michael Brown",
      tutorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      description: "Intensive preparation for IELTS speaking test with mock interviews.",
      time: "Friday, 2:00 PM - 3:30 PM",
      duration: "1.5 hours",
      status: "upcoming",
      participants: 6,
      maxParticipants: 8,
      level: "Intermediate",
      topics: ["Part 1", "Part 2", "Part 3", "Mock Tests"],
      price: 50
    },
    {
      id: 4,
      title: "Pronunciation Workshop",
      tutor: "Emma Thompson",
      tutorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      description: "Focus on difficult sounds and improve your pronunciation accuracy.",
      time: "Yesterday, 4:00 PM - 5:00 PM",
      duration: "1 hour",
      status: "completed",
      participants: 10,
      maxParticipants: 12,
      level: "All Levels",
      topics: ["TH Sounds", "R vs L", "Word Stress"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-red-500 text-white';
      case 'upcoming':
        return 'bg-blue-500 text-white';
      case 'completed':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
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

  const filteredSessions = activeTab === 'all'
    ? allSessions
    : allSessions.filter(session => session.status === activeTab);

  if (showVideoCall) {
    return (
      <section className="p-6 pb-20 lg:pb-6">
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => setShowVideoCall(false)}
            className="mb-4"
          >
            <i className="fas fa-arrow-left mr-2"></i>Leave Session
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Session</h1>
          <p className="text-gray-600">Conversational English for Beginners</p>
        </div>

        {/* Video Call Interface */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-900 rounded-lg aspect-video relative overflow-hidden mb-6">
            <img
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=675"
              alt="Live session"
              className="w-full h-full object-cover"
            />
            
            {/* Video Controls Overlay */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black/50 px-6 py-3 rounded-full">
              <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                <i className="fas fa-microphone-slash"></i>
              </button>
              <button className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-700 transition-colors">
                <i className="fas fa-video"></i>
              </button>
              <button className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                <i className="fas fa-hand-paper"></i>
              </button>
              <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors">
                <i className="fas fa-desktop"></i>
              </button>
              <button className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition-colors">
                <i className="fas fa-phone-slash"></i>
              </button>
            </div>
            
            {/* Session Info */}
            <div className="absolute top-4 left-4 bg-black/50 text-white px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">LIVE</span>
                <span className="text-sm">•</span>
                <span className="text-sm">8 participants</span>
              </div>
            </div>

            {/* Participant Grid (Small) */}
            <div className="absolute top-4 right-4 space-y-2">
              <div className="w-24 h-16 bg-black/50 rounded border-2 border-white flex items-center justify-center text-white text-xs">
                You
              </div>
              <div className="w-24 h-16 bg-black/50 rounded flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=67"
                  alt="Student"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </div>
          </div>

          {/* Session Details and Chat */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Details</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Today's Topics</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">Greetings</Badge>
                        <Badge variant="secondary">Introductions</Badge>
                        <Badge variant="secondary">Daily Conversations</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Session Progress</h4>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "65%" }}></div>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">65% complete • 25 minutes remaining</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Chat</h3>
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    <div className="text-sm">
                      <span className="font-medium text-blue-600">Dr. Wilson:</span>
                      <p className="text-gray-800">Welcome everyone! Let's start with introductions.</p>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium text-green-600">Maria:</span>
                      <p className="text-gray-800">Hello! I'm Maria from Mexico.</p>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium text-purple-600">You:</span>
                      <p className="text-gray-800">Hi everyone! Great to be here.</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                    <Button size="sm">Send</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Sessions</h1>
        <p className="text-gray-600">
          Join interactive live sessions with expert tutors and fellow learners.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Sessions Attended</p>
                <p className="text-2xl font-bold text-primary">12</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-video text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Hours Learned</p>
                <p className="text-2xl font-bold text-success">18.5</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-clock text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg. Rating</p>
                <p className="text-2xl font-bold text-warning">4.8</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-star text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Next Session</p>
                <p className="text-2xl font-bold text-secondary">Today</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-calendar text-secondary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Now Banner */}
      <Card className="mb-8 border-red-200 bg-red-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-600 font-semibold">LIVE NOW</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Conversational English for Beginners</h3>
                <p className="text-sm text-gray-600">with Dr. James Wilson • 8/12 participants</p>
              </div>
            </div>
            <Button className="bg-red-500 hover:bg-red-600" onClick={() => setShowVideoCall(true)}>
              <i className="fas fa-video mr-2"></i>Join Session
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Session Tabs */}
      <div className="mb-6">
        <div className="flex space-x-2">
          <Button
            variant={activeTab === 'upcoming' ? 'default' : 'outline'}
            onClick={() => setActiveTab('upcoming')}
            className={activeTab === 'upcoming' ? 'btn-primary' : ''}
          >
            Upcoming ({allSessions.filter(s => s.status === 'upcoming').length})
          </Button>
          <Button
            variant={activeTab === 'live' ? 'default' : 'outline'}
            onClick={() => setActiveTab('live')}
            className={activeTab === 'live' ? 'btn-primary' : ''}
          >
            Live Now ({allSessions.filter(s => s.status === 'live').length})
          </Button>
          <Button
            variant={activeTab === 'completed' ? 'default' : 'outline'}
            onClick={() => setActiveTab('completed')}
            className={activeTab === 'completed' ? 'btn-primary' : ''}
          >
            Completed ({allSessions.filter(s => s.status === 'completed').length})
          </Button>
        </div>
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          {activeTab === 'all' ? 'All Sessions' : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Sessions`} ({filteredSessions.length})
        </h2>

        <div className="grid gap-4">
          {filteredSessions.map((session) => (
            <Card key={session.id} className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <img
                      src={session.tutorAvatar}
                      alt={session.tutor}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <h3 className="text-lg font-semibold text-gray-900">{session.title}</h3>
                          <Badge className={getStatusColor(session.status)}>
                            {session.status === 'live' && <i className="fas fa-circle mr-1 animate-pulse"></i>}
                            {session.status.toUpperCase()}
                          </Badge>
                        </div>
                        {session.price && (
                          <span className="text-lg font-bold text-primary">${session.price}</span>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-1">with {session.tutor}</p>
                      <p className="text-gray-700 mb-3">{session.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {session.topics.map((topic, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-clock"></i>
                            <span>{session.time}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-hourglass-half"></i>
                            <span>{session.duration}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-users"></i>
                            <span>{session.participants}/{session.maxParticipants}</span>
                          </span>
                          <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor(session.level)}`}>
                            {session.level}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-4 flex flex-col space-y-2">
                    {session.status === 'live' ? (
                      <Button className="bg-red-500 hover:bg-red-600" onClick={() => setShowVideoCall(true)}>
                        <i className="fas fa-video mr-2"></i>Join Live
                      </Button>
                    ) : session.status === 'upcoming' ? (
                      <Button className="btn-primary">
                        <i className="fas fa-calendar-plus mr-2"></i>Reserve Spot
                      </Button>
                    ) : (
                      <Button variant="outline">
                        <i className="fas fa-play mr-2"></i>Watch Recording
                      </Button>
                    )}
                    
                    {session.status !== 'completed' && (
                      <div className="text-center">
                        <div className="text-xs text-gray-500">
                          {session.maxParticipants - session.participants} spots left
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {filteredSessions.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-video text-gray-400 text-2xl"></i>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No sessions found</h3>
          <p className="text-gray-600">
            {activeTab === 'upcoming' && "No upcoming sessions scheduled."}
            {activeTab === 'live' && "No live sessions at the moment."}
            {activeTab === 'completed' && "No completed sessions yet."}
          </p>
        </div>
      )}

      {/* Book Session CTA */}
      <Card className="mt-8 bg-gradient-to-r from-primary to-purple-600 text-white">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Want to book a private session?</h2>
          <p className="text-white/90 mb-6">
            Get personalized one-on-one tutoring with our expert English teachers.
          </p>
          <Button className="bg-white text-primary hover:bg-gray-50">
            <i className="fas fa-calendar mr-2"></i>Book Private Session
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
