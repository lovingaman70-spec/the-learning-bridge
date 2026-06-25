import Link from "next/link";

const programmes = [
  {
    title: "11+ Preparation Programme",
    description:
      "Comprehensive preparation covering English, Mathematics, Verbal Reasoning and Non-Verbal Reasoning.",
  },
  {
    title: "Academic Mentoring",
    description:
      "Personalised mentoring to improve study habits, confidence, and long-term academic success.",
  },
  {
    title: "Mock Exam Programme",
    description:
      "Realistic exam simulations with detailed feedback and performance analysis.",
  },
  {
    title: "Admissions Guidance",
    description:
      "Support with school selection, application strategy, and the admissions process.",
  },
];

export default function ProgrammesPage() {
  return (
    <main>

      {/* Hero */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900">
            Our Programmes
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Structured programmes designed to help students succeed in the
            11+ journey and beyond.
          </p>

        </div>
      </section>

      {/* Programme Cards */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-8">

            {programmes.map((programme, index) => (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition"
              >
                <h2 className="text-2xl font-bold text-slate-900">
                  {programme.title}
                </h2>

                <p className="mt-4 text-slate-600">
                  {programme.description}
                </p>

                <Link
                  href="/contact"
                  className="inline-block mt-6 bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 transition"
                >
                  Enquire Now
                </Link>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-white">
            Not Sure Which Programme Is Right?
          </h2>

          <p className="mt-4 text-teal-100">
            Book a free consultation and we'll recommend the best pathway for your child.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-8 bg-white text-teal-700 px-8 py-4 rounded-full font-semibold"
          >
            Book Free Consultation
          </Link>

        </div>
      </section>

    </main>
  );
}