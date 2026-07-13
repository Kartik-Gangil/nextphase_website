import { NextResponse } from "next/server";
import nodemailer from "nodemailer"

export async function POST(req: Request) {
    try {
        const { fullName, email, dateTime, message } = await req.json();

        if (!fullName || !email || !dateTime) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Missing required fields.",
                },
                { status: 400 }
            );
        }

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: `"Website Booking" <${process.env.SMTP_USER}>`,
            to: process.env.MAIL_TO,
            subject: "📅 New Consultation Booking",
            html: `
        <div style="font-family:Arial,sans-serif">
          <h2>New Booking Request</h2>

          <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse">
            <tr>
              <td><strong>Name</strong></td>
              <td>${fullName}</td>
            </tr>

            <tr>
              <td><strong>Email</strong></td>
              <td>${email}</td>
            </tr>

            <tr>
              <td><strong>Preferred Date & Time</strong></td>
              <td>${dateTime}</td>
            </tr>

            <tr>
              <td><strong>Message</strong></td>
              <td>${message || "No message provided."}</td>
            </tr>
          </table>
        </div>
      `,
        });

        return NextResponse.json({
            success: true,
            message: "Booking submitted successfully.",
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong.",
            },
            { status: 500 }
        );
    }
}