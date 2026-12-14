
function TechStack() {
  const categories = [
    {
      letter: "M",
      title: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Design"],
    },
    {
      letter: "E",
      title: "Backend",
      skills: ["Node.js Basics", "REST API", "JSON", "Express.js Basics"],
    },
    {
      letter: "D",
      title: "Database",
      skills: ["Firebase Basics", "MongoDB Basics"],
    },
    {
      letter: "T",
      title: "DevOps & Tools",
      skills: ["Git", "GitHub", "VS Code", "npm", "Vite"],
    },
  ]

  return (
    <section
      id="skills"
      className="w-full bg-[#0b0f1a] text-white py-14 md:py-20"
    >
      <div className="container">

        {/* Heading */}
        <div className="mb-9">
          <p className="text-green-400 text-[11px] font-mono mb-3">
            // tech stack
          </p>

          <h2 className="text-3xl font-bold">
            Tools I use to build
          </h2>

          <p className="text-gray-400 text-xs leading-6 mt-3 max-w-md">
            My web development skills and tools, from frontend
            development to modern development workflows.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-[#121a2a] rounded-xl p-6"
            >

              <div className="flex items-center gap-4 mb-5">
                <span className="text-green-500 font-mono text-sm">
                  {category.letter}
                </span>

                <h3 className="text-white text-sm font-semibold">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-[#1c2638] text-gray-300 text-[10px] px-3 py-1.5 rounded-full flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default TechStack
