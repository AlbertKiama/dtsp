import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "@/components/ui/scroll-animation";
import { PRIMARY_PHONE } from "@/lib/constants";

export function IndexCta() {
  return (
    <section className="py-16 lg:py-24 bg-accent text-accent-foreground content-auto" aria-labelledby="cta-heading">
      <div className="container text-center">
        <ScrollAnimation>
          <h2 id="cta-heading" className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Ready to Secure Your Property?
          </h2>
        </ScrollAnimation>
        <ScrollAnimation delay={0.1}>
          <p className="text-lg text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
            Get a free security assessment from our experts. We&apos;ll evaluate your needs and
            provide a tailored security solution for your home or business.
          </p>
        </ScrollAnimation>
        <ScrollAnimation delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Request a Free Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-accent-foreground/30 text-accent-foreground bg-accent-foreground/10 hover:bg-accent-foreground/20"
            >
              <a href={`tel:${PRIMARY_PHONE}`}>
                <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                {PRIMARY_PHONE}
              </a>
            </Button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}

