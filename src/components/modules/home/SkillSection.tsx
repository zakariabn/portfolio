export default function SkillSection() {
  const skills = [
    { name: "Next.js", level: 95 },
    { name: "React", level: 98 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Node.js", level: 85 },
    { name: "PostgreSQL", level: 80 },
  ];

  return (
    <section
      id='skills'
      className='relative bg-foreground shadow text-background'
    >
      <div className='rounded-2xl max-w-7xl mx-auto px-6 py-15'>
        <h2 className='text-4xl font-bold mb-12'>Technical Skills</h2>
        <div className='grid md:grid-cols-2 gap-8'>
          {skills.map((skill, index) => (
            <div key={index} className='space-y-2'>
              <div className='flex items-center justify-between'>
                <span className='font-semibold'>{skill.name}</span>
                <span className='text-accent text-sm'>{skill.level}%</span>
              </div>
              <div className='h-2 bg-gray-900 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-linear-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000'
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
