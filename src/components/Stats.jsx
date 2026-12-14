
function Stats() {
  const stats = [
    { number: "3+", title: "Years of experience" },
    { number: "40+", title: "Projects delivered" },
    { number: "25+", title: "Happy clients" },
    { number: "15+", title: "Technologies mastered" },
  ]

  return (
    <section className="w-full bg-[#0b0f1a] py-4 border-0">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-[#121a2a] rounded-xl px-4 py-5 md:px-5 shadow-sm"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {item.number.slice(0, -1)}
                <span className="text-green-400">+</span>
              </h2>

              <p className="text-gray-400 text-[10px] md:text-xs mt-1">
                {item.title}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Stats
