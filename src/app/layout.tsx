import "./globals.css";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "The Learning Bridge | 11+ Preparation & Admissions Support",
  description:
    "Expert 11+ preparation, mock exams, admissions guidance, and personalised tutoring to help students succeed in grammar school entrance exams.",
  keywords: [
    "11+ tutoring",
    "grammar school admissions",
    "11 plus exam preparation",
    "mock exams",
    "school entrance exam help",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        
        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer (shows on every page) */}
        <Footer />

      </body>
    </html>
  );
}