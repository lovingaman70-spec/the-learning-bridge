import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-xl font-bold">
              The Learning Bridge
            </h3>

            <p className="mt-4 text-slate-400">
              Bridging Potential. Building Futures.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <div className="space-y-2">
              <Link href="/" className="block text-slate-400 hover:text-white">
                Home
              </Link>

              <Link href="/about" className="block text-slate-400 hover:text-white">
                About
              </Link>

              <Link href="/programmes" className="block text-slate-400 hover:text-white">
                Programmes
              </Link>

              <Link href="/contact" className="block text-slate-400 hover:text-white">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Contact
            </h3>

            <p className="text-slate-400">
              hello@thelearningbridge.co.uk
            </p>

            <p className="text-slate-400 mt-2">
              United Kingdom
            </p>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">
          © {new Date().getFullYear()} The Learning Bridge. All rights reserved.
        </div>

      </div>
    </footer>
  );
}