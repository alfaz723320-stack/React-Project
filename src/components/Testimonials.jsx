import { useState } from 'react'

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const reviews = [
    {
      review:
        "Working with this developer was a great experience. The website design was clean, modern and responsive.",
      name: "Client Name",
      role: "Project Client",
      initials: "CN",
    },
    {
      review:
        "Great attention to detail and a smooth development process. The final project was easy to use.",
      name: "Client Name",
      role: "Project Client",
      initials: "CN",
    },
    {
      review:
        "The project was delivered with a clean design and responsive layout. Great work and communication.",
      name: "Client Name",
      role: "Project Client",
      initials: "CN",
    },
  ]

  return (
    <section
      id="testimonials"
      className="w-full bg-[#0b0f1a] text-white py-14 md:py-20"
    >
      <div className="container">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-green-400 text-[11px] font-mono mb-3">
            // testimonials
          </p>

          <h2 className="text-3xl font-bold">
            What clients say
          </h2>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {reviews.map((item, index) => (
            <div
              key={index}
              className={`bg-[#121a2a] rounded-xl p-5 ${index === activeIndex ? 'block' : 'hidden md:block'}`}
            >

              {/* Stars */}
              <div className="text-green-500 text-sm tracking-wider mb-4">
                ★★★★★
              </div>

              {/* Review */}
              <p className="text-gray-300 text-xs leading-6 min-h-[72px]">
                "{item.review}"
              </p>

              {/* Client Details */}
              <div className="flex items-center gap-3 mt-5">

                <div className="w-8 h-8 rounded-full bg-[#1c2638] flex items-center justify-center text-green-400 text-[10px]">
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-white text-[11px] font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-[9px] mt-1">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Mobile Carousel Dots */}
        <div className="flex md:hidden items-center gap-1.5 mt-4">
          {reviews.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show testimonial ${index + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                index === activeIndex ? 'w-5 bg-green-400' : 'w-1.5 bg-gray-700'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
