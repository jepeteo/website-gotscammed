import { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  BookOpen,
  AlertTriangle,
  Shield,
  ExternalLink,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Essential tools, official agencies, and security resources to help you stay protected from scams and fraud.",
};

const resources = {
  reporting: [
    {
      name: "FBI Internet Crime Complaint Center",
      url: "https://www.ic3.gov/",
      region: "US",
    },
    {
      name: "Federal Trade Commission",
      url: "https://reportfraud.ftc.gov/",
      region: "US",
    },
    {
      name: "Europol Report Cybercrime",
      url: "https://www.europol.europa.eu/report-a-crime",
      region: "EU",
    },
    {
      name: "Action Fraud UK",
      url: "https://www.actionfraud.police.uk/",
      region: "UK",
    },
  ],
  tools: [
    {
      name: "WHOIS Lookup",
      url: "https://www.whois.com/",
      description: "Check domain ownership and registration details",
    },
    {
      name: "VirusTotal",
      url: "https://www.virustotal.com/",
      description: "Analyze suspicious files and URLs for malware",
    },
    {
      name: "Have I Been Pwned",
      url: "https://haveibeenpwned.com/",
      description: "Check if your email has been compromised in a data breach",
    },
    {
      name: "Google Safe Browsing",
      url: "https://transparencyreport.google.com/safe-browsing/search",
      description: "Check if a website is flagged as dangerous",
    },
  ],
  security: [
    {
      name: "US-CERT",
      url: "https://www.cisa.gov/",
      description: "US Cybersecurity and Infrastructure Security Agency",
    },
    {
      name: "NCSC UK",
      url: "https://www.ncsc.gov.uk/",
      description: "National Cyber Security Centre (UK)",
    },
    {
      name: "StaySafeOnline.org",
      url: "https://staysafeonline.org/",
      description: "National Cybersecurity Alliance resources",
    },
  ],
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-asc-neutral-100 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-accent/10 p-4">
              <BookOpen className="h-12 w-12 text-asc-accent" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            Resources & Tools
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            Essential links, tools, and agencies to help you verify information,
            report scams, and stay protected online.
          </p>
        </div>
      </section>

      {/* Quick Links to Internal Resources */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-asc-neutral-900 mb-6">
            GotScammed.org Resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/scams">
              <Card
                interactive
                variant="bordered"
                className="h-full hover:border-asc-primary"
              >
                <CardContent className="p-6">
                  <AlertTriangle className="h-8 w-8 text-asc-error mb-3" />
                  <h3 className="font-semibold text-asc-neutral-900 mb-2">
                    Scam Types
                  </h3>
                  <p className="text-sm text-asc-neutral-600">
                    Learn about common scams and how to recognize them.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/guides">
              <Card
                interactive
                variant="bordered"
                className="h-full hover:border-asc-primary"
              >
                <CardContent className="p-6">
                  <Shield className="h-8 w-8 text-asc-primary mb-3" />
                  <h3 className="font-semibold text-asc-neutral-900 mb-2">
                    Protection Guides
                  </h3>
                  <p className="text-sm text-asc-neutral-600">
                    Step-by-step guides to protect yourself online.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/recovery">
              <Card
                interactive
                variant="bordered"
                className="h-full hover:border-asc-primary"
              >
                <CardContent className="p-6">
                  <FileText className="h-8 w-8 text-asc-accent mb-3" />
                  <h3 className="font-semibold text-asc-neutral-900 mb-2">
                    Recovery & Coping
                  </h3>
                  <p className="text-sm text-asc-neutral-600">
                    Steps to take after being scammed.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/alerts">
              <Card
                interactive
                variant="bordered"
                className="h-full hover:border-asc-primary"
              >
                <CardContent className="p-6">
                  <AlertTriangle className="h-8 w-8 text-asc-warning mb-3" />
                  <h3 className="font-semibold text-asc-neutral-900 mb-2">
                    Scam Alerts
                  </h3>
                  <p className="text-sm text-asc-neutral-600">
                    Latest trending scams and warnings.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Reporting Authorities */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-asc-neutral-100">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-asc-neutral-900 mb-6">
            Official Reporting Authorities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.reporting.map((resource) => (
              <Card key={resource.name} variant="bordered">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{resource.name}</CardTitle>
                    <Badge variant="neutral" size="sm">
                      {resource.region}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <a
                    href={resource.url}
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
      </section>

      {/* Online Security Tools */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-asc-neutral-900 mb-6">
            Security & Verification Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.tools.map((tool) => (
              <Card key={tool.name} variant="bordered">
                <CardHeader>
                  <CardTitle className="text-lg">{tool.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-asc-neutral-600 mb-3">
                    {tool.description}
                  </p>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-asc-primary hover:text-blue-700 font-medium transition-colors"
                  >
                    Use Tool
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cybersecurity Organizations */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-asc-neutral-100">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-asc-neutral-900 mb-6">
            Cybersecurity Organizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.security.map((org) => (
              <Card key={org.name} variant="bordered">
                <CardHeader>
                  <CardTitle className="text-lg">{org.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-asc-neutral-600 mb-3">
                    {org.description}
                  </p>
                  <a
                    href={org.url}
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
      </section>
    </div>
  );
}
