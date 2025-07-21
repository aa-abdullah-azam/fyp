import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { lessons } from "../data/mockData";

export default function Lessons() {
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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'grammar':
        return 'fas fa-book';
      case 'vocabulary':
        return 'fas fa-language';
      case 'speaking':
        return 'fas fa-microphone';
      case 'listening':
        return 'fas fa-headphones';
      case 'writing':
        return 'fas fa-pen';
      default:
        return 'fas fa-book-open';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'grammar':
        return 'text-primary';
      case 'vocabulary':
        return 'text-warning';
      case 'speaking':
        return 'text-secondary';
      case 'listening':
        return 'text-success';
      case 'writing':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Lessons</h1>
        <p className="text-gray-600">
          Structured learning paths to improve your English skills step by step.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-4">
          <Button variant="default" className="btn-primary">All Lessons</Button>
          <Button variant="outline">Grammar</Button>
          <Button variant="outline">Vocabulary</Button>
          <Button variant="outline">Speaking</Button>
          <Button variant="outline">Listening</Button>
          <Button variant="outline">Writing</Button>
        </div>
      </div>

      {/* Current Lesson */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Continue Learning</h2>
        <Card className="bg-gradient-to-r from-primary to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold">Unit 4: Present Perfect Tense</h3>
                <p className="text-white/80">Grammar • Intermediate Level</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">75%</p>
                <p className="text-sm text-white/80">Complete</p>
              </div>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 mb-6">
              <div className="bg-white h-3 rounded-full" style={{ width: "75%" }}></div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-white/80">Lesson 3 of 4</p>
                <p className="text-white">Usage in Questions and Negatives</p>
              </div>
              <Button className="bg-white text-primary hover:bg-gray-50">
                Continue Lesson
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lessons Grid */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">All Lessons</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Sort by:</span>
            <select className="border border-gray-300 rounded-md px-3 py-1">
              <option>Progress</option>
              <option>Difficulty</option>
              <option>Category</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Completed Lesson Example */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center">
                    <i className="fas fa-book text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Simple Past Tense</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor('beginner')}`}>
                      Beginner
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                  <i className="fas fa-check text-white text-sm"></i>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Learn how to form and use simple past tense for completed actions.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <i className="fas fa-clock"></i>
                  <span>15 min</span>
                </div>
                <span className="text-sm font-medium text-success">Completed</span>
              </div>
            </CardContent>
          </Card>

          {/* Current Lesson */}
          <Card className="border-primary bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <i className="fas fa-book text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Present Perfect Tense</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor('intermediate')}`}>
                      Intermediate
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <i className="fas fa-play text-white text-sm"></i>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Master the present perfect tense for actions connecting past and present.
              </p>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Progress</span>
                  <span className="text-primary font-medium">75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <i className="fas fa-clock"></i>
                  <span>20 min</span>
                </div>
                <Button size="sm" className="btn-primary">Continue</Button>
              </div>
            </CardContent>
          </Card>

          {/* Future Lessons */}
          {[
            { title: "Past Perfect Tense", level: "intermediate", category: "grammar", duration: "18 min" },
            { title: "Business Vocabulary", level: "intermediate", category: "vocabulary", duration: "25 min" },
            { title: "Pronunciation: TH Sounds", level: "beginner", category: "speaking", duration: "12 min" },
            { title: "Listening: News Reports", level: "advanced", category: "listening", duration: "30 min" },
            { title: "Essay Writing Basics", level: "intermediate", category: "writing", duration: "35 min" },
            { title: "Conditional Sentences", level: "advanced", category: "grammar", duration: "22 min" }
          ].map((lesson, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center`}>
                      <i className={`${getCategoryIcon(lesson.category)} ${getCategoryColor(lesson.category)}`}></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor(lesson.level)}`}>
                        {lesson.level.charAt(0).toUpperCase() + lesson.level.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <i className="fas fa-lock text-gray-500 text-sm"></i>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Advanced lesson building on previous concepts and skills.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <i className="fas fa-clock"></i>
                    <span>{lesson.duration}</span>
                  </div>
                  <Button size="sm" variant="outline" disabled>
                    Locked
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Study Path */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recommended Study Path</h2>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                  <i className="fas fa-check text-white text-sm"></i>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">Complete Unit 4: Present Perfect</h4>
                  <p className="text-sm text-gray-600">Finish your current lesson to unlock the next unit</p>
                </div>
                <span className="text-sm text-success font-medium">75% Complete</span>
              </div>

              <div className="flex items-center space-x-4 p-4 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-bold text-sm">2</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">Unit 5: Past Perfect Tense</h4>
                  <p className="text-sm text-gray-600">Learn about actions completed before other past actions</p>
                </div>
                <span className="text-sm text-gray-500">Next up</span>
              </div>

              <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg opacity-50">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-bold text-sm">3</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">Unit 6: Future Perfect Tense</h4>
                  <p className="text-sm text-gray-600">Advanced tense for future completed actions</p>
                </div>
                <i className="fas fa-lock text-gray-400"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
