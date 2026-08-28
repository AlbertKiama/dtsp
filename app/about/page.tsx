import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Award, 
  Users, 
  Target,
  CheckCircle,
  ArrowRight,
  Phone
} from "lucide-react";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { Badge } from "@/components/ui/badge";
import { SEO, BreadcrumbSchema, PersonSchema } from "@/components/seo";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";

const opsManagerPhoto = "/logo_android.png";

const leadership = [
  {
    name: "Suleiman Ali",
    role: "Managing Director",
    photo: opsManagerPhoto,
    photoPath: "/src/assets/ops-manager-suleiman.jpg",
    experience: "10+ yrs experience",
    bio: "Suleiman Ali leads security operations and business growth with a strong commitment to professionalism, accountability, and client-centered solutions. With extensive experience across Kenya's petroleum, retail, real estate, logistics, and education sectors, he specializes in risk assessment, security strategy, technology integration, and crisis management. He oversees day-to-day field operations, including personnel deployment, patrol coordination, rapid-response teams, and quality assurance across all client sites, ensuring reliable 24/7 service delivery. Having successfully led large-scale security deployments, Suleiman continues to advance industry standards through innovation, operational excellence, and the continuous development of security personnel.",
    quote: "Discipline in the details is what keeps clients safe around the clock.",
  },
];

const supportRoles = ["Drivers", "IT Team", "Security Guards", "Supervisors", "Admin Support"];

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "About Us" },
];

const values = [
  {
    icon: Shield,
    title: "Professionalism",
    description: "We maintain the highest standards of conduct and service delivery in all our operations.",
  },
  {
    icon: Target,
    title: "Reliability",
    description: "Count on us for consistent, dependable security services, 24 hours a day, 7 days a week.",
  },
  {
    icon: Users,
    title: "Integrity",
    description: "We operate with complete transparency and honesty in all client relationships.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We continuously improve our services and training to deliver exceptional results.",
  },
];

