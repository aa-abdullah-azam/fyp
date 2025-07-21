import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { forumPosts } from "../data/mockData";
import CommunityForum from "@/components/CommunityForum";

interface StudyGroup {
  id: number;
  name: string;
  description: string;
  members: number;
  maxMembers: number;
  level: string;
  language: string;
  tags: string[];
  isJoined: boolean;
  avatar: string;
}

export default function Community() {
  const [activeTab, setActiveTab] = useState<'discussions' | 'groups' | 'events'>('discussions');
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("general");

  const studyGroups: StudyGroup[] = [
    {
      id: 1,
      name: "IELTS Preparation 2024",
      description: "Study group for IELTS exam preparation. Share resources, practice together, and get feedback.",
      members: 124,
      maxMembers: 200,
      level: "Intermediate",
      language: "English",
      tags: ["IELTS", "Exam Prep", "Speaking", "Writing"],
      isJoined: true,
      avatar: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      id: 2,
      name: "Business English Network",
      description: "Connect with professionals learning business English. Practice presentations and networking.",
      members: 89,
      maxMembers: 150,
      level: "Advanced",
      language: "English",
      tags: ["Business", "Professional", "Networking", "Presentations"],
      isJoined: false,
      avatar: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      id: 3,
      name: "Grammar Heroes",
      description: "Dedicated to mastering English grammar. Daily challenges and explanations.",
      members: 156,
      maxMembers: 200,
      level: "All Levels",
      language: "English",
      tags: ["Grammar", "Daily Practice", "Challenges"],
      isJoined: true,
      avatar: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    }
  ];

  const communityEvents = [
    {
      id: 1,
      title: "English Conversation Café",
      date: "Tomorrow, 7:00 PM",
      type: "Virtual Event",
      participants: 45,
      description: "Casual conversation practice in a friendly environment"
    },
    {
      id: 2,
      title: "Pronunciation Workshop",
      date: "Saturday, 2:00 PM",
      type: "Workshop",
      participants: 28,
      description: "Master difficult sounds with expert guidance"
    },
    {
      id: 3,
      title: "Book Club: Modern Literature",
      date: "Sunday, 4:00 PM",
      type: "Book Club",
      participants: 15,
      description: "Discuss contemporary English novels and improve reading skills"
    }
  ];

  const categories = [
    { id: "general", name: "General Discussion", icon: "fas fa-comments" },
    { id: "grammar", name: "Grammar Help", icon: "fas fa-book" },
    { id: "vocabulary", name: "Vocabulary", icon: "fas fa-language" },
    { id: "speaking", name: "Speaking Practice", icon: "fas fa-microphone" },
    { id: "writing", name: "Writing Help", icon: "fas fa-pen" },
    { id: "resources", name: "Learning Resources", icon: "fas fa-share" }
  ];

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'grammar':
        return 'bg-primary/10 text-primary';
      case 'speaking':
        return 'bg-secondary/10 text-secondary';
      case 'vocabulary':
        return 'bg-warning/10 text-warning';
      case 'writing':
        return 'bg-success/10 text-success';
      case 'resources':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const handleNewPost = () => {
    // In a real app, this would submit to an API
    setShowNewPost(false);
    setNewPostTitle("");
    setNewPostContent("");
    setSelectedCategory("general");
  };

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Community</h1>
        <p className="text-gray-600">
          Connect with fellow learners, share knowledge, and practice together.
        </p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Members</p>
                <p className="text-2xl font-bold text-primary">2.4k</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-users text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Discussions</p>
                <p className="text-2xl font-bold text-secondary">156</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-comments text-secondary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Study Groups</p>
                <p className="text-2xl font-bold text-success">24</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-user-friends text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Events</p>
                <p className="text-2xl font-bold text-warning">8</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-calendar text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Community Tabs */}
      <div className="mb-6">
        <div className="flex space-x-2">
          <Button
            variant={activeTab === 'discussions' ? 'default' : 'outline'}
            onClick={() => setActiveTab('discussions')}
            className={activeTab === 'discussions' ? 'btn-primary' : ''}
          >
            <i className="fas fa-comments mr-2"></i>Discussions
          </Button>
          <Button
            variant={activeTab === 'groups' ? 'default' : 'outline'}
            onClick={() => setActiveTab('groups')}
            className={activeTab === 'groups' ? 'btn-primary' : ''}
          >
            <i className="fas fa-user-friends mr-2"></i>Study Groups
          </Button>
          <Button
            variant={activeTab === 'events' ? 'default' : 'outline'}
            onClick={() => setActiveTab('events')}
            className={activeTab === 'events' ? 'btn-primary' : ''}
          >
            <i className="fas fa-calendar mr-2"></i>Events
          </Button>
        </div>
      </div>

      {/* Discussions Tab */}
      {activeTab === 'discussions' && (
        <div className="space-y-6">
          {/* New Post Modal */}
          {showNewPost && (
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Discussion</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <Input
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      placeholder="What would you like to discuss?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <Textarea
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder="Describe your question or topic in detail..."
                      rows={4}
                    />
                  </div>
                  <div className="flex space-x-3">
                    <Button onClick={handleNewPost} className="btn-primary">
                      <i className="fas fa-paper-plane mr-2"></i>Post Discussion
                    </Button>
                    <Button variant="outline" onClick={() => setShowNewPost(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Categories */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                size="sm"
                className="hover:bg-primary/5"
              >
                <i className={`${category.icon} mr-2`}></i>
                {category.name}
              </Button>
            ))}
          </div>

          <CommunityForum />
        </div>
      )}

      {/* Study Groups Tab */}
      {activeTab === 'groups' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Study Groups</h2>
            <Button className="btn-primary">
              <i className="fas fa-plus mr-2"></i>Create Group
            </Button>
          </div>

          <div className="grid gap-6">
            {studyGroups.map((group) => (
              <Card key={group.id} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={group.avatar}
                      alt={group.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                          <p className="text-sm text-gray-600">{group.members}/{group.maxMembers} members • {group.level}</p>
                        </div>
                        <Button
                          className={group.isJoined ? "btn-success" : "btn-primary"}
                          size="sm"
                        >
                          {group.isJoined ? (
                            <>
                              <i className="fas fa-check mr-2"></i>Joined
                            </>
                          ) : (
                            <>
                              <i className="fas fa-plus mr-2"></i>Join Group
                            </>
                          )}
                        </Button>
                      </div>
                      
                      <p className="text-gray-700 mb-3">{group.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {group.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-users"></i>
                            <span>{group.members} members</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-language"></i>
                            <span>{group.language}</span>
                          </span>
                          <span>{group.level}</span>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <i className="fas fa-eye mr-2"></i>View
                          </Button>
                          <Button variant="outline" size="sm">
                            <i className="fas fa-comments mr-2"></i>Chat
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Events Tab */}
      {activeTab === 'events' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Community Events</h2>
            <Button className="btn-primary">
              <i className="fas fa-plus mr-2"></i>Suggest Event
            </Button>
          </div>

          <div className="grid gap-4">
            {communityEvents.map((event) => (
              <Card key={event.id} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <i className="fas fa-calendar text-primary"></i>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                        <p className="text-sm text-gray-600 mb-1">{event.date} • {event.type}</p>
                        <p className="text-gray-700">{event.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500 mb-2">{event.participants} attending</p>
                      <Button className="btn-primary">
                        <i className="fas fa-calendar-plus mr-2"></i>Join Event
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Upcoming Events Calendar */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">This Week's Schedule</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-lg">
                  <div className="text-center min-w-16">
                    <div className="text-sm text-gray-500">MON</div>
                    <div className="text-lg font-bold text-gray-900">21</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">Grammar Workshop</h4>
                    <p className="text-sm text-gray-600">6:00 PM - 7:30 PM</p>
                  </div>
                  <Button size="sm" variant="outline">Remind Me</Button>
                </div>
                
                <div className="flex items-center space-x-4 p-3 bg-green-50 rounded-lg">
                  <div className="text-center min-w-16">
                    <div className="text-sm text-gray-500">WED</div>
                    <div className="text-lg font-bold text-gray-900">23</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">Conversation Circle</h4>
                    <p className="text-sm text-gray-600">7:00 PM - 8:00 PM</p>
                  </div>
                  <Button size="sm" variant="outline">Remind Me</Button>
                </div>
                
                <div className="flex items-center space-x-4 p-3 bg-purple-50 rounded-lg">
                  <div className="text-center min-w-16">
                    <div className="text-sm text-gray-500">FRI</div>
                    <div className="text-lg font-bold text-gray-900">25</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">Writing Club</h4>
                    <p className="text-sm text-gray-600">5:00 PM - 6:30 PM</p>
                  </div>
                  <Button size="sm" variant="outline">Remind Me</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}
