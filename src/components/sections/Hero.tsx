"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedProfile } from "@/components/ui/animated-profile";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-background via-background to-ai-950/10 border-b">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ai-500/10 via-background to-cyber-500/6 dark:from-ai-500/5 dark:to-cyber-500/3" />
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-ai-500/10 dark:bg-ai-500/5 blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-cyber-500/10 dark:bg-cyber-500/5 blur-[120px] animate-pulse" />

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status Badge */}
            <motion.div 
              variants={itemVariants}
              className="mb-6 inline-flex items-center rounded-full border border-ai-500/20 bg-ai-500/10 px-4 py-1.5 text-sm font-medium text-ai-700 dark:text-ai-300"
            >
              <span className="mr-2 h-2.5 w-2.5 rounded-full bg-green-500 animate-ping" />
              Available for consulting projects
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              variants={itemVariants}
              className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
            >
              Building Production{" "}
              <span className="bg-gradient-to-r from-ai-400 via-primary to-cyber-400 bg-clip-text text-transparent">
                AI Systems
              </span>{" "}
              with LLMs, RAG & AI Agents
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              variants={itemVariants}
              className="mb-8 max-w-xl text-lg text-muted-foreground md:text-xl leading-relaxed"
            >
              AI/ML Engineer with 7+ years building scalable AI solutions using
              LangGraph, FastAPI, Redis, Vector Databases, and Cloud Platforms.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto mb-12"
            >
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                <Link href="/projects">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-ai-500/30 hover:bg-ai-950/20">
                <Link href="/contact">
                  <Calendar className="mr-2 h-4 w-4 text-ai-400" />
                  Book a Call
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-cyber-500/30 hover:bg-cyber-950/20">
                <Link href="/resume">
                  <Download className="mr-2 h-4 w-4 text-cyber-400" />
                  View Resume
                </Link>
              </Button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 gap-6 md:grid-cols-4 w-full border-t border-muted/30 pt-6"
            >
              {[
                { label: "Years Experience", value: "7+" },
                { label: "AI Projects", value: "30+" },
                { label: "Client Revenue Impact", value: "$1.2M+" },
                { label: "Performance Gained", value: "35%" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold md:text-3xl text-primary dark:bg-gradient-to-r dark:from-ai-300 dark:to-cyber-300 dark:bg-clip-text dark:text-transparent">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Animated Profile Photo */}
          <div className="lg:col-span-5 flex justify-center items-center w-full">
            <AnimatedProfile />
          </div>

        </div>
      </div>
    </section>
  );
}
