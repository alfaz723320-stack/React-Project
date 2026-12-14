import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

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

        <a href="/cv.pdf" className="hidden md:inline-block bg-green-500 text-black px-5 py-3 rounded-lg text-sm font-semibold">
          Download CV
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="md:hidden bg-[#192235] border border-gray-800 text-gray-200 p-2 rounded-lg"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <>
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0b0f1a]/95 backdrop-blur-md border-b border-gray-800 px-6 py-4 space-y-3">
          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
          <a
            href="/cv.pdf"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center bg-green-500 text-black px-5 py-3 rounded-lg text-sm font-semibold"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
