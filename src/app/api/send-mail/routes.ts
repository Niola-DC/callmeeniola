// import { NextResponse } from 'next/server';
// import nodemailer from 'nodemailer';

// export async function POST(request: Request) {
//   try {
//     const { email, message } = await request.json();

//     // Validate input
//     if (!email || !message) {
//       return NextResponse.json(
//         { error: 'Email and message are required' },
//         { status: 400 }
//       );
//     }

//     // Create transporter
//     const transporter = nodemailer.createTransport({
//       service: 'gmail', // or 'outlook', 'yahoo', etc.
//       auth: {
//         user: process.env.EMAIL_USER, // Your email
//         pass: process.env.EMAIL_PASSWORD, // Your app password
//       },
//     });

//     // Email options
//     const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: process.env.EMAIL_USER, // Your email where you want to receive messages
//       subject: `New Portfolio Contact from ${email}`,
//       html: `
//         <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
//           <h2 style="color: #d97706;">New Contact Form Submission</h2>
//           <div style="background-color: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
//             <p style="margin: 10px 0;"><strong>From:</strong> ${email}</p>
//             <p style="margin: 10px 0;"><strong>Message:</strong></p>
//             <p style="background-color: white; padding: 15px; border-radius: 5px; line-height: 1.6;">
//               ${message}
//             </p>
//           </div>
//           <p style="color: #666; font-size: 12px; margin-top: 20px;">
//             This message was sent from your portfolio contact form.
//           </p>
//         </div>
//       `,
//       text: `New contact from: ${email}\n\nMessage: ${message}`,
//     };

//     // Send email
//     await transporter.sendMail(mailOptions);

//     return NextResponse.json(
//       { message: 'Email sent successfully' },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error('Error sending email:', error);
//     return NextResponse.json(
//       { error: 'Failed to send email' },
//       { status: 500 }
//     );
//   }
// }


// app/api/send-email/route.ts
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { email, message } = await request.json();

    // Validate input
    if (!email || !message) {
      return NextResponse.json(
        { error: 'Email and message are required' },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail', // or 'outlook', 'yahoo', etc.
      auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASSWORD, // Your app password
      },
    });

    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Your email where you want to receive messages
      subject: `New Portfolio Contact from ${email}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h2 style="color: #d97706;">New Contact Form Submission</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>From:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Message:</strong></p>
            <p style="background-color: white; padding: 15px; border-radius: 5px; line-height: 1.6;">
              ${message}
            </p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            This message was sent from your portfolio contact form.
          </p>
        </div>
      `,
      text: `New contact from: ${email}\n\nMessage: ${message}`,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}