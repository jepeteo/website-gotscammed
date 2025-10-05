"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

// Mock data - will be replaced with real MDX content later
const alerts = [
  {
    id: "1",
    title: "New PayPal phishing campaign targeting users worldwide",
    excerpt:
      "Scammers are sending fake PayPal security alerts asking users to verify their accounts. Learn how to identify these fraudulent emails.",
    severity: "critical" as const,
    date: "2025-10-04",
    category: "Phishing",
  },
  {
    id: "2",
    title: "Romance scam increases on dating apps during holiday season",
    excerpt:
      "Authorities report a 40% surge in romance scams as scammers exploit emotional vulnerability during the holiday period.",
    severity: "warning" as const,
    date: "2025-10-03",
    category: "Romance",
  },
  {
    id: "3",
    title: "Fake Amazon delivery text messages spreading rapidly",
    excerpt:
      "A new SMS scam impersonating Amazon delivery notifications is tricking users into clicking malicious links.",
    severity: "warning" as const,
    date: "2025-10-02",
    category: "SMS",
  },
];

export function AlertList() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "error";
      case "warning":
        return "warning";
      default:
        return "neutral";
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-asc-neutral-100">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-6 w-6 text-asc-warning" />
              <h2 className="text-3xl font-bold text-asc-neutral-900">
                Latest Scam Alerts
              </h2>
            </div>
            <p className="text-lg text-asc-neutral-600">
              Stay informed about the newest threats and trending scams.
            </p>
          </div>
          <Link
            href="/alerts"
            className="hidden sm:block text-sm font-medium text-asc-primary hover:text-blue-700 transition-colors"
          >
            View all alerts →
          </Link>
        </div>

        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/alerts/${alert.id}`}>
                <Card
                  interactive
                  className="hover:border-asc-primary border border-transparent transition-all"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            variant={getSeverityColor(alert.severity)}
                            size="sm"
                          >
                            {alert.severity.toUpperCase()}
                          </Badge>
                          <Badge variant="neutral" size="sm">
                            {alert.category}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl mb-2 hover:text-asc-primary transition-colors">
                          {alert.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-asc-neutral-600 leading-relaxed mb-3">
                      {alert.excerpt}
                    </p>
                    <div className="flex items-center text-sm text-asc-neutral-600">
                      <Clock className="h-4 w-4 mr-1" />
                      {new Date(alert.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/alerts"
            className="text-sm font-medium text-asc-primary hover:text-blue-700 transition-colors"
          >
            View all alerts →
          </Link>
        </div>
      </div>
    </section>
  );
}
