import Link from "next/link";

const exams = [
  {
    title: "Full 11+ Mock Exam",
    description:
      "A realistic exam experience covering all key 11+ subjects under timed conditions.",
  },
  {
    title: "Performance Analysis",
    description:
      "Detailed reports highlighting strengths, weaknesses, and improvement areas.",
  },
  {
    title: "Exam Strategy Session",
    description:
      "Personalised feedback and guidance to improve exam performance and confidence.",
  },
];

export default function MockExamsPage() {
  return (
    <main>

      {/* Hero */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900">
            Mock Exams
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Experience realistic exam conditions, receive detailed feedback,
            and prepare with confidence for the 11+ examination.
          </p>

        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8">

            {exams.map((exam, index) => (
              <div
                key={index}
                className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-md transition"
              >
                <h2 className="text-2xl font-bold text-slate-900">
                  {exam.title}
                </h2>

                <p className="mt-4 text-slate-600">
                  {exam.description}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Benefits */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Take Mock Exams?
          </h2>

          <div className="space-y-8">

            <div>
              <h3 className="text-2xl font-bold">
                Build Exam Confidence
              </h3>

              <p className="mt-3 text-slate-600">
                Familiarity with exam conditions helps reduce anxiety and improve performance.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                Identify Knowledge Gaps
              </h3>

              <p className="mt-3 text-slate-600">
                Discover areas requiring additional focus before the real exam.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                Track Progress
              </h3>

              <p className="mt-3 text-slate-600">
                Measure improvement over time with detailed reports and feedback.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-white">
            Ready to Test Your Preparation?
          </h2>

          <p className="mt-4 text-teal-100">
            Book a consultation and learn more about our mock exam programme.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-8 bg-white text-teal-700 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition"
          >
            Book Consultation
          </Link>

        </div>
      </section>

    </main>
  );
}