
require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3001;

// Service Metadata (replicated from frontend constants)
const SERVICE_PACKAGES = {
  classic: { name: 'The Classic Collection', price: '$599' },
  estate: { name: 'The Estate Collection', price: '$999' },
  platinum: { name: 'The Platinum Signature', price: '$1,899' }
};

// Middleware
app.use(cors());
app.use(express.json());

// Rate Limiting: 5 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { ok: false, message: 'Too many requests from this IP. Please try again later.' }
});

// SMTP Transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post('/api/orders', limiter, async (req, res) => {
  const { serviceId, address, preferredDate, clientName, clientEmail, clientPhone, notes, honeypot } = req.body;

  // 1. Honeypot check
  if (honeypot) {
    console.warn('Spam detected via honeypot field');
    return res.status(400).json({ ok: false, message: 'Spam detected.' });
  }

  // 2. Validation
  if (!serviceId || !address || !preferredDate || !clientName || !clientEmail) {
    return res.status(400).json({ ok: false, message: 'Required fields are missing.' });
  }

  const service = SERVICE_PACKAGES[serviceId] || { name: 'Custom Package', price: 'TBD' };
  const timestamp = new Date().toLocaleString();

  try {
    // 3. Send Company Notification Email
    const companyMailOptions = {
      from: `"LuxeLens Orders" <${process.env.FROM_EMAIL}>`,
      to: process.env.COMPANY_EMAIL,
      subject: `New Service Order – ${clientName}`,
      html: `
        <div style="font-family: serif; padding: 20px; border: 1px solid #eee; max-width: 600px;">
          <h2 style="color: #1a1a1a; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">New Reservation Details</h2>
          <p><strong>Package:</strong> ${service.name} (${service.price})</p>
          <p><strong>Property Address:</strong> ${address}</p>
          <p><strong>Preferred Date:</strong> ${preferredDate}</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;"/>
          <p><strong>Client:</strong> ${clientName}</p>
          <p><strong>Email:</strong> ${clientEmail}</p>
          <p><strong>Phone:</strong> ${clientPhone || 'Not provided'}</p>
          <p><strong>Notes:</strong> ${notes || 'None'}</p>
          <p style="font-size: 12px; color: #999; margin-top: 30px;">Submitted on: ${timestamp}</p>
        </div>
      `,
    };

    // 4. Send Customer Confirmation Email
    const customerMailOptions = {
      from: `"LuxeLens Studios" <${process.env.FROM_EMAIL}>`,
      to: clientEmail,
      subject: "We received your reservation – LuxeLens",
      html: `
        <div style="font-family: sans-serif; padding: 30px; line-height: 1.6; color: #333; max-width: 600px; margin: auto; border: 1px solid #f0f0f0;">
          <h1 style="font-family: serif; color: #1a1a1a; margin-bottom: 25px;">LuxeLens</h1>
          <p>Hi ${clientName},</p>
          <p>Thank you for choosing LuxeLens. We have received your reservation request for <strong>${service.name}</strong>.</p>
          <p>Our scheduling coordinator will contact you within 2 business hours to confirm availability and finalize the details of your shoot.</p>
          
          <div style="background-color: #fafafa; padding: 20px; margin: 25px 0; border-left: 4px solid #D4AF37;">
            <h3 style="margin-top: 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #888;">Order Summary</h3>
            <ul style="list-style: none; padding: 0;">
              <li><strong>Service:</strong> ${service.name}</li>
              <li><strong>Property:</strong> ${address}</li>
              <li><strong>Requested Date:</strong> ${preferredDate}</li>
            </ul>
          </div>
          
          <p>If you need to update any information, simply reply to this email.</p>
          <p style="margin-top: 40px;">Kind regards,<br/><strong>The LuxeLens Team</strong></p>
        </div>
      `,
    };

    // Execute mail sending in parallel
    await Promise.all([
      transporter.sendMail(companyMailOptions),
      transporter.sendMail(customerMailOptions)
    ]);

    res.status(200).json({ ok: true });
  } catch (error) {
    console.error('SMTP Error:', error);
    res.status(500).json({ ok: false, message: 'Error sending confirmation emails.' });
  }
});

app.listen(PORT, () => {
  console.log(`LuxeLens Server running on port ${PORT}`);
});
