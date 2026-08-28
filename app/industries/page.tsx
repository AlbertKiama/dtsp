import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Building2, 
  HardHat, 
  ShoppingBag, 
  GraduationCap,
  ArrowRight,
  Phone,
  CheckCircle
} from "lucide-react";
import { ScrollAnimation } from "@/components/ui/scroll-animation";
import { SEO, BreadcrumbSchema } from "@/components/seo";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { PRIMARY_PHONE } from "@/lib/constants";
import { ContentImage } from "@/components/media/ResponsiveImage";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Industries We Serve" },
];

const residentialImage = "/logo_android.png";
const corporateImage = "/logo_android.png";
const constructionImage = "/logo_android.png";
const retailImage = "/logo_android.png";
const institutionsImage = "/logo_android.png";

const industries = [
  {
    icon: Home,
    title: "Residential Security",
    image: residentialImage,
    imageAlt: "Gated residential compound with security in Kenya",
    description: "Protect your home and family with our comprehensive residential security solutions. From gated communities in Nairobi to estates across Kenya.",
    challenges: [
      "Home invasions and burglary",
      "Unauthorized access to compounds",
      "Evening and night-time vulnerabilities",
      "Staff and visitor management",
    ],
    solutions: [
      "24/7 manned guarding",
      "Mobile patrol coverage",
      "CCTV installation",
      "Access control systems",
    ],
  },
  {
    icon: Building2,
    title: "Corporate & Commercial",
    image: corporateImage,
    imageAlt: "Modern corporate office lobby with security desk in Kenya",
    description: "Secure your business premises, employees, and assets. We serve offices and commercial centers across Kenya's major cities.",
    challenges: [
      "Employee and visitor safety",
      "Asset and inventory protection",
      "After-hours security",
      "Compliance requirements",
    ],
    solutions: [
      "Reception and lobby security",
      "Access management systems",
      "CCTV monitoring",
      "Night-time patrols",
    ],
  },
  {
    icon: HardHat,
    title: "Construction Sites",
    image: constructionImage,
    imageAlt: "Construction site entrance with security checkpoint in Kenya",
    description: "Protect your construction materials, equipment, and work sites from theft and vandalism. Essential security for projects across Kenya.",
    challenges: [
      "Equipment and material theft",
      "Unauthorized site access",
      "Night-time vulnerability",
      "Multiple contractor management",
    ],
    solutions: [
      "Site perimeter security",
      "Access control for workers",
      "24/7 guarding services",
      "Mobile patrol backup",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Retail & Hospitality",
    image: retailImage,
    imageAlt: "Security guard patrolling shopping mall in Kenya",
    description: "Create a safe shopping and dining environment for your customers. Security solutions for malls, restaurants, and retail establishments nationwide.",
    challenges: [
      "Shoplifting and theft",
      "Customer and staff safety",
      "Cash handling security",
      "Parking lot safety",
    ],
    solutions: [
      "Uniformed store security",
      "CCTV surveillance",
      "Cash escort services",
      "Parking security",
    ],
  },
  {
    icon: GraduationCap,
    title: "Institutions & Schools",
    image: institutionsImage,
    imageAlt: "School gate security checking visitors in Kenya",
    description: "Ensure the safety of students, staff, and visitors at educational institutions. Comprehensive security for schools, colleges, and training centers across Kenya.",
    challenges: [
      "Student and staff safety",
      "Visitor management",
      "Campus perimeter security",
      "Event security needs",
    ],
    solutions: [
      "Campus security officers",
      "Visitor screening systems",
      "Emergency response planning",
      "Event security support",
    ],
  },
];

export default function Industries() {
  return (
    <>
      <SEO
        title="Industries We Serve"
        description="Tailored security solutions for residential, corporate, construction, retail, and institutional clients across Kenya. Industry-specific expertise and nationwide coverage."
        canonical="/industries"
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <PageBreadcrumb items={breadcrumbItems} />
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="container">
          <ScrollAnimation direction="up">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
                Industries We Serve
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                Tailored security solutions for every sector. We understand the unique security 
                challenges faced by different industries across Kenya.
              </p>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="space-y-20">
            {industries.map((industry, index) => (
              <ScrollAnimation 
                key={industry.title}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={0.1}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  {/* Image Section */}
                  <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="rounded-xl overflow-hidden shadow-xl">
                      <ContentImage
                        src={industry.image}
                        alt={industry.imageAlt}
                        width={1280}
                        height={960}
                        className="w-full h-auto object-cover aspect-[4/3]"
                      />
                    </div>
                    {/* Icon badge */}
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-accent rounded-xl flex items-center justify-center shadow-lg">
                      <industry.icon className="h-8 w-8 text-accent-foreground" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="font-display text-3xl font-bold mb-4">{industry.title}</h2>
                    <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                      {industry.description}
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                        <h3 className="font-bold text-sm mb-3 text-destructive">Security Challenges</h3>
                        <ul className="space-y-2">
                          {industry.challenges.map((challenge) => (
                            <li key={challenge} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-destructive rounded-full mt-2 shrink-0" />
                              {challenge}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-accent/5 border border-accent/20 p-4 rounded-lg">
                        <h3 className="font-bold text-sm mb-3 text-accent">Our Solutions</h3>
                        <ul className="space-y-2">
                          {industry.solutions.map((solution) => (
                            <li key={solution} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                              {solution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Button asChild className="bg-accent hover:bg-accent/90">
                      <Link href="/contact">
                        Get a Quote
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-accent text-accent-foreground">
        <div className="container text-center">
          <ScrollAnimation>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Don't See Your Industry?
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={0.1}>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              We provide customized security solutions for all types of businesses across Kenya. 
              Contact us to discuss your specific needs.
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
    </>
  );
}
