import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bell, CheckCircle, ArrowRight, Phone, Zap, Shield, Clock } from "lucide-react";
import { SEO, SecurityServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQPageSchema } from "@/components/seo";
import { ContentImage } from "@/components/media/ResponsiveImage";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Alarm Response" },
];
const alarmResponseImage = "/logo_android.png";

const features = [
  "Fast response times",
  "Armed response available",
  "Alarm verification protocols",
  "24/7 monitoring center",
  "Multiple response units",
  "Direct police liaison",
  "False alarm management",
  "Post-incident reporting",
];

const benefits = [
  {
    icon: Zap,
    title: "Rapid Response",
    description: "Our response teams are strategically positioned across Kenya for the fastest possible response times.",
  },
  {
    icon: Shield,
    title: "Armed Response",
    description: "Licensed armed response officers available for high-risk situations and premium clients.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round-the-clock monitoring and response capability, every day of the year.",
  },
];

const faqs = [
  {
    question: "What is your average response time?",
    answer: "Our average response time is under 10 minutes for most urban areas. Response times vary based on location and traffic conditions, but we prioritize getting to you as quickly as possible.",
  },
  {
    question: "Do you respond to all types of alarms?",
    answer: "Yes, we respond to intrusion alarms, panic alarms, fire alarms, and duress signals. Our control center verifies the alarm type and dispatches the appropriate response.",
  },
  {
    question: "What happens after an alarm response?",
    answer: "After securing your property, our team provides a detailed incident report. We coordinate with police if needed and assist with any follow-up security measures required.",
  },
];

export default function AlarmResponse() {
  return (
    <>
      <SEO
        title="Alarm Response Services in Kenya"
        description="Rapid alarm response services with under 10-minute response times in urban areas. 24/7 armed and unarmed response across Kenya. Connect your alarm system today."
        canonical="/services/alarm-response"
      />
      <SecurityServiceSchema
        serviceName="Alarm Response Services"
        serviceDescription="Rapid alarm response services across Kenya. 24/7 armed and unarmed response to alarm activations with fast response times."
        image={alarmResponseImage}
        serviceUrl="/services/alarm-response"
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
              <Bell className="h-4 w-4" />
              <span className="text-sm font-medium">Emergency Response Services</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Alarm Response Services in Kenya
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Immediate response to alarm activations at your property. Our teams are dispatched within 
              minutes to investigate and secure your premises across Kenya.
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
                Rapid Alarm Response Services
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                When your alarm is triggered, every second counts. Our alarm response service ensures 
                that trained security personnel are dispatched immediately to investigate and protect 
                your property.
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
                src={alarmResponseImage}
                alt="Security control room with multiple CCTV monitors for alarm response"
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
            Why Choose Our Alarm Response?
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
            Need Alarm Response Services?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
            Connect your alarm system to our 24/7 response center for immediate protection.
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