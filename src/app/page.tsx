'use client';

import { Zap } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import Link from 'next/link';

export default function Home() {
  const skills = ['Python', 'Java', 'React.js', 'Next.js', 'Node.js', 'AWS', 'Docker', 'SQL', 'System Design', 'API Integration', 'Cloud Computing', 'Data Analytics', 'OOP', 'DSA'];

  return (
    <main className="bg-black text-slate-200 font-sans">
      <header className="fixed top-0 left-0 w-full bg-black bg-opacity-80 backdrop-blur-sm z-50">
        <div className="max-w-5xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-yellow-400">Rohit M.</Link>
          <nav className="hidden md:flex space-x-6 text-lg">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
            <Link href="/experience" className="hover:text-yellow-400 transition-colors">Experience</Link>
            <Link href="/projects" className="hover:text-yellow-400 transition-colors">Projects</Link>
            <Link href="/certifications" className="hover:text-yellow-400 transition-colors">Certifications</Link>
            <a href="mailto:rohitmukherjee696@gmail.com" className="hover:text-yellow-400 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-8 pt-32">
        {/* --- HERO SECTION --- */}
        <section className="text-center py-20">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
              Hello, I'm Rohit
            </span>
            <br />
            <TypeAnimation
              sequence={[
                'An AI Developer', 1000,
                'A Full-Stack Engineer', 1000,
                'A Problem Solver', 1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-slate-300"
            />
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            I build intelligent, scalable applications that solve real-world problems.
          </p>
        </section>

        {/* --- ABOUT ME SECTION --- */}
        <section className="mb-20 text-center">
          <h2 className="text-4xl font-bold mb-6 text-yellow-400">About Me</h2>
          <p className="text-slate-300 leading-relaxed text-lg max-w-3xl mx-auto">
            I am a Computer Science student with a strong foundation in data structures, algorithms, and system design. My experience includes developing scalable applications, cloud deployment, and creating real-time solutions. I'm passionate about solving complex problems, writing clean, efficient code, and contributing to impactful projects in fast-paced environments.
          </p>
        </section>

        {/* --- SKILLS SECTION --- */}
        <section className="mb-20 text-center">
          <h2 className="text-4xl font-bold mb-8 text-yellow-400">Core Skills</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {skills.map(skill => (
              <div key={skill} className="bg-gray-900 border border-gray-800 rounded-lg px-6 py-3 flex items-center gap-3 transition-all hover:border-yellow-400 hover:-translate-y-1">
                <Zap className="text-yellow-400" size={20} />
                <span className="font-semibold text-lg">{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* --- CALL TO ACTION SECTION --- */}
        <section className="text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Dive Deeper?</h2>
            <p className="text-slate-400 mb-8 text-lg">
                Explore my professional experience, browse my projects, or check out my certifications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <Link href="/experience" className="inline-block bg-gray-800 text-yellow-400 font-bold text-lg px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors">
                    View Experience
                </Link>
                <Link href="/projects" className="inline-block bg-yellow-400 text-black font-bold text-lg px-8 py-3 rounded-lg hover:bg-yellow-500 transition-colors">
                    View My Work
                </Link>
            </div>
        </section>

      </div>
    </main>
  );
}