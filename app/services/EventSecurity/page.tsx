import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, CheckCircle, ArrowRight, Phone, Star, Shield, Clock } from "lucide-react";
import { SEO, SecurityServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQPageSchema } from "@/components/seo";
import { ContentImage } from "@/components/media/ResponsiveImage";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Event Security" },
];
const eventSecurityImage = "/logo_android.png";

const features = [
  "Crowd management",
  "VIP protection services",
  "Access control",
  "Emergency response planning",
  "Uniformed event guards",
  "Bag screening services",
  "Parking management",
  "Post-event security",
];

const eventTypes = [
  "Corporate conferences",
  "Weddings and receptions",
  "Concerts and festivals",
  "Private parties",
  "Product launches",
  "Sports events",
  "Religious gatherings",
  "Exhibition and trade shows",
];

const benefits = [
  {
    icon: Star,
    title: "VIP Protection",
    description: "Discreet close protection for high-profile guests and VIPs at your event.",
  },
  {
    icon: Shield,
    title: "Trained Teams",
    description: "Event security specialists with experience in crowd management and emergency response.",
  },
  {
    icon: Clock,
    title: "Full Coverage",
    description: "Security coverage from setup through teardown, ensuring protection at every stage.",
  },
];

const faqs = [
  {
    question: "How many security personnel do I need for my event?",
    answer: "The number depends on event size, venue, expected attendance, and risk level. As a general guideline, we recommend 1 guard per 100 guests for low-risk events and more for higher-risk situations. We'll provide a tailored recommendation during consultation.",
  },
  {
    question: "Do you provide security for outdoor events?",
    answer: "Yes, we provide security for both indoor and outdoor events. For outdoor events, we address additional considerations like perimeter security, multiple entry points, and weather contingencies.",
  },
  {
    question: "How far in advance should I book event security?",
    answer: "We recommend booking at least 2-4 weeks in advance for standard events. For large events or those requiring specialized services like VIP protection, earlier booking ensures proper planning and staffing.",
  },
];

export default function EventSecurity() {
  return (
    <>
      <SEO
        title="Event Security Services Kenya"
        description="Professional event security for corporate events, weddings, concerts, and private functions across Kenya. VIP protection, crowd management, and access control services."
        canonical="/services/event-security"
      />
      <SecurityServiceSchema
        serviceName="Event Security Services"
        serviceDescription="Professional event security services across Kenya. Crowd management, VIP protection, and access control for all event types."
        image={eventSecurityImage}
        serviceUrl="/services/event-security"
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <LocalBusinessSchema />
      <FAQPageSchema faqs={faqs} />
      <PageBreadcrumb items={breadcrumbItems} />
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent mb-6">
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">Event Security Services</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Event Security Services Across Kenya
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Professional security for corporate events, weddings, concerts, and private functions. 
              Our event teams handle crowd management, access control, and VIP protection nationwide.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display text-3xl font-bold mb-6">
                Complete Event Security Solutions
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                From intimate gatherings to large-scale events, we provide professional security 
                that allows you and your guests to enjoy the occasion with peace of mind.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <ContentImage
                  src={eventSecurityImage}
                  alt="Professional event security team at venue in Kenya"
                  width={1280}
                  height={720}
                  className="w-full h-auto object-cover aspect-video"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold mb-4">Events We Secure</h3>
                <div className="grid grid-cols-2 gap-3">
                  {eventTypes.map((type) => (
                    <div key={type} className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span className="text-sm">{type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Why Choose Our Event Security?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-card p-6 rounded-lg border border-border text-center">
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24">
        <div className="container max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="bg-secondary p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Planning an Event?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
            Let us handle the security so you can focus on making your event a success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                Request a Free Quote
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
        </div>
      </section>
    </>
  );
}