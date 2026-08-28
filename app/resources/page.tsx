import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Lightbulb, 
  HelpCircle, 
  Shield, 
  ArrowRight, 
  Phone,
  CheckCircle,
  AlertTriangle,
  Lock,
  Eye,
  Users
} from "lucide-react";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { SEO, BreadcrumbSchema } from "@/components/seo";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Security Resources" },
];

const securityTips = [
  {
    icon: Lock,
    title: "Secure Your Entry Points",
    description: "Ensure all doors and windows have quality locks. Consider reinforced doors for main entrances and security grilles for ground floor windows.",
  },
  {
    icon: Eye,
    title: "Install Adequate Lighting",
    description: "Well-lit premises deter criminals. Install motion-sensor lights around entry points, driveways, and dark corners of your property.",
  },
  {
    icon: Users,
    title: "Know Your Neighbors",
    description: "Build relationships with neighbors and establish informal watch arrangements. Report suspicious activities to each other and security providers.",
  },
  {
    icon: AlertTriangle,
    title: "Don't Advertise Absence",
    description: "When traveling, arrange for mail collection and ask neighbors to maintain your property's appearance. Use timers for lights.",
  },
  {
    icon: Shield,
    title: "Screen Your Staff",
    description: "If you employ domestic staff, conduct background checks. Ask for references and verify their identity before hiring.",
  },
  {
    icon: CheckCircle,
    title: "Regular Security Audits",
    description: "Periodically assess your security measures. What worked a year ago may need updating as threats evolve.",
  },
];

const faqs = [
  {
    question: "How do I choose the right security service for my needs?",
    answer: "Start with a security assessment. Our experts will evaluate your property, identify vulnerabilities, and recommend appropriate services. Factors include property size, location, budget, and specific risks you face.",
  },
  {
    question: "What qualifications should security guards have?",
    answer: "In Kenya, all security guards should be registered with the Private Security Regulatory Authority (PSRA). Look for companies that conduct background checks, provide ongoing training, and maintain proper licensing.",
  },
  {
    question: "How much do security services cost in Kenya?",
    answer: "Costs vary based on service type, coverage hours, and property size. We provide customized quotes after assessing your needs. Contact us for a free, no-obligation quote.",
  },
  {
    question: "What should I do if I experience a security incident?",
    answer: "First, ensure your safety and call emergency services if needed. Then contact your security provider. Document everything including time, what happened, and any witnesses. File a police report for serious incidents.",
  },
  {
    question: "Do I need both guards and CCTV?",
    answer: "This depends on your needs and budget. CCTV provides surveillance and evidence collection, while guards provide immediate response capability. Many clients use both for comprehensive security.",
  },
  {
    question: "What is the difference between armed and unarmed guards?",
    answer: "Unarmed guards handle general security duties like access control and patrol. Armed guards are deployed for higher-risk situations and require additional licensing and training. We assess your needs to recommend the appropriate option.",
  },
  {
    question: "How quickly can you deploy security services?",
    answer: "For urgent needs, we can often deploy within 24-48 hours. Standard deployments are scheduled based on your requirements, allowing time for proper site briefing and guard assignment.",
  },
  {
    question: "What areas in Kenya do you serve?",
    answer: "We serve all of Kenya including Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, and all 47 counties. Our headquarters is in Nairobi with coverage extending nationwide.",
  },
];

const complianceInfo = [
  {
    title: "PSRA Licensing",
    description: "Diamond Trail Security is fully licensed by the Private Security Regulatory Authority (PSRA) of Kenya, the government body responsible for regulating the private security industry.",
  },
  {
    title: "Insurance Coverage",
    description: "We maintain comprehensive liability insurance to protect our clients and their properties. This includes coverage for any incidents that may occur during our service delivery.",
  },
  {
    title: "Employee Verification",
    description: "All our security personnel undergo thorough background checks, including criminal record verification, reference checks, and identity confirmation.",
  },
  {
    title: "Continuous Training",
    description: "Our guards receive regular training updates covering security procedures, first aid, fire safety, customer service, and emerging security threats.",
  },
];

export default function Resources() {
  return (
    <>
      <SEO
        title="Security Resources & FAQs"
        description="Security tips, frequently asked questions, and compliance information from Diamond Trail Security. Learn about PSRA licensing, best practices, and protecting your property in Kenya."
        canonical="/resources"
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <PageBreadcrumb items={breadcrumbItems} />
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation direction="up">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
                Security Resources
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                Tips, FAQs, and information to help you understand security best practices 
                and make informed decisions about protecting your property.
              </p>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Security Tips */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation>
            <div className="flex items-center gap-3 mb-8">
              <Lightbulb className="h-8 w-8 text-accent" />
              <h2 className="font-display text-3xl font-bold">Security Tips</h2>
            </div>
          </ScrollAnimation>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {securityTips.map((tip) => (
              <StaggerItem key={tip.title}>
                <div className="bg-card border border-border rounded-lg p-6 h-full">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <tip.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{tip.title}</h3>
                  <p className="text-muted-foreground text-sm">{tip.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container">
          <ScrollAnimation>
            <div className="flex items-center gap-3 mb-8">
              <HelpCircle className="h-8 w-8 text-accent" />
              <h2 className="font-display text-3xl font-bold">Frequently Asked Questions</h2>
            </div>
          </ScrollAnimation>
          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.1}>
            {faqs.map((faq) => (
              <StaggerItem key={faq.question}>
                <div className="bg-card border border-border rounded-lg p-6 h-full">
                  <h3 className="font-bold text-lg mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation>
            <div className="flex items-center gap-3 mb-8">
              <Shield className="h-8 w-8 text-accent" />
              <h2 className="font-display text-3xl font-bold">Licensing & Compliance</h2>
            </div>
            <p className="text-muted-foreground text-lg mb-8 max-w-3xl">
              Diamond Trail Security operates in full compliance with Kenyan laws and regulations 
              governing the private security industry. Here's what this means for you:
            </p>
          </ScrollAnimation>
          <StaggerContainer className="grid sm:grid-cols-2 gap-6" staggerDelay={0.1}>
            {complianceInfo.map((info) => (
              <StaggerItem key={info.title}>
                <div className="flex gap-4">
                  <CheckCircle className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                    <p className="text-muted-foreground">{info.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-accent text-accent-foreground">
        <div className="container text-center">
          <ScrollAnimation>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Have More Questions?
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={0.1}>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              Our team is ready to answer any questions about our services or security in general.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">
                  Contact Us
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

      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })
      }} />
    </>
  );
}
