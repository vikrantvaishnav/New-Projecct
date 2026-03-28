import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendComplaintConfirmation(toEmail, complaintId, severity) {
  await resend.emails.send({
    from: 'noreply@potholewatch.in',
    to: toEmail,
    subject: `✅ Complaint ${complaintId} Filed Successfully`,
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: auto;">
        <h2 style="color: #e85d04;">🕳️ PotholeWatch</h2>
        <p>Your complaint has been successfully filed!</p>
        <table style="width:100%; border-collapse: collapse;">
          <tr><td><b>Complaint ID</b></td><td>${complaintId}</td></tr>
          <tr><td><b>Severity</b></td><td>${severity}</td></tr>
          <tr><td><b>Status</b></td><td>Submitted</td></tr>
        </table>
        <p>We will notify you once the pothole is fixed. Thank you for helping improve Hyderabad's roads!</p>
        <p style="color: #888; font-size: 12px;">— PotholeWatch Team</p>
      </div>
    `
  });
}

export async function sendFixedNotification(toEmail, complaintId) {
  await resend.emails.send({
    from: 'noreply@potholewatch.in',
    to: toEmail,
    subject: `🎉 Pothole Fixed — Complaint ${complaintId}`,
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: auto;">
        <h2 style="color: #2d6a4f;">🎉 PotholeWatch</h2>
        <p>Great news! The pothole you reported has been fixed.</p>
        <table style="width:100%; border-collapse: collapse;">
          <tr><td><b>Complaint ID</b></td><td>${complaintId}</td></tr>
          <tr><td><b>Status</b></td><td>✅ Fixed</td></tr>
        </table>
        <p>Thank you for making Hyderabad's roads safer!</p>
        <p style="color: #888; font-size: 12px;">— PotholeWatch Team</p>
      </div>
    `
  });
}
