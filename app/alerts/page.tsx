import { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Scam Alerts",
  description:
    "Latest scam alerts, trending fraud schemes, and timely warnings to keep you informed.",
};

export default function AlertsPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-asc-neutral-100 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-warning/10 p-4">
              <AlertTriangle className="h-12 w-12 text-asc-warning" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            Scam Alerts
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            Stay informed about the latest scam trends and emerging threats.
          </p>
          <div className="mt-8 p-6 bg-asc-primary/10 rounded-lg">
            <p className="text-asc-neutral-900 font-medium">
              📝 Content coming soon! This will be a regularly updated blog with
              timely scam alerts, monthly roundups, and expert insights.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
