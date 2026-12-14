
function About() {
  const features = [
    "Building scalable REST APIs with Node.js + Express",
    "Pixel-perfect, responsive UIs with React & Tailwind",
    "Authentication, security and best coding practices",
    "Git, GitHub and modern web development",
  ]

  return (
    <section
      id="about"
      className="w-full bg-[#0b0f1a] text-white py-14 md:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center">

          {/* Left Photo Box */}
          <div className="md:col-span-2">
            <div className="w-full h-[240px] sm:h-[310px] md:h-[315px] rounded-xl bg-gradient-to-br from-[#102d2b] to-[#064e3b] flex flex-col items-center justify-center">

              <h1 className="text-7xl font-bold text-green-500">
                AA
              </h1>

              <p className="text-gray-400 text-[9px] font-mono mt-4">
                Replace with your photo
              </p>

            </div>
          </div>

          {/* Right About Content */}
          <div className="md:col-span-3">

            <p className="text-green-400 text-[11px] font-mono mb-3">
              // about me
            </p>

            <h2 className="text-3xl md:text-[30px] font-bold leading-tight">
              Turning ideas into
              <br />
              production-ready products
            </h2>

            <p className="text-gray-400 text-xs leading-6 mt-5">
              I'm a Frontend Developer who loves building modern
              web applications. From designing responsive interfaces
              to creating beautiful user experiences, I enjoy the
              whole development journey — and I care deeply about
              performance, accessibility and clean code.
            </p>

            {/* Features */}
            <div className="mt-4 space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <span className="text-green-500 text-sm">✓</span>

                  <p className="text-gray-200 text-[11px] leading-5">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            {/* Download Button */}
            <a
              href="/cv.pdf"
              download
              className="block w-full sm:inline-block sm:w-auto text-center mt-6 bg-green-500 hover:bg-green-400 text-black px-5 py-3 sm:py-2.5 rounded-lg text-[11px] font-semibold transition"
            >
              Download Resume →
            </a>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
