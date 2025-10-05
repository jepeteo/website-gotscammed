import { Metadata } from "next";
import { Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Recovery & Coping",
  description:
    "Immediate steps, financial recovery options, and emotional support resources for scam victims.",
};

export default function RecoveryPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-asc-neutral-100 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-accent/10 p-4">
              <Heart className="h-12 w-12 text-asc-accent" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            Recovery & Coping
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            Steps to recover financially and emotionally after being scammed.
          </p>
          <div className="mt-8 p-6 bg-asc-primary/10 rounded-lg">
            <p className="text-asc-neutral-900 font-medium">
              📝 Content coming soon! This section will include immediate action
              steps, financial recovery guides, mental health resources, and
              template letters.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
