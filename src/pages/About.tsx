import { GraduationCap, Award, Target } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-gray-950 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">About Me</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-blue-600/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Education</h2>
              </div>
              <div className="space-y-2">
                <p className="text-xl text-gray-300 font-semibold">M.Sc Cybersecurity</p>
                <p className="text-gray-400">Amity University, Bengaluru</p>
                <p className="text-sm text-gray-500">Specializing in information security, ethical hacking, and digital forensics</p>
              </div>
            </div>

            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-blue-600/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Target className="h-6 w-6 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Focus Areas</h2>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <span className="text-gray-400">Network Security & Penetration Testing</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <span className="text-gray-400">Application Security & Secure Development</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <span className="text-gray-400">Cryptography & Data Protection</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <span className="text-gray-400">Incident Response & Threat Analysis</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 h-full">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-blue-600/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Award className="h-6 w-6 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">My Journey</h2>
              </div>
              <div className="space-y-6 text-gray-400 leading-relaxed">
                <p>
                  As a cybersecurity professional and creative enthusiast, I bridge the gap between technical security expertise and visual storytelling. My journey in cybersecurity has equipped me with a unique perspective on protecting digital assets while maintaining an aesthetic appreciation for technology.
                </p>
                <p>
                  Currently pursuing my Master's degree in Cybersecurity at Amity University, Bengaluru, I'm passionate about staying ahead of emerging threats and contributing to a safer digital ecosystem. My academic journey has provided me with deep insights into various aspects of information security.
                </p>
                <p>
                  Beyond the technical realm, I explore photography as a creative outlet, finding parallels between capturing the perfect shot and identifying security vulnerabilities. Both require patience, attention to detail, and the ability to see what others might miss.
                </p>
                <p>
                  I'm constantly learning, experimenting with new technologies, and sharing my knowledge through blog posts and projects. My goal is to make cybersecurity more accessible and understandable while pursuing excellence in both technical and creative domains.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-8 rounded-xl border border-blue-600/20">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">Skills & Technologies</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['Python', 'Network Security', 'Penetration Testing', 'Linux', 'Cryptography', 'Cloud Security', 'Ethical Hacking', 'SIEM', 'Incident Response', 'Risk Assessment', 'Photography', 'Visual Design'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-gray-900 text-gray-300 rounded-lg border border-gray-800 hover:border-blue-600 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
