import Link from "next/link";

const resources = [
  {
    title: "11+ Preparation Guide",
    description:
      "A complete guide to understanding and preparing for the 11+ exam.",
  },
  {
    title: "Grammar School Admissions Checklist",
    description:
      "Key deadlines and actions every parent should know.",
  },
  {
    title: "Building Exam Confidence",
    description:
      "Strategies to help children stay calm and perform at their best.",
  },
  {
    title: "Choosing the Right School",
    description:
      "Factors to consider when selecting grammar and independent schools.",
  },
];

export default function ResourcesPage() {
  return (
    <main>

      {/* Hero */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900">
            Resources
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Helpful guides, insights, and educational resources for students and parents.
          </p>

        </div>
      </section>

      {/* Resource Cards */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-8">

            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition"
              >
                <h2 className="text-2xl font-bold text-slate-900">
                  {resource.title}
                </h2>

                <p className="mt-4 text-slate-600">
                  {resource.description}
                </p>

                <button className="mt-6 bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 transition">
                  Read More
                </button>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-white">
            Need Personalised Support?
          </h2>

          <p className="mt-4 text-teal-100">
            Book a consultation and get expert advice tailored to your child.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-8 bg-white text-teal-700 px-8 py-4 rounded-full font-semibold"
          >
            Book Consultation
          </Link>

        </div>
      </section>

    </main>
  );
}