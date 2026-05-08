import { Resend } from 'resend'

if (!process.env.RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY is not set in environment variables')
}

export const resend = new Resend(process.env.RESEND_API_KEY)

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.eumarco.com'

export async function sendWelcomeEmail(email: string, confirmationLink?: string) {
  try {
    const buttonText = confirmationLink ? 'Confirm Account & View Packages' : 'View Packages';
    const buttonUrl = confirmationLink || `${SITE_URL}/packages`;

    await resend.emails.send({
      from: 'Eumarco <office@eumarco.com>',
      to: email,
      subject: 'Welcome to Eumarco! 🎉',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(135deg, #4a5fd9 0%, #7c3aed 100%);
                color: white;
                padding: 40px 20px;
                text-align: center;
                border-radius: 10px 10px 0 0;
              }
              .content {
                background: #f9fafb;
                padding: 40px 30px;
                border-radius: 0 0 10px 10px;
              }
              .button {
                display: inline-block;
                padding: 14px 28px;
                background: linear-gradient(135deg, #4a5fd9 0%, #7c3aed 100%);
                color: white !important;
                text-decoration: none;
                border-radius: 8px;
                font-weight: bold;
                margin: 20px 0;
              }
              .footer {
                text-align: center;
                margin-top: 30px;
                color: #6b7280;
                font-size: 14px;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1 style="margin: 0;">Welcome to Eumarco!</h1>
              <p style="margin: 10px 0 0 0;">Your account has been successfully created</p>
            </div>
            <div class="content">
              <p>Hello,</p>
              <p>Thank you for joining the <strong>Eumarco</strong> community! We are thrilled to have you with us.</p>
              <p>To activate your account and explore our premium packages, please confirm your email address by clicking the button below:</p>
              <p style="text-align: center;">
                <a href="${buttonUrl}" class="button">${buttonText}</a>
              </p>
              <p>After confirmation, you will be able to access all platform features.</p>
              <p>If you have any questions, our support team is always available to help.</p>
              <p>Best regards,<br><strong>The Eumarco Team</strong></p>
            </div>
            <div class="footer">
              <p>© 2026 Eumarco. All rights reserved.</p>
            </div>
          </body>
        </html>
      `,
    })
    console.log('Welcome email sent to:', email)
  } catch (error) {
    console.error('Failed to send welcome email:', error)
  }
}

export async function sendPaymentConfirmationEmail(
  email: string,
  packageId: string,
  amount: string
) {
  try {
    await resend.emails.send({
      from: 'Eumarco <office@eumarco.com>',
      to: email,
      subject: 'Payment Confirmation - Eumarco',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                color: white;
                padding: 40px 20px;
                text-align: center;
                border-radius: 10px 10px 0 0;
              }
              .logo {
                width: 80px;
                height: auto;
                margin-bottom: 20px;
                background: white;
                padding: 10px;
                border-radius: 12px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
              }
              .content {
                background: #f9fafb;
                padding: 40px 30px;
                border-radius: 0 0 10px 10px;
              }
              .invoice-box {
                background: white;
                padding: 20px;
                border-radius: 8px;
                border: 1px solid #e5e7eb;
                margin: 20px 0;
              }
              .invoice-row {
                display: flex;
                justify-content: space-between;
                padding: 10px 0;
                border-bottom: 1px solid #e5e7eb;
              }
              .invoice-row:last-child {
                border-bottom: none;
                font-weight: bold;
              }
              .footer {
                text-align: center;
                margin-top: 30px;
                color: #6b7280;
                font-size: 14px;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <img src="${process.env.NEXT_PUBLIC_SITE_URL}/eumarco-logo.png" alt="Eumarco" class="logo" />
              <h1 style="margin: 0;">Payment Successful!</h1>
              <p style="margin: 10px 0 0 0;">Thank you for your purchase</p>
            </div>
            <div class="content">
              <p>Hi,</p>
              <p>Your payment has been successfully processed. Here are the details of your purchase:</p>
              
              <div class="invoice-box">
                <div class="invoice-row">
                  <span>Package:</span>
                  <span><strong>${packageId}</strong></span>
                </div>
                <div class="invoice-row">
                  <span>Amount Paid:</span>
                  <span><strong>€${amount}</strong></span>
                </div>
                <div class="invoice-row">
                  <span>Status:</span>
                  <span style="color: #10b981;"><strong>PAID</strong></span>
                </div>
              </div>

              <p>Your package is now active and ready to use!</p>
                <p>If you have any questions about your purchase, please don't hesitate to contact our support team.</p>
              <p>Email: <a href="mailto:office@eumarco.com" style="color: #4a5fd9;">office@eumarco.com</a></p>
              <p>Phone: <a href="tel:+4917656169534" style="color: #4a5fd9;">+49 176 56169534</a></p>
              <p>Best regards,<br><strong>The Eumarco Team</strong></p>
            </div>
            <div class="footer">
              <p>© 2026 Eumarco. All rights reserved.</p>
              <p style="margin-top: 10px; font-size: 12px;">
                <a href="${process.env.NEXT_PUBLIC_SITE_URL}/terms" style="color: #6b7280; text-decoration: none; margin: 0 10px;">Terms</a>
                <a href="${process.env.NEXT_PUBLIC_SITE_URL}/privacy" style="color: #6b7280; text-decoration: none; margin: 0 10px;">Privacy</a>
              </p>
            </div>
          </body>
        </html>
      `,
    })
    console.log('Payment confirmation email sent to:', email)
  } catch (error) {
    console.error('Failed to send payment confirmation email:', error)
  }
}

export async function sendListingPublishedEmail(email: string, listingTitle: string) {
  try {
    await resend.emails.send({
      from: 'Eumarco <office@eumarco.com>',
      to: email,
      subject: 'Your Listing is Live! 🚀',
      html: `
        <h2>Congratulations!</h2>
        <p>Your listing <strong>"${listingTitle}"</strong> has been successfully approved and published on Eumarco.</p>
        <p>It is now visible to our network of qualified investors and buyers.</p>
        <p>Good luck!</p>
        <p>Best regards,<br><strong>The Eumarco Team</strong></p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #666;">
          Contact us: <a href="mailto:office@eumarco.com">office@eumarco.com</a> | <a href="tel:+4917656169534">+49 176 56169534</a>
        </p>
      `
    })
    console.log('Listing published email sent to:', email)
  } catch (error) {
    console.error('Failed to send listing published email:', error)
  }
}

export async function sendListingPendingEmail(email: string, listingTitle: string) {
  try {
    await resend.emails.send({
      from: 'Eumarco <office@eumarco.com>',
      to: email,
      subject: 'Listing Pending Approval ⏳',
      html: `
        <h2>Thank you for your listing!</h2>
        <p>Your listing <strong>"${listingTitle}"</strong> has been successfully created.</p>
        <p>It is currently <strong>pending review</strong> by our administration team to ensure quality and safety.</p>
        <p>You will be notified via email once it has been approved and published to the network.</p>
        <p>Best regards,<br><strong>The Eumarco Team</strong></p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #666;">
          Contact us: <a href="mailto:office@eumarco.com">office@eumarco.com</a> | <a href="tel:+4917656169534">+49 176 56169534</a>
        </p>
      `
    })
    console.log('Listing pending email sent to:', email)
  } catch (error) {
    console.error('Failed to send listing pending email:', error)
  }
}

export async function sendNewListingAlertEmail(email: string, listingTitle: string, listingId: string) {
  try {
    await resend.emails.send({
      from: 'Eumarco <office@eumarco.com>',
      to: email,
      subject: 'New Investment Opportunity on Eumarco 📈',
      html: `
        <h2>New Opportunity Alert</h2>
        <p>A new listing <strong>"${listingTitle}"</strong> that matches your interests has just been published.</p>
        <p><a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard/listings/${listingId}">View Listing Details</a></p>
        <p>The Eumarco Team</p>
         <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #666;">
          Contact us: <a href="mailto:office@eumarco.com">office@eumarco.com</a> | <a href="tel:+4917656169534">+49 176 56169534</a>
        </p>
      `
    })
    // Don't log every single email to avoid spamming logs, maybe just success count in the caller
  } catch (error) {
    console.error(`Failed to send new listing alert to ${email}:`, error)
  }
}

export async function sendMessageReceivedEmail(email: string, senderName: string, listingTitle: string) {
  try {
    await resend.emails.send({
      from: 'Eumarco <office@eumarco.com>',
      to: email,
      subject: `New Message regarding "${listingTitle}" 💬`,
      html: `
        <h2>You have a new message!</h2>
        <p><strong>${senderName}</strong> has sent you a message regarding your listing <strong>"${listingTitle}"</strong>.</p>
        <p>Please log in to your dashboard to view and reply to the message.</p>
        <p><a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard/messages">Go to Messages</a></p>
        <p>The Eumarco Team</p>
         <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #666;">
          Contact us: <a href="mailto:office@eumarco.com">office@eumarco.com</a> | <a href="tel:+4917656169534">+49 176 56169534</a>
        </p>
      `
    })
    console.log('Message received email sent to:', email)
  } catch (error) {
    console.error('Failed to send message received email:', error)
  }
}

export async function sendSubscriptionExpiringEmail(email: string, daysLeft: number) {
  try {
    await resend.emails.send({
      from: 'Eumarco <office@eumarco.com>',
      to: email,
      subject: `Action Required: Your Subscription Expires in ${daysLeft} Days ⏳`,
      html: `
        <h2>Subscription Expiraton Warning</h2>
        <p>Your premium Eumarco subscription will expire in just <strong>${daysLeft} days</strong>.</p>
        <p>To avoid losing access to premium features and hidden listings, please renew your subscription soon.</p>
        <p><a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/packages">Renew Subscription</a></p>
        <p>The Eumarco Team</p>
         <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #666;">
          Contact us: <a href="mailto:office@eumarco.com">office@eumarco.com</a> | <a href="tel:+4917656169534">+49 176 56169534</a>
        </p>
      `
    })
    console.log(`Expiration warning email sent to ${email} (${daysLeft} days left)`)
  } catch (error) {
    console.error('Failed to send expiration email:', error)
  }
}
