"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, MessageCircle, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { z } from "zod";
import { SEO, BreadcrumbSchema, LocalBusinessSchema } from "@/components/seo";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { COMPANY_CONTACTS, PRIMARY_WHATSAPP, COMPANY_EMAIL } from "@/lib/constants";
import { supabase } from "@/integrations/supabase/client";

const breadcrumbItems = [
  { name: "Home", url: "/" },
  { name: "Contact Us" },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  phone: z.string().trim().min(10, "Valid phone required").max(20, "Phone too long"),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message too long"),
});

type ContactFormData = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

const redirectToWhatsApp = (formData: ContactFormData) => {
  const whatsappMessage = `Hello Diamond Trail Security,

*New Quote Request*

*Name:* ${formData.name}
*Phone:* ${formData.phone}${formData.email ? `\n*Email:* ${formData.email}` : ""}
*Message:* ${formData.message}`.trim();
  const whatsappUrl = `https://wa.me/${PRIMARY_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(whatsappUrl, "_blank");
};

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const data: ContactFormData = {
      name: (formData.get("name") as string) || "",
      phone: (formData.get("phone") as string) || "",
      email: (formData.get("email") as string) || "",
      message: (formData.get("message") as string) || "",
    };

    const validation = contactSchema.safeParse(data);
    if (!validation.success) {
      const errors: FieldErrors = {};
      for (const issue of validation.error.issues) {
        const field = issue.path[0] as keyof ContactFormData;
        if (field && !errors[field]) errors[field] = issue.message;
      }
      setFieldErrors(errors);
      toast({
        title: "Please fix the errors below",
        description: "Some fields need your attention before we can submit your request.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: validation.data,
      });
      if (error) throw error;
      toast({
        title: "Request Submitted",
        description: "We'll get back to you within 24 hours.",
      });
      formElement.reset();
    } catch {
      toast({
        title: "Redirecting to WhatsApp",
        description: "We're opening WhatsApp so you can send your request directly.",
      });
      redirectToWhatsApp(validation.data);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact Us - Get a Free Quote"
        description={`Contact Diamond Trail Security for a free security assessment. Call ${COMPANY_CONTACTS.phones[0].number} or ${COMPANY_CONTACTS.phones[1].number}. 24/7 response available across Kenya - Nairobi, Mombasa, Kisumu, and all 47 counties.`}
        canonical="/contact"
      />
      <BreadcrumbSchema items={breadcrumbItems} />
      <LocalBusinessSchema />
      <PageBreadcrumb items={breadcrumbItems} />

      <section className="bg-primary text-primary-foreground py-16 lg:py-24" aria-labelledby="contact-hero-heading">
        <div className="container">
          <ScrollAnimation direction="up">
            <div className="max-w-3xl">
              <h1 id="contact-hero-heading" className="font-display text-4xl sm:text-5xl font-bold mb-6">
                Contact Us
              </h1>
              <p className="text-xl text-primary-foreground/90 leading-relaxed">
                Get in touch with our team for a free security assessment or to discuss
                your protection needs. We respond to all inquiries within 24 hours.
              </p>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 lg:py-[54px] content-auto" aria-labelledby="contact-form-heading">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            <ScrollAnimation direction="left" className="h-full">
              <div className="bg-secondary/50 rounded-xl p-6 lg:p-8">
                <h2 id="contact-form-heading" className="font-display text-2xl font-bold mb-6">
                  Request a Quote
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        required
                        aria-invalid={!!fieldErrors.name}
                        aria-describedby={fieldErrors.name ? "name-error" : undefined}
                      />
                      {fieldErrors.name && (
                        <p id="name-error" className="text-sm text-destructive" role="alert">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+254 700 000 000"
                        required
                        aria-invalid={!!fieldErrors.phone}
                        aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                      />
                      {fieldErrors.phone && (
                        <p id="phone-error" className="text-sm text-destructive" role="alert">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    />
                    {fieldErrors.email && (
                      <p id="email-error" className="text-sm text-destructive" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">How can we help you? *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your security needs..."
                      className="min-h-[100px]"
                      required
                      aria-invalid={!!fieldErrors.message}
                      aria-describedby={fieldErrors.message ? "message-error" : undefined}
                    />
                    {fieldErrors.message && (
                      <p id="message-error" className="text-sm text-destructive" role="alert">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Request"}
                  </Button>
                </form>
              </div>
            </ScrollAnimation>

            <ScrollAnimation direction="right" className="h-full">
              <div className="space-y-4 h-full flex flex-col">
                <h2 className="font-display text-2xl font-bold mb-2">Get in Touch</h2>

                <StaggerContainer className="space-y-4 flex-1">
                  {COMPANY_CONTACTS.phones.map((phone, index) => (
                    <StaggerItem key={phone.number} index={index}>
                      <div className="p-4 bg-secondary rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                            <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
                          </div>
                          <div>
                            <div className="font-bold">{phone.label}</div>
                            <div className="text-muted-foreground">{phone.number}</div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button asChild size="sm" variant="outline" className="flex-1">
                            <a href={`tel:${phone.number}`}>
                              <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                              Call
                            </a>
                          </Button>
                          <Button asChild size="sm" variant="outline" className="flex-1">
                            <a
                              href={`https://wa.me/${phone.whatsapp}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <MessageCircle className="h-4 w-4 mr-2 text-[#25D366]" aria-hidden="true" />
                              WhatsApp
                              <span className="sr-only"> (opens in new tab)</span>
                            </a>
                          </Button>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}

                  <StaggerItem index={COMPANY_CONTACTS.phones.length}>
                    <a
                      href={`mailto:${COMPANY_EMAIL}`}
                      className="flex items-start gap-4 p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                        <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-bold">Email</div>
                        <div className="text-muted-foreground">{COMPANY_EMAIL}</div>
                        <div className="text-sm text-muted-foreground mt-1">We reply within 24 hours</div>
                      </div>
                    </a>
                  </StaggerItem>

                  <StaggerItem index={COMPANY_CONTACTS.phones.length + 1}>
                    <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-bold">Head Office</div>
                        <div className="text-muted-foreground">{COMPANY_CONTACTS.address}</div>
                        <div className="text-sm text-muted-foreground mt-1">Serving all 47 counties</div>
                      </div>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
              </div>
            </ScrollAnimation>
          </div>

          <ScrollAnimation direction="up" className="mt-8">
            <div className="bg-primary text-primary-foreground p-6 rounded-lg w-full">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-6 w-6" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">Response Time</h3>
              </div>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  Phone calls answered 24/7
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  WhatsApp replies within 1 hour
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  Email responses within 24 hours
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  Free security assessments available
                </li>
              </ul>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <ScrollAnimation>
        <section className="h-96 bg-secondary content-auto" aria-label="Office location map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.35853743783!2d36.70730744863281!3d-1.3031933719152945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2s!4v1704800000000!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Diamond Trail Security - Head Office Nairobi, Serving All Kenya"
          />
        </section>
      </ScrollAnimation>
    </>
  );
}
