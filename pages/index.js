import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, ExternalLink, Moon, Sun, Menu, X, Code, Database, Globe } from 'lucide-react';
import Head from 'next/head';

export default function Portfolio() {
    const [darkMode, setDarkMode] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    // Dark mode toggle
    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        if (!darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    // Smooth scroll to section
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setMobileMenuOpen(false);
    };

    // Track active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'projects', 'contact'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const height = element.offsetHeight;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Sample projects data - customize these with your actual projects
    const projects = [
        {
            id: 1,
            title: "AI Interview Platform",
            description: "A comprehensive voice-enabled interview platform that leverages AI to conduct, analyze, and score interviews in real-time.",
            techStack: ["Next.js", "Typescript", "Firebase", "VAPI AI"],
            image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=250&fit=crop",
            github: "https://github.com/Mayeed-git/interview_Ai",
            live: "https://interview-ai-orcin-pi.vercel.app"
        },
        {
            id: 2,
            title: "Cloud Deployment Platform",
            description: "A powerful, scalable deployment platform, built with modern technologies for seamless project deployment and hosting.",
            techStack: ["Typescript", "Express.js", "AWS", "Redis"],
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop",
            github: "https://github.com/Mayeed-git/LaunchPad",
            live: "https://github.com/Mayeed-git/LaunchPad"
        },
        {
            id: 3,
            title: "Fantasy Premier League",
            description: "A responsive weather dashboard with location-based forecasts and interactive charts.",
            techStack: ["Springboot", "React", "PostgreSQL", "Java"],
            image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=250&fit=crop",
            github: "https://github.com/Mayeed-git/FantasyPrem",
            live: "https://your-weather-app.com"
        }
    ];

    // Skills data - customize with your skills
    const skills = [
        { category: "Frontend", items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"] },
        { category: "Backend", items: ["Springboot", "Node.js", "Python", "Express.js", "Django", "REST APIs"] },
        { category: "Database", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase"] },
        { category: "Tools & Other", items: ["Git", "Docker", "AWS", "Kubernetes", "CI/CD", "Linux"] }
    ];

    return (
        <>
            <Head>
                <title>Muhituzzaman Mayeed - Software Engineer Portfolio</title>
                <meta name="description" content="Portfolio of Muhituzzaman Mayeed, aspiring software engineer passionate about creating elegant solutions to complex problems." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <div className={`min-h-screen transition-colors duration-300 ${
                darkMode ? 'dark bg-charcoal text-white' : 'bg-white text-charcoal'
            }`}>
                {/* Sticky Navigation Header */}
                <header className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-all duration-300 ${
                    darkMode ? 'bg-charcoal/90 border-light-grey/30' : 'bg-white/90 border-light-grey'
                }`}>
                    <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">
                            {/* Logo/Name - Customize with your name */}
                            <div className="text-xl font-bold">
                                <span className="text-gradient-blue">MM</span>
                            </div>

                            {/* Desktop Navigation */}
                            <div className="hidden md:flex items-center space-x-2">
                                {[
                                    { id: 'home', label: 'Home' },
                                    { id: 'about', label: 'About' },
                                    { id: 'projects', label: 'Projects' },
                                    { id: 'contact', label: 'Contact' }
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                            activeSection === item.id
                                                ? darkMode
                                                    ? 'text-white'
                                                    : 'text-charcoal'
                                                : darkMode
                                                    ? 'text-light-grey/70 hover:text-white'
                                                    : 'text-gray-600 hover:text-charcoal'
                                        }`}
                                    >
                                        {item.label}
                                        {activeSection === item.id && (
                                            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-charcoal to-gray-800 rounded-full"></span>
                                        )}
                                    </button>
                                ))}
                            </div>

                            {/* Dark Mode Toggle & Mobile Menu */}
                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={toggleDarkMode}
                                    className={`p-2.5 rounded-xl transition-all duration-200 transform hover:scale-110 ${
                                        darkMode ? 'bg-charcoal/80 hover:bg-charcoal text-light-grey' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                                    }`}
                                >
                                    {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                                </button>

                                {/* Mobile Menu Button */}
                                <button
                                    className={`md:hidden p-2.5 rounded-xl transition-all duration-200 ${
                                        darkMode ? 'bg-charcoal/80 hover:bg-charcoal' : 'bg-gray-100 hover:bg-gray-200'
                                    }`}
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                >
                                    {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Mobile Navigation */}
                        {mobileMenuOpen && (
                            <div className={`md:hidden py-4 border-t ${
                                darkMode ? 'border-gray-800' : 'border-light-grey'
                            }`}>
                                {[
                                    { id: 'home', label: 'Home' },
                                    { id: 'about', label: 'About' },
                                    { id: 'projects', label: 'Projects' },
                                    { id: 'contact', label: 'Contact' }
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                                            activeSection === item.id
                                                ? darkMode
                                                    ? 'bg-charcoal text-white'
                                                    : 'bg-gray-100 text-charcoal'
                                                : darkMode
                                                    ? 'text-light-grey/70 hover:bg-charcoal/90 hover:text-white'
                                                    : 'text-gray-600 hover:bg-gray-100 hover:text-charcoal'
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </nav>
                </header>

                {/* Hero Section */}
                <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
                    {/* Animated gradient background */}
                    <div className={`absolute inset-0 ${
                        darkMode
                            ? 'bg-gradient-to-br from-charcoal via-gray-800 to-gray-900'
                            : 'bg-gradient-to-br from-white via-gray-50 to-white'
                    } animate-gradient`}></div>

                    {/* Floating shapes for visual interest */}
                    <div className="absolute top-20 left-10 w-72 h-72 bg-gray-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float"></div>
                    <div className="absolute top-40 right-10 w-72 h-72 bg-gray-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float" style={{animationDelay: '1s'}}></div>
                    <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-gray-600 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float" style={{animationDelay: '2s'}}></div>

                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
                        <div className="text-center animate-fade-in-up">
                            <div className={`inline-block mb-4 px-4 py-2 rounded-full ${
                                darkMode ? 'bg-charcoal/80 text-light-grey' : 'bg-gray-50 text-charcoal'
                            } backdrop-blur-sm border ${
                                darkMode ? 'border-light-grey/30' : 'border-light-grey'
                            }`}>
                                <span className="text-sm font-medium">Welcome to my portfolio</span>
                            </div>

                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
                                <span className={darkMode ? 'text-white' : 'text-charcoal'}>
                                    Hi, I'm
                                </span>
                                <br />
                                <span className="text-gradient-blue">
                                    Muhituzzaman Mayeed
                                </span>
                            </h1>

                            <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 ${
                                darkMode ? 'text-light-grey' : 'text-gray-600'
                            }`}>
                                Software Engineer & Problem Solver
                            </h2>

                            {/* Customize this introduction with your own bio */}
                            <p className={`text-lg sm:text-xl mb-10 max-w-3xl mx-auto leading-relaxed ${
                                darkMode ? 'text-light-grey' : 'text-gray-600'
                            }`}>
                                Passionate about creating elegant solutions to complex problems.
                                I build modern web applications with clean code and exceptional user experiences.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => scrollToSection('projects')}
                                    className={`group px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                                        darkMode
                                            ? 'bg-white text-charcoal hover:bg-gray-100'
                                            : 'bg-charcoal text-white hover:bg-charcoal/90'
                                    }`}
                                >
                                    <span className="flex items-center justify-center">
                                        View My Work
                                        <ExternalLink className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                                    </span>
                                </button>
                                <button
                                    onClick={() => scrollToSection('contact')}
                                    className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 border-2 ${
                                        darkMode
                                            ? 'border-light-grey text-light-grey hover:bg-charcoal/90/50'
                                            : 'border-light-grey text-charcoal hover:bg-gray-50'
                                    }`}
                                >
                                    Get In Touch
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className={`py-20 relative ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                                <span className={darkMode ? 'text-white' : 'text-charcoal'}>About </span>
                                <span className="text-gradient-blue">Me</span>
                            </h2>
                            <div className={`w-24 h-1.5 mx-auto rounded-full ${darkMode ? 'bg-light-grey' : 'bg-gradient-to-r from-charcoal to-gray-800'}`}></div>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-12 items-start">
                            <div className={`${darkMode ? 'bg-charcoal border border-light-grey/30' : 'bg-white'} rounded-2xl p-8 shadow-xl`}>
                                {/* Customize this bio section with your personal background */}
                                <h3 className="text-2xl font-bold mb-6 flex items-center">
                                    <span className="text-gradient-blue">Hi, I'm Muhituzzaman Mayeed</span>
                                </h3>
                                <div className="space-y-4">
                                    <p className={`leading-relaxed text-lg ${darkMode ? 'text-light-grey' : 'text-gray-600'}`}>
                                        I'm a passionate software engineer with a strong foundation in full-stack development.
                                        My journey began with curiosity about how things work, and it has evolved into a
                                        dedication to crafting efficient, scalable solutions that make a difference.
                                    </p>
                                    <p className={`leading-relaxed text-lg ${darkMode ? 'text-light-grey' : 'text-gray-600'}`}>
                                        I thrive in collaborative environments and enjoy tackling complex challenges.
                                        When I'm not coding, you'll find me exploring new technologies, contributing to
                                        open-source projects, or hiking in nature.
                                    </p>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-4 my-8">
                                    <div className={`text-center p-4 rounded-xl border ${darkMode ? 'bg-black border-light-grey/30' : 'bg-slate-50 border-transparent'}`}>
                                        <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-charcoal'}`}>5+</div>
                                        <div className={`text-sm ${darkMode ? 'text-light-grey' : 'text-gray-600'}`}>Projects</div>
                                    </div>
                                    <div className={`text-center p-4 rounded-xl border ${darkMode ? 'bg-black border-light-grey/30' : 'bg-slate-100 border-transparent'}`}>
                                        <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-charcoal'}`}>2+</div>
                                        <div className={`text-sm ${darkMode ? 'text-light-grey' : 'text-gray-600'}`}>Years Exp</div>
                                    </div>
                                    <div className={`text-center p-4 rounded-xl border ${darkMode ? 'bg-black border-light-grey/30' : 'bg-slate-200 border-transparent'}`}>
                                        <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-charcoal'}`}>10+</div>
                                        <div className={`text-sm ${darkMode ? 'text-light-grey' : 'text-gray-600'}`}>Technologies</div>
                                    </div>
                                </div>

                                {/* Download Resume Button - Add your resume link */}
                                <a
                                    href="/path-to-your-resume.pdf" // Replace with your resume path
                                    className={`inline-flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                                        darkMode
                                            ? 'bg-gradient-to-r from-charcoal to-gray-800 text-white hover:shadow-lg'
                                            : 'bg-gradient-to-r from-charcoal to-gray-800 text-white hover:shadow-lg'
                                    }`}
                                >
                                    Download Resume
                                    <ExternalLink className="ml-2" size={16} />
                                </a>
                            </div>

                            {/* Skills Grid */}
                            <div className="grid sm:grid-cols-2 gap-6">
                                {skills.map((skillGroup, index) => (
                                    <div
                                        key={skillGroup.category}
                                        className={`p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border ${
                                            darkMode ? 'bg-charcoal border-light-grey/30' : 'bg-white border-light-grey'
                                        }`}
                                        style={{animationDelay: `${index * 100}ms`}}
                                    >
                                        <div className="flex items-center mb-4">
                                            <div className={`p-2 rounded-lg ${
                                                darkMode ? 'bg-white' : 'bg-gradient-to-br from-gray-600 to-gray-800'
                                            }`}>
                                                {skillGroup.category === 'Frontend' && <Globe className={darkMode ? 'text-charcoal' : 'text-white'} size={20} />}
                                                {skillGroup.category === 'Backend' && <Code className={darkMode ? 'text-charcoal' : 'text-white'} size={20} />}
                                                {skillGroup.category === 'Database' && <Database className={darkMode ? 'text-charcoal' : 'text-white'} size={20} />}
                                                {skillGroup.category === 'Tools & Other' && <Menu className={darkMode ? 'text-charcoal' : 'text-white'} size={20} />}
                                            </div>
                                            <h4 className={`font-bold ml-3 ${darkMode ? 'text-white' : 'text-charcoal'}`}>{skillGroup.category}</h4>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {skillGroup.items.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors duration-200 border ${
                                                        darkMode ? 'bg-black border-light-grey/30 text-light-grey hover:bg-charcoal/90/80' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-transparent'
                                                    }`}
                                                >
                          {skill}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" className={`py-20 ${darkMode ? 'bg-black' : 'bg-white'}`}>
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                                <span className={darkMode ? 'text-white' : 'text-charcoal'}>Featured </span>
                                <span className="text-gradient-blue">Projects</span>
                            </h2>
                            <div className={`w-24 h-1.5 mx-auto rounded-full ${darkMode ? 'bg-light-grey' : 'bg-gradient-to-r from-charcoal to-gray-800'}`}></div>
                            <p className={`mt-6 text-lg max-w-2xl mx-auto ${darkMode ? 'text-light-grey' : 'text-gray-600'}`}>
                                Here are some of my recent projects that showcase my skills and passion for development.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project, index) => (
                                <div
                                    key={project.id}
                                    className={`group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border ${
                                        darkMode ? 'bg-charcoal border-light-grey/30' : 'bg-white border-light-grey'
                                    }`}
                                    style={{animationDelay: `${index * 100}ms`}}
                                >
                                    <div className="relative overflow-hidden h-56">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

                                        {/* Floating badge */}
                                        <div className="absolute top-4 right-4 bg-gradient-to-r from-charcoal to-gray-800 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                            Featured
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-charcoal'} group-hover:text-gradient-blue transition-colors`}>
                                            {project.title}
                                        </h3>
                                        <p className={`mb-4 leading-relaxed text-sm ${darkMode ? 'text-light-grey/70' : 'text-gray-600'}`}>
                                            {project.description}
                                        </p>

                                        {/* Tech Stack */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.techStack.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className={`px-3 py-1 text-xs rounded-lg font-medium border ${
                                                        darkMode ? 'bg-black text-light-grey border-light-grey/30' : 'bg-slate-50 text-charcoal border-slate-200'
                                                    }`}
                                                >
                          {tech}
                        </span>
                                            ))}
                                        </div>

                                        {/* Project Links - Replace with your actual project URLs */}
                                        <div className="flex gap-3">
                                            <a
                                                href={project.github}
                                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 border ${
                                                    darkMode
                                                        ? 'bg-black text-light-grey hover:bg-charcoal border-light-grey/30'
                                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-light-grey'
                                                }`}
                                            >
                                                <Github size={16} />
                                                <span className="text-sm">Code</span>
                                            </a>
                                            <a
                                                href={project.live}
                                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                                                    darkMode
                                                        ? 'bg-white text-charcoal hover:bg-light-grey'
                                                        : 'bg-charcoal text-white hover:bg-gray-700'
                                                }`}
                                            >
                                                <ExternalLink size={16} />
                                                <span className="text-sm">Demo</span>
                                            </a>
                                        </div>
                                    </div>

                                    {/* Hover effect overlay */}
                                    <div className={`absolute inset-0 border-2 border-transparent group-hover:border-charcoal rounded-2xl transition-all duration-300 pointer-events-none`}></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className={`py-20 relative overflow-hidden ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-gray-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{animationDelay: '1s'}}></div>

                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                                <span className={darkMode ? 'text-white' : 'text-charcoal'}>Get In </span>
                                <span className="text-gradient-blue">Touch</span>
                            </h2>
                            <div className={`w-24 h-1.5 mx-auto rounded-full ${darkMode ? 'bg-light-grey' : 'bg-gradient-to-r from-charcoal to-gray-800'}`}></div>
                            <p className={`mt-6 text-lg max-w-2xl mx-auto ${darkMode ? 'text-light-grey' : 'text-gray-600'}`}>
                                I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
                            </p>
                        </div>

                        <div className="max-w-3xl mx-auto">
                            {/* Contact Card */}
                            <div className={`rounded-2xl shadow-2xl p-8 md:p-12 border ${darkMode ? 'bg-charcoal border-light-grey/30' : 'bg-white border-light-grey'}`}>
                                {/* Email Contact - Replace with your email */}
                                <div className="mb-10 text-center">
                                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                                        darkMode ? 'bg-white' : 'bg-gradient-to-br from-gray-600 to-gray-800'
                                    }`}>
                                        <Mail className={darkMode ? 'text-charcoal' : 'text-white'} size={28} />
                                    </div>
                                    <h3 className={`text-xl font-semibold mb-3 ${darkMode ? 'text-white' : 'text-charcoal'}`}>
                                        Email Me
                                    </h3>
                                    <a
                                        href="mailto:mayeedmuhit@gmail.com" // Replace with your email
                                        className={`text-xl font-medium hover:text-blue-500 transition-colors duration-200 ${
                                            darkMode ? 'text-light-grey' : 'text-gray-700'
                                        }`}
                                    >
                                        mayeedmuhit@gmail.com
                                    </a>
                                </div>

                                {/* Divider */}
                                <div className="relative my-8">
                                    <div className={`absolute inset-0 flex items-center ${darkMode ? 'text-gray-700' : 'text-light-grey'}`}>
                                        <div className="w-full border-t"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className={`px-4 ${darkMode ? 'bg-charcoal text-light-grey/70' : 'bg-white text-gray-500'}`}>
                                            Or connect via
                                        </span>
                                    </div>
                                </div>

                                {/* Social Links - Replace with your actual social media profiles */}
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <a
                                        href="https://github.com/Mayeed-git" // Replace with your GitHub
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`group flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 border ${
                                            darkMode
                                                ? 'bg-black text-light-grey hover:bg-charcoal border-light-grey/30'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-light-grey'
                                        }`}
                                    >
                                        <Github size={24} />
                                        <span>GitHub</span>
                                        <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/mayeed/" // Replace with your LinkedIn
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`group flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                                            darkMode
                                                ? 'bg-white text-charcoal hover:bg-light-grey'
                                                : 'bg-charcoal text-white hover:bg-gray-700'
                                        }`}
                                    >
                                        <Linkedin size={24} />
                                        <span>LinkedIn</span>
                                        <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className={`py-8 border-t ${darkMode ? 'border-light-grey/30 bg-charcoal' : 'border-light-grey bg-white'}`}>
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className={`text-center md:text-left ${darkMode ? 'text-light-grey/70' : 'text-gray-600'}`}>
                                <p className="font-medium">
                                    © 2025 <span className="text-gradient-blue font-semibold">Muhituzzaman Mayeed</span>
                                </p>
                                <p className="text-sm mt-1">Built with Next.js, Tailwind CSS & passion</p>
                            </div>
                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/Mayeed-git"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`p-2 rounded-lg transition-colors duration-200 ${
                                        darkMode ? 'hover:bg-charcoal/90 text-light-grey/70 hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-charcoal'
                                    }`}
                                >
                                    <Github size={20} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/mayeed/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`p-2 rounded-lg transition-colors duration-200 ${
                                        darkMode ? 'hover:bg-charcoal/90 text-light-grey/70 hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-charcoal'
                                    }`}
                                >
                                    <Linkedin size={20} />
                                </a>
                                <a
                                    href="mailto:mayeedmuhit@gmail.com"
                                    className={`p-2 rounded-lg transition-colors duration-200 ${
                                        darkMode ? 'hover:bg-charcoal/90 text-light-grey/70 hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-charcoal'
                                    }`}
                                >
                                    <Mail size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}