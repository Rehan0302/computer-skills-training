import { Youtube, Globe, Smartphone, Gamepad2, ExternalLink } from 'lucide-react';
import { Lesson } from '../App';

type ResourcesSectionProps = {
  resources?: Lesson['resources'];
};

export function ResourcesSection({ resources }: ResourcesSectionProps) {
  if (!resources || (!resources.videos && !resources.apps && !resources.websites && !resources.practiceTools)) {
    return null;
  }

  return (
    <div className="mt-8 space-y-6">
      <div className="border-t-2 border-blue-200 pt-6">
        <h3 className="flex items-center gap-2 mb-4">
          <span className="text-2xl">📚</span>
          <span>Learning Resources</span>
        </h3>
        <p className="text-gray-600 mb-6">
          Explore these curated resources to enhance your learning experience!
        </p>
      </div>

      {/* Video Tutorials */}
      {resources.videos && resources.videos.length > 0 && (
        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-red-500 p-2 rounded-lg">
              <Youtube className="text-white" size={24} />
            </div>
            <h4 className="text-xl">Video Tutorials</h4>
          </div>
          <div className="space-y-3">
            {resources.videos.map((video, index) => (
              <a
                key={index}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow border border-red-100 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Youtube className="text-red-600" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="group-hover:text-red-600 transition-colors flex items-center gap-2">
                    {video.title}
                    <ExternalLink size={14} className="flex-shrink-0" />
                  </p>
                  {video.duration && (
                    <p className="text-sm text-gray-500 mt-1">Duration: {video.duration}</p>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Apps & Software */}
      {resources.apps && resources.apps.length > 0 && (
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border-2 border-purple-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-500 p-2 rounded-lg">
              <Smartphone className="text-white" size={24} />
            </div>
            <h4 className="text-xl">Recommended Apps & Software</h4>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {resources.apps.map((app, index) => (
              <div
                key={index}
                className="p-4 bg-white rounded-lg border border-purple-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1">
                    <p className="font-medium text-purple-900">{app.name}</p>
                    <p className="text-sm text-purple-600 mt-1">
                      Platform: {app.platform}
                    </p>
                  </div>
                  {app.url && (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 text-purple-600 hover:text-purple-800"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                <p className="text-sm text-gray-600">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Websites & References */}
      {resources.websites && resources.websites.length > 0 && (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-500 p-2 rounded-lg">
              <Globe className="text-white" size={24} />
            </div>
            <h4 className="text-xl">Helpful Websites</h4>
          </div>
          <div className="space-y-3">
            {resources.websites.map((website, index) => (
              <a
                key={index}
                href={website.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow border border-green-100 group"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Globe className="text-green-600" size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-medium group-hover:text-green-600 transition-colors flex items-center gap-2">
                    {website.name}
                    <ExternalLink size={14} />
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{website.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Practice Tools */}
      {resources.practiceTools && resources.practiceTools.length > 0 && (
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border-2 border-orange-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Gamepad2 className="text-white" size={24} />
            </div>
            <h4 className="text-xl">Interactive Practice Tools</h4>
          </div>
          <div className="space-y-3">
            {resources.practiceTools.map((tool, index) => (
              <a
                key={index}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow border border-orange-100 group"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Gamepad2 className="text-orange-600" size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-medium group-hover:text-orange-600 transition-colors flex items-center gap-2">
                    {tool.name}
                    <ExternalLink size={14} />
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{tool.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
