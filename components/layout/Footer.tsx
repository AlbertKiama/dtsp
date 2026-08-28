import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { COMPANY_CONTACTS, PRIMARY_WHATSAPP, COMPANY_EMAIL } from "@/lib/constants";

const logo = "/logo_android.png";

const services = [
  { name: "Manned Guarding", href: "/services/manned-guarding" },
  { name: "Mobile Patrols", href: "/services/mobile-patrols" },
  { name: "Alarm Response", href: "/services/alarm-response" },
  { name: "CCTV & Surveillance", href: "/services/cctv-surveillance" },
  { name: "Risk Assessment", href: "/services/risk-assessment" },
  { name: "Event Security", href: "/services/event-security" },
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Industries", href: "/industries" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
];

const serviceAreas = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "All 47 Counties"];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <img src={logo} alt="Diamond Trail Security" className="h-14 w-auto" width={56} height={49} />
              <div>
                <span className="font-display text-lg font-bold">Diamond Trail</span>
                <span className="block text-sm text-primary-foreground/80">Security Services</span>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              3 years of trusted security solutions across Kenya. 
              Licensed, compliant, and committed to your safety.
            </p>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/${PRIMARY_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-accent rounded-full hover:bg-accent/90 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              {COMPANY_CONTACTS.phones.map((phone) => (
                <a
                  key={phone.number}
                  href={`tel:${phone.number}`}
                  className="p-2 bg-accent rounded-full hover:bg-accent/90 transition-colors"
                  aria-label={`Call ${phone.label}`}
                >
                  <Phone className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <nav aria-labelledby="footer-services-heading">
            <h3 id="footer-services-heading" className="font-display font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company column */}
          <nav aria-labelledby="footer-company-heading">
            <h3 id="footer-company-heading" className="font-display font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact column */}
          <address className="not-italic">
            <h3 className="font-display font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              {COMPANY_CONTACTS.phones.map((phone) => (
                <li key={phone.number}>
                  <a
                    href={`tel:${phone.number}`}
                    className="flex items-start gap-3 text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>{phone.number}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="flex items-start gap-3 text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{COMPANY_EMAIL}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{COMPANY_CONTACTS.address} (Head Office)</span>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="font-medium text-sm mb-2">Service Areas</h4>
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs px-2 py-1 bg-primary-foreground/10 rounded"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </address>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>&copy; {new Date().getFullYear()} Diamond Trail Security. All rights reserved.</p>
            <p>Licensed Security Provider | Serving All Kenya</p>
          </div>
        </div>
      </div>
    </footer>
  );
}