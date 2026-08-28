import Link from "next/link";
import { CheckCircle, ArrowRight, Award, Clock, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const trustIndicators = [
  "Licensed by Private Security Regulatory Authority (PSRA)",
  "Fully insured and bonded",
  "Trained and vetted security personnel",
  "Quick response times across Kenya",
];

const trustCards = [
  {
    icon: Award,
    title: "Licensed & Certified",
    description: "Fully licensed by PSRA and compliant with all Kenyan security regulations.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round-the-clock security coverage and emergency response services.",
  },
  {
    icon: Users,
    title: "Trained Personnel",
    description: "All guards undergo rigorous training and background verification.",
  },
  {
    icon: MapPin,
    title: "Nationwide Coverage",
    description: "Serving clients across all 47 counties in Kenya.",
  },
];

export function IndexTrust() {
  return (
    <section className="py-16 lg:py-24 bg-secondary content-auto" aria-labelledby="trust-heading">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollAnimation direction="left">
            <h2 id="trust-heading" className="font-display text-3xl sm:text-4xl font-bold mb-6">
              Why Choose Diamond Trail Security?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              With 3 years of experience in Kenya&apos;s security industry, we understand the unique
              challenges faced by businesses and residents nationwide. Our commitment to professionalism,
              fast response, and trust sets us apart.
            </p>
            <ul className="space-y-4">
              {trustIndicators.map((indicator) => (
                <li key={indicator} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{indicator}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90">
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </ScrollAnimation>
          <StaggerContainer className="grid grid-cols-2 gap-4">
            {trustCards.map((card, index) => (
              <StaggerItem key={card.title} index={index}>
                <div className="bg-card p-6 rounded-lg border border-border h-full">
                  <card.icon className="h-10 w-10 text-accent mb-4" aria-hidden="true" />
                  <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

