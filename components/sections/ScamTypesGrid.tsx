"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Heart,
  TrendingUp,
  ShoppingBag,
  Phone,
  Briefcase,
  Bitcoin,
  MonitorSmartphone,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

const scamTypes = [
  {
    title: "Phishing & Email Scams",
    description:
      "Fake emails, messages, and websites designed to steal your personal information.",
    icon: Mail,
    color: "text-asc-error",
    bgColor: "bg-asc-error/10",
    href: "/scams/phishing",
  },
  {
    title: "Romance Scams",
    description:
      "Online relationships that turn out to be elaborate schemes to steal your money.",
    icon: Heart,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    href: "/scams/romance",
  },
  {
    title: "Investment Fraud",
    description:
      "Too-good-to-be-true investment opportunities and pyramid schemes.",
    icon: TrendingUp,
    color: "text-asc-warning",
    bgColor: "bg-asc-warning/10",
    href: "/scams/investment",
  },
  {
    title: "Online Shopping Scams",
    description:
      "Fake stores, counterfeit products, and payment fraud on e-commerce sites.",
    icon: ShoppingBag,
    color: "text-asc-primary",
    bgColor: "bg-asc-primary/10",
    href: "/scams/shopping",
  },
  {
    title: "Phone & SMS Scams",
    description:
      "Fraudulent calls and text messages from scammers impersonating legitimate entities.",
    icon: Phone,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    href: "/scams/phone",
  },
  {
    title: "Job & Recruitment Scams",
    description:
      "Fake job offers that ask for money upfront or steal your personal data.",
    icon: Briefcase,
    color: "text-asc-accent",
    bgColor: "bg-asc-accent/10",
    href: "/scams/job",
  },
  {
    title: "Crypto & NFT Scams",
    description:
      "Fraudulent cryptocurrency schemes, fake wallets, and NFT rug pulls.",
    icon: Bitcoin,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    href: "/scams/crypto",
  },
  {
    title: "Tech Support Scams",
    description:
      "Fake tech support calls claiming your computer has a virus or security issue.",
    icon: MonitorSmartphone,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    href: "/scams/tech-support",
  },
];

export function ScamTypesGrid() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-asc-neutral-900 sm:text-4xl">
            Common Scam Types
          </h2>
          <p className="mt-4 text-lg text-asc-neutral-600 max-w-2xl mx-auto">
            Learn to recognize the warning signs of the most prevalent scams
            targeting consumers today.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {scamTypes.map((scam, index) => {
            const Icon = scam.icon;
            return (
              <motion.div
                key={scam.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link href={scam.href}>
                  <Card
                    interactive
                    variant="bordered"
                    className="h-full hover:border-asc-primary transition-colors"
                  >
                    <CardHeader>
                      <div
                        className={`inline-flex rounded-lg p-3 ${scam.bgColor} mb-4`}
                      >
                        <Icon className={`h-6 w-6 ${scam.color}`} />
                      </div>
                      <CardTitle className="text-lg">{scam.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {scam.description}
                      </CardDescription>
                      <div className="mt-4 flex items-center text-sm font-medium text-asc-primary">
                        Learn more
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/scams">
            <button className="text-sm font-medium text-asc-primary hover:text-blue-700 transition-colors inline-flex items-center">
              View all scam types
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
