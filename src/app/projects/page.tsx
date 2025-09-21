'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

// Define a type for our Project Card's properties
type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  link: string;
};

export default function ProjectsPage() {
  // This is the triple-checked, clean 'projects' array.
  const projects = [
      {
        title: "Energy Forecasting Model",
        description: "A scalable forecasting system deployed on the cloud, improving accuracy and enabling real-time energy monitoring.",
        tags: ["Python", "Neural Network", "Cloud Deployment"],
        link: "https://github.com/rickyrick23"
      },
      {
        title: "YouTube Transcript Summarization",
        description: "An NLP-based application with an end-to-end pipeline for maintainable, real-time performance.",
        tags: ["Python", "LangChain", "Streamlit", "NLTK"],
        link: "https://github.com/rickyrick23/Multimodal-Summarization--Youtube-"
      },
      {
        title: "AI-Powered Body Composition Analysis",
        description: "A predictive health monitoring application that analyzes body metrics and provides actionable insights.",
        tags: ["Python", "Tensorflow", "LSTM"],
        link: "https://github.com/rickyrick23/Health-Model"
      },
      {
        title: "CulturVista",
        description: "A web app providing cultural insights and travel information for various destinations using the PaLM API.",
        tags: ["Palm API", "Web App", "Travel"],
        link: "https://github.com/rickyrick23/CulturVista"
      },
      {
        title: "Vehicle Lane Detection",
        description: "Advanced computer vision system to detect lane lines in real-time from video feeds using OpenCV.",
        tags: ["OpenCV", "Computer Vision", "Python"],
        link: "https://github.com/rickyrick23/Vehicle-Lane-Detection"
      },
      {
        title: "Telco Churn Project",
        description: "Data analysis and machine learning model to predict customer churn for a telecommunications company.",
        tags: ["Machine Learning", "Data Analysis", "Python"],
        link: "https://github.com/rickyrick23/Telco-Churn-Project"
      }
  ];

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
            <motion.section 
                className="py-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500">
                My Projects
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map(project => (
                  <ProjectCard 
                    key={project.title}
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                    link={project.link}
                  />
                ))}
              </div>
            </motion.section>
        </div>
    </main>
  );
}

// Reusable Project Card Component
const ProjectCard = ({ title, description, tags, link }: ProjectCardProps) => (
  <motion.div 
    className="bg-gray-900 p-6 rounded-lg border border-gray-800 flex flex-col hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <h3 className="text-2xl font-semibold mb-2 text-yellow-400">{title}</h3>
    <p className="text-slate-300 flex-grow mb-4">{description}</p>
    <div className="flex flex-wrap gap-2 mb-4">
      {tags.map((tag: string) => (
        <span key={tag} className="text-xs bg-gray-700 text-yellow-300 px-2 py-1 rounded-full">{tag}</span>
      ))}
    </div>
    <a href={link} target="_blank" rel="noopener noreferrer" className="font-bold text-yellow-500 hover:underline mt-auto">
        View on GitHub &rarr;
    </a>
  </motion.div>
);