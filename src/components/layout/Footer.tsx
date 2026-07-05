import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Story", href: "#story" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-wide py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Image
              src="/logo.svg"
              alt="SEMZON Engineering"
              width={180}
              height={36}
              className="h-9 w-auto brightness-0 invert mb-6"
            />
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Engineering precision industrial solutions since {company.founded}.
              Serving {company.countries.join(", ")}.
            </p>
            <div className="flex flex-col gap-3 text-sm text-white/70">
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-secondary" />
                {company.phone}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-secondary" />
                {company.email}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" />
                {company.location}
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6 text-white/90">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6 text-white/90">
              Services
            </h4>
            <ul className="space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href="#services"
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6 text-white/90">
              Global Reach
            </h4>
            <ul className="space-y-3">
              {company.countries.map((country) => (
                <li key={country} className="text-sm text-white/70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  {country}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-sm text-white/50">
            Engineering Tomorrow&apos;s Industrial Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
