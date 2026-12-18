import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { ArrowLeft, Award, BookOpen, Trophy, Target } from 'lucide-react';
import { UserProgress } from '../App';
import { modules } from '../data/modules';

type ProgressDashboardProps = {
  userProgress: UserProgress;
  onBack: () => void;
};

export function ProgressDashboard({ userProgress, onBack }: ProgressDashboardProps) {
  const totalLessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  
  let completedLessons = 0;
  let totalScore = 0;
  let scoredLessons = 0;

  Object.entries(userProgress).forEach(([_, lessons]) => {
    Object.values(lessons).forEach((lesson) => {
      if (lesson.completed) {
        completedLessons++;
        if (lesson.score !== undefined) {
          totalScore += lesson.score;
          scoredLessons++;
        }
      }
    });
  });

  const overallProgress = (completedLessons / totalLessons) * 100;
  const averageScore = scoredLessons > 0 ? Math.round(totalScore / scoredLessons) : 0;

  const getAchievements = () => {
    const achievements = [];
    
    if (completedLessons >= 1) {
      achievements.push({ title: 'First Steps', description: 'Completed your first lesson', icon: '🌟' });
    }
    if (completedLessons >= 5) {
      achievements.push({ title: 'Getting Started', description: 'Completed 5 lessons', icon: '🎯' });
    }
    if (completedLessons >= 10) {
      achievements.push({ title: 'Dedicated Learner', description: 'Completed 10 lessons', icon: '🏆' });
    }
    if (averageScore >= 90) {
      achievements.push({ title: 'Top Performer', description: 'Maintained 90%+ average score', icon: '⭐' });
    }
    if (overallProgress === 100) {
      achievements.push({ title: 'Course Complete', description: 'Completed all lessons', icon: '🎓' });
    }

    return achievements;
  };

  const achievements = getAchievements();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <Button onClick={onBack} variant="ghost" className="mb-4">
          <ArrowLeft className="size-4 mr-2" />
          Back to Home
        </Button>

        <h2 className="text-3xl text-blue-900 mb-8">Your Progress</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <BookOpen className="size-6 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Lessons Completed</div>
                <div className="text-2xl">{completedLessons} / {totalLessons}</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <Target className="size-6 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Average Score</div>
                <div className="text-2xl">{averageScore}%</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Trophy className="size-6 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Achievements</div>
                <div className="text-2xl">{achievements.length}</div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6 mb-8">
          <h3 className="mb-4">Overall Progress</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Course Completion</span>
              <span className="text-blue-600">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
          </div>
        </Card>

        {achievements.length > 0 && (
          <div className="mb-8">
            <h3 className="mb-4 flex items-center gap-2">
              <Award className="size-5 text-yellow-600" />
              Achievements Unlocked
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <Card key={index} className="p-4 border-2 border-yellow-200 bg-yellow-50">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{achievement.icon}</div>
                    <div>
                      <h4 className="mb-1">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="mb-4">Module Progress</h3>
          <div className="space-y-4">
            {modules.map((module) => {
              const moduleProgress = userProgress[module.id] || {};
              const completedInModule = Object.values(moduleProgress).filter(
                (l) => l.completed
              ).length;
              const progressPercent = (completedInModule / module.lessons.length) * 100;

              return (
                <Card key={module.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="mb-1">{module.title}</h4>
                      <p className="text-sm text-gray-600">
                        {completedInModule} of {module.lessons.length} lessons completed
                      </p>
                    </div>
                    <span className="text-blue-600">{Math.round(progressPercent)}%</span>
                  </div>
                  <Progress value={progressPercent} className="h-2" />
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
