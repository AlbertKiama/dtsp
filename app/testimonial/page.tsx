import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight, Phone, Quote } from "lucide-react";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { SEO, BreadcrumbSchema } from "@/components/seo";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Client Testimonials" },
];

const testimonials = [
  {
    name: "James Mwangi",
    company: "Westlands Office Complex",
    service: "Manned Guarding",
    rating: 5,
    quote: "Diamond Trail Security has been providing security for our office building for over 2 years. Their guards are professional, punctual, and well-trained. We've had zero security incidents since they took over.",
  },
  {
    name: "Sarah Wanjiku",
    company: "Karen Residential Estate",
    service: "Mobile Patrols",
    rating: 5,
    quote: "The mobile patrol service gives us peace of mind. The response time is excellent, and the patrol reports are detailed. I highly recommend their services to any residential estate in Kenya.",
  },
  {
    name: "David Ochieng",
    company: "Kilimani Retail Store",
    service: "CCTV Installation",
    rating: 5,
    quote: "Excellent CCTV installation and ongoing support. The camera quality is outstanding, and I can view my store from anywhere on my phone. The installation team was professional and efficient.",
  },
  {
    name: "Grace Njeri",
    company: "Lavington Events Venue",
    service: "Event Security",
    rating: 5,
    quote: "We've used Diamond Trail for multiple corporate events. Their event security team is discrete yet effective. They handle crowd management professionally and ensure our guests feel safe.",
  },
  {
    name: "Peter Kimani",
    company: "Runda Homeowners Association",
    service: "Alarm Response",
    rating: 5,
    quote: "Fast response times and reliable service. When our alarm was triggered, they arrived within minutes and handled the situation professionally. Worth every shilling for the peace of mind.",
  },
  {
    name: "Elizabeth Akinyi",
    company: "Kileleshwa Apartment Complex",
    service: "Manned Guarding",
    rating: 5,
    quote: "The guards are courteous to residents and vigilant with visitors. We've noticed a significant improvement in security since partnering with Diamond Trail. Highly professional team.",
  },
];

export default function Testimonials() {
  return (
    <>
      <SEO
        title="Client Testimonials & Reviews"
        description="Read what our clients say about Diamond Trail Security. 500+ satisfied customers across Kenya trust us for manned guarding, patrols, CCTV, and event security services."
        canonical="/testimonials"
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <PageBreadcrumb items={breadcrumbItems} />
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation direction="up">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
                Client Testimonials
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                Hear from our satisfied clients across Kenya. We're proud of the trust 
                our clients place in us to protect what matters most.
              </p>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {testimonials.map((testimonial, index) => (
              <StaggerItem key={testimonial.name} index={index}>
                <div className="bg-card border border-border rounded-lg p-6 flex flex-col h-full">
                  <Quote className="h-8 w-8 text-accent/30 mb-4" aria-hidden="true" />
                  <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
                    ))}
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                    <div className="text-xs text-accent mt-1">{testimonial.service}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container">
          <ScrollAnimation className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Trusted by Hundreds
            </h2>
            <p className="text-muted-foreground text-lg">
              Join the growing number of satisfied clients who trust Diamond Trail Security.
            </p>
          </ScrollAnimation>
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-8" staggerDelay={0.1}>
            <StaggerItem>
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent">500+</div>
                <div className="text-muted-foreground mt-2">Happy Clients</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent">3+</div>
                <div className="text-muted-foreground mt-2">Years Experience</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent">98%</div>
                <div className="text-muted-foreground mt-2">Client Retention</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent">24/7</div>
                <div className="text-muted-foreground mt-2">Support Available</div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-accent text-accent-foreground">
        <div className="container text-center">
          <ScrollAnimation>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Ready to Join Our Satisfied Clients?
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={0.1}>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              Experience the Diamond Trail difference. Get a free security assessment today.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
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

      {/* Review Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://www.dtsp.co.ke/#organization",
            name: "Diamond Trail Security",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5",
              reviewCount: String(testimonials.length),
            },
            review: testimonials.map((t) => ({
              "@type": "Review",
              author: { "@type": "Person", name: t.name },
              reviewRating: { "@type": "Rating", ratingValue: String(t.rating) },
              reviewBody: t.quote,
              itemReviewed: { "@id": "https://www.dtsp.co.ke/#organization" },
            })),
          }),
        }}
      />
    </>
  );
}
