import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { Lesson } from '../App';
import { ResourcesSection } from './ResourcesSection';

type LessonContentProps = {
  lesson: Lesson;
  moduleId: string;
  onComplete: (moduleId: string, lessonId: string, score: number) => void;
  onBack: () => void;
  isCompleted: boolean;
};

export function LessonContent({
  lesson,
  moduleId,
  onComplete,
  onBack,
  isCompleted: initialCompleted,
}: LessonContentProps) {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string | number }>({});
  const [showResults, setShowResults] = useState(false);
  const [isCompleted, setIsCompleted] = useState(initialCompleted);

  const handleAnswerSelect = (answer: string | number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentExercise]: answer,
    }));
  };

  const handleNext = () => {
    if (currentExercise < lesson.exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
    } else {
      setShowResults(true);
      calculateScore();
    }
  };

  const calculateScore = () => {
    let correct = 0;
    lesson.exercises.forEach((exercise, index) => {
      if (selectedAnswers[index] == exercise.correctAnswer) {
        correct++;
      }
    });
    const score = Math.round((correct / lesson.exercises.length) * 100);
    onComplete(moduleId, lesson.id, score);
    setIsCompleted(true);
  };

  const handleRetry = () => {
    setCurrentExercise(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const currentEx = lesson.exercises[currentExercise];
  const isAnswered = selectedAnswers[currentExercise] !== undefined;

  if (showResults) {
    let correct = 0;
    lesson.exercises.forEach((exercise, index) => {
      if (selectedAnswers[index] == exercise.correctAnswer) {
        correct++;
      }
    });
    const score = Math.round((correct / lesson.exercises.length) * 100);

    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 text-center">
            <div className="mb-6">
              {score >= 70 ? (
                <CheckCircle2 className="size-16 text-green-600 mx-auto mb-4" />
              ) : (
                <XCircle className="size-16 text-orange-600 mx-auto mb-4" />
              )}
              <h2 className="text-3xl text-blue-900 mb-2">Lesson Complete!</h2>
              <p className="text-gray-600">
                You scored {correct} out of {lesson.exercises.length} correct
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <div className="text-5xl mb-2">{score}%</div>
              <p className="text-gray-600">
                {score >= 90
                  ? 'Excellent work!'
                  : score >= 70
                  ? 'Good job!'
                  : 'Keep practicing!'}
              </p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={onBack} variant="outline">
                Back to Lessons
              </Button>
              {score < 100 && (
                <Button onClick={handleRetry} className="bg-blue-600 hover:bg-blue-700">
                  Try Again
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Button onClick={onBack} variant="ghost" className="mb-4">
          <ArrowLeft className="size-4 mr-2" />
          Back to Lessons
        </Button>

        <div className="mb-6">
          <h2 className="text-3xl text-blue-900 mb-2">{lesson.title}</h2>
          {isCompleted && (
            <div className="inline-flex items-center gap-2 bg-green-100 px-3 py-1 rounded-full">
              <CheckCircle2 className="size-4 text-green-600" />
              <span className="text-sm text-green-700">Completed</span>
            </div>
          )}
        </div>

        <Card className="p-8 mb-6">
          <div className="prose max-w-none mb-8">
            <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
          </div>
        </Card>

        <Card className="p-8">
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentExercise + 1} of {lesson.exercises.length}</span>
              <span>{Math.round(((currentExercise + 1) / lesson.exercises.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all"
                style={{ width: `${((currentExercise + 1) / lesson.exercises.length) * 100}%` }}
              />
            </div>
          </div>

          <h3 className="mb-4">{currentEx.question}</h3>

          <div className="space-y-3 mb-6">
            {currentEx.type === 'multiple-choice' && currentEx.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  selectedAnswers[currentExercise] === index
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                {option}
              </button>
            ))}
            
            {currentEx.type === 'true-false' && (
              <>
                <button
                  onClick={() => handleAnswerSelect('true')}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedAnswers[currentExercise] === 'true'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  True
                </button>
                <button
                  onClick={() => handleAnswerSelect('false')}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedAnswers[currentExercise] === 'false'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  False
                </button>
              </>
            )}
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleNext}
              disabled={!isAnswered}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {currentExercise < lesson.exercises.length - 1 ? 'Next Question' : 'Complete Lesson'}
            </Button>
          </div>
        </Card>

        <ResourcesSection resources={lesson.resources} />
      </div>
    </div>
  );
}