import { Metadata } from "next";
import { Shield, Target, Users, Heart } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GotScammed.org's mission to provide trustworthy scam awareness, prevention resources, and recovery support to consumers worldwide.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-asc-neutral-100 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-primary/10 p-4">
              <Shield className="h-12 w-12 text-asc-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            About GotScammed.org
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            A professional, trustworthy resource hub dedicated to helping people
            recognize, avoid, and recover from scams.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-asc-neutral-900 mb-6">
            Our Mission
          </h2>
          <p className="text-lg text-asc-neutral-600 leading-relaxed mb-4">
            Scams are increasing globally, affecting millions of people across
            all demographics. Victims often feel isolated, ashamed, and unsure
            where to turn for help.
          </p>
          <p className="text-lg text-asc-neutral-600 leading-relaxed mb-4">
            <strong className="text-asc-neutral-900">GotScammed.org</strong>{" "}
            exists to change that. We provide clear, calm, and professional
            information to help you:
          </p>
          <ul className="space-y-3 text-lg text-asc-neutral-600 mb-6">
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">•</span>
              <span>Recognize the warning signs of common scams</span>
            </li>
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">•</span>
              <span>Protect yourself and your loved ones</span>
            </li>
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">•</span>
              <span>Find official reporting channels</span>
            </li>
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">•</span>
              <span>
                Recover financially and emotionally after being scammed
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-asc-neutral-100">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-asc-neutral-900 text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card variant="bordered">
              <CardHeader>
                <div className="rounded-full bg-asc-primary/10 p-3 w-fit mb-4">
                  <Target className="h-6 w-6 text-asc-primary" />
                </div>
                <CardTitle className="text-xl">Professional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-asc-neutral-600">
                  We provide accurate, well-researched information backed by
                  reputable sources and cybersecurity experts.
                </p>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardHeader>
                <div className="rounded-full bg-asc-accent/10 p-3 w-fit mb-4">
                  <Shield className="h-6 w-6 text-asc-accent" />
                </div>
                <CardTitle className="text-xl">Trustworthy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-asc-neutral-600">
                  We never sell your data or partner with suspicious entities.
                  Our content is transparent, honest, and free.
                </p>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardHeader>
                <div className="rounded-full bg-blue-500/10 p-3 w-fit mb-4">
                  <Users className="h-6 w-6 text-blue-500" />
                </div>
                <CardTitle className="text-xl">Accessible</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-asc-neutral-600">
                  Our content is designed for everyone—regardless of technical
                  knowledge, age, or background.
                </p>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardHeader>
                <div className="rounded-full bg-pink-500/10 p-3 w-fit mb-4">
                  <Heart className="h-6 w-6 text-pink-500" />
                </div>
                <CardTitle className="text-xl">Empathetic</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-asc-neutral-600">
                  We understand that being scammed is traumatic. Our tone is
                  calm, supportive, and never judgmental.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="bg-asc-warning/10 border-l-4 border-asc-warning p-6 rounded-r-lg">
            <h3 className="text-xl font-semibold text-asc-neutral-900 mb-3">
              Important Disclaimer
            </h3>
            <p className="text-asc-neutral-600 leading-relaxed">
              <strong>
                GotScammed.org is not a law enforcement agency or legal
                authority.
              </strong>{" "}
              We provide educational resources and guidance only. For official
              scam reports, please use the official reporting channels linked on
              our{" "}
              <a href="/report" className="text-asc-primary hover:underline">
                Report a Scam
              </a>{" "}
              page. Always consult with legal professionals for legal advice.
            </p>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-asc-neutral-100">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-asc-neutral-900 mb-6">
            The Future of GotScammed.org
          </h2>
          <p className="text-lg text-asc-neutral-600 leading-relaxed mb-4">
            We&apos;re just getting started. In upcoming phases, we plan to
            introduce:
          </p>
          <ul className="text-left max-w-2xl mx-auto space-y-3 text-lg text-asc-neutral-600">
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">🔍</span>
              <span>
                <strong className="text-asc-neutral-900">
                  Community Reporting:
                </strong>{" "}
                A moderated database where users can report and search for scams
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">🤖</span>
              <span>
                <strong className="text-asc-neutral-900">
                  AI Scam Checker:
                </strong>{" "}
                Tools to analyze suspicious emails and URLs
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">🗺️</span>
              <span>
                <strong className="text-asc-neutral-900">Scam Heatmap:</strong>{" "}
                Visualizing trending scams by region
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-asc-primary mr-2">🌍</span>
              <span>
                <strong className="text-asc-neutral-900">
                  Multi-language Support:
                </strong>{" "}
                Greek, French, and German translations
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
