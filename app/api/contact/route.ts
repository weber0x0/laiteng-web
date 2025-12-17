import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, company, message, inquiryType } = body;

        // 验证必填字段
        if (!name || !email || !message) {
            return NextResponse.json(
                { success: false, error: 'Name, email, and message are required' },
                { status: 400 }
            );
        }

        // 简单的email验证
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { success: false, error: 'Invalid email format' },
                { status: 400 }
            );
        }

        // Create transporter (configure with your SMTP settings)
        // For production, use environment variables
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        // Email content
        const mailOptions = {
            from: process.env.SMTP_FROM || '"Laiteng Web" <no-reply@laitengmed.com>',
            to: process.env.CONTACT_EMAIL || 'sales@laiteng.com', // Admin receive address
            subject: `New Inquiry from ${name} - ${inquiryType}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Company:</strong> ${company || 'N/A'}</p>
                <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
                <p><strong>Purchaser Type:</strong> ${body.purchaserType || 'N/A'}</p>
                <br/>
                <p><strong>Message:</strong></p>
                <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">
                    ${message.replace(/\n/g, '<br>')}
                </div>
                <br/>
                <p style="color: #888; font-size: 12px;">Sent from Laiteng Medical Website</p>
            `,
        };

        // Send email if SMTP credentials are configured
        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
            try {
                await transporter.sendMail(mailOptions);

            } catch (emailError) {
                console.error('Failed to send email:', emailError);
                // Don't fail the request, but log the error (could add fallback mechanism here)
            }
        } else {
            console.warn('SMTP credentials not configured, skipping email send');
        }

        // Return success response
        return NextResponse.json({
            success: true,
            message: 'Your message has been received. We will contact you within 48 hours.',
        });

    } catch (error) {
        console.error('[Contact Form Error]:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to submit form' },
            { status: 500 }
        );
    }
}
