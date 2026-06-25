"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    year: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const response = await fetch("/api/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      setSuccess("Thank you! We will contact you shortly.");
      setForm({
        name: "",
        email: "",
        phone: "",
        year: "",
        message: "",
      });
    } else {
      setSuccess("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <main className="bg-slate-50 min-h-screen py-24">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900">
            Book a Consultation
          </h1>

          <p className="mt-4 text-slate-600">
            Tell us about your child and we'll help create the right learning pathway.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-sm space-y-5"
        >
          <input
            type="text"
            placeholder="Parent Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full border p-4 rounded-lg"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full border p-4 rounded-lg"
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
            className="w-full border p-4 rounded-lg"
          />

          <select
            value={form.year}
            onChange={(e) =>
              setForm({ ...form, year: e.target.value })
            }
            className="w-full border p-4 rounded-lg"
          >
            <option value="">Select School Year</option>
            <option>Year 3</option>
            <option>Year 4</option>
            <option>Year 5</option>
            <option>Year 6</option>
          </select>

          <textarea
            placeholder="Tell us about your child and goals"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            className="w-full border p-4 rounded-lg h-32"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 text-white py-4 rounded-lg font-semibold hover:bg-teal-700"
          >
            {loading ? "Sending..." : "Book Consultation"}
          </button>

          {success && (
            <p className="text-center text-green-600 font-medium">
              {success}
            </p>
          )}
        </form>

      </div>
    </main>
  );
}