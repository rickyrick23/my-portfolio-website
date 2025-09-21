import Link from "next/link";
import { Award } from "lucide-react";

export default function CertificationsPage() {
    const certifications = [
        { 
            name: "CCNA: Introduction to Networks", 
            issuer: "Cisco", 
            year: 2024, 
            description: "Provides a foundational understanding of network fundamentals, architecture, and implementation." 
        },
        { 
            name: "Cloud Computing", 
            issuer: "NPTEL", 
            year: 2024, 
            description: "Covers core concepts of cloud architecture, essential services, and modern deployment models." 
        },
        { 
            name: "Postman API Fundamentals Student Expert", 
            issuer: "Postman", 
            year: 2024, 
            description: "Validates proficiency in API testing, documentation, and development using the Postman platform." 
        },
        { 
            name: "Python for Data Science", 
            issuer: "NPTEL", 
            year: 2024, 
            description: "Focuses on essential Python libraries and techniques for data analysis, manipulation, and visualization." 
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
                <section className="py-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500">
                        Certifications
                    </h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {certifications.map(cert => (
                            <div key={cert.name} className="bg-gray-900 p-6 rounded-lg border border-gray-800 flex items-start gap-4 transition-all hover:border-yellow-400 hover:scale-105">
                                <div className="bg-gray-800 p-3 rounded-full">
                                   <Award className="text-yellow-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-yellow-400">{cert.name}</h3>
                                    <p className="text-slate-400">{cert.issuer} - {cert.year}</p>
                                    <p className="text-slate-300 mt-2">{cert.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}