"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

// Form validation schema
const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(6, { 
    message: "Please enter a valid phone number with country code (e.g. +1 647 551 5083)." 
  }),
  company: z.string().optional(),
  role: z.string().min(2, { 
    message: "Please enter your role or job title (e.g., CTO, Business Analyst)." 
  }),
  projectType: z.enum(["rag", "agents", "docai", "consulting", "other"], {
    message: "Please select a project category.",
  }),
  budget: z.string().min(1, { message: "Please select a budget range." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      role: "",
      projectType: "rag",
      budget: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit inquiry. Please try again.");
      }

      setSubmitSuccess(true);
      reset();
    } catch (err: any) {
      setSubmitSuccess(false);
      setErrorMessage(err.message || "An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background/80 border border-muted/50 rounded-2xl p-6 md:p-8 shadow-xl">
      {submitSuccess === true && (
        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-start gap-3 text-sm">
          <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">Booking Submitted Successfully!</strong>
            <p className="mt-1 text-muted-foreground">Thank you! Our team will contact you within the next 48 hours.</p>
          </div>
        </div>
      )}

      {submitSuccess === false && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 text-destructive-foreground rounded-xl flex items-start gap-3 text-sm">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">Submission Failed</strong>
            <p className="mt-1 text-muted-foreground">{errorMessage}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-foreground/80 mb-2">
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder="Vishal Patel"
              className="w-full rounded-lg border border-muted/80 bg-background/50 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-colors"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-foreground/80 mb-2">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="client@company.com"
              className="w-full rounded-lg border border-muted/80 bg-background/50 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-colors"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Row 2: Phone & Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-foreground/80 mb-2">
              Phone Number (with Country Code) *
            </label>
            <input
              id="phone"
              type="text"
              {...register("phone")}
              placeholder="e.g. +1 (647) 551-5083"
              className="w-full rounded-lg border border-muted/80 bg-background/50 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-colors"
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className="block text-sm font-semibold text-foreground/80 mb-2">
              Company / Organization
            </label>
            <input
              id="company"
              type="text"
              {...register("company")}
              placeholder="Enterprise Inc."
              className="w-full rounded-lg border border-muted/80 bg-background/50 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-colors"
            />
          </div>
        </div>

        {/* Row 3: Role & Service Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Role / Profession */}
          <div>
            <label htmlFor="role" className="block text-sm font-semibold text-foreground/80 mb-2">
              Your Role / Profession *
            </label>
            <input
              id="role"
              type="text"
              {...register("role")}
              placeholder="e.g., CTO, Business Analyst, Product Manager"
              className="w-full rounded-lg border border-muted/80 bg-background/50 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-colors"
            />
            {errors.role && (
              <p className="mt-1.5 text-xs text-destructive">{errors.role.message}</p>
            )}
          </div>

          {/* Project Type */}
          <div>
            <label htmlFor="projectType" className="block text-sm font-semibold text-foreground/80 mb-2">
              AI Service Needed *
            </label>
            <select
              id="projectType"
              {...register("projectType")}
              className="w-full rounded-lg border border-muted/80 bg-background/50 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors text-foreground"
            >
              <option value="rag">RAG Chatbot Development</option>
              <option value="agents">AI Agent Workflows</option>
              <option value="docai">Document AI Automation</option>
              <option value="consulting">AI Consulting / Advisory</option>
              <option value="other">Other Machine Learning System</option>
            </select>
          </div>
        </div>

        {/* Budget */}
        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-foreground/80 mb-2">
            Project Budget Range *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "< $5,000", value: "under-5k" },
              { label: "$5,000 - $15,000", value: "5k-15k" },
              { label: "$15,000+", value: "over-15k" },
            ].map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-3 rounded-lg border border-muted/80 bg-background/50 px-4 py-3 hover:border-primary/50 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  value={option.value}
                  {...register("budget")}
                  className="h-4 w-4 border-muted text-primary focus:ring-primary bg-background/50"
                />
                <span className="text-sm font-medium">{option.label}</span>
              </label>
            ))}
          </div>
          {errors.budget && (
            <p className="mt-1.5 text-xs text-destructive">{errors.budget.message}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-foreground/80 mb-2">
            Project Details / Notes *
          </label>
          <textarea
            id="message"
            rows={5}
            {...register("message")}
            placeholder="Tell me about the datasets, workflows, and current bottlenecks you are hoping to address..."
            className="w-full rounded-lg border border-muted/80 bg-background/50 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 transition-colors"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-destructive">{errors.message.message}</p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full py-6">
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting project inquiry...
            </>
          ) : (
            "Send Project Inquiry"
          )}
        </Button>
      </form>
    </div>
  );
}
