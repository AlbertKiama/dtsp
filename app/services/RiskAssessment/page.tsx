import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, CheckCircle, ArrowRight, Phone, Search, FileText, Shield } from "lucide-react";
import { SEO, SecurityServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQPageSchema } from "@/components/seo";
import { ContentImage } from "@/components/media/ResponsiveImage";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Risk Assessment" },
];
const riskAssessmentImage = "/logo_android.png";

const features = [
  "Comprehensive site surveys",
  "Threat and vulnerability analysis",
  "Security recommendations",
  "Implementation support",
  "Compliance assessments",
  "Emergency planning review",
  "Access control evaluation",
  "Detailed written reports",
];

const benefits = [
  {
    icon: Search,
    title: "Thorough Analysis",
    description: "Our experts examine every aspect of your security posture to identify vulnerabilities.",
  },
  {
    icon: FileText,
    title: "Actionable Reports",
    description: "Detailed reports with prioritized recommendations and implementation guidance.",
  },
  {
    icon: Shield,
    title: "Expert Guidance",
    description: "Leverage our years of experience protecting properties across Nairobi.",
  },
];

const faqs = [
  {
    question: "What does a security risk assessment cover?",
    answer: "Our assessments cover physical security, access control, surveillance systems, lighting, perimeter security, emergency procedures, staff training, and potential threat scenarios specific to your location.",
  },
  {
    question: "How long does an assessment take?",
    answer: "The duration depends on the size and complexity of your property. Residential assessments typically take 2-4 hours, while commercial or industrial sites may require 1-2 days.",
  },
  {
    question: "Do you help implement the recommendations?",
    answer: "Yes, we provide full implementation support. We can supply and install recommended security systems, train staff, and provide ongoing consultation as you enhance your security.",
  },
];

export default function RiskAssessment() {
  return (
    <>
      <SEO
        title="Security Risk Assessment Kenya"
        description="Comprehensive security risk assessment services in Kenya. Professional audits, vulnerability analysis, and actionable recommendations for residential and commercial properties."
        canonical="/services/risk-assessment"
      />
      <SecurityServiceSchema
        serviceName="Security Risk Assessment"
        serviceDescription="Professional security risk assessment services in Kenya. Comprehensive audits and actionable recommendations for your security needs."
        image={riskAssessmentImage}
        serviceUrl="/services/risk-assessment"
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
              <ClipboardCheck className="h-4 w-4" />
              <span className="text-sm font-medium">Security Consulting</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Security Risk Assessment in Kenya
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Comprehensive security audits to identify vulnerabilities in your current setup. 
              We provide detailed reports with tailored recommendations for your specific needs.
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
                Professional Security Audits
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Understanding your security risks is the first step to effective protection. 
                Our risk assessment service provides a thorough evaluation of your current 
                security measures and identifies areas for improvement.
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
                src={riskAssessmentImage}
                alt="Security consultant conducting risk assessment in Nairobi"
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
            Why Get a Risk Assessment?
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
            Ready for a Security Assessment?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
            Schedule a free initial consultation to discuss your security concerns.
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
