import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { Module, Lesson } from '../App';
import { LessonContent } from './LessonContent';

type LessonViewProps = {
  module: Module;
  selectedLesson: Lesson | null;
  onLessonSelect: (lesson: Lesson) => void;
  onLessonComplete: (moduleId: string, lessonId: string, score: number) => void;
  userProgress: { [lessonId: string]: { completed: boolean; score?: number } };
  onBack: () => void;
};

export function LessonView({
  module,
  selectedLesson,
  onLessonSelect,
  onLessonComplete,
  userProgress,
  onBack,
}: LessonViewProps) {
  const [showLessonList, setShowLessonList] = useState(!selectedLesson);

  const handleLessonClick = (lesson: Lesson) => {
    onLessonSelect(lesson);
    setShowLessonList(false);
  };

  const handleBackToLessonList = () => {
    setShowLessonList(true);
  };

  const completedLessons = Object.values(userProgress).filter((l) => l.completed).length;
  const progressPercentage = (completedLessons / module.lessons.length) * 100;

  if (!showLessonList && selectedLesson) {
    return (
      <LessonContent
        lesson={selectedLesson}
        moduleId={module.id}
        onComplete={onLessonComplete}
        onBack={handleBackToLessonList}
        isCompleted={userProgress[selectedLesson.id]?.completed || false}
      />
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Button onClick={onBack} variant="ghost" className="mb-4">
          <ArrowLeft className="size-4 mr-2" />
          Back to Modules
        </Button>

        <div className="mb-8">
          <h2 className="text-3xl text-blue-900 mb-2">{module.title}</h2>
          <p className="text-gray-600 mb-4">{module.description}</p>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                {completedLessons} of {module.lessons.length} lessons completed
              </span>
              <span className="text-blue-600">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>

        <div className="space-y-4">
          {module.lessons.map((lesson, index) => {
            const isCompleted = userProgress[lesson.id]?.completed || false;
            const score = userProgress[lesson.id]?.score;

            return (
              <Card
                key={lesson.id}
                className="p-6 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-blue-200"
                onClick={() => handleLessonClick(lesson)}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="size-6 text-green-600" />
                    ) : (
                      <Circle className="size-6 text-gray-300" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="mb-1">
                          Lesson {index + 1}: {lesson.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {lesson.exercises.length} exercises
                        </p>
                      </div>
                      {isCompleted && score !== undefined && (
                        <div className="bg-green-100 px-3 py-1 rounded-full">
                          <span className="text-sm text-green-700">
                            Score: {score}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
