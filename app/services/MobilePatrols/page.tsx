import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Car, CheckCircle, ArrowRight, Phone, MapPin, Clock, Radio } from "lucide-react";
import { SEO, SecurityServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQPageSchema } from "@/components/seo";
import { ContentImage } from "@/components/media/ResponsiveImage";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Mobile Patrols" },
];
const mobilePatrolsImage = "/logo_android.png";

const features = [
  "Scheduled patrol routes",
  "GPS-tracked patrol vehicles",
  "Rapid response capability",
  "Detailed patrol reports",
  "Marked security vehicles",
  "Trained mobile response teams",
  "24/7 availability",
  "Real-time incident reporting",
];

const benefits = [
  {
    icon: MapPin,
    title: "Nationwide Coverage",
    description: "Our patrol units cover all major cities and regions across Kenya including Nairobi, Mombasa, Kisumu, and more.",
  },
  {
    icon: Clock,
    title: "Flexible Schedules",
    description: "Customized patrol schedules to match your security needs and peak vulnerability times.",
  },
  {
    icon: Radio,
    title: "Connected Teams",
    description: "All patrol units are radio-equipped and connected to our 24/7 control center.",
  },
];

const faqs = [
  {
    question: "How often do patrol units visit my property?",
    answer: "Patrol frequency is customized based on your security needs. Options range from hourly checks to multiple visits per night, with special attention during high-risk hours.",
  },
  {
    question: "What happens if an issue is detected during patrol?",
    answer: "Our patrol officers immediately report any security concerns to our control center and take appropriate action. You receive real-time notifications and detailed incident reports.",
  },
  {
    question: "Can I track patrol visits to my property?",
    answer: "Yes, we provide GPS-verified patrol reports showing exact visit times and duration. You can access these reports through our client portal or receive them via email.",
  },
];

export default function MobilePatrols() {
  return (
    <>
      <SEO
        title="Mobile Patrol Services Across Kenya"
        description="GPS-tracked mobile patrol security services covering all of Kenya. Regular patrol schedules, rapid response capability, detailed reporting. Serving Nairobi, Mombasa, and nationwide."
        canonical="/services/mobile-patrols"
      />
      <SecurityServiceSchema
        serviceName="Mobile Patrol Services"
        serviceDescription="Professional mobile patrol security services across Kenya. GPS-tracked vehicles for residential and commercial areas with rapid response capability."
        image={mobilePatrolsImage}
        serviceUrl="/services/mobile-patrols"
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
              <Car className="h-4 w-4" />
              <span className="text-sm font-medium">Mobile Security Services</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Mobile Patrol Security Across Kenya
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Regular patrol services with marked vehicles covering your area. Our mobile units provide 
              visible deterrence and rapid response across Kenya's neighborhoods.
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
                Professional Mobile Patrol Services
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our mobile patrol service provides cost-effective security coverage for properties that 
                don't require full-time guards. Regular patrols deter criminal activity and ensure 
                quick response to any security concerns.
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
                src={mobilePatrolsImage}
                alt="Security patrol vehicle on duty in Kenya"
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
            Why Choose Our Mobile Patrols?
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
            Need Mobile Patrol Services?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a customized patrol schedule for your property with a free security assessment.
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