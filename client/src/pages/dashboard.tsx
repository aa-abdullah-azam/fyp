import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import QuizComponent from "@/components/QuizComponent";
import SpeakingPractice from "@/components/SpeakingPractice";
import ListeningExercise from "@/components/ListeningExercise";
import WritingPractice from "@/components/WritingPractice";
import CommunityForum from "@/components/CommunityForum";
import Leaderboard from "@/components/Leaderboard";
import { currentUser, achievements, certificates, liveSessions, lessons } from "../data/mockData";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <section className="p-6 pb-20 lg:pb-6">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {currentUser.username}! 👋
        </h1>
        <p className="text-gray-600">Continue your English learning journey. You're doing great!</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Current Streak</p>
                <p className="text-2xl font-bold text-warning">{currentUser.streak} days</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-fire text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Points</p>
                <p className="text-2xl font-bold text-secondary">{currentUser.points.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-coins text-secondary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Lessons Complete</p>
                <p className="text-2xl font-bold text-success">42/62</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-check-circle text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Level Progress</p>
                <p className="text-2xl font-bold text-primary">68%</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-chart-line text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Lesson & Achievements Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Continue Learning */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Continue Learning</h2>
              <div className="bg-gradient-to-r from-primary to-purple-600 rounded-xl p-6 text-white mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Unit 4: Present Perfect Tense</h3>
                    <p className="text-white/80">Grammar • Intermediate</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">75%</p>
                    <p className="text-sm text-white/80">Complete</p>
                  </div>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                  <div className="bg-white h-2 rounded-full" style={{ width: "75%" }}></div>
                </div>
                <Link href="/lessons">
                  <Button className="bg-white text-primary hover:bg-gray-50">
                    Continue Lesson
                  </Button>
                </Link>
              </div>

              {/* Quick Practice Options */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors">
                  <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-spell-check text-warning"></i>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">Quick Quiz</p>
                    <p className="text-sm text-gray-600">5 min practice</p>
                  </div>
                </button>
                <Link href="/speaking">
                  <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors w-full">
                    <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-microphone text-secondary"></i>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Speaking</p>
                      <p className="text-sm text-gray-600">Practice pronunciation</p>
                    </div>
                  </button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Achievements */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Achievements</h2>
            <div className="space-y-4">
              {achievements.slice(0, 3).map((achievement) => (
                <div
                  key={achievement.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    achievement.isNew ? 'bg-yellow-50 badge-glow' : 'bg-gray-50'
                  }`}
                >
                  <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center">
                    <i className={`${achievement.icon} text-white`}></i>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{achievement.title}</p>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Next Achievement</span>
                <span className="text-sm font-semibold text-primary">Speaking Champion</span>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "60%" }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Complete 5 more speaking exercises</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Learning Modules Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Learning Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Grammar Module */}
          <Link href="/lessons">
            <Card className="card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-book text-primary text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Grammar</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Master English grammar rules with interactive lessons and exercises.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">15/20 lessons</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Vocabulary Module */}
          <Link href="/vocabulary">
            <Card className="card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-warning/10 rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-language text-warning text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Vocabulary</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Expand your vocabulary with themed word lists and flashcards.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">8/12 topics</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-warning h-2 rounded-full" style={{ width: "67%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Speaking Module */}
          <Link href="/speaking">
            <Card className="card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-microphone text-secondary text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Speaking</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Improve pronunciation with AI-powered speech recognition.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">5/10 exercises</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{ width: "50%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Listening Module */}
          <Link href="/listening">
            <Card className="card-hover cursor-pointer">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-success/10 rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-headphones text-success text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Listening</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Enhance listening skills with audio content and comprehension tests.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">12/15 exercises</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: "80%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      {/* Interactive Quiz Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Practice Quiz</h2>
        <QuizComponent />
      </div>

      {/* Speaking Practice Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Speaking Practice</h2>
        <SpeakingPractice />
      </div>

      {/* Listening Exercise Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Listening Exercise</h2>
        <ListeningExercise />
      </div>

      {/* Writing Practice Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Writing Practice</h2>
        <WritingPractice />
      </div>

      {/* Live Sessions Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Live Sessions</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Sessions */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Sessions</h3>
              <div className="space-y-4">
                {liveSessions.map((session) => (
                  <div key={session.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <img
                      src={session.tutorAvatar}
                      alt={session.tutor}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{session.title}</h4>
                      <p className="text-sm text-gray-600">with {session.tutor}</p>
                      <p className="text-sm text-gray-500">{session.time}</p>
                    </div>
                    <Button
                      className={session.status === 'upcoming' ? 'btn-primary' : 'btn-secondary'}
                      size="sm"
                    >
                      {session.status === 'upcoming' ? 'Join' : 'Schedule'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Mock Video Call Interface */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Session Preview</h3>
              <div className="bg-gray-900 rounded-lg aspect-video relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450"
                  alt="Live session interface"
                  className="w-full h-full object-cover"
                />
                
                {/* Video Controls Overlay */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-3">
                  <button className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                    <i className="fas fa-microphone-slash"></i>
                  </button>
                  <button className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-700 transition-colors">
                    <i className="fas fa-video"></i>
                  </button>
                  <button className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors">
                    <i className="fas fa-desktop"></i>
                  </button>
                  <button className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition-colors">
                    <i className="fas fa-phone-slash"></i>
                  </button>
                </div>
                
                {/* Participant Info */}
                <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm">
                  Dr. James Wilson
                </div>
              </div>
              
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Session: Conversational English Practice</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Duration: 45:23</span>
                  <Button className="btn-success" size="sm">
                    Join Session
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Community Forum Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Community Forum</h2>
        <CommunityForum />
      </div>

      {/* Certificates Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Certificates & Achievements</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Earned Certificates */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Earned Certificates</h3>
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="border border-gray-200 rounded-lg p-4 bg-gradient-to-r from-yellow-50 to-orange-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-warning rounded-full flex items-center justify-center">
                        <i className="fas fa-certificate text-white text-xl"></i>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{cert.course}</h4>
                        <p className="text-sm text-gray-600">Completed: {cert.issuedAt}</p>
                        <p className="text-sm text-gray-500">Score: {cert.score}%</p>
                      </div>
                      <Button variant="outline" className="border-warning text-warning hover:bg-warning/5">
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Certificate Preview */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Certificate Preview</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gradient-to-br from-blue-50 to-purple-50">
                <img
                  src="https://images.unsplash.com/photo-1435527173128-983b87201f4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=120"
                  alt="Certificate template"
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-primary">Certificate of Completion</h4>
                  <p className="text-gray-600">This is to certify that</p>
                  <p className="text-lg font-semibold text-gray-900">{currentUser.username}</p>
                  <p className="text-gray-600">has successfully completed</p>
                  <p className="text-lg font-semibold text-gray-900">Advanced Grammar Course</p>
                  <p className="text-sm text-gray-500 mt-4">Issue Date: March 2024</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Leaderboard Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Leaderboard</h2>
        <Leaderboard />
      </div>
    </section>
  );
}
