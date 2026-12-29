import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, FileText, Mail } from 'lucide-react';
import type { InquiryTrack } from '../data/perduraData';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface PartnerInquirySectionProps {
  selectedTrack: InquiryTrack;
  prefilledNote: string;
  onTrackChange: (track: InquiryTrack) => void;
  onOpenBrief: () => void;
}

const TRACK_LABELS: {
  id: InquiryTrack;
  label: string;
  description: string;
  activeColor: string;
  topAccent: string;
}[] = [
  {
    id: 'founder-succession',
    label: 'Founder / Business Succession',
    description: 'Confidential exploration of permanent ownership or strategic partnership.',
    activeColor: 'bg-[#2A3B4C] text-[#FAF8F4] border-[#2A3B4C]',
    topAccent: 'border-t-[#2A3B4C]',
  },
  {
    id: 'institutional-investor',
    label: 'Institutional Investor / LP',
    description: 'Capital allocation alignment, co-investment, and holding company thesis.',
    activeColor: 'bg-[#9E6330] text-[#FAF8F4] border-[#9E6330]',
    topAccent: 'border-t-[#9E6330]',
  },
  {
    id: 'ai-advisory',
    label: 'AI Advisory Intake',
    description: 'Executive briefing, AI readiness assessment, or bounded pilot scoping.',
    activeColor: 'bg-[#255387] text-[#FAF8F4] border-[#255387]',
    topAccent: 'border-t-[#255387]',
  },
  {
    id: 'cfo-services',
    label: 'Perdura CFO Services',
    description: 'Real-time financial dashboards, scenario modeling, and fractional CFO support.',
    activeColor: 'bg-[#1B4D45] text-[#FAF8F4] border-[#1B4D45]',
    topAccent: 'border-t-[#1B4D45]',
  },
  {
    id: 'business-financing',
    label: 'Business Financing / Lending',
    description: 'SBA loans, lines of credit, business loans, or help with a loan in default.',
    activeColor: 'bg-[#9E6330] text-[#FAF8F4] border-[#9E6330]',
    topAccent: 'border-t-[#9E6330]',
  },
];

