import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Building2 } from "lucide-react";

// Source: Hong Kong Companies Registry (data.cr.gov.hk), checked 16 Nov 2026.
const REGISTERED_OFFICE = "RM 1307, 13/F, KENBO COMMERCIAL BLDG, 335–339 QUEEN'S ROAD WEST, HONG KONG";

const GROUP_COMPANIES = [
  {
    name: "KANOHA LIMITED",
    role: "Parent Company",
    note: null,
    business: "Trade, distribution & logistics services",
    brn: "77639812",
    incorporated: "23 January 2025",
  },
  {
    name: "KANOHA TECHNOLOGY LIMITED",
    role: "Subsidiary",
    note: "Subsidiary of KANOHA LIMITED",
    business: "Cybersecurity distribution, integration & services",
    brn: "81598636",
    incorporated: "12 November 2026",
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans pt-20 lg:pr-[88px]">
      <div className="container py-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-12 bg-primary" />
          <span className="text-primary font-bold tracking-widest uppercase">Contact Us</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-serif font-bold text-foreground mb-8">
              Let's Start a Conversation.
            </h1>
            <p className="text-xl text-muted-foreground mb-12">
              Whether you have a question about our services, need a quote, or want to discuss a partnership, our team is ready to assist you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h3 className="font-bold text-lg">Head Office</h3>
                  <p className="text-muted-foreground">RM 1307, 13/F, KENBO COMMERCIAL BLDG<br />335–339 QUEEN'S ROAD WEST, HK</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h3 className="font-bold text-lg">Phone</h3>
                  <p className="text-muted-foreground">+8617170491555</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <p className="text-muted-foreground">kanohalimited@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h3 className="font-bold text-lg">Working Hours</h3>
                  <p className="text-muted-foreground">Mon - Fri: 8:00 AM - 5:00 PM<br />Sat: 8:00 AM - 12:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/10 p-8 border border-border">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <Input placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <Input placeholder="Inquiry about..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <Textarea placeholder="How can we help you?" className="min-h-[150px]" />
              </div>
              <Button className="w-full text-lg py-6">Send Message</Button>
            </form>
          </div>
        </div>

        <section id="group-companies" className="mt-24 scroll-mt-28">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary font-bold tracking-widest uppercase">Corporate Information</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Our Group Companies
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10">
            KANOHA operates in Hong Kong through the following registered entities.
          </p>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
            {GROUP_COMPANIES.map((company) => (
              <div
                key={company.brn}
                className="bg-muted/10 p-6 sm:p-8 border border-border hover:border-primary transition-colors flex flex-col"
              >
                <span className="self-start bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider px-3 py-1 mb-4">
                  {company.role}
                </span>
                <div className="flex items-start gap-4 mb-6">
                  <Building2 className="w-8 h-8 text-primary shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <h3 className="font-bold text-xl leading-snug">{company.name}</h3>
                    {company.note && (
                      <p className="text-sm text-muted-foreground mt-1">{company.note}</p>
                    )}
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-x-6 gap-y-1 sm:gap-y-3 text-sm sm:text-base">
                  <dt className="text-muted-foreground">Business</dt>
                  <dd className="font-semibold mb-3 sm:mb-0">{company.business}</dd>
                  <dt className="text-muted-foreground">Business Registration No.</dt>
                  <dd className="font-semibold mb-3 sm:mb-0 tabular-nums">{company.brn}</dd>
                  <dt className="text-muted-foreground">Date of Incorporation</dt>
                  <dd className="font-semibold mb-3 sm:mb-0">{company.incorporated}</dd>
                  <dt className="text-muted-foreground">Company Type</dt>
                  <dd className="font-semibold mb-3 sm:mb-0">Private company limited by shares</dd>
                  <dt className="text-muted-foreground">Registered Office</dt>
                  <dd className="font-semibold">{REGISTERED_OFFICE}</dd>
                </dl>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
