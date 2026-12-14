
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[500px] overflow-hidden bg-[#0b0f1a] text-white"
    >
      <div className="absolute bottom-0 left-0 w-96 h-40 bg-green-500/10 blur-[100px]"></div>

      <div className="container relative py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* Left Content */}
          <div>
            <p className="text-green-400 text-[10px] mb-5 md:mb-7">
              ● Available for freelance & full-time roles
            </p>

            <h1 className="text-4xl md:text-[42px] font-bold leading-[1.1]">
              Hi, I'm Akash.
              <br />
              I build full-stack
              <br />
              <span className="text-green-500">MERN</span> web apps.
            </h1>

            <p className="text-gray-400 text-[13px] leading-[22px] mt-5 max-w-md">
              Full-Stack Developer crafting fast, scalable and beautiful
              products with MongoDB, Express.js, React & Node.js —
              from pixel-perfect UI to secure REST/GraphQL APIs
              and cloud deployment.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <a
                href="#projects"
                className="w-full sm:w-auto text-center bg-green-500 hover:bg-green-400 text-black px-5 py-3 sm:py-2.5 rounded-lg text-[11px] font-semibold transition"
              >
                View My Work →
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto text-center bg-[#192235] hover:bg-[#26334b] px-5 py-3 sm:py-2.5 rounded-lg text-[11px] font-semibold transition"
              >
                Let's Talk
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <span className="text-gray-500 text-[10px] mr-1">
                Find me on
              </span>

              <a
                href="https://github.com/alfaz723320-stack"
                className="bg-[#192235] border border-gray-800 p-2.5 rounded-lg text-xs hover:text-green-400"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/alfaz-islam-8035a1425/"
                className="bg-[#192235] border border-gray-800 p-2.5 rounded-lg text-xs hover:text-green-400"
              >
                in
              </a>

              <a
                href="#contact"
                className="bg-[#192235] border border-gray-800 p-2.5 rounded-lg text-xs hover:text-green-400"
              >
                X
              </a>

              <a
                href="mailto:alfaz723320@gmail.com"
                className="bg-[#192235] border border-gray-800 p-2.5 rounded-lg text-xs hover:text-green-400"
              >
                ✉
              </a>
            </div>
          </div>

          {/* Right Code Card */}
          <div>
            <div className="bg-[#151c2c] border border-gray-800 rounded-xl overflow-hidden shadow-2xl">

              <div className="flex items-center gap-2 px-4 py-3 bg-[#1b2335] border-b border-gray-700">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="text-gray-400 text-[10px] ml-3">
                  developer.js
                </span>
              </div>

              <div className="p-5 font-mono text-[10px] md:text-xs leading-[22px] overflow-x-auto">
                <p>
                  <span className="text-gray-600">1&nbsp; </span>
                  <span className="text-blue-400">const</span> developer = {'{'}
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">2&nbsp; </span>
                  name: <span className="text-green-400">'Akash'</span>,
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">3&nbsp; </span>
                  role: <span className="text-green-400">'Full-Stack MERN Dev'</span>,
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">4&nbsp; </span>
                  stack: [<span className="text-green-400">'MongoDB', 'Express'</span>,
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">5&nbsp; </span>
                  <span className="text-green-400">'React', 'Node.js'</span>],
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">6&nbsp; </span>
                  loves: <span className="text-green-400">'clean code & coffee'</span>,
                </p>

                <p className="pl-5">
                  <span className="text-gray-500">7&nbsp; </span>
                  hire: () =&gt; <span className="text-blue-400">true</span>
                </p>

                <p>
                  <span className="text-gray-600">8&nbsp; </span>
                  {'}'};
                </p>
              </div>
            </div>

            <div className="hidden md:flex justify-end gap-2 mt-3">
              <div className="bg-[#192235] border border-gray-800 px-3 py-2 rounded-lg text-[10px]">
                ⚡ 99 Lighthouse
              </div>

              <div className="bg-[#192235] border border-gray-800 px-3 py-2 rounded-lg text-[10px]">
                🚀 40+ apps shipped
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
