import Link from "next/link";

export default function AdmissionsPage() {
  return (
    <main className="bg-white">

      {/* Hero Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900">
            Admissions Guidance
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Expert support to help families navigate grammar school admissions,
            school selection, applications, and the 11+ journey with confidence.
          </p>

        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            How We Help
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-900">
                School Selection
              </h3>

              <p className="mt-4 text-slate-600">
                Identify the most suitable grammar and independent schools
                based on your child's strengths, interests, and goals.
              </p>
            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-900">
                Application Planning
              </h3>

              <p className="mt-4 text-slate-600">
                Understand application timelines, deadlines, school preferences,
                and admissions requirements.
              </p>
            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-900">
                Parent Support
              </h3>

              <p className="mt-4 text-slate-600">
                Receive one-to-one guidance and answers to your admissions
                questions throughout the process.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Our Admissions Process
          </h2>

          <div className="space-y-10">

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Step 1: Initial Consultation
              </h3>

              <p className="mt-3 text-slate-600">
                We discuss your child's academic profile, goals, and school
                preferences.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Step 2: School Recommendations
              </h3>

              <p className="mt-3 text-slate-600">
                We provide guidance on suitable grammar schools and
                independent school options.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Step 3: Personalised Strategy
              </h3>

              <p className="mt-3 text-slate-600">
                Receive a clear admissions roadmap, preparation plan,
                and application guidance.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Why Families Choose Us
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-slate-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold">
                Experienced Guidance
              </h3>

              <p className="mt-4 text-slate-600">
                We understand the complexities of the grammar school admissions process.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold">
                Personalised Support
              </h3>

              <p className="mt-4 text-slate-600">
                Every family receives advice tailored to their unique situation.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-white">
            Need Admissions Advice?
          </h2>

          <p className="mt-4 text-teal-100">
            Book a consultation and receive personalised guidance for your child's future.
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