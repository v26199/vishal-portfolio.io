"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { experiences } from "@/lib/data/experience";
import { Briefcase, ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export function ExperiencePreview() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      // Scroll by approximately one card width
      const scrollAmount = clientWidth > 768 ? 480 : 320;
      scrollContainerRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-20 bg-background border-b overflow-hidden" id="experience">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Work Experience
            </h2>
            <p className="text-lg text-muted-foreground">
              A track record of engineering scalable ML infrastructure and orchestrating autonomous workflows for SaaS and enterprise systems.
            </p>
          </div>

          <div className="flex items-center gap-4 mt-6 md:mt-0">
            {/* Scroll Navigation Buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("left")}
                className="h-10 w-10 rounded-full border-primary/20 hover:bg-primary/10 transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("right")}
                className="h-10 w-10 rounded-full border-primary/20 hover:bg-primary/10 transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            <Button variant="outline" asChild className="border-primary/20 hover:bg-primary/10">
              <Link href="/about#experience">
                Full Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Horizontal Scrollable Row */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8 px-1 scroll-smooth"
          style={{ scrollPaddingLeft: "4px" }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="w-[88vw] sm:w-[380px] md:w-[460px] shrink-0 snap-start flex"
            >
              <Card className="w-full flex flex-col hover:border-primary/30 transition-all duration-300 bg-background/50 hover:shadow-[0_0_25px_rgba(14,165,233,0.1)] border-border/40 relative overflow-hidden group">
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/30 via-primary/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

                <CardHeader className="pb-3 flex-none">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="h-4 w-4 text-primary" />
                        <CardTitle className="text-lg font-bold line-clamp-1">{exp.role}</CardTitle>
                      </div>
                      <CardDescription className="text-sm font-semibold text-primary/90 mt-0.5">
                        {exp.company}
                      </CardDescription>
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground bg-muted/60 border border-border/20 px-2.5 py-1 rounded-full shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{exp.location}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Situation:</strong> {exp.situation}
                    </p>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-2">
                        Key Outcomes
                      </h4>
                      <ul className="space-y-1.5 text-xs text-muted-foreground list-disc list-inside">
                        {exp.results.slice(0, 3).map((res, i) => (
                          <li key={i} className="line-clamp-2 pl-1 text-left -indent-4 list-none before:content-['•'] before:text-primary before:mr-2 before:font-bold">
                            {res}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/20 mt-auto">
                    {exp.tags.slice(0, 5).map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-[10px] py-0 px-2 font-medium bg-muted/30 border border-border/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
