export const QuoteFormTemplate = (
  fullName,
  email,
  phone,
  companyName,
  projectType,
  projectSize,
  timeline,
  description,
  heardFrom,
) => {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Quote Request</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
  <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; margin: 20px auto; border-collapse: collapse;">
    <!-- Header -->
    <tr>
      <td style="background-color: #2c3e50; padding: 20px; text-align: center; color: #ffffff;">
        <h1 style="margin: 0; font-size: 24px;">New Quote Request</h1>
       </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="padding: 20px;">
        <p style="font-size: 16px; color: #333333;">Dear Admin,</p>
        <p style="font-size: 16px; color: #333333;">You have received a new quote request from the website. Details are below:</p>

        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold; width: 35%;">Full Name:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold;">Email:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${email}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold;">Phone:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${phone}</td>
          </tr>
          ${
            companyName
              ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold;">Company Name:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${companyName}</td>
          </tr>
          `
              : ""
          }
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold;">Project Type:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${projectType || "Not specified"}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold;">Project Size:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${projectSize || "Not specified"}</td>
          </tr>
          ${
            timeline
              ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold;">Expected Timeline:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${timeline}</td>
          </tr>
          `
              : ""
          }
          ${
            heardFrom
              ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold;">How did you hear about us?:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eeeeee;">${heardFrom}</td>
          </tr>
          `
              : ""
          }
          <tr>
            <td style="padding: 10px; vertical-align: top; font-weight: bold;">Project Details / Requirements:</td>
            <td style="padding: 10px;">${description || "Not specified"}</td>
          </tr>
        </table>

        <p style="font-size: 16px; color: #333333;">Please prepare a quote and respond to this request as soon as possible.</p>
        <p style="font-size: 16px; color: #333333;">Best regards,<br>Website Notification System</p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: #ecf0f1; padding: 15px; text-align: center; font-size: 12px; color: #7f8c8d;">
        This is an automated message from your website quote request form.<br>
        Please do not reply directly to this email.
      </td>
    </tr>
  </table>
</body>
</html>`;
};
