import Link from "next/link";

export default function ExperiencePage() {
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
                        Professional Experience
                    </h1>
                    <div className="space-y-12">
                        {/* Winniio AB Internship */}
                        <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 transition-all hover:border-yellow-400">
                            <div className="flex flex-col md:flex-row justify-between md:items-start mb-2">
                                <div>
                                    <h3 className="text-2xl font-semibold text-yellow-400">AI Intern (Life Atlas Assistant Project)</h3>
                                    <p className="text-lg text-slate-400">Winniio AB</p>
                                </div>
                                <span className="text-slate-500 mt-2 md:mt-0">May 2025 – July 2025</span>
                            </div>
                            <ul className="list-disc list-inside text-slate-300 space-y-2 mt-4 text-lg">
                                <li>Designed and implemented an optimized data retrieval system, improving search accuracy and reducing response time.</li>
                                <li>Built a HIPAA-compliant healthcare portal with a secure GPT-based chatbot to streamline patient interactions.</li>
                                <li>Debugged and optimized retrieval workflows, ensuring reliability and scalability of the healthcare system.</li>
                            </ul>
                        </div>
                        {/* Colourkicks.com Internship */}
                        <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 transition-all hover:border-yellow-400">
                            <div className="flex flex-col md:flex-row justify-between md:items-start mb-2">
                                <div>
                                    <h3 className="text-2xl font-semibold text-yellow-400">Web Developer Intern</h3>
                                    <p className="text-lg text-slate-400">Colourkicks.com</p>
                                </div>
                                <span className="text-slate-500 mt-2 md:mt-0">May 2025 – August 2025</span>
                            </div>
                            <ul className="list-disc list-inside text-slate-300 space-y-2 mt-4 text-lg">
                                <li>Migrated and optimized an e-commerce platform on Shopify, improving site performance and shopping experience.</li>
                                <li>Enhanced UI components (team showcase, About section) for better user engagement and brand trust.</li>
                                <li>Created SEO-optimized content, boosting traffic and conversions on the e-commerce site.</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}