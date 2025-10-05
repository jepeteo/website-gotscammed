import { Metadata } from "next";
import { AlertCircle, ExternalLink, Globe } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { reportingAuthorities } from "@/config/site";

export const metadata: Metadata = {
  title: "Report a Scam",
  description:
    "Find official channels to report scams in your country. Get direct links to law enforcement agencies, consumer protection bureaus, and cybercrime units.",
};

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-asc-error/10 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-error/10 p-4">
              <AlertCircle className="h-12 w-12 text-asc-error" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            Report a Scam
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            Reporting scams helps authorities track and stop fraudsters. Find
            official reporting channels for your country below.
          </p>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="bg-asc-primary/10 border-l-4 border-asc-primary p-6 rounded-r-lg">
            <h3 className="text-lg font-semibold text-asc-neutral-900 mb-2 flex items-center">
              <Globe className="h-5 w-5 mr-2 text-asc-primary" />
              Important Information
            </h3>
            <ul className="space-y-2 text-asc-neutral-600">
              <li className="flex items-start">
                <span className="text-asc-primary mr-2">•</span>
                <span>
                  <strong className="text-asc-neutral-900">
                    GotScammed.org does not accept scam reports directly.
                  </strong>{" "}
                  We provide links to official authorities only.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-asc-primary mr-2">•</span>
                <span>
                  Always report to your local law enforcement or national
                  cybercrime unit first.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-asc-primary mr-2">•</span>
                <span>
                  Keep all evidence: emails, screenshots, transaction records,
                  and communication logs.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Reporting Authorities by Country */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-asc-neutral-900 mb-8">
            Official Reporting Channels by Country/Region
          </h2>

          {/* United States */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-asc-neutral-900 mb-4 flex items-center">
              <span className="text-3xl mr-3">🇺🇸</span> United States
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reportingAuthorities.US.map((authority) => (
                <Card
                  key={authority.acronym}
                  variant="bordered"
                  className="hover:border-asc-primary transition-colors"
                >
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>{authority.name}</span>
                      <span className="text-sm font-mono text-asc-primary">
                        {authority.acronym}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={authority.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-asc-primary hover:text-blue-700 font-medium transition-colors"
                    >
                      Visit Website
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* European Union */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-asc-neutral-900 mb-4 flex items-center">
              <span className="text-3xl mr-3">🇪🇺</span> European Union
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reportingAuthorities.EU.map((authority) => (
                <Card
                  key={authority.acronym}
                  variant="bordered"
                  className="hover:border-asc-primary transition-colors"
                >
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>{authority.name}</span>
                      <span className="text-sm font-mono text-asc-primary">
                        {authority.acronym}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={authority.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-asc-primary hover:text-blue-700 font-medium transition-colors"
                    >
                      Visit Website
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Greece */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-asc-neutral-900 mb-4 flex items-center">
              <span className="text-3xl mr-3">🇬🇷</span> Greece
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reportingAuthorities.GR.map((authority) => (
                <Card
                  key={authority.acronym}
                  variant="bordered"
                  className="hover:border-asc-primary transition-colors"
                >
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>{authority.name}</span>
                      <span className="text-sm font-mono text-asc-primary">
                        {authority.acronym}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={authority.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-asc-primary hover:text-blue-700 font-medium transition-colors"
                    >
                      Visit Website
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* United Kingdom */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-asc-neutral-900 mb-4 flex items-center">
              <span className="text-3xl mr-3">🇬🇧</span> United Kingdom
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reportingAuthorities.UK.map((authority) => (
                <Card
                  key={authority.acronym}
                  variant="bordered"
                  className="hover:border-asc-primary transition-colors"
                >
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                      <span>{authority.name}</span>
                      <span className="text-sm font-mono text-asc-primary">
                        {authority.acronym}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={authority.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-asc-primary hover:text-blue-700 font-medium transition-colors"
                    >
                      Visit Website
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-asc-neutral-100">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-asc-neutral-900 mb-6">
            After Reporting
          </h2>
          <p className="text-lg text-asc-neutral-600 mb-4">
            Once you&apos;ve filed an official report, consider these next
            steps:
          </p>
          <div className="space-y-4">
            <Card variant="bordered">
              <CardContent className="p-6">
                <h4 className="font-semibold text-asc-neutral-900 mb-2">
                  📱 Notify Your Financial Institutions
                </h4>
                <p className="text-sm text-asc-neutral-600">
                  Contact your bank, credit card company, or payment processor
                  immediately to report fraudulent transactions.
                </p>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardContent className="p-6">
                <h4 className="font-semibold text-asc-neutral-900 mb-2">
                  🔒 Secure Your Accounts
                </h4>
                <p className="text-sm text-asc-neutral-600">
                  Change passwords, enable two-factor authentication, and review
                  your account security settings.
                </p>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardContent className="p-6">
                <h4 className="font-semibold text-asc-neutral-900 mb-2">
                  💚 Seek Emotional Support
                </h4>
                <p className="text-sm text-asc-neutral-600">
                  Being scammed is traumatic. Visit our{" "}
                  <a
                    href="/recovery"
                    className="text-asc-primary hover:underline"
                  >
                    Recovery & Coping
                  </a>{" "}
                  page for mental health resources.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
