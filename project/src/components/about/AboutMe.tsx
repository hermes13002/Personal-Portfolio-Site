import React from 'react';
import { MapPin, Briefcase, GraduationCap, Award, Mail } from 'lucide-react';
import { experiences } from '../../data/experience';

const AboutMe: React.FC = () => {
  return (
    <section className="py-16 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Profile Column */}
          <div className="md:col-span-2">
            <div className="bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 hover:shadow-violet-900/20">
              <div className="relative mx-auto w-48 h-48 mb-6 overflow-hidden rounded-xl bg-gray-900 flex items-center justify-center p-4">
                <img
                  src="/exc-logo.png"
                  alt="Ayoigbala Soares"
                  className="w-full h-full object-contain"
                />
              </div>
              
              <h2 className="text-2xl font-bold text-white text-center mb-2">Ayoigbala Soares</h2>
              <p className="text-violet-400 text-center mb-6">AI/ML & Mobile Software Engineer</p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin size={20} className="text-gray-400 mr-3 shrink-0" />
                  <div>
                    <p className="text-gray-300">Location</p>
                    <p className="text-gray-400 text-sm">Lagos State, Nigeria</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Briefcase size={20} className="text-gray-400 mr-3 shrink-0" />
                  <div>
                    <p className="text-gray-300">Focus</p>
                    <p className="text-gray-400 text-sm">AI/ML, Backend APIs & Flutter</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <GraduationCap size={20} className="text-gray-400 mr-3 shrink-0" />
                  <div>
                    <p className="text-gray-300">Education</p>
                    <p className="text-gray-400 text-sm">B.Sc, Electronics & Computer Engineering (LASU)</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Mail size={20} className="text-gray-400 mr-3 shrink-0" />
                  <div>
                    <p className="text-gray-300">Email</p>
                    <p className="text-gray-400 text-sm">soaresayoigbala@gmail.com</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <a
                  href="/contact"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
                    e.preventDefault();
                    window.history.pushState({}, '', '/contact');
                    window.dispatchEvent(new PopStateEvent('popstate'));
                  }}
                  className="block w-full py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg transition-colors text-center"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
          
          {/* About Content Column */}
          <div className="md:col-span-3">
            <h2 className="text-3xl font-bold text-white mb-6">
              About Me
            </h2>
            
            <div className="space-y-6 text-gray-300">
              <p>
                Hello! I'm Ayoigbala Soares, an adaptable Software Engineer with a strong foundation in Electronic and Computer Engineering, specializing in AI/ML systems, Python automation, backend API development, and cross-platform Flutter applications.
              </p>
              
              <p>
                I build production software spanning conversational LLM pipelines, agentic AI systems, on-device TensorFlow Lite computer vision models, and offline-first mobile ecosystems deployed to the Google Play Store.
              </p>
              
              <p>
                Across my engineering work, I focus on clean architecture, real-time data processing, reliable APIs (FastAPI, Django, Flask, Dart Shelf), and practical solutions that deliver measurable impact.
              </p>
            </div>
            
            <h3 className="text-2xl font-bold text-white mt-12 mb-6">
              Experience
            </h3>
            
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 hover:shadow-violet-900/20"
                >
                  <div className="flex items-start">
                    <div className="p-3 bg-gray-700 rounded-lg mr-4 shrink-0">
                      <Briefcase size={24} className="text-violet-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{exp.role}</h4>
                      <p className="text-violet-400 mb-2">
                        {exp.company} | {exp.period}
                      </p>
                      <p className="text-gray-400">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <h3 className="text-2xl font-bold text-white mt-12 mb-6">
              Education & Publications
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 hover:shadow-violet-900/20">
                <div className="flex items-start">
                  <div className="p-3 bg-gray-700 rounded-lg mr-4 shrink-0">
                    <GraduationCap size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">B.Sc, Electronics & Computer Engineering</h4>
                    <p className="text-blue-400 mb-2">Lagos State University | June 2021 - October 2025</p>
                    <p className="text-gray-400">
                      Second Class Upper Honours.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 hover:shadow-violet-900/20">
                <div className="flex items-start">
                  <div className="p-3 bg-gray-700 rounded-lg mr-4 shrink-0">
                    <Award size={24} className="text-yellow-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">SPE NAICE Conference Publication</h4>
                    <p className="text-yellow-400 mb-2">August 2025</p>
                    <p className="text-gray-400">
                      Using Convolutional Neural Network for the Detection of Offshore and Onshore Oil Spills (on-device TFLite & Flutter).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;