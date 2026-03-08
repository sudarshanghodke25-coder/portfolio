import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, message } = contactSchema.parse(body);

        const SMTP_HOST = process.env.SMTP_HOST || "";
        const SMTP_PORT = process.env.SMTP_PORT || "587";
        const SMTP_USER = process.env.SMTP_USER || "";
        const SMTP_PASS = process.env.SMTP_PASS || "";
        const RECEIVER_EMAIL = process.env.RECEIVER_EMAIL || "sudarshan@example.com";

        // If SMTP credentials aren't set perfectly, we simulate success for the demo.
        // In production, the user must set these to actually send emails.
        if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
            console.log("Simulating email send (no SMTP credentials found).");
            console.log(`To: ${RECEIVER_EMAIL}\nFrom: ${email} (${name})\nMessage: ${message}`);

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            return NextResponse.json({ success: true, message: "Message sent! (Simulated)" }, { status: 200 });
        }

        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: parseInt(SMTP_PORT),
            secure: parseInt(SMTP_PORT) === 465, // true for 465, false for other ports
            auth: {
                user: SMTP_USER,
                pass: SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: `"${name}" <${SMTP_USER}>`, // some servers require sender to be the authenticated user
            replyTo: email,
            to: RECEIVER_EMAIL,
            subject: `New Portfolio Message from ${name}`,
            text: message,
            html: `<div>
        <h2>New Message via Portfolio</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
      </div>`,
        });

        return NextResponse.json({ success: true, message: "Message sent successfully!" }, { status: 200 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { success: false, message: "Invalid form data.", errors: (error as any).errors },
                { status: 400 }
            );
        }
        console.error("Email API Error:", error);
        return NextResponse.json(
            { success: false, message: "Failed to send message. Please try again later." },
            { status: 500 }
        );
    }
}
