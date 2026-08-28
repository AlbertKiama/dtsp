import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Camera, CheckCircle, ArrowRight, Phone, Eye, HardDrive, Wifi } from "lucide-react";
import { SEO, SecurityServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQPageSchema } from "@/components/seo";
import { ContentImage } from "@/components/media/ResponsiveImage";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "CCTV Surveillance" },
];
const cctvImage = "/logo_android.png";

const features = [
  "HD and 4K camera systems",
  "Remote viewing access",
  "Cloud and local recording",
  "Night vision cameras",
  "Motion detection alerts",
  "Professional installation",
  "Regular maintenance",
  "24/7 monitoring available",
];

const benefits = [
  {
    icon: Eye,
    title: "Remote Access",
    description: "View your cameras from anywhere using your smartphone, tablet, or computer.",
  },
  {
    icon: HardDrive,
    title: "Reliable Storage",
    description: "Multiple storage options including cloud backup and local DVR/NVR systems.",
  },
  {
    icon: Wifi,
    title: "Smart Integration",
    description: "Integration with your existing security systems and smart home devices.",
  },
];

const faqs = [
  {
    question: "What type of cameras do you recommend?",
    answer: "We recommend cameras based on your specific needs. For most applications, we suggest HD IP cameras with night vision. For high-security areas, we offer 4K cameras with advanced analytics.",
  },
  {
    question: "How long is footage stored?",
    answer: "Storage duration depends on your system configuration. Standard setups store 30-90 days of footage. We can customize storage solutions to meet compliance or operational requirements.",
  },
  {
    question: "Do you provide ongoing maintenance?",
    answer: "Yes, we offer maintenance packages that include regular system checks, camera cleaning, software updates, and priority support for any issues.",
  },
];

export default function CCTVSurveillance() {
  return (
    <>
      <SEO
        title="CCTV Installation & Surveillance Kenya"
        description="Professional CCTV installation and surveillance monitoring services across Kenya. HD and 4K camera systems with remote viewing, cloud storage, and 24/7 monitoring options."
        canonical="/services/cctv-surveillance"
      />
      <SecurityServiceSchema
        serviceName="CCTV Installation & Surveillance"
        serviceDescription="Professional CCTV installation and surveillance monitoring services across Kenya. HD camera systems with remote viewing capabilities."
        image={cctvImage}
        serviceUrl="/services/cctv-surveillance"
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
              <Camera className="h-4 w-4" />
              <span className="text-sm font-medium">Surveillance Solutions</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              CCTV Installation in Kenya
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              State-of-the-art surveillance systems installation and monitoring. Keep eyes on your 
              property at all times with our professional CCTV solutions across Kenya.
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
                Complete CCTV & Surveillance Solutions
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                From camera selection and installation to monitoring and maintenance, we provide 
                end-to-end surveillance solutions. Our systems are designed for reliability, 
                clarity, and ease of use.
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
                src={cctvImage}
                alt="Professional CCTV security cameras installed in Kenya"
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
            Why Choose Our CCTV Services?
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
            Need CCTV for Your Property?
          </h2>
          <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a free site survey and customized surveillance solution for your needs.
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