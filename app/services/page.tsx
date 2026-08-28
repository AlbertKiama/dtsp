import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { SEO, BreadcrumbSchema } from "@/components/seo";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";
import { ContentImage } from "@/components/media/ResponsiveImage";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Our Services" },
];

const mannedGuardingImage = "/logo_android.png";
const mobilePatrolsImage = "/logo_android.png";
const alarmResponseImage = "/logo_android.png";
const cctvImage = "/logo_android.png";
const riskAssessmentImage = "/logo_android.png";
const eventSecurityImage = "/logo_android.png";

const services = [
  {
    image: mannedGuardingImage,
    imageAlt: "Professional security guard at building entrance in Nairobi",
    title: "Manned Guarding",
    description: "Professional, uniformed security guards for residential compounds, commercial buildings, and industrial sites. Our guards are trained, vetted, and equipped to handle various security situations.",
    href: "/services/manned-guarding",
    features: ["24/7 coverage available", "Uniformed officers", "Regular supervision", "Incident reporting"],
  },
  {
    image: mobilePatrolsImage,
    imageAlt: "Security patrol vehicle on duty in Nairobi residential area",
    title: "Mobile Patrols",
    description: "Regular patrol services with marked vehicles covering your area. Our mobile units provide visible deterrence and rapid response capabilities.",
    href: "/services/mobile-patrols",
    features: ["Scheduled patrols", "GPS tracked vehicles", "Rapid response", "Patrol reports"],
  },
  {
    image: alarmResponseImage,
    imageAlt: "Security control room with CCTV monitors for alarm response",
    title: "Alarm Response",
    description: "Immediate response to alarm activations at your property. Our teams are dispatched within minutes to investigate and secure your premises.",
    href: "/services/alarm-response",
    features: ["Fast response times", "Armed response available", "Alarm verification", "24/7 monitoring"],
  },
  {
    image: cctvImage,
    imageAlt: "Professional CCTV security cameras installed in Nairobi",
    title: "CCTV & Surveillance",
    description: "Complete surveillance solutions from installation to monitoring. We provide state-of-the-art camera systems with remote viewing capabilities.",
    href: "/services/cctv-surveillance",
    features: ["HD camera systems", "Remote monitoring", "Recording storage", "Maintenance included"],
  },
  {
    image: riskAssessmentImage,
    imageAlt: "Security consultant conducting risk assessment in Nairobi",
    title: "Risk Assessment",
    description: "Comprehensive security audits to identify vulnerabilities in your current setup. We provide detailed reports with actionable recommendations.",
    href: "/services/risk-assessment",
    features: ["Site surveys", "Threat analysis", "Security recommendations", "Implementation support"],
  },
  {
    image: eventSecurityImage,
    imageAlt: "Professional event security team at concert venue in Nairobi",
    title: "Event Security",
    description: "Professional security for corporate events, weddings, concerts, and private functions. Our event teams handle crowd management, access control, and VIP protection.",
    href: "/services/event-security",
    features: ["Crowd management", "VIP protection", "Access control", "Emergency response"],
  },
];

export default function Services() {
  return (
    <>
      <SEO
        title="Our Security Services"
        description="Comprehensive security services across Kenya: manned guarding, mobile patrols, alarm response, CCTV installation, risk assessment, and event security. Licensed by PSRA."
        canonical="/services"
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <PageBreadcrumb items={breadcrumbItems} />
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation direction="up">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
                Our Security Services
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                Comprehensive security solutions tailored to protect your home, business, 
                or event. All services delivered by trained, licensed professionals.
              </p>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="space-y-16">
            {services.map((service, index) => (
              <ScrollAnimation 
                key={service.title}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={0.1}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <h2 className="font-display text-3xl font-bold mb-4">{service.title}</h2>
                    <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="bg-accent hover:bg-accent/90">
                      <Link href={service.href}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <div className={`rounded-xl overflow-hidden shadow-lg ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}>
                    <ContentImage
                      src={service.image}
                      alt={service.imageAlt}
                      width={1280}
                      height={720}
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-accent text-accent-foreground">
        <div className="container text-center">
          <ScrollAnimation>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Need a Custom Security Solution?
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={0.1}>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              Every property is unique. Let us design a security plan tailored specifically to your needs.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Request a Free Assessment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-accent-foreground/30 text-accent-foreground bg-accent-foreground/10 hover:bg-accent-foreground/20">
                <a href={`tel:${PRIMARY_PHONE}`}>
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  );
}

