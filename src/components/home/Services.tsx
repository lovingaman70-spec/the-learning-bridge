import {
  BookOpen,
  GraduationCap,
  Brain,
  FileText,
} from "lucide-react";

const services = [
  {
    title: "11+ Preparation",
    description:
      "Structured learning plans covering Maths, English, Verbal & Non-Verbal Reasoning.",
    icon: BookOpen,
  },
  {
    title: "Grammar School Admissions",
    description:
      "Expert guidance through school selection, applications, and exam strategy.",
    icon: GraduationCap,
  },
  {
    title: "Academic Mentoring",
    description:
      "1-to-1 support focused on confidence, mindset, and long-term academic growth.",
    icon: Brain,
  },
  {
    title: "Mock Exams & Feedback",
    description:
      "Real exam-style papers with detailed performance breakdown and improvement plans.",
    icon: FileText,
  },
];

export default function Services() {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Our Services
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            A complete support system designed to guide students through every
            stage of the 11+ journey.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-teal-50 text-teal-600 mb-4">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}