const milestones = [
  { year: "2022", event: "Diamond Trail Security founded in Nairobi, Kenya" },
  { year: "2023", event: "Obtained PSRA licensing, launched mobile patrols & CCTV division" },
  { year: "2024", event: "Expanded to 500+ clients, serving major cities across Kenya" },
  { year: "2025", event: "Nationwide coverage across all 47 counties" },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us - Trusted Security Since 2022"
        description="Learn about Diamond Trail Security, Kenya's trusted security partner since 2022. Licensed by PSRA, serving 500+ clients across all 47 counties with professional security services."
        canonical="/about"
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <PageBreadcrumb items={breadcrumbItems} />
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation direction="up">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
                About Diamond Trail Security
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                For 3 years, we've been Kenya's trusted security partner, protecting 
                homes, businesses, and institutions with professionalism and integrity.
              </p>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation direction="left">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Diamond Trail Security was founded in 2022 with a clear mission: to provide 
                  reliable, professional security services that Kenyan residents and businesses 
                  can trust. What started as a small team of dedicated security professionals 
                  has grown into one of Kenya's most respected security providers.
                </p>
                <p>
                  Our founders recognized a gap in the market for security services that combine 
                  rigorous training, quick response times, and genuine client care. Every member 
                  of our team undergoes comprehensive background checks and continuous professional 
                  development.
                </p>
                <p>
                  Today, we protect over 500 clients across Kenya, from residential compounds 
                  in Nairobi to corporate offices in Mombasa and retail establishments across 
                  the country. Our growth is a testament to the trust our clients place in us.
                </p>
              </div>
            </ScrollAnimation>
            <ScrollAnimation direction="right">
              <div className="bg-secondary p-8 rounded-lg">
                <h3 className="font-display text-xl font-bold mb-6">Our Journey</h3>
                <div className="space-y-4">
                  {milestones.map((milestone, index) => (
                    <div key={milestone.year} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold text-sm">
                          {milestone.year.slice(-2)}
                        </div>
                        {index < milestones.length - 1 && (
                          <div className="w-0.5 h-full bg-border mt-2" />
                        )}
                      </div>
                      <div className="pb-4">
                        <div className="font-bold">{milestone.year}</div>
                        <div className="text-muted-foreground text-sm">{milestone.event}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container">
          <ScrollAnimation className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground text-lg">
              These principles guide everything we do at Diamond Trail Security.
            </p>
          </ScrollAnimation>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="bg-card p-6 rounded-lg border border-border text-center h-full">
                  <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Management Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Our Management
            </h2>
            <p className="text-muted-foreground text-lg">
              Experienced leadership backed by a dedicated team of professionals.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm text-accent font-semibold">
              <CheckCircle className="h-4 w-4" />
              <span>PSRA-registered leadership team</span>
            </div>
          </ScrollAnimation>

          <StaggerContainer className="grid lg:grid-cols-1 gap-6 max-w-4xl mx-auto w-full" staggerDelay={0.15}>
            {leadership.map((person) => (
              <StaggerItem key={person.name}>
                <PersonSchema name={person.name} jobTitle={person.role} image={person.photo} description={person.bio} />
                <article className="bg-card border border-border rounded-lg overflow-hidden lg:h-full flex flex-col sm:flex-row lg:flex-row">
                  <div className="relative w-full sm:w-1/2 lg:w-1/2 aspect-[4/3] sm:aspect-auto bg-secondary shrink-0">
                    <img
                      src={person.photo}
                      alt={`${person.name}, ${person.role} at Diamond Trail Security`}
                      width={768}
                      height={768}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    {/* Smooth gradient fade into card background — bottom on mobile, right on tablet/desktop */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-1/3 sm:hidden pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, hsl(var(--card)) 0%, hsl(var(--card) / 0) 100%)",
                      }}
                    />
                    <div
                      className="hidden sm:block absolute inset-y-0 right-0 w-24 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to left, hsl(var(--card)) 0%, hsl(var(--card) / 0) 100%)",
                      }}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="font-display text-xl font-bold leading-tight">{person.name}</h3>
                      <Badge variant="outline" className="border-accent/40 text-accent text-[11px] whitespace-nowrap shrink-0">
                        {person.experience}
                      </Badge>
                    </div>
                    <div className="text-accent font-semibold text-sm mb-3">{person.role}</div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{person.bio}</p>
                    <blockquote className="mt-4 sm:mt-auto border-l-2 border-accent pl-3 italic text-sm text-foreground/80">
                      &ldquo;{person.quote}&rdquo;
                    </blockquote>
                  </div>
                </article>

              </StaggerItem>
            ))}
          </StaggerContainer>

          <ScrollAnimation delay={0.2} className="mt-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">
              Supported by our wider team
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {supportRoles.map((role) => (
                <Badge key={role} variant="secondary" className="text-sm py-1.5 px-3">
                  {role}
                </Badge>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Licensing Section */}
      <section className="py-12 lg:py-16 bg-secondary">
        <div className="container">
          <ScrollAnimation>
            <div className="max-w-3xl mx-auto text-center">
              <Award className="h-16 w-16 text-accent mx-auto mb-6" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
                Licensed & Compliant
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Diamond Trail Security is fully licensed by the Private Security Regulatory Authority (PSRA) 
                of Kenya. We comply with all local and national security regulations, ensuring that our 
                clients receive legitimate, professional services.
              </p>
              <ul className="space-y-3 text-left max-w-md mx-auto">
                {[
                  "PSRA Licensed Security Company",
                  "Comprehensive liability insurance",
                  "Regular compliance audits",
                  "Trained and vetted personnel",
                  "Adherence to industry best practices",
                ].map((item, index) => (
                  <ScrollAnimation key={item} delay={index * 0.1}>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  </ScrollAnimation>
                ))}
              </ul>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-accent text-accent-foreground">
        <div className="container text-center">
          <ScrollAnimation>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Ready to Work With Us?
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={0.1}>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              Join the hundreds of satisfied clients who trust Diamond Trail Security 
              with their protection needs.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">
                  Contact Us Today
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
    </>
  );
}
