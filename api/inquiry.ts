/// <reference types="node" />

interface InquiryReq {
  method?: string;
  body?: unknown;
}

interface InquiryRes {
  status: (code: number) => {
    json: (payload: Record<string, unknown>) => void;
    end?: () => void;
  };
  setHeader?: (name: string, value: string) => void;
  end?: () => void;
}

const VALID_TRACKS: Record<string, string> = {
  'founder-succession': 'Founder / Business Succession',
  'institutional-investor': 'Institutional Investor / LP',
  'ai-advisory': 'AI Advisory Intake',
  'cfo-services': 'Perdura CFO Services',
  'business-financing': 'Business Financing / Lending',
};

function cleanEnv(value: string | undefined): string {
  const trimmed = (value ?? '').trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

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

export default async function handler(req: InquiryReq, res: InquiryRes) {
  if (req.method === 'OPTIONS') {
    res.setHeader?.('Allow', 'POST, OPTIONS');
    const statusRes = res.status(204);
    if (typeof statusRes.end === 'function') {
      statusRes.end();
    } else if (typeof res.end === 'function') {
      res.end();
    } else {
      res.status(200).json({ ok: true });
    }
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader?.('Allow', 'POST, OPTIONS');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const resendApiKey = cleanEnv(process.env.RESEND_API_KEY);
  const toEmailRaw = cleanEnv(process.env.INQUIRY_TO_EMAIL);
  const fromEmailRaw = stripHeaderBreaks(cleanEnv(process.env.RESEND_FROM_EMAIL));
  const fromEmail = fromEmailRaw || 'Perdura Capital <onboarding@resend.dev>';

  if (!resendApiKey || !toEmailRaw) {
    res.status(503).json({
      ok: false,
      code: 'NOT_CONFIGURED',
      error:
        'Inquiry email delivery is not configured on the server yet. Set RESEND_API_KEY and INQUIRY_TO_EMAIL in your deployment environment variables.',
    });
    return;
  }

  let parsedBody: Record<string, unknown> | null = null;
  if (typeof req.body === 'string') {
    try {
      const json: unknown = JSON.parse(req.body);
      if (json && typeof json === 'object' && !Array.isArray(json)) {
        parsedBody = json as Record<string, unknown>;
      }
    } catch {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    parsedBody = req.body as Record<string, unknown>;
  }

  if (!parsedBody) {
    res.status(400).json({ ok: false, error: 'Invalid request payload.' });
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
    res.status(400).json({ ok: false, error: 'Please select a valid inquiry focus.' });
    return;
  }
  if (!fullName || fullName.length > 120) {
    res
      .status(400)
      .json({ ok: false, error: 'Please enter a valid full name (max 120 characters).' });
    return;
  }
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res
      .status(400)
      .json({ ok: false, error: 'Please enter a valid business email address.' });
    return;
  }
  if (organization.length > 200) {
    res
      .status(400)
      .json({ ok: false, error: 'Organization name must be 200 characters or fewer.' });
    return;
  }
  if (!message || message.length > 5000) {
    res.status(400).json({
      ok: false,
      error: 'Please enter inquiry context (between 1 and 5000 characters).',
    });
    return;
  }

  const recipients = toEmailRaw
    .split(',')
    .map((addr) => addr.trim())
    .filter((addr) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr));

  if (recipients.length === 0) {
    res.status(503).json({
      ok: false,
      code: 'NOT_CONFIGURED',
      error: 'Destination email configuration (INQUIRY_TO_EMAIL) is invalid.',
    });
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

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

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
      signal: controller.signal,
    });

    const rawText = await resendResponse.text();
    let resendData: { id?: string; message?: string; name?: string } | null = null;
    try {
      resendData = JSON.parse(rawText) as { id?: string; message?: string; name?: string };
    } catch {
      resendData = null;
    }

    if (!resendResponse.ok) {
      const providerMsg = resendData?.message || rawText;
      console.error('Resend API error:', resendResponse.status, providerMsg);

      let userError = 'Unable to send inquiry right now. Please try again shortly.';
      if (resendResponse.status === 401) {
        userError =
          'Email service authentication failed. Verify RESEND_API_KEY in your server environment variables.';
      } else if (
        resendResponse.status === 403 ||
        /verify a domain|testing emails|not verified/i.test(providerMsg)
      ) {
        userError =
          'Resend rejected the sender or recipient address. Verify your domain in Resend and set RESEND_FROM_EMAIL, or set INQUIRY_TO_EMAIL to your Resend account email when testing with onboarding@resend.dev.';
      } else if (resendResponse.status === 422 && resendData?.message) {
        userError = `Email delivery validation error: ${resendData.message}`;
      }

      res.status(502).json({
        ok: false,
        code: 'PROVIDER_ERROR',
        error: userError,
      });
      return;
    }

    res.status(200).json({ ok: true, id: resendData?.id ?? null });
  } catch (err) {
    console.error('Inquiry submission failed:', err);
    res.status(502).json({
      ok: false,
      code: 'PROVIDER_ERROR',
      error: 'Unable to reach the email delivery service right now. Please try again shortly.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