export function PartnerInquirySection({
  selectedTrack,
  prefilledNote,
  onTrackChange,
  onOpenBrief,
}: PartnerInquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState(prefilledNote);
  const [error, setError] = useState<string | null>(null);
  const [showFallbackActions, setShowFallbackActions] = useState(false);
  const [copiedFallback, setCopiedFallback] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledNote) {
      setMessage(prefilledNote);
      setSubmitted(false);
    }
  }, [prefilledNote]);

  const activeTrackMeta =
    TRACK_LABELS.find((t) => t.id === selectedTrack) ?? TRACK_LABELS[0];

  const getInquiryEndpoint = (): string => {
    const customEndpoint = (import.meta.env.VITE_INQUIRY_ENDPOINT ?? '').trim();
    if (customEndpoint && (customEndpoint.startsWith('https://') || customEndpoint.startsWith('/'))) {
      return customEndpoint;
    }
    return '/api/inquiry';
  };

  const buildMailtoHref = (): string => {
    const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();
    const safeRecipient = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail) ? contactEmail : '';
    const subject = `[Perdura Inquiry · ${activeTrackMeta.label}] ${fullName.trim()}`;
    const body = [
      `Inquiry Focus: ${activeTrackMeta.label}`,
      `Full Name: ${fullName.trim()}`,
      `Business Email: ${email.trim()}`,
      `Company / Organization: ${organization.trim() || 'Not provided'}`,
      ``,
      `Message:`,
      message.trim(),
    ].join('\n');
    return `mailto:${safeRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyInquiry = async () => {
    const formatted = [
      `Inquiry Focus: ${activeTrackMeta.label}`,
      `Full Name: ${fullName.trim()}`,
      `Business Email: ${email.trim()}`,
      `Company / Organization: ${organization.trim() || 'Not provided'}`,
      ``,
      message.trim(),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedFallback(true);
      setTimeout(() => setCopiedFallback(false), 2500);
    } catch {
      setCopiedFallback(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedOrg = organization.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      setShowFallbackActions(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid business email address.');
      setShowFallbackActions(false);
      return;
    }
    if (!trimmedMessage) {
      setError('Please share brief context regarding your business or inquiry.');
      setShowFallbackActions(false);
      return;
    }

    setError(null);
    setShowFallbackActions(false);
    setIsSubmitting(true);

    const endpoint = getInquiryEndpoint();

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          track: selectedTrack,
          trackLabel: activeTrackMeta.label,
          fullName: trimmedName,
          email: trimmedEmail,
          organization: trimmedOrg,
          message: trimmedMessage,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');

      if (!isJson) {
        setError(
          'Email API (/api/inquiry) is not active on this host. If this site is deployed on static hosting (such as GitHub Pages), deploy to Vercel or a Node server with RESEND_API_KEY and INQUIRY_TO_EMAIL configured, or send your inquiry using your email client below.'
        );
        setShowFallbackActions(true);
        return;
      }

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        code?: string;
      } | null;

      if (!response.ok || !data || data.ok === false) {
        setError(
          data?.error || 'Unable to submit inquiry right now. Please try again shortly.'
        );
        setShowFallbackActions(true);
        return;
      }

      if (endpoint === '/api/inquiry' && data.ok !== true) {
        setError('Unexpected response from the inquiry service. Please try again.');
        setShowFallbackActions(true);
        return;
      }

      setSubmitted(true);
    } catch {
      setError('Network error while sending inquiry. Please try again or use your email client below.');
      setShowFallbackActions(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setError(null);
    setShowFallbackActions(false);
    setCopiedFallback(false);
    setIsSubmitting(false);
    setSubmitted(false);
  };

  return (
    <section id="partner" className="bg-white border-b border-[#D8D1C5]">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Institutional Assurances */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <SectionHeadingReveal>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#9E6330] mb-3">
                  Partner With Perdura Group
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#192736] leading-tight mb-5">
                  A thoughtful, confidential conversation.
                </h2>
              </SectionHeadingReveal>
              <p className="text-base leading-relaxed text-[#4A5568] mb-8">
                Whether you are considering a permanent home for an enduring business, evaluating
                institutional alignment, scoping a bounded AI pilot, or upgrading financial
                visibility through Perdura CFO, we begin with a direct, unhurried discussion.
              </p>

              <div className="space-y-4 border-t border-[#ECE7DC] pt-6 mb-8">
                <div className="p-4 bg-[#EFF4FA] border border-[#CBD9EB] rounded-sm">
                  <h3 className="text-sm font-semibold text-[#255387]">Confidential Process</h3>
                  <p className="text-xs sm:text-sm text-[#3D4858] mt-1">
                    All inquiries and financial disclosures are handled with strict institutional
                    discretion and respect for privacy.
                  </p>
                </div>
                <div className="p-4 bg-[#ECF4F2] border border-[#C8DFD9] rounded-sm">
                  <h3 className="text-sm font-semibold text-[#1B4D45]">No Pressure</h3>
                  <p className="text-xs sm:text-sm text-[#2D4F47] mt-1">
                    We understand succession and strategic transformation are consequential
                    decisions. We operate on your timeline.
                  </p>
                </div>
                <div className="p-4 bg-[#F8F2EA] border border-[#E5D5BF] rounded-sm">
                  <h3 className="text-sm font-semibold text-[#9E6330]">Founder-Friendly</h3>
                  <p className="text-xs sm:text-sm text-[#4A4032] mt-1">
                    Straightforward terms designed to align long-term incentives and preserve what
                    you have built.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#192736] bg-[#F4F1EA] border border-[#C9BFA9] hover:border-[#9E6330] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#9E6330]" />
                <span>View &amp; Print Institutional Overview Brief</span>
              </button>
            </div>
          </div>

          {/* Right Validated Multi-Track Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F4F1EA] border border-[#D8D1C5] border-t-2 border-t-[#2A3B4C] rounded-sm p-7 sm:p-9">
              {submitted ? (
                <div className="py-10">
                  <div className="inline-flex items-center gap-2 text-[#1B4D45] text-xs font-semibold uppercase tracking-widest mb-4">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry Recorded</span>
                  </div>
                  <h3 className="font-editorial text-3xl font-semibold text-[#192736] mb-3">
                    Thank you, {fullName}.
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-6 max-w-lg">
                    Your confidential inquiry under{' '}
                    <strong className="text-[#192736]">{activeTrackMeta.label}</strong> has been
                    logged. A managing partner or practice lead will respond directly to{' '}
                    <span className="font-mono text-xs text-[#255387]">{email}</span> within one
                    business day.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] transition-colors rounded-sm cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#526071] mb-3">
                      01 · Select Inquiry Focus
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {TRACK_LABELS.map((track) => {
                        const active = selectedTrack === track.id;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => onTrackChange(track.id)}
                            className={`text-left px-4 py-3 border rounded-sm transition-colors cursor-pointer ${
                              active
                                ? track.activeColor
                                : `bg-white text-[#192736] border-[#D8D1C5] border-t-2 ${track.topAccent} hover:border-[#2A3B4C]`
                            }`}
                          >
                            <div className="text-xs font-semibold">{track.label}</div>
                            <div
                              className={`text-[11px] mt-0.5 leading-snug ${
                                active ? 'text-white/85' : 'text-[#526071]'
                              }`}
                            >
                              {track.description}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="perdura-name"
                        className="block text-xs font-semibold text-[#192736] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="perdura-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D1C5] focus:border-[#255387] focus:outline-none rounded-sm text-[#192736]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="perdura-email"
                        className="block text-xs font-semibold text-[#192736] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="perdura-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D1C5] focus:border-[#255387] focus:outline-none rounded-sm text-[#192736]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="perdura-org"
                      className="block text-xs font-semibold text-[#192736] mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="perdura-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Organization name and approximate revenue or sector"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D1C5] focus:border-[#255387] focus:outline-none rounded-sm text-[#192736]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="perdura-message"
                      className="block text-xs font-semibold text-[#192736] mb-1.5"
                    >
                      Confidential Context *
                    </label>
                    <textarea
                      id="perdura-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your objectives, timeline, or preferred engagement scope..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D1C5] focus:border-[#255387] focus:outline-none rounded-sm text-[#192736]"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 bg-[#FFF7ED] border border-[#FED7AA] rounded-sm space-y-3"
                    >
                      <p className="text-xs font-medium text-[#9A3412] leading-relaxed">
                        {error}
                      </p>
                      {showFallbackActions && (
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#192736] bg-white border border-[#D8D1C5] hover:border-[#9E6330] transition-colors rounded-sm"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#9E6330]" />
                            <span>Open in Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyInquiry}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#192736] bg-white border border-[#D8D1C5] hover:border-[#255387] transition-colors rounded-sm cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5 text-[#255387]" />
                            <span>{copiedFallback ? 'Copied Inquiry' : 'Copy Inquiry Text'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#526071]">
                      Direct · Strictly confidential · Response within 1 business day
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 text-xs font-semibold tracking-wide text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] disabled:opacity-60 disabled:cursor-not-allowed transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isSubmitting ? 'Sending Inquiry...' : 'Submit Confidential Inquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
