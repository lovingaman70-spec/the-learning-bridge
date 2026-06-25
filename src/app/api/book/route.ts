import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY="re_ZiPVkgDV_4Q66yXFUBQ8Q5rEyJLiFWBpH");

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      parentName,
      email,
      phone,
      childYear,
      message,
    } = body;

    const data = await resend.emails.send({
      from: "The Learning Bridge <onboarding@resend.dev>",
      to: ["lovingaman70@gmail.com"],
      subject: "New Consultation Request - The Learning Bridge",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color:#14b8a6;">
            New Consultation Request
          </h2>

          <p><strong>Parent Name:</strong> ${parentName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Child Year:</strong> ${childYear}</p>

          <hr />

          <h3>Message</h3>
          <p>${message}</p>
        </div>
      `,
    });

    return Response.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Email Error:", error);

    return Response.json(
      {
        success: false,
        error: "Failed to send email",
      },
      {
        status: 500,
      }
    );
  }
}