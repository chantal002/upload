export default function Home() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          Welcome to ABC Company
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
          We build modern, user-friendly software solutions to help businesses
          thrive in the digital age.
        </p>
        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
          Get Started
        </button>
      </section>

      {/* Services Preview */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Web Development</h3>
            <p className="text-gray-600">
              Modern, responsive websites built with ReactJS and Tailwind CSS.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Mobile Apps</h3>
            <p className="text-gray-600">
              Cross-platform mobile applications designed for performance.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-4">UI/UX Design</h3>
            <p className="text-gray-600">
              Clean, user-friendly designs that enhance customer experience.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-100 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to work with us?
        </h2>
        <p className="text-gray-700 mb-6">
          Contact us today and let’s build something amazing together.
        </p>
        <a
          href="/contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
}
