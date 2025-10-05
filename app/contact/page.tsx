import { Metadata } from "next";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the GotScammed.org team. We're here to help with questions and feedback.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-asc-neutral-100 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-asc-primary/10 p-4">
              <Mail className="h-12 w-12 text-asc-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-asc-neutral-900 sm:text-5xl mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-asc-neutral-600 leading-relaxed">
            Have a question or feedback? We&apos;d love to hear from you.
          </p>
          <div className="mt-8 p-6 bg-asc-warning/10 border-l-4 border-asc-warning rounded-r-lg text-left">
            <p className="text-asc-neutral-900 font-medium mb-2">
              ⚠️ Important Notice
            </p>
            <p className="text-asc-neutral-600">
              <strong>
                GotScammed.org does not accept scam reports via this contact
                form.
              </strong>{" "}
              Please use the official reporting channels on our{" "}
              <a href="/report" className="text-asc-primary hover:underline">
                Report a Scam
              </a>{" "}
              page.
            </p>
          </div>
          <div className="mt-8 p-6 bg-asc-primary/10 rounded-lg">
            <p className="text-asc-neutral-900 font-medium">
              📝 Contact form coming soon! For now, you can reach us at:{" "}
              <a
                href="mailto:hello@gotscammed.org"
                className="text-asc-primary hover:underline"
              >
                hello@gotscammed.org
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
