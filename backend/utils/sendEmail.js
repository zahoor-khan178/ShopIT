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
    // 1. Create a transporter object using the default SMTP transport
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10) || 587, // Ensures port is a number, defaults to 587
      secure: process.env.SMTP_SECURE === 'true', // true for port 465, false for other ports
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // 2. Define the email options
    const message = {
      from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_FROM_EMAIL}>`,
      to: options.email,
      subject: options.subject,
      text: options.message, 
      // Safely falls back to plain text if HTML isn't provided
      html: options.html || options.message, 
    };

    // 3. Send the mail and capture the info response
    const info = await transport.sendMail(message);
    
    console.log(`Email sent successfully: ${info.messageId}`);
    return info;

  } catch (error) {
    // Log the error for debugging backend issues
    console.error('Error occurred while sending email:', error.message);
    
    // Throw the error back to the controller so it can handle the failed API response
    throw new Error('Email could not be sent. Please try again later.');
  }
};

export default sendEmail;