export default function AboutPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900">
            About The Learning Bridge
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            We believe success in the 11+ journey requires more than tutoring.
            It requires guidance, strategy, confidence, and a clear path
            forward.
          </p>

        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-6">
            Our Mission
          </h2>

          <p className="text-slate-600 leading-relaxed text-lg">
            The Learning Bridge was created to help families navigate the
            increasingly complex world of grammar school admissions and 11+
            preparation.
          </p>

          <p className="mt-6 text-slate-600 leading-relaxed text-lg">
            While many tuition providers focus solely on lessons and worksheets,
            we focus on the complete educational journey.
          </p>

          <p className="mt-6 text-slate-600 leading-relaxed text-lg">
            We support students academically while also helping them build
            confidence, resilience, exam strategy, and long-term learning habits.
          </p>

        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            What Makes Us Different
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="font-bold text-xl">
                Personalised Support
              </h3>
              <p className="mt-4 text-slate-600">
                Every student receives a tailored learning pathway.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="font-bold text-xl">
                Admissions Expertise
              </h3>
              <p className="mt-4 text-slate-600">
                Guidance beyond academics, including school selection and strategy.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="font-bold text-xl">
                Confidence Building
              </h3>
              <p className="mt-4 text-slate-600">
                Helping students perform under pressure and achieve their potential.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Tagline */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-slate-900">
            Bridging Potential. Building Futures.
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Our goal is simple: help students confidently cross the bridge from
            potential to achievement.
          </p>

        </div>
      </section>

    </main>
  );
}