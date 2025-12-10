import { ArrowRight, Camera, Shield, Code } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen bg-gray-950">
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg')] bg-cover bg-center opacity-10"></div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="mb-6 inline-block">
            <Camera className="h-16 w-16 text-blue-400 mx-auto animate-pulse" />
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            Pranay Bhalerao
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-4 font-light">
            M.Sc Cybersecurity | Amity University, Bengaluru
          </p>
          <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Capturing moments through the lens while securing the digital world
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('portfolio')}
              className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>View My Work</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-transparent border-2 border-gray-600 hover:border-blue-600 text-white rounded-lg font-medium transition-all hover:bg-gray-900"
            >
              Get In Touch
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-950 to-transparent"></div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What I Do</h2>
            <p className="text-gray-400 text-lg">Combining creativity with security expertise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 hover:border-blue-600 transition-colors group">
              <div className="bg-blue-600/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
                <Shield className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Cybersecurity</h3>
              <p className="text-gray-400 leading-relaxed">
                Specializing in protecting digital assets and ensuring robust security measures for modern applications.
              </p>
            </div>

            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 hover:border-blue-600 transition-colors group">
              <div className="bg-blue-600/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
                <Camera className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Photography</h3>
              <p className="text-gray-400 leading-relaxed">
                Capturing compelling visual stories with a keen eye for composition and lighting.
              </p>
            </div>

            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 hover:border-blue-600 transition-colors group">
              <div className="bg-blue-600/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
                <Code className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Development</h3>
              <p className="text-gray-400 leading-relaxed">
                Building secure and scalable applications with modern technologies and best practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
