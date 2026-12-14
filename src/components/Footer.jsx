
function Footer() {
  return (
    <footer className="w-full bg-[#0b0f1a] text-white border-t border-gray-800">
      <div className="container py-7 md:py-5">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-5">

          {/* Logo */}
          <a href="#home" className="text-sm font-semibold">
            &lt;Akash <span className="text-green-400">/&gt;</span>
          </a>

          {/* Copyright */}
          <p className="text-gray-500 text-[10px] text-center">
            © 2026 Alfaz Akash. Built with React, Node.js & lots of ☕
          </p>

          {/* Links */}
          <div className="flex flex-wrap justify-center items-center gap-5 text-gray-400 text-[10px]">
            <a
              href="https://github.com/alfaz723320-stack"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-400 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/alfaz-islam-8035a1425/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="#contact"
              className="hover:text-green-400 transition"
            >
              Contact
            </a>

            <a
              href="/cv.pdf"
              download
              className="hover:text-green-400 transition"
            >
              Resume
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
