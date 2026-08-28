import Link from "next/link";
import {
  Shield,
  Car,
  Bell,
  Camera,
  ClipboardCheck,
  Users,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const services = [
  {
    icon: Shield,
    title: "Manned Guarding",
    description:
      "Professional, trained security personnel for your premises. 24/7 protection for residential and commercial properties.",
    href: "/services/manned-guarding",
  },
  {
    icon: Car,
    title: "Mobile Patrols",
    description:
      "Regular patrol services covering your area. Quick response teams ensuring continuous security coverage.",
    href: "/services/mobile-patrols",
  },
  {
    icon: Bell,
    title: "Alarm Response",
    description:
      "Rapid response to alarm activations. Our teams are dispatched immediately to investigate and secure your property.",
    href: "/services/alarm-response",
  },
  {
    icon: Camera,
    title: "CCTV & Surveillance",
    description:
      "State-of-the-art surveillance systems installation and monitoring. Keep eyes on your property at all times.",
    href: "/services/cctv-surveillance",
  },
  {
    icon: ClipboardCheck,
    title: "Risk Assessment",
    description:
      "Comprehensive security audits to identify vulnerabilities. Tailored recommendations for your specific needs.",
    href: "/services/risk-assessment",
  },
  {
    icon: Users,
    title: "Event Security",
    description:
      "Professional security for corporate events, weddings, and private functions. Crowd management and VIP protection.",
    href: "/services/event-security",
  },
];

export function IndexServices() {
  return (
    <section className="py-16 lg:py-24 content-auto" aria-labelledby="services-heading">
      <div className="container">
        <ScrollAnimation className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="services-heading" className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Comprehensive Security Services
          </h2>
          <p className="text-muted-foreground text-lg">
            From manned guarding to advanced surveillance systems, we provide complete security solutions
            tailored to your specific needs.
          </p>
        </ScrollAnimation>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <StaggerItem key={service.title} index={index}>
              <Link
                href={service.href}
                className="group p-6 bg-card border border-border rounded-lg hover:border-accent hover:shadow-lg transition-all duration-200 block h-full"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <service.icon className="h-6 w-6 text-accent group-hover:text-accent-foreground" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                <div className="mt-4 flex items-center text-accent font-medium text-sm">
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollAnimation className="text-center mt-10">
          <Button asChild size="lg" variant="outline">
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </ScrollAnimation>
      </div>
    </section>
  );
}

