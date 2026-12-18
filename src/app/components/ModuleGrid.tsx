import { ArrowLeft, Mouse, Globe, Keyboard, FolderOpen, Lock, Mail, FileText, Presentation, Zap, Lightbulb, Wrench, Cloud, Paintbrush, GraduationCap } from 'lucide-react';
import { Module, UserProgress } from '../App';
import { modules } from '../data/modules';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

type ModuleGridProps = {
  onModuleSelect: (module: Module) => void;
  userProgress: UserProgress;
  onBack: () => void;
};

const iconMap: { [key: string]: any } = {
  Mouse,
  Globe,
  Keyboard,
  FolderOpen,
  Lock,
  Mail,
  FileText,
  Presentation,
  Zap,
  Lightbulb,
  Wrench,
  Cloud,
  Paintbrush,
};

export function ModuleGrid({ onModuleSelect, userProgress, onBack }: ModuleGridProps) {
  const calculateModuleProgress = (moduleId: string, totalLessons: number) => {
    if (!userProgress[moduleId]) return 0;
    const completedLessons = Object.values(userProgress[moduleId]).filter(
      (lesson) => lesson.completed
    ).length;
    return (completedLessons / totalLessons) * 100;
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
              <GraduationCap className="size-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TechBasics Pro
              </h1>
              <p className="text-xs text-gray-600">Empowering Digital Literacy</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button onClick={onBack} variant="ghost" className="mb-4">
            <ArrowLeft className="size-4 mr-2" />
            Back to Home
          </Button>
          <h2 className="text-3xl text-blue-900">Choose a Module</h2>
          <p className="text-gray-600 mt-2">
            Select a topic to start learning. Complete lessons to unlock achievements!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            const IconComponent = iconMap[module.icon];
            const progress = calculateModuleProgress(module.id, module.lessons.length);

            return (
              <Card
                key={module.id}
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-300"
                onClick={() => onModuleSelect(module)}
              >
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    {IconComponent && <IconComponent className="size-6 text-blue-600" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2">{module.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{module.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{module.lessons.length} lessons</span>
                        <span className="text-blue-600">{Math.round(progress)}% complete</span>
                      </div>
                      <Progress value={progress} className="h-2" />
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