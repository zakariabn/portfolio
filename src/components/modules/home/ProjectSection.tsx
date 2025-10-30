import { Code2, ExternalLink } from "lucide-react";

export default function ProjectSection() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack Next.js application with Stripe integration",
      tech: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "SaaS Dashboard",
      description:
        "Real-time analytics dashboard with complex data visualization",
      tech: ["React", "D3.js", "Node.js", "PostgreSQL"],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "AI Chat Interface",
      description:
        "Modern chat UI with streaming responses and markdown support",
      tech: ["Next.js", "OpenAI API", "Tailwind", "Vercel"],
      gradient: "from-orange-500 to-red-500",
    },
  ];
  return (
    <section
      id='projects'
      className='relative z-10 max-w-7xl mx-auto px-8 py-20'
    >
      <h2 className='text-4xl font-bold mb-12'>Featured Projects</h2>
      <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {projects.map((project, index) => (
          <div
            key={index}
            className='group relative bg-gray-900/50 backdrop-blur border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300 hover:scale-105'
          >
            <div
              className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}
            />

            <div className='relative'>
              <div
                className={`w-12 h-12 rounded-xl bg-linear-to-br ${project.gradient} mb-4 flex items-center justify-center`}
              >
                <Code2 className='w-6 h-6' />
              </div>

              <h3 className='text-xl font-bold mb-2'>{project.title}</h3>
              <p className='text-gray-400 text-sm mb-4'>
                {project.description}
              </p>

              <div className='flex flex-wrap gap-2 mb-4'>
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className='px-3 py-1 bg-gray-800 rounded-full text-xs'
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button className='flex items-center gap-2 text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all'>
                View Project
                <ExternalLink className='w-4 h-4' />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
