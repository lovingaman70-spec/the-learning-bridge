"use client";

import { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    parentName: "",
    email: "",
    phone: "",
    childYear: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      alert("Submitted successfully");
    } else {
      alert("Error");
    }
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center">
          Book Consultation
        </h2>

        <form onSubmit={handleSubmit} className="mt-10 space-y-4">

          <input name="parentName" placeholder="Parent Name" className="w-full border p-3" onChange={handleChange} />
          <input name="email" placeholder="Email" className="w-full border p-3" onChange={handleChange} />
          <input name="phone" placeholder="Phone" className="w-full border p-3" onChange={handleChange} />

          <select name="childYear" className="w-full border p-3" onChange={handleChange}>
            <option>Year 4</option>
            <option>Year 5</option>
            <option>Year 6</option>
          </select>

          <textarea name="message" placeholder="Message" className="w-full border p-3" onChange={handleChange} />

          <button className="w-full bg-red-400 text-white py-3">
            Submit
          </button>

        </form>
      </div>
    </section>
  );
}