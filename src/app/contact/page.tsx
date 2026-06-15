import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, ExternalLink, Linkedin, Github, Phone, Calendar } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Project Inquiry - Hire AI Engineer | Vishal Patel",
  description:
    "Get in touch for AI consulting, RAG development, AI agent projects, or LLM integration services. Based in Toronto, Canada.",
  keywords: ["Contact AI Engineer", "Hire ML Engineer Toronto", "AI Consulting Inquiry"],
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        {/* Hero Section */}
        <section className="py-20 border-b bg-gradient-to-br from-ai-500/5 via-transparent to-cyber-500/5">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-bold mb-6 md:text-5xl">Let's Build Something Great</h1>
              <p className="text-xl text-muted-foreground">
                Partner with an experienced AI Engineer to scope, build, and scale production AI systems.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Info cards */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Have a project in mind or a technical role to discuss? Fill out the project inquiry form, or reach out directly via the channels below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  {/* Email Card */}
                  <div className="flex items-center gap-4 rounded-xl border border-muted/50 p-4 bg-muted/10">
                    <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Email</div>
                      <a href="mailto:vishalnextai@gmail.com" className="text-sm font-medium hover:text-primary transition-colors">
                        vishalnextai@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* LinkedIn Card */}
                  <div className="flex items-center gap-4 rounded-xl border border-muted/50 p-4 bg-muted/10">
                    <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">LinkedIn</div>
                      <a
                        href="https://www.linkedin.com/in/vishal-patel-a3356513b/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium hover:text-primary transition-colors"
                      >
                        linkedin.com/in/vishal-patel
                      </a>
                    </div>
                  </div>

                  {/* GitHub Card */}
                  <div className="flex items-center gap-4 rounded-xl border border-muted/50 p-4 bg-muted/10">
                    <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                      <Github className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">GitHub</div>
                      <a
                        href="https://github.com/v26199"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium hover:text-primary transition-colors"
                      >
                        github.com/v26199
                      </a>
                    </div>
                  </div>

                  {/* Phone & Location Card */}
                  <div className="flex items-center gap-4 rounded-xl border border-muted/50 p-4 bg-muted/10">
                    <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Location / Tel</div>
                      <div className="text-sm font-medium text-foreground">
                        Toronto, Canada • +1 (647) 551-5083
                      </div>
                    </div>
                  </div>
                </div>

                {/* What to expect card */}
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary">Discovery Session</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    A typical engagement starts with a 30-minute scoping call to align on data sources, security/privacy needs, budget timelines, and key evaluation metrics.
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
