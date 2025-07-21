import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

interface VocabularyWord {
  id: number;
  word: string;
  pronunciation: string;
  definition: string;
  example: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  isLearned: boolean;
}

interface FlashCard {
  id: number;
  word: string;
  definition: string;
  example: string;
}

export default function Vocabulary() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [currentFlashcard, setCurrentFlashcard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const vocabularyWords: VocabularyWord[] = [
    {
      id: 1,
      word: "Ambitious",
      pronunciation: "/æmˈbɪʃəs/",
      definition: "Having a strong desire for success or achievement",
      example: "She is an ambitious student who wants to become a doctor.",
      difficulty: "intermediate",
      category: "personality",
      isLearned: true
    },
    {
      id: 2,
      word: "Collaborate",
      pronunciation: "/kəˈlæbəreɪt/",
      definition: "Work jointly on an activity or project",
      example: "The teams will collaborate to complete the assignment.",
      difficulty: "intermediate",
      category: "business",
      isLearned: false
    },
    {
      id: 3,
      word: "Innovative",
      pronunciation: "/ˈɪnəveɪtɪv/",
      definition: "Featuring new methods; advanced and original",
      example: "The company is known for its innovative products.",
      difficulty: "advanced",
      category: "business",
      isLearned: false
    },
    {
      id: 4,
      word: "Perseverance",
      pronunciation: "/ˌpɜːrsəˈvɪrəns/",
      definition: "Persistence in doing something despite difficulty",
      example: "Success requires perseverance and hard work.",
      difficulty: "advanced",
      category: "character",
      isLearned: true
    }
  ];

  const flashcards: FlashCard[] = [
    {
      id: 1,
      word: "Collaborate",
      definition: "Work jointly on an activity or project",
      example: "The teams will collaborate to complete the assignment."
    },
    {
      id: 2,
      word: "Innovative",
      definition: "Featuring new methods; advanced and original",
      example: "The company is known for its innovative products."
    }
  ];

  const categories = [
    { id: "all", name: "All Words", count: vocabularyWords.length },
    { id: "business", name: "Business", count: 2 },
    { id: "personality", name: "Personality", count: 1 },
    { id: "character", name: "Character", count: 1 }
  ];

  const filteredWords = vocabularyWords.filter(word => {
    const matchesCategory = selectedCategory === "all" || word.category === selectedCategory;
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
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

  const handleNextFlashcard = () => {
    if (currentFlashcard < flashcards.length - 1) {
      setCurrentFlashcard(currentFlashcard + 1);
      setShowAnswer(false);
    }
  };

  const handlePrevFlashcard = () => {
    if (currentFlashcard > 0) {
      setCurrentFlashcard(currentFlashcard - 1);
      setShowAnswer(false);
    }
  };

  const learnedWords = vocabularyWords.filter(word => word.isLearned).length;
  const totalWords = vocabularyWords.length;
  const progressPercentage = (learnedWords / totalWords) * 100;

  if (showFlashcards) {
    const currentCard = flashcards[currentFlashcard];
    
    return (
      <section className="p-6 pb-20 lg:pb-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-between mb-4">
              <Button 
                variant="outline" 
                onClick={() => setShowFlashcards(false)}
              >
                <i className="fas fa-arrow-left mr-2"></i>Back to Vocabulary
              </Button>
              <span className="text-sm text-gray-500">
                {currentFlashcard + 1} of {flashcards.length}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Flashcard Practice</h1>
            <Progress value={((currentFlashcard + 1) / flashcards.length) * 100} className="max-w-md mx-auto" />
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="text-center min-h-64 flex flex-col justify-center">
                {!showAnswer ? (
                  <div className="space-y-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <i className="fas fa-language text-primary text-2xl"></i>
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900 mb-4">{currentCard.word}</h2>
                      <p className="text-gray-600">What does this word mean?</p>
                    </div>
                    <Button className="btn-primary" onClick={() => setShowAnswer(true)}>
                      Show Definition
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                      <i className="fas fa-check text-success text-2xl"></i>
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900 mb-4">{currentCard.word}</h2>
                      <p className="text-xl text-gray-700 mb-4">{currentCard.definition}</p>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">Example:</p>
                        <p className="text-gray-800 italic">"{currentCard.example}"</p>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={() => setShowAnswer(false)}>
                        Hide Answer
                      </Button>
                      <Button className="btn-success">I Know This</Button>
                      <Button className="btn-warning">Need Practice</Button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handlePrevFlashcard}
                  disabled={currentFlashcard === 0}
                >
                  <i className="fas fa-arrow-left mr-2"></i>Previous
                </Button>
                <Button
                  onClick={handleNextFlashcard}
                  disabled={currentFlashcard === flashcards.length - 1}
                  className="btn-primary"
                >
                  Next<i className="fas fa-arrow-right ml-2"></i>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="p-6 pb-20 lg:pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Vocabulary Builder</h1>
        <p className="text-gray-600">
          Expand your English vocabulary with interactive word lists and practice exercises.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Words Learned</p>
                <p className="text-2xl font-bold text-success">{learnedWords}</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-check-circle text-success text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Words</p>
                <p className="text-2xl font-bold text-primary">{totalWords}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-language text-primary text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Progress</p>
                <p className="text-2xl font-bold text-warning">{Math.round(progressPercentage)}%</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-chart-pie text-warning text-xl"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Practice Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="card-hover cursor-pointer" onClick={() => setShowFlashcards(true)}>
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-clone text-primary text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Flashcards</h3>
            <p className="text-sm text-gray-600 mb-4">Practice with interactive flashcards</p>
            <Button className="btn-primary w-full">Start Practice</Button>
          </CardContent>
        </Card>

        <Card className="card-hover cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-gamepad text-secondary text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Word Games</h3>
            <p className="text-sm text-gray-600 mb-4">Fun games to reinforce learning</p>
            <Button className="btn-secondary w-full">Play Games</Button>
          </CardContent>
        </Card>

        <Card className="card-hover cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-spell-check text-success text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quiz Mode</h3>
            <p className="text-sm text-gray-600 mb-4">Test your vocabulary knowledge</p>
            <Button className="btn-success w-full">Take Quiz</Button>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search vocabulary words..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? "btn-primary" : ""}
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Vocabulary List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">
            Vocabulary Words ({filteredWords.length})
          </h2>
        </div>

        <div className="grid gap-4">
          {filteredWords.map((word) => (
            <Card key={word.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{word.word}</h3>
                      <span className="text-sm text-gray-500">{word.pronunciation}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(word.difficulty)}`}>
                        {word.difficulty}
                      </span>
                      <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                        {word.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 mb-3">{word.definition}</p>
                    
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <p className="text-sm text-gray-600 mb-1">Example:</p>
                      <p className="text-gray-800 italic">"{word.example}"</p>
                    </div>

                    <div className="flex items-center space-x-4">
                      <Button size="sm" variant="outline">
                        <i className="fas fa-volume-up mr-2"></i>Listen
                      </Button>
                      <Button size="sm" variant="outline">
                        <i className="fas fa-plus mr-2"></i>Add to Review
                      </Button>
                      {word.isLearned && (
                        <span className="flex items-center text-sm text-success">
                          <i className="fas fa-check-circle mr-1"></i>Learned
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="ml-4">
                    <Button
                      variant={word.isLearned ? "default" : "outline"}
                      size="sm"
                      className={word.isLearned ? "btn-success" : ""}
                    >
                      {word.isLearned ? (
                        <>
                          <i className="fas fa-check mr-2"></i>Learned
                        </>
                      ) : (
                        "Mark as Learned"
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {filteredWords.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-search text-gray-400 text-2xl"></i>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No words found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or category filter.
          </p>
        </div>
      )}
    </section>
  );
}
