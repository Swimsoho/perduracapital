interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => {
    json: (payload: Record<string, unknown>) => void;
  };
}

const VALID_TRACKS: Record<string, string> = {
  'founder-succession': 'Founder / Business Succession',
  'institutional-investor': 'Institutional Investor / LP',
  'ai-advisory': 'AI Advisory Intake',
  'cfo-services': 'Perdura CFO Services',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmailRaw = process.env.INQUIRY_TO_EMAIL?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Perdura Capital <onboarding@resend.dev>';

  if (!resendApiKey || !toEmailRaw) {
    res.status(500).json({
      error: 'Inquiry email delivery is not configured yet.',
    });
    return;
  }

  let parsedBody: Record<string, unknown> | null = null;
  if (typeof req.body === 'string') {
    try {
      const json = JSON.parse(req.body);
      if (json && typeof json === 'object' && !Array.isArray(json)) {
        parsedBody = json as Record<string, unknown>;
      }
    } catch {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    parsedBody = req.body as Record<string, unknown>;
  }

  if (!parsedBody) {
    res.status(400).json({ error: 'Invalid request payload.' });
    return;
  }

  const trackKey = typeof parsedBody.track === 'string' ? parsedBody.track.trim() : '';
  const trackLabel = VALID_TRACKS[trackKey];
  const fullName =
    typeof parsedBody.fullName === 'string' ? stripHeaderBreaks(parsedBody.fullName) : '';
  const email =
    typeof parsedBody.email === 'string' ? stripHeaderBreaks(parsedBody.email) : '';
  const organization =
    typeof parsedBody.organization === 'string'
      ? stripHeaderBreaks(parsedBody.organization)
      : '';
  const message =
    typeof parsedBody.message === 'string' ? parsedBody.message.trim() : '';

  if (!trackLabel) {
    res.status(400).json({ error: 'Please select a valid inquiry focus.' });
    return;
  }
  if (!fullName || fullName.length > 120) {
    res.status(400).json({ error: 'Please enter a valid full name (max 120 characters).' });
    return;
  }
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: 'Please enter a valid business email address.' });
    return;
  }
  if (organization.length > 200) {
    res.status(400).json({ error: 'Organization name must be 200 characters or fewer.' });
    return;
  }
  if (!message || message.length > 5000) {
    res.status(400).json({
      error: 'Please enter inquiry context (between 1 and 5000 characters).',
    });
    return;
  }

  const recipients = toEmailRaw
    .split(',')
    .map((addr) => addr.trim())
    .filter((addr) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr));

  if (recipients.length === 0) {
    res.status(500).json({ error: 'Destination email configuration is invalid.' });
    return;
  }

  const safeOrg = organization || 'Not provided';
  const subject = `[Perdura Inquiry · ${trackLabel}] ${fullName}`;

  const textBody = [
    `New Confidential Inquiry — Perdura Capital`,
    ``,
    `Track: ${trackLabel}`,
    `Full Name: ${fullName}`,
    `Business Email: ${email}`,
    `Company / Organization: ${safeOrg}`,
    ``,
    `Message:`,
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #192736; max-width: 640px; margin: 0 auto; padding: 24px; background: #FAF8F4; border: 1px solid #D8D1C5;">
      <p style="font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #9E6330; margin: 0 0 8px;">Perdura Group · Confidential Inquiry</p>
      <h2 style="margin: 0 0 20px; font-size: 22px; color: #192736;">${escapeHtml(trackLabel)}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #526071; width: 160px; vertical-align: top;"><strong>Full Name</strong></td>
          <td style="padding: 8px 0; color: #192736;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #526071; vertical-align: top;"><strong>Business Email</strong></td>
          <td style="padding: 8px 0; color: #255387;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #526071; vertical-align: top;"><strong>Organization</strong></td>
          <td style="padding: 8px 0; color: #192736;">${escapeHtml(safeOrg)}</td>
        </tr>
      </table>
      <div style="background: #FFFFFF; border: 1px solid #D8D1C5; padding: 16px; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `.trim();

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: recipients,
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      const details = await resendResponse.text();
      console.error('Resend API error:', resendResponse.status, details);
      res.status(502).json({
        error: 'Unable to send inquiry right now. Please try again shortly.',
      });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Inquiry submission failed:', err);
    res.status(502).json({
      error: 'Unable to send inquiry right now. Please try again shortly.',
    });
  }
}
