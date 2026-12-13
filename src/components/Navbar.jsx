
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full h-[70px] z-50 bg-[#0b0f1a]/80 backdrop-blur-md border-b border-gray-800">
      <div className="container h-full flex items-center justify-between">

        <h1 className="text-white text-xl font-bold">
          &lt;Akash <span className="text-green-400">/&gt;</span>
        </h1>

        <ul className="hidden md:flex gap-7 text-sm text-gray-300">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="/cv.pdf" className="bg-green-500 text-black px-5 py-3 rounded-lg text-sm font-semibold">
          Download CV
        </a>

      </div>
    </nav>
  )
}

export default Navbar
