
function Experience() {
  const experiences = [
    {
      date: "3 Months",
      role: "Front-End Development Training",
      company: "Creative IT Institute",
      description:
        "Practical training in professional web design, HTML, CSS, JavaScript and responsive website development.",
    },
    {
      date: "Ongoing",
      role: "Diploma in Computer Science",
      company: "TMSS Polytechnic Institute",
      description:
        "Studying Computer Science and Technology with a focus on programming, web development and IT fundamentals.",
    },
    {
      date: "Recent Projects",
      role: "Frontend Developer",
      company: "Personal Projects",
      description:
        "Building responsive web applications and portfolio projects using React, JavaScript and Tailwind CSS.",
    },
  ]

  return (
    <section
      id="experience"
      className="w-full bg-[#0b0f1a] text-white py-20"
    >
      <div className="container">

        {/* Heading */}
        <div className="mb-7">
          <p className="text-green-400 text-[11px] font-mono mb-3">
            // experience
          </p>

          <h2 className="text-3xl font-bold">
            Where I've gained experience
          </h2>
        </div>

        {/* Experience List */}
        <div className="divide-y divide-gray-800">

          {experiences.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-4 md:gap-6 py-7"
            >

              {/* Date */}
              <div>
                <p className="text-green-400 text-[11px] font-mono">
                  {item.date}
                </p>
              </div>

              {/* Details */}
              <div>
                <h3 className="text-white text-base font-semibold">
                  {item.role}
                </h3>

                <p className="text-sky-400 text-xs mt-1">
                  {item.company}
                </p>

                <p className="text-gray-400 text-xs leading-6 mt-2">
                  {item.description}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Experience
