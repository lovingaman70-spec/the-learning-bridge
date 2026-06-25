import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    text: "The Learning Bridge completely transformed my son’s confidence. He passed his 11+ with ease.",
  },
  {
    name: "Michael Brown",
    text: "Excellent structure and support. The personalised plan made a huge difference.",
  },
  {
    name: "Emma Williams",
    text: "Professional, clear guidance and amazing communication throughout the process.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-slate-900">
            What Parents Say
          </h2>
          <p className="mt-4 text-slate-600">
            Real feedback from families who trusted The Learning Bridge.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 leading-relaxed">
                "{item.text}"
              </p>

              {/* Name */}
              <div className="mt-5 font-semibold text-slate-900">
                {item.name}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}