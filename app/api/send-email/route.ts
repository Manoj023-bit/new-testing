import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY || "re_HRQbf766_K946xopbT2qt7G3E7VrZJuiq";
    
    // Escape HTML to prevent XSS
    const escapeHtml = (text: string) => {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    // For testing: Only send to verified email address
    // To send to hr@mitgub.com, verify domain at resend.com/domains
    const emailData = {
      from: "onboarding@resend.dev",
      to: "gauravharal1001@gmail.com", // Only verified email for testing
      replyTo: email,
      subject: `New Contact Form Submission from ${escapeHtml(name)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #3b82f6;">New Contact Form Submission</h2>
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background: white; padding: 15px; border-radius: 4px; margin-top: 10px;">${escapeHtml(message)}</p>
          </div>
          <div style="background: #fef3c7; padding: 15px; border-radius: 4px; margin-top: 15px; border-left: 4px solid #f59e0b;">
            <p style="margin: 0; color: #92400e;"><strong>Note:</strong> This email was sent from the Mitgub contact form. 
            To send to hr@mitgub.com, verify your domain at <a href="https://resend.com/domains" style="color: #3b82f6;">resend.com/domains</a></p>
          </div>
          <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">This email was sent from the Mitgub contact form.</p>
        </div>
      `,
    };

    // Send email using Resend API
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify(emailData),
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("Resend API Error:", responseData);
      
      // Return more specific error message
      const errorMessage = responseData.message || responseData.error?.message || "Failed to send email";
      
      return NextResponse.json(
        { 
          error: errorMessage,
          details: responseData 
        },
        { status: response.status || 500 }
      );
    }

    return NextResponse.json(
      { 
        message: "Email sent successfully",
        id: responseData.id 
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Email error:", error);
    
    // Handle different types of errors
    let errorMessage = "Failed to send email";
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === "string") {
      errorMessage = error;
    }

    return NextResponse.json(
      { 
        error: errorMessage,
        details: process.env.NODE_ENV === "development" ? String(error) : undefined
      },
      { status: 500 }
    );
  }
}
