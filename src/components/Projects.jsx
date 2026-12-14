
function Projects() {
  const projects = [
    {
      name: "BloomShop",
      description: "Sneaker e-commerce store UI.",
      tech: ["HTML", "CSS", "JavaScript"],
      image: "/projects/bloomshop.png",
      live: "#",
      github: "#",
    },
    {
      name: "Sarab",
      description: "Fast food restaurant landing page.",
      tech: ["HTML", "CSS", "JavaScript"],
      image: "/projects/sarab.png",
      live: "#",
      github: "#",
    },
    {
      name: "Phoenix",
      description: "E-commerce admin dashboard.",
      tech: ["React", "Tailwind CSS"],
      image: "/projects/phoenix.png",
      live: "#",
      github: "#",
    },
    {
      name: "Furni",
      description: "Interior design studio website.",
      tech: ["HTML", "CSS"],
      image: "/projects/furni.png",
      live: "#",
      github: "#",
    },
  ]

  return (
    <section
      id="projects"
      className="w-full bg-[#0b0f1a] text-white py-14 md:py-20"
    >
      <div className="container">

        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-9 gap-5">
          <div>
            <p className="text-green-400 text-[11px] font-mono mb-3">
              // featured work
            </p>

            <h2 className="text-3xl font-bold">
              Selected projects
            </h2>

            <p className="text-gray-400 text-xs mt-3">
              My web development projects — designed and built with modern technologies.
            </p>
          </div>

          <a
            href="https://github.com/alfaz723320-stack"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-block bg-[#192235] hover:bg-[#26334b] px-4 py-3 rounded-lg text-[11px] transition"
          >
            View all on GitHub →
          </a>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#121a2a] rounded-xl overflow-hidden"
            >

              {/* Project Preview */}
              <div className="h-[210px] md:h-[250px] bg-[#192235] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Project Information */}
              <div className="p-5">

                <div className="flex flex-wrap justify-between items-center gap-3">
                  <h3 className="text-sm font-semibold">
                    {project.name}
                  </h3>

                  <div className="flex gap-3 text-[10px]">
                    <a
                      href={project.live}
                      className="text-green-400 hover:text-green-300 transition"
                    >
                      Live ↗
                    </a>

                    <a
                      href={project.github}
                      className="text-gray-400 hover:text-white transition"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>

                <p className="text-gray-400 text-[11px] leading-5 mt-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="bg-[#1c2638] text-gray-300 text-[9px] px-3 py-1.5 rounded-full"
                    >
                      <span className="text-green-400">● </span>
                      {item}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

        <a
          href="https://github.com/alfaz723320-stack"
          target="_blank"
          rel="noreferrer"
          className="mt-5 block md:hidden w-full text-center bg-[#192235] hover:bg-[#26334b] px-4 py-3 rounded-lg text-[11px] transition"
        >
          View all on GitHub →
        </a>
      </div>
    </section>
  )
}

export default Projects
