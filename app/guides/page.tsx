import { Metadata } from "next";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Protection Guides",
  description:
    "Step-by-step guides to help you stay safe online and protect yourself from scams.",
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-asc-neutral-100 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-primary/10 p-4">
              <BookOpen className="h-12 w-12 text-asc-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            Protection Guides
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            Practical guides and checklists to help you stay protected online.
          </p>
          <div className="mt-8 p-6 bg-asc-primary/10 rounded-lg">
            <p className="text-asc-neutral-900 font-medium">
              📝 Content coming soon! Comprehensive protection guides with
              downloadable checklists will be added here.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
