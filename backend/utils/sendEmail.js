import nodemailer from 'nodemailer';

/**
 * Sends an email using Nodemailer and SMTP configurations from environment variables.
 * @param {Object} options - The email configuration options.
 * @param {string} options.email - Receiver's email address.
 * @param {string} options.subject - Email subject line.
 * @param {string} options.message - Plain text version of the message.
 * @param {string} [options.html] - Optional HTML version of the message.
 */
const sendEmail = async (options) => {
  try {
    // 1. Create a transporter object using your explicit environment variables
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,                      // 'smtp.gmail.com'
      port: parseInt(process.env.SMTP_PORT, 10) || 465, // Will parse your port (465)
      secure: parseInt(process.env.SMTP_PORT, 10) === 465, // Automatically true if port is 465
      auth: {
        user: process.env.SMTP_EMAIL,                   // Matches your variable name
        pass: process.env.SMTP_PASSWORD,                // Matches your variable name
      },
    });

    // 2. Define the email options
    const message = {
      // CRITICAL FOR GMAIL SPAM BYPASS: 
      // The email domain in the "< >" brackets MUST match your authenticated Gmail address (SMTP_EMAIL).
      // You can still use your preferred display name (SMTP_FROM_NAME) next to it!
      from: `${process.env.SMTP_FROM_NAME || 'ShopIT Support'} <${process.env.SMTP_EMAIL}>`,
      to: options.email,
      subject: options.subject,
      text: options.message, 
      html: options.html || options.message, 
    };

    // 3. Send the mail
    const info = await transport.sendMail(message);
    
    console.log(`Email sent successfully: ${info.messageId}`);
    console.log("Mail Info:", info);
    return info;

  } catch (error) {
    console.error('Error occurred while sending email:', error);
    throw new Error(`Email could not be sent. Details: ${error.message}`);
  }
};

export default sendEmail;