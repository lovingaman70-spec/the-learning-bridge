import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Badge */}
        <div className="inline-block bg-teal-50 text-teal-700 px-4 py-1 rounded-full text-sm font-medium">
          Premium 11+ & Grammar School Preparation
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
          Bridging Potential <br /> Building Futures
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
          The Learning Bridge helps students master the 11+ exam with
          personalised learning plans, expert mentoring, and exam strategy.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          
          <Link
            href="/contact"
            className="bg-teal-600 text-white px-8 py-3 rounded-full font-medium hover:bg-teal-700 transition"
          >
            Book Free Consultation
          </Link>

          <Link
            href="/programmes"
            className="border border-slate-300 px-8 py-3 rounded-full font-medium hover:bg-slate-100 transition"
          >
            Explore Programmes
          </Link>

        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-3xl font-bold text-slate-900">95%</h3>
            <p className="text-slate-600">Success Rate</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">500+</h3>
            <p className="text-slate-600">Students Guided</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">50+</h3>
            <p className="text-slate-600">Grammar Schools</p>
          </div>
        </div>

      </div>
    </section>
  );
}