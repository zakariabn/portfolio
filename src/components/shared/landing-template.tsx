import {
  ArrowRight,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack Next.js application with Stripe integration",
      tech: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
      gradient: "from-sky-400 to-blue-500",
    },
    {
      title: "SaaS Dashboard",
      description:
        "Real-time analytics dashboard with complex data visualization",
      tech: ["React", "D3.js", "Node.js", "PostgreSQL"],
      gradient: "from-cyan-400 to-sky-500",
    },
    {
      title: "AI Chat Interface",
      description:
        "Modern chat UI with streaming responses and markdown support",
      tech: ["Next.js", "OpenAI API", "Tailwind", "Vercel"],
      gradient: "from-blue-400 to-indigo-500",
    },
  ];

  const skills = [
    { name: "Next.js", level: 95 },
    { name: "React", level: 98 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Node.js", level: 85 },
    { name: "PostgreSQL", level: 80 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted! (Connect to your backend)");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className='min-h-screen bg-linear-to-br from-sky-50 via-blue-50 to-indigo-50 text-gray-900 overflow-hidden'>
      {/* Animated background gradient */}
      <div
        className='fixed inset-0 opacity-20 transition-all duration-300 pointer-events-none'
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.4), transparent 40%)`,
        }}
      />

      {/* Decorative blobs */}
      <div className='fixed top-20 right-20 w-96 h-96 bg-gradient-to-br from-sky-300 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse' />
      <div
        className='fixed bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-cyan-300 to-indigo-400 rounded-full blur-3xl opacity-20 animate-pulse'
        style={{ animationDelay: "1s" }}
      />

      {/* Navigation */}
      <nav className='relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto backdrop-blur-sm'>
        <div className='flex items-center gap-2'>
          <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-lg'>
            <Code2 className='w-6 h-6 text-white' />
          </div>
          <span className='text-xl font-bold bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent'>
            Dev.Portfolio
          </span>
        </div>
        <div className='flex items-center gap-6 font-medium text-gray-700'>
          <a href='#projects' className='hover:text-sky-600 transition-colors'>
            Projects
          </a>
          <a href='#skills' className='hover:text-sky-600 transition-colors'>
            Skills
          </a>
          <a href='#contact' className='hover:text-sky-600 transition-colors'>
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32'>
        <div
          className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Text Content */}
          <div className='flex-1'>
            <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 border-2 border-sky-300 mb-6'>
              <Sparkles className='w-4 h-4 text-sky-600' />
              <span className='text-sm text-sky-700 font-semibold'>
                Available for freelance work
              </span>
            </div>

            <h1 className='text-5xl md:text-7xl font-bold mb-4 leading-tight text-gray-900'>
              Hi, I'm{" "}
              <span className='bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent'>
                Your Name
              </span>
            </h1>

            <h2 className='text-2xl md:text-3xl text-gray-700 font-semibold mb-6'>
              Full-Stack Web Developer
            </h2>

            <p className='text-lg text-gray-600 mb-8 max-w-xl leading-relaxed'>
              I'm a passionate web developer with 5+ years of experience
              building modern, scalable web applications. I specialize in
              Next.js, React, and creating seamless user experiences that make a
              difference.
            </p>

            <div className='flex items-center gap-4'>
              <button className='group px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl'>
                View My Work
                <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
              </button>
              <button className='px-8 py-4 border-2 border-gray-300 hover:border-sky-500 rounded-xl font-semibold transition-all hover:bg-white'>
                Download CV
              </button>
            </div>

            {/* Social Links */}
            <div className='flex items-center gap-4 mt-8'>
              <a
                href='#'
                className='w-12 h-12 rounded-xl bg-white hover:bg-gradient-to-br hover:from-sky-500 hover:to-blue-600 border-2 border-gray-200 flex items-center justify-center transition-all hover:scale-110 group shadow-sm'
              >
                <Github className='w-5 h-5 text-gray-700 group-hover:text-white transition-colors' />
              </a>
              <a
                href='#'
                className='w-12 h-12 rounded-xl bg-white hover:bg-gradient-to-br hover:from-sky-500 hover:to-blue-600 border-2 border-gray-200 flex items-center justify-center transition-all hover:scale-110 group shadow-sm'
              >
                <Linkedin className='w-5 h-5 text-gray-700 group-hover:text-white transition-colors' />
              </a>
              <a
                href='#'
                className='w-12 h-12 rounded-xl bg-white hover:bg-gradient-to-br hover:from-sky-500 hover:to-blue-600 border-2 border-gray-200 flex items-center justify-center transition-all hover:scale-110 group shadow-sm'
              >
                <Mail className='w-5 h-5 text-gray-700 group-hover:text-white transition-colors' />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className='relative'>
            <div className='absolute inset-0 bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 rounded-full blur-2xl opacity-30 animate-pulse' />
            <div className='relative w-80 h-80 rounded-full bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-100 border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden'>
              {/* Placeholder - replace with your image */}
              <div className='text-center'>
                <div className='w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center text-6xl font-bold text-white shadow-lg'>
                  YN
                </div>
                <p className='text-gray-600 text-sm font-medium'>
                  Your Photo Here
                </p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className='absolute -top-4 -right-4 w-24 h-24 bg-sky-200 rounded-full border-4 border-white shadow-lg' />
            <div className='absolute -bottom-4 -left-4 w-32 h-32 bg-blue-200 rounded-full border-4 border-white shadow-lg' />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id='projects'
        className='relative z-10 max-w-7xl mx-auto px-8 py-20'
      >
        <h2 className='text-4xl font-bold mb-12 text-gray-900'>
          Featured Projects
        </h2>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {projects.map((project, index) => (
            <div
              key={index}
              className='group relative bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-sky-400 transition-all duration-300 hover:scale-105 hover:shadow-2xl'
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}
              />

              <div className='relative'>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} mb-4 flex items-center justify-center shadow-lg`}
                >
                  <Code2 className='w-6 h-6 text-white' />
                </div>

                <h3 className='text-xl font-bold mb-2 text-gray-900'>
                  {project.title}
                </h3>
                <p className='text-gray-600 text-sm mb-4'>
                  {project.description}
                </p>

                <div className='flex flex-wrap gap-2 mb-4'>
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className='px-3 py-1 bg-gradient-to-r from-sky-100 to-blue-100 border border-sky-200 rounded-full text-xs font-medium text-gray-700'
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button className='flex items-center gap-2 text-sky-600 text-sm font-semibold group-hover:gap-3 transition-all'>
                  View Project
                  <ExternalLink className='w-4 h-4' />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section
        id='skills'
        className='relative z-10 max-w-7xl mx-auto px-8 py-20'
      >
        <h2 className='text-4xl font-bold mb-12 text-gray-900'>
          Technical Skills
        </h2>
        <div className='grid md:grid-cols-2 gap-8'>
          {skills.map((skill, index) => (
            <div
              key={index}
              className='space-y-2 bg-white p-6 rounded-2xl border-2 border-gray-200 shadow-sm hover:shadow-lg transition-all'
            >
              <div className='flex items-center justify-between'>
                <span className='font-semibold text-gray-900'>
                  {skill.name}
                </span>
                <span className='text-sky-600 text-sm font-bold'>
                  {skill.level}%
                </span>
              </div>
              <div className='h-3 bg-gray-100 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 rounded-full transition-all duration-1000 shadow-sm'
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id='contact'
        className='relative z-10 max-w-7xl mx-auto px-8 py-32'
      >
        <div className='grid lg:grid-cols-2 gap-12 items-start'>
          {/* Left side - Info */}
          <div>
            <h2 className='text-4xl md:text-5xl font-bold mb-6 text-gray-900'>
              Let's Build Something
              <span className='block bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent'>
                Amazing Together
              </span>
            </h2>
            <p className='text-xl text-gray-600 mb-8'>
              Have a project in mind? I'm always open to discussing new
              opportunities, creative ideas, or partnerships.
            </p>

            {/* Contact Info */}
            <div className='space-y-4 mb-8'>
              <div className='flex items-center gap-4'>
                <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-lg'>
                  <Mail className='w-5 h-5 text-white' />
                </div>
                <div>
                  <p className='text-sm text-gray-500 font-medium'>Email</p>
                  <p className='font-semibold text-gray-900'>
                    your.email@example.com
                  </p>
                </div>
              </div>

              <div className='flex items-center gap-4'>
                <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 flex items-center justify-center shadow-lg'>
                  <Github className='w-5 h-5 text-white' />
                </div>
                <div>
                  <p className='text-sm text-gray-500 font-medium'>GitHub</p>
                  <p className='font-semibold text-gray-900'>@yourusername</p>
                </div>
              </div>

              <div className='flex items-center gap-4'>
                <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg'>
                  <Linkedin className='w-5 h-5 text-white' />
                </div>
                <div>
                  <p className='text-sm text-gray-500 font-medium'>LinkedIn</p>
                  <p className='font-semibold text-gray-900'>/in/yourprofile</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className='grid grid-cols-3 gap-4 pt-8 border-t-2 border-gray-200'>
              <div>
                <p className='text-3xl font-bold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent'>
                  5+
                </p>
                <p className='text-sm text-gray-600 font-medium'>
                  Years Experience
                </p>
              </div>
              <div>
                <p className='text-3xl font-bold bg-gradient-to-r from-cyan-500 to-sky-600 bg-clip-text text-transparent'>
                  50+
                </p>
                <p className='text-sm text-gray-600 font-medium'>
                  Projects Completed
                </p>
              </div>
              <div>
                <p className='text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent'>
                  30+
                </p>
                <p className='text-sm text-gray-600 font-medium'>
                  Happy Clients
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Contact Form */}
          <div className='bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-xl'>
            <div className='space-y-6'>
              <div>
                <label
                  htmlFor='name'
                  className='block text-sm font-semibold mb-2 text-gray-900'
                >
                  Your Name
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  placeholder='John Doe'
                  className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 transition-colors text-gray-900 placeholder-gray-400'
                />
              </div>

              <div>
                <label
                  htmlFor='email'
                  className='block text-sm font-semibold mb-2 text-gray-900'
                >
                  Email Address
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='john@example.com'
                  className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 transition-colors text-gray-900 placeholder-gray-400'
                />
              </div>

              <div>
                <label
                  htmlFor='subject'
                  className='block text-sm font-semibold mb-2 text-gray-900'
                >
                  Subject
                </label>
                <input
                  type='text'
                  id='subject'
                  name='subject'
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder='Project Inquiry'
                  className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 transition-colors text-gray-900 placeholder-gray-400'
                />
              </div>

              <div>
                <label
                  htmlFor='message'
                  className='block text-sm font-semibold mb-2 text-gray-900'
                >
                  Message Details
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder='Tell me about your project...'
                  className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 transition-colors text-gray-900 placeholder-gray-400 resize-none'
                />
              </div>

              <button
                onClick={handleSubmit}
                className='w-full px-8 py-4 bg-linear-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-600 hover:via-blue-700 hover:to-indigo-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl'
              >
                Send Message
                <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
              </button>

              <p className='text-xs text-gray-500 text-center font-medium'>
                I'll get back to you within 24 hours
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
