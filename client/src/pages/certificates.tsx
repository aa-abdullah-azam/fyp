import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { certificates, currentUser } from "../data/mockData";

interface CertificateRequirement {
  id: number;
  title: string;
  description: string;
  progress: number;
  total: number;
  isCompleted: boolean;
}

interface AvailableCertificate {
  id: number;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  requirements: CertificateRequirement[];
  skills: string[];
  isAvailable: boolean;
  progress: number;
}

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState<AvailableCertificate | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const availableCertificates: AvailableCertificate[] = [
    {
      id: 1,
      title: "English Grammar Fundamentals",
      description: "Master the essential grammar rules and structures of English language.",
      level: "beginner",
      duration: "6 weeks",
      progress: 100,
      isAvailable: true,
      skills: ["Tenses", "Sentence Structure", "Parts of Speech", "Punctuation"],
      requirements: [
        {
          id: 1,
          title: "Complete Grammar Lessons",
          description: "Finish all 20 grammar lessons",
          progress: 20,
          total: 20,
          isCompleted: true
        },
        {
          id: 2,
          title: "Pass Practice Tests",
          description: "Score 80% or higher on all practice tests",
          progress: 8,
          total: 8,
          isCompleted: true
        },
        {
          id: 3,
          title: "Final Assessment",
          description: "Complete the final certification exam",
          progress: 1,
          total: 1,
          isCompleted: true
        }
      ]
    },
    {
      id: 2,
      title: "Business English Professional",
      description: "Develop advanced communication skills for professional environments.",
      level: "advanced",
      duration: "8 weeks",
      progress: 45,
      isAvailable: true,
      skills: ["Business Writing", "Presentations", "Meetings", "Negotiations"],
      requirements: [
        {
          id: 1,
          title: "Business Vocabulary",
          description: "Learn 500+ business terms",
          progress: 425,
          total: 500,
          isCompleted: false
        },
        {
          id: 2,
          title: "Case Studies",
          description: "Complete 5 business case studies",
          progress: 2,
          total: 5,
          isCompleted: false
        },
        {
          id: 3,
          title: "Presentation Project",
          description: "Deliver a 15-minute business presentation",
          progress: 0,
          total: 1,
          isCompleted: false
        }
      ]
    },
    {
      id: 3,
      title: "IELTS Preparation Certificate",
      description: "Comprehensive preparation for the IELTS Academic exam.",
      level: "intermediate",
      duration: "12 weeks",
      progress: 15,
      isAvailable: true,
      skills: ["Listening", "Reading", "Writing", "Speaking"],
      requirements: [
        {
          id: 1,
          title: "Practice Tests",
          description: "Complete 10 full IELTS practice tests",
          progress: 1,
          total: 10,
          isCompleted: false
        },
        {
          id: 2,
          title: "Writing Tasks",
          description: "Submit 20 writing task responses",
          progress: 3,
          total: 20,
          isCompleted: false
        },
        {
          id: 3,
          title: "Speaking Sessions",
          description: "Complete 8 mock speaking interviews",
          progress: 1,
          total: 8,
          isCompleted: false
        }
      ]
    },
    {
      id: 4,
      title: "English Conversation Mastery",
      description: "Build confidence and fluency in everyday English conversations.",
      level: "intermediate",
      duration: "10 weeks",
      progress: 0,
      isAvailable: false,
      skills: ["Pronunciation", "Fluency", "Listening", "Cultural Awareness"],
      requirements: [
        {
          id: 1,
          title: "Complete Beginner Certificate",
          description: "Earn the Grammar Fundamentals certificate first",
          progress: 1,
          total: 1,
          isCompleted: true
        },
        {
          id: 2,
          title: "Speaking Hours",
          description: "Complete 20 hours of speaking practice",
          progress: 0,
          total: 20,
          isCompleted: false
        }
      ]
    }
  ];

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

  const getProgressColor = (progress: number) => {
    if (progress === 100) return 'bg-success';
    if (progress >= 75) return 'bg-warning';
    if (progress >= 50) return 'bg-secondary';
    return 'bg-primary';
  };

  const earnedCertificatesCount = certificates.length;
  const inProgressCount = availableCertificates.filter(cert => cert.progress > 0 && cert.progress < 100).length;
  const availableCount = availableCertificates.filter(cert => cert.isAvailable && cert.progress === 0).length;

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Certificates & Achievements</h1>
        <p className="text-gray-600">
          Track your progress and earn certificates to showcase your English language skills.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Earned</p>
                <p className="text-2xl font-bold text-success">{earnedCertificatesCount}</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-certificate text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">In Progress</p>
                <p className="text-2xl font-bold text-warning">{inProgressCount}</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-hourglass-half text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Available</p>
                <p className="text-2xl font-bold text-primary">{availableCount}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-plus-circle text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Points</p>
                <p className="text-2xl font-bold text-secondary">{currentUser.points.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-trophy text-secondary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Earned Certificates */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Earned Certificates</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {certificates.length > 0 ? (
            certificates.map((cert) => (
              <Card key={cert.id} className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-warning rounded-full flex items-center justify-center">
                      <i className="fas fa-certificate text-white text-xl"></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{cert.course}</h3>
                      <p className="text-sm text-gray-600">Completed: {cert.issuedAt}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-1">
                          <i className="fas fa-star text-yellow-500"></i>
                          <span className="text-sm font-medium">Score: {cert.score}%</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <i className="fas fa-check-circle text-success"></i>
                          <span className="text-sm text-success">Verified</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-2">
                      <Button variant="outline" size="sm" className="border-warning text-warning hover:bg-warning/5">
                        <i className="fas fa-download mr-2"></i>Download
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setShowPreview(true)}>
                        <i className="fas fa-eye mr-2"></i>Preview
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-2 text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-certificate text-gray-400 text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No certificates earned yet</h3>
              <p className="text-gray-600">Complete courses and assessments to earn your first certificate!</p>
            </div>
          )}
        </div>
      </div>

      {/* Available Certificates */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Certificates</h2>
        <div className="grid gap-6">
          {availableCertificates.map((cert) => (
            <Card key={cert.id} className={`card-hover ${!cert.isAvailable ? 'opacity-60' : ''}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">{cert.title}</h3>
                      <Badge className={getLevelColor(cert.level)}>
                        {cert.level.charAt(0).toUpperCase() + cert.level.slice(1)}
                      </Badge>
                      {cert.progress === 100 && (
                        <Badge className="bg-success text-white">
                          <i className="fas fa-check mr-1"></i>Completed
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-gray-700 mb-4">{cert.description}</p>
                    
                    <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                      <span className="flex items-center space-x-1">
                        <i className="fas fa-clock"></i>
                        <span>{cert.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <i className="fas fa-list"></i>
                        <span>{cert.requirements.length} requirements</span>
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{cert.progress}%</span>
                      </div>
                      <Progress value={cert.progress} className="h-2" />
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Skills You'll Learn:</h4>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-6 flex flex-col space-y-2">
                    <Button
                      onClick={() => setSelectedCertificate(cert)}
                      disabled={!cert.isAvailable}
                      className={cert.progress > 0 ? "btn-warning" : "btn-primary"}
                    >
                      {cert.progress === 100 ? (
                        <>
                          <i className="fas fa-download mr-2"></i>Get Certificate
                        </>
                      ) : cert.progress > 0 ? (
                        <>
                          <i className="fas fa-play mr-2"></i>Continue
                        </>
                      ) : cert.isAvailable ? (
                        <>
                          <i className="fas fa-rocket mr-2"></i>Start
                        </>
                      ) : (
                        <>
                          <i className="fas fa-lock mr-2"></i>Locked
                        </>
                      )}
                    </Button>
                    <Button variant="outline" size="sm">
                      <i className="fas fa-info mr-2"></i>Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Certificate Requirements Modal */}
      {selectedCertificate && (
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedCertificate.title}</h3>
                <p className="text-gray-600">Requirements and Progress</p>
              </div>
              <Button variant="outline" onClick={() => setSelectedCertificate(null)}>
                <i className="fas fa-times"></i>
              </Button>
            </div>

            <div className="space-y-4">
              {selectedCertificate.requirements.map((req) => (
                <div key={req.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{req.title}</h4>
                    {req.isCompleted ? (
                      <Badge className="bg-success text-white">
                        <i className="fas fa-check mr-1"></i>Completed
                      </Badge>
                    ) : (
                      <span className="text-sm text-gray-500">
                        {req.progress}/{req.total}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{req.description}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${req.isCompleted ? 'bg-success' : 'bg-primary'}`}
                      style={{ width: `${(req.progress / req.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex space-x-3">
              <Button className="btn-primary">
                <i className="fas fa-play mr-2"></i>Continue Learning
              </Button>
              <Button variant="outline">
                <i className="fas fa-bookmark mr-2"></i>Save for Later
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Certificate Preview Modal */}
      {showPreview && (
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Certificate Preview</h3>
              <Button variant="outline" onClick={() => setShowPreview(false)}>
                <i className="fas fa-times"></i>
              </Button>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gradient-to-br from-blue-50 to-purple-50">
              <img
                src="https://images.unsplash.com/photo-1435527173128-983b87201f4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
                alt="Certificate template"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              
              <div className="space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-certificate text-primary text-2xl"></i>
                </div>
                <h4 className="text-2xl font-bold text-primary">Certificate of Completion</h4>
                <p className="text-gray-600">This is to certify that</p>
                <p className="text-xl font-semibold text-gray-900">{currentUser.username}</p>
                <p className="text-gray-600">has successfully completed</p>
                <p className="text-xl font-semibold text-gray-900">Grammar Fundamentals Course</p>
                <div className="flex items-center justify-center space-x-8 mt-6 text-sm text-gray-500">
                  <div className="text-center">
                    <p className="font-medium">Issue Date</p>
                    <p>March 15, 2024</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium">Certificate ID</p>
                    <p>ENG-GF-2024-001</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium">Score</p>
                    <p>92%</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center space-x-3">
              <Button className="btn-primary">
                <i className="fas fa-download mr-2"></i>Download PDF
              </Button>
              <Button variant="outline">
                <i className="fas fa-share mr-2"></i>Share
              </Button>
              <Button variant="outline">
                <i className="fas fa-shield-alt mr-2"></i>Verify
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Certificate Benefits */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Earn Certificates?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-briefcase text-blue-600"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Career Advancement</h3>
              <p className="text-sm text-gray-600">
                Showcase your English skills to employers and advance your career opportunities.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-graduation-cap text-green-600"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Academic Recognition</h3>
              <p className="text-sm text-gray-600">
                Gain formal recognition of your English language proficiency for academic purposes.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-medal text-purple-600"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Personal Achievement</h3>
              <p className="text-sm text-gray-600">
                Track your progress and celebrate your language learning milestones.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
