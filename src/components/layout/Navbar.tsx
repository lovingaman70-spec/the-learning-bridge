"use client";

import Link from "next/link";

export default function Navbar() {
  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programmes", href: "/programmes" },
    { name: "Admissions", href: "/admissions" },
    { name: "Mock Exams", href: "/mock-exams" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="font-bold text-xl text-slate-900">
          The Learning Bridge
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-600 hover:text-teal-600 transition"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-700 transition"
        >
          Book Consultation
        </Link>

      </div>
    </header>
  );
}