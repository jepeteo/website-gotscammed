import Link from "next/link";
import { Shield, Twitter, Facebook } from "lucide-react";
import { navigation, siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-asc-neutral-200 bg-asc-neutral-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 group">
              <Shield className="h-8 w-8 text-asc-primary" />
              <span className="text-lg font-bold text-asc-neutral-900">
                GotScammed<span className="text-asc-primary">.org</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-asc-neutral-600 leading-relaxed">
              Professional resource hub for scam awareness, prevention, and
              recovery. Helping people stay safe online.
            </p>
          </div>

          {/* Main Links */}
          <div>
            <h3 className="text-sm font-semibold text-asc-neutral-900 uppercase tracking-wider">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.footer.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-asc-neutral-600 hover:text-asc-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-semibold text-asc-neutral-900 uppercase tracking-wider">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.footer.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-asc-neutral-600 hover:text-asc-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Info */}
          <div>
            <h3 className="text-sm font-semibold text-asc-neutral-900 uppercase tracking-wider">
              Connect
            </h3>
            <div className="mt-4 flex space-x-4">
              <a
                href={navigation.footer.social[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-asc-neutral-600 hover:text-asc-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href={navigation.footer.social[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-asc-neutral-600 hover:text-asc-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-6 text-xs text-asc-neutral-600">
              <strong className="text-asc-neutral-900">Disclaimer:</strong>{" "}
              GotScammed.org provides educational resources only. We are not a
              law enforcement agency or legal authority.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-asc-neutral-200 pt-8">
          <p className="text-center text-sm text-asc-neutral-600">
            © {currentYear} {siteConfig.name}. All rights reserved. Built to
            help protect consumers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
