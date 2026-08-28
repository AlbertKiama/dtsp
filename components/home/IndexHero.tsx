import Link from "next/link";
import { Shield, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroImage } from "@/components/media/HeroImage";
import { PRIMARY_PHONE } from "@/lib/constants";

export function IndexHero() {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden" aria-labelledby="hero-heading">
      <HeroImage className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      <div className="container relative py-20 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent mb-6">
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span className="text-sm font-medium">Licensed Security Provider in Kenya</span>
          </div>
          <h1 id="hero-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Trusted Security Solutions for Kenya&apos;s Businesses &amp; Homes
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Diamond Trail Security provides professional, reliable security services across Kenya.
            3 years of protecting what matters most to you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/contact">
                Get a Free Security Assessment
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20"
            >
              <a href={`tel:${PRIMARY_PHONE}`}>
                <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

