export const emailTemplate = (user, reseturl, resetToken) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        @media screen and (max-width: 600px) {
            .container { width: 100% !important; }
            .button { width: 100% !important; text-align: center; }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr>
            <td style="padding: 20px 0;">
                <table align="center" border="0" cellpadding="0" cellspacing="0" width="600" class="container" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    
                    <tr>
                        <td bgcolor="#4A90E2" style="padding: 40px 20px; text-align: center; color: #ffffff;">
                            <h1 style="margin: 0; font-size: 24px;">Password Reset Request</h1>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 40px 30px; color: #333333; line-height: 1.6;">
                            <p style="font-size: 16px; margin: 0 0 20px;">Hello ${user},</p>
                            <p style="font-size: 16px; margin: 0 0 20px;">
                                You are receiving this email because you have requested the reset of a password. Please click the button below to complete the process:
                            </p>
                            
                            <table border="0" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                                <tr>
                                    <td align="center" bgcolor="#4A90E2" style="border-radius: 5px;">
                                        <a href="${reseturl}" target="_blank" style="padding: 12px 25px; color: #ffffff; text-decoration: none; font-weight: bold; display: inline-block;">Reset Password</a>
                                    </td>
                                </tr>
                            </table>

                            <p style="font-size: 14px; color: #777777;">
                                If you did not request this, please ignore this email and your password will remain unchanged.
                            </p>

                            <hr style="border: none; border-top: 1px solid #eeeeee; margin: 40px 0 20px 0;">
                            <p style="font-size: 12px; color: #999999; margin-bottom: 10px;">
                                If the button above doesn't work, you can use the following reset token:
                            </p>
                            <div style="background-color: #f8f8f8; padding: 10px; border: 1px dashed #cccccc; font-family: monospace; font-size: 14px; color: #333333; word-break: break-all; text-align: center;">
                                ${resetToken}
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td bgcolor="#f8f8f8" style="padding: 20px 30px; text-align: center; color: #999999; font-size: 12px;">
                            <p style="margin: 0;">&copy; 2026 ITShop. All rights reserved.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `;
};