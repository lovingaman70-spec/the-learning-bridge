import { ClipboardList, UserCheck, TrendingUp } from "lucide-react";

const steps = [
  {
    title: "Assessment & Understanding",
    description:
      "We begin by understanding your child’s strengths, weaknesses, and academic goals.",
    icon: ClipboardList,
  },
  {
    title: "Personalised Learning Plan",
    description:
      "We create a tailored study plan designed specifically for 11+ success.",
    icon: UserCheck,
  },
  {
    title: "Guided Practice & Growth",
    description:
      "Students receive structured practice, feedback, and continuous improvement tracking.",
    icon: TrendingUp,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-slate-900">
            How It Works
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            A simple, structured approach designed to help every student succeed in the 11+ journey.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition bg-slate-50"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-teal-50 text-teal-600 mb-5">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}