import { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Scam Types",
  description:
    "Learn about different types of scams, how to recognize them, and protect yourself.",
};

export default function ScamsPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-asc-neutral-100 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-error/10 p-4">
              <ShieldCheck className="h-12 w-12 text-asc-error" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            Scam Types
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            Comprehensive guides on recognizing and avoiding different types of
            scams.
          </p>
          <div className="mt-8 p-6 bg-asc-primary/10 rounded-lg">
            <p className="text-asc-neutral-900 font-medium">
              📝 Content coming soon! Individual scam type pages will be added
              with detailed guides, red flags, prevention tips, and real
              examples.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
