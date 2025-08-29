import React from 'react';
import { Code, Cpu, Globe, Users } from 'lucide-react';

const About = () => {
  const skills = [
    {
      icon: <Code size={32} />,
      title: 'Full-Stack Development',
      description: 'Building modern web applications with React, Node.js, and cloud technologies'
    },
    {
      icon: <Cpu size={32} />,
      title: 'AI & Machine Learning',
      description: 'Exploring the frontiers of artificial intelligence and its practical applications'
    },
    {
      icon: <Globe size={32} />,
      title: 'Web Technologies',
      description: 'Staying current with the latest web standards, frameworks, and best practices'
    },
    {
      icon: <Users size={32} />,
      title: 'Tech Leadership',
      description: 'Leading teams and mentoring developers to build exceptional software products'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                About Me
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                I'm a passionate software engineer with over 8 years of experience building 
                scalable web applications and leading engineering teams. My journey in tech 
                has taken me through various domains, from fintech to healthcare, always 
                with a focus on creating meaningful solutions.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                When I'm not coding, you'll find me exploring the latest in AI research, 
                contributing to open source projects, or sharing my knowledge through 
                writing and mentoring. I believe in the power of technology to solve 
                real-world problems and make a positive impact.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-slate-900">100+</div>
                <div className="text-slate-600">Blog Posts</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">50k+</div>
                <div className="text-slate-600">Monthly Readers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">8+</div>
                <div className="text-slate-600">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">25+</div>
                <div className="text-slate-600">Projects Completed</div>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="text-blue-600 mb-4">
                  {skill.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {skill.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;