import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 bg-teal-600">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Ready to Start Your Child's 11+ Journey?
        </h2>

        <p className="mt-6 text-lg text-teal-100 max-w-2xl mx-auto">
          Book a free consultation and discover how The Learning Bridge can
          help your child build confidence, strategy, and exam success.
        </p>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-block bg-white text-teal-700 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition"
          >
            Book Free Consultation
          </Link>
        </div>

      </div>
    </section>
  );
}