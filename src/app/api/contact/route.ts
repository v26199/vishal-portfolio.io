import { NextResponse } from "next/server";
import * as z from "zod";
import { Resend } from "resend";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  company: z.string().optional(),
  role: z.string().min(2),
  projectType: z.string(),
  budget: z.string(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request data
    const validatedData = contactSchema.parse(body);

    console.log("New Project Inquiry Received:", validatedData);

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const resend = new Resend(apiKey);
      // Send actual email using Resend
      const { data, error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: "vishalnextai@gmail.com",
        subject: `New Project Inquiry from ${validatedData.name}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: #0ea5e9; border-bottom: 2px solid #0ea5e9; padding-bottom: 10px; margin-top: 0;">New Project Inquiry</h2>
            
            <p><strong>From:</strong> ${validatedData.name} (${validatedData.email})</p>
            <p><strong>Phone:</strong> ${validatedData.phone}</p>
            <p><strong>Role / Profession:</strong> ${validatedData.role}</p>
            ${validatedData.company ? `<p><strong>Company:</strong> ${validatedData.company}</p>` : ""}
            <p><strong>Service Requested:</strong> ${validatedData.projectType.toUpperCase()}</p>
            <p><strong>Budget Range:</strong> ${validatedData.budget}</p>
            
            <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #14b8a6; border-radius: 4px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #14b8a6; font-size: 16px;">Project Details / Message:</h3>
              <p style="white-space: pre-wrap; line-height: 1.6; font-size: 14px; margin: 0;">${validatedData.message}</p>
            </div>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size: 11px; color: #888;">This email was sent from your Next.js AI Consultant Portfolio contact form.</p>
          </div>
        `,
      });

      if (error) {
        console.error("Resend Email Error:", error);
        return NextResponse.json(
          { success: false, error: "Failed to send email" },
          { status: 500 }
        );
      }

      console.log("Email sent successfully via Resend:", data);
    } else {
      console.warn("RESEND_API_KEY is not defined in environment variables. Email dispatch was skipped (logged to console).");
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry received successfully. Thank you!",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
