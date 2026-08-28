import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, ArrowRight, Phone, Users, Clock, Award } from "lucide-react";
import { SEO, SecurityServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQPageSchema } from "@/components/seo";
import { ContentImage } from "@/components/media/ResponsiveImage";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Manned Guarding" },
];
const mannedGuardingImage = "/logo_android.png";

const features = [
  "24/7 security coverage available",
  "Uniformed and professional guards",
  "Regular supervision and quality checks",
  "Comprehensive incident reporting",
  "Background-verified personnel",
  "Trained in emergency response",
  "Access control management",
  "Visitor management systems",
];

const benefits = [
  {
    icon: Users,
    title: "Trained Personnel",
    description: "All guards undergo rigorous training and background verification before deployment.",
  },
  {
    icon: Clock,
    title: "Round-the-Clock Service",
    description: "24/7 coverage with flexible shift patterns to match your operational needs.",
  },
  {
    icon: Award,
    title: "Licensed & Insured",
    description: "Fully PSRA licensed with comprehensive liability insurance coverage.",
  },
];

const faqs = [
  {
    question: "What training do your security guards receive?",
    answer: "All our guards undergo comprehensive training including first aid, fire safety, conflict resolution, customer service, and emergency response procedures. They are also trained in using security equipment and reporting systems.",
  },
  {
    question: "How quickly can you deploy guards to my premises?",
    answer: "For urgent requirements, we can typically deploy guards within 24-48 hours. For planned deployments, we work with you to ensure proper site familiarization and briefing.",
  },
  {
    question: "Do you provide armed or unarmed guards?",
    answer: "We provide both armed and unarmed guards depending on your security requirements and risk assessment. Armed guards are deployed with proper licensing and additional training.",
  },
];

export default function MannedGuarding() {
  return (
    <>
      <SEO
        title="Manned Guarding Services in Kenya"
        description="Professional security guards for residential, commercial, and industrial properties across Kenya. 24/7 coverage, trained personnel, PSRA licensed. Get a free quote today."
        canonical="/services/manned-guarding"
      />
      <SecurityServiceSchema
        serviceName="Manned Guarding Services"
        serviceDescription="Professional manned guarding services across Kenya. Trained security guards for residential, commercial, and industrial properties with 24/7 coverage."
        image={mannedGuardingImage}
        serviceUrl="/services/manned-guarding"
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
              <Shield className="h-4 w-4" />
              <span className="text-sm font-medium">Professional Security Services</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Manned Guarding Services in Kenya
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Professional, trained security personnel for your residential compound, commercial building, 
              or industrial site. Trusted protection across Kenya including Nairobi, Mombasa, and all major cities.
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
                Comprehensive Security Guard Services
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our manned guarding service provides visible deterrence and rapid response capability 
                for your property. Every guard is carefully vetted, professionally trained, and equipped 
                to handle various security situations.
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
            <div className="rounded-lg overflow-hidden shadow-lg">
              <ContentImage
                src={mannedGuardingImage}
                alt="Professional security guard at building entrance in Kenya"
                width={1280}
                height={720}
                className="w-full h-full object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Why Choose Our Manned Guarding?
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
            Need Security Guards for Your Property?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a free security assessment and customized quote for your manned guarding needs.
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