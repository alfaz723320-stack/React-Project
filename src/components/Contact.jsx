
function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-[#0b0f1a] text-white py-14 md:py-20"
    >
      <div className="container">

        <div className="bg-gradient-to-br from-[#111e2b] to-[#063b2b] rounded-2xl p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10 items-center">

            {/* Left Content */}
            <div>
              <p className="text-green-400 text-[11px] font-mono mb-4">
                // get in touch
              </p>

              <h2 className="text-3xl font-bold leading-tight">
                Have a project in mind?
                <br />
                Let's build it together.
              </h2>

              <p className="text-gray-400 text-xs leading-6 mt-4 max-w-sm">
                I'm open to learning opportunities and suitable
                web development projects. Send me a message
                and let's connect.
              </p>

              <div className="hidden md:block mt-6 space-y-4">

                <div className="flex items-center gap-3">
                  <span className="bg-[#09291f] text-green-400 p-2 rounded-lg">
                    ✉
                  </span>
                  <a
                    href="mailto:alfaz723320@gmail.com"
                    className="text-xs hover:text-green-400"
                  >
                    alfaz723320@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="bg-[#09291f] text-green-400 p-2 rounded-lg">
                    ⌖
                  </span>
                  <p className="text-xs">
                    Dhaka, Bangladesh
                  </p>
                </div>

              </div>
            </div>

            {/* Right Contact Form */}
            <form
              action="mailto:alfaz723320@gmail.com"
              method="post"
              encType="text/plain"
              className="bg-[#071711] rounded-xl p-5 space-y-4"
            >

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                <div>
                  <label className="text-gray-300 text-[10px] block mb-2">
                    Your name
                  </label>
                  <input
                    type="text"
                    name="Name"
                    placeholder="Your name"
                    required
                    className="w-full bg-[#1c2638] text-white text-xs px-3 py-3 rounded-lg outline-none focus:ring-1 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="text-gray-300 text-[10px] block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="Email"
                    placeholder="john@email.com"
                    required
                    className="w-full bg-[#1c2638] text-white text-xs px-3 py-3 rounded-lg outline-none focus:ring-1 focus:ring-green-500"
                  />
                </div>

              </div>

              <div>
                <label className="text-gray-300 text-[10px] block mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="Subject"
                  placeholder="Project inquiry"
                  required
                  className="w-full bg-[#1c2638] text-white text-xs px-3 py-3 rounded-lg outline-none focus:ring-1 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="text-gray-300 text-[10px] block mb-2">
                  Message
                </label>
                <textarea
                  name="Message"
                  placeholder="Tell me about your project..."
                  rows="4"
                  required
                  className="w-full bg-[#1c2638] text-white text-xs px-3 py-3 rounded-lg outline-none resize-none focus:ring-1 focus:ring-green-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-400 text-black text-xs font-semibold py-3 rounded-lg transition"
              >
                Send Message →
              </button>

            </form>

          </div>

          <div className="md:hidden mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="bg-[#09291f] text-green-400 p-2 rounded-lg">
                ✉
              </span>
              <a
                href="mailto:alfaz723320@gmail.com"
                className="text-xs hover:text-green-400"
              >
                alfaz723320@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-[#09291f] text-green-400 p-2 rounded-lg">
                ⌖
              </span>
              <p className="text-xs">
                Dhaka, Bangladesh
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
