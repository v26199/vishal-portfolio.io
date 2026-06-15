import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { experiences } from "@/lib/data/experience";
import { skills } from "@/lib/data/skills";

export const metadata: Metadata = {
  title: "About - Vishal Patel | AI/ML Engineer",
  description:
    "Learn about Vishal Patel's journey as an AI/ML Engineer with 7+ years of experience in building production AI systems, RAG pipelines, and AI agents.",
  keywords: ["AI Engineer Bio", "Machine Learning Engineer Toronto", "Vishal Patel About"],
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-20 border-b bg-gradient-to-br from-ai-500/5 via-background to-cyber-500/5">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h1 className="text-4xl font-bold mb-6 md:text-5xl">
                About Me
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                AI/ML Engineer with 7+ years architecting production AI solutions across
                healthcare, immigration, agriculture, and e-commerce.
              </p>
              <div className="prose prose-lg max-w-none">
                <p>
                  With a Master's in Artificial Intelligence and Machine Learning from Lambton College,
                  Toronto, and a Bachelor's in Computer Science from Gujarat Technological University,
                  I specialize in building scalable AI systems that drive real business impact.
                </p>
                <p>
                  My expertise spans the entire AI development lifecycle—from research and
                  experimentation to production deployment and monitoring. I've delivered solutions
                  that have generated $1.2M+ in revenue growth, improved system performance by 35%,
                  and served 15,000+ daily users.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Work Experience</h2>
            <div className="space-y-8 max-w-5xl">
              {experiences.map((exp) => (
                <Card key={exp.id}>
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                      <div>
                        <CardTitle className="text-xl">{exp.role}</CardTitle>
                        <CardDescription className="text-base">
                          {exp.company} • {exp.location}
                        </CardDescription>
                      </div>
                      <span className="text-sm text-muted-foreground">{exp.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Situation</h4>
                        <p className="text-sm text-muted-foreground">{exp.situation}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Task</h4>
                        <p className="text-sm text-muted-foreground">{exp.task}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Approach</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                          {exp.approach.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Results</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                          {exp.results.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 border-t bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Technical Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
              {Object.entries(skills).map(([category, items]) => (
                <Card key={category}>
                  <CardHeader>
                    <CardTitle className="text-lg">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {items.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span>{skill.name}</span>
                            <span className="text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Education & Certifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
              <Card>
                <CardHeader>
                  <CardTitle>Master's in AI and Machine Learning</CardTitle>
                  <CardDescription>Lambton College, Toronto, Canada</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">GPA: 3.6/4 • May 2022 – Dec 2023</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Bachelor of Engineering in CS</CardTitle>
                  <CardDescription>Gujarat Technological University, India</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">GPA: 3.8/4 • Aug 2016 – Aug 2020</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Google Data Analytics</CardTitle>
                  <CardDescription>Google</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Data modeling, SQL, visualization, storytelling
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Applied Machine Learning</CardTitle>
                  <CardDescription>IBM</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Model design, deployment, deep learning, TensorFlow
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Generative AI & LLMs</CardTitle>
                  <CardDescription>iNeuron.ai</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    GANs, VAEs, Transformers, fine-tuning
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Power BI Data Analyst</CardTitle>
                  <CardDescription>Simplilearn</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Visualization, reporting, DAX, dashboards
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
