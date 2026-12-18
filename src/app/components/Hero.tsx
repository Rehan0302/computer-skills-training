import { Button } from './ui/button';
import { Monitor, BookOpen, Award, TrendingUp, GraduationCap, LogOut } from 'lucide-react';

type HeroProps = {
  onGetStarted: () => void;
  onViewProgress: () => void;
  userEmail?: string;
  onLogout?: () => void;
};

export function Hero({ onGetStarted, onViewProgress, userEmail, onLogout }: HeroProps) {
  return (
    <div className="min-h-screen">
      {/* Header with Logo and Logout */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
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
            {userEmail && onLogout && (
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm text-gray-600">Signed in as</p>
                  <p className="text-sm">{userEmail}</p>
                </div>
                <Button
                  onClick={onLogout}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <LogOut className="size-4" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-4 rounded-full shadow-lg">
                <Monitor className="size-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl text-blue-900">Digital Skills for Everyone</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Bridge the digital gap. Learn essential computer skills at your own pace, 
              designed especially for students from all backgrounds.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={onGetStarted} size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-md hover:shadow-lg">
              Start Learning
            </Button>
            <Button onClick={onViewProgress} variant="outline" size="lg">
              View Progress
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <BookOpen className="size-10 text-blue-600 mb-4 mx-auto" />
              <h3 className="mb-2">Step-by-Step Lessons</h3>
              <p className="text-gray-600">
                Easy to follow tutorials designed for complete beginners
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <Award className="size-10 text-purple-600 mb-4 mx-auto" />
              <h3 className="mb-2">Track Your Progress</h3>
              <p className="text-gray-600">
                See how far you{"'"}ve come and celebrate your achievements
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <TrendingUp className="size-10 text-green-600 mb-4 mx-auto" />
              <h3 className="mb-2">Build Job Skills</h3>
              <p className="text-gray-600">
                Gain practical skills needed for education and employment
              </p>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200 shadow-sm">
            <p className="text-blue-900">
              <strong>Free and accessible for all.</strong> No prerequisites needed. 
              Start your journey to digital literacy today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}