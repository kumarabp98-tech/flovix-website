import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  BRANCHES,
  OTHER_BRANCH_OPTION,
  type Language,
} from '../data/flovixData';

interface BookingSectionProps {
  lang: Language;
  selectedModel: string;
  onModelChange: (model: string) => void;
}

interface BookingSubmission {
  whatsappNumber: string;
  branchName: string;
  customerName: string;
  customerCity: string;
  model: string;
  pkg: string;
  whatsappUrl: string;
  plainTextMessage: string;
}

export function BookingSection({
  lang,
  selectedModel,
  onModelChange,
}: BookingSectionProps) {
  const [branchValue, setBranchValue] = useState<string>(
    BRANCHES[0].selectValue
  );
  const [custName, setCustName] = useState<string>('');
  const [custCity, setCustCity] = useState<string>('');
  const [packageValue, setPackageValue] = useState<string>('With Installation');
  const [formError, setFormError] = useState<string>('');
  const [submission, setSubmission] = useState<BookingSubmission | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // If user selects a different model from above while viewing a previous summary, return to form
  useEffect(() => {
    setSubmission((prev) =>
      prev && prev.model !== selectedModel ? null : prev
    );
  }, [selectedModel]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = custName.trim();
    const trimmedCity = custCity.trim();

    if (trimmedName.length < 2) {
      setFormError(
        lang === 'en'
          ? 'Please enter your name (at least 2 characters).'
          : 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
      );
      return;
    }

    if (trimmedCity.length < 2) {
      setFormError(
        lang === 'en'
          ? 'Please enter your area, locality, or village name.'
          : 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಏರಿಯಾ ಅಥವಾ ಊರಿನ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
      );
      return;
    }

    setFormError('');
    const [whatsappNumber, branchName] = branchValue.split('|');

    const plainTextMessage =
      `Hello FLOVIX (${branchName} Team), I want to book a Water Level Controller:\n\n` +
      `*Name:* ${trimmedName}\n` +
      `*Area/Village:* ${trimmedCity}\n` +
      `*Branch:* ${branchName}\n` +
      `*Model:* ${selectedModel}\n` +
      `*Package:* ${packageValue}\n\n` +
      `Please share next steps and installation details.`;

    const encodedMessage =
      `Hello FLOVIX (${encodeURIComponent(branchName)} Team), I want to book a Water Level Controller:%0A%0A` +
      `*Name:* ${encodeURIComponent(trimmedName)}%0A` +
      `*Area/Village:* ${encodeURIComponent(trimmedCity)}%0A` +
      `*Branch:* ${encodeURIComponent(branchName)}%0A` +
      `*Model:* ${encodeURIComponent(selectedModel)}%0A` +
      `*Package:* ${encodeURIComponent(packageValue)}%0A%0A` +
      `Please share next steps and installation details.`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    setSubmission({
      whatsappNumber,
      branchName,
      customerName: trimmedName,
      customerCity: trimmedCity,
      model: selectedModel,
      pkg: packageValue,
      whatsappUrl,
      plainTextMessage,
    });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.plainTextMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const formatPhoneFromWa = (wa: string) => {
    const digits = wa.replace(/^91/, '');
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  };

  return (
    <section
      id="booking"
      className="bg-white border-y border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 columns: Direct Booking Guidance & Pricing Recap */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono tracking-wide text-sky-700 mb-2">
                {lang === 'en'
                  ? 'Direct Branch Booking · Zero Middlemen'
                  : 'ನೇರ ಬ್ರಾಂಚ್ ಬುಕಿಂಗ್ · ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {lang === 'en'
                  ? 'Book Your FLOVIX Controller on WhatsApp'
                  : 'WhatsApp ಮೂಲಕ ನಿಮ್ಮ FLOVIX ಕಂಟ್ರೋಲರ್ ಬುಕ್ ಮಾಡಿ'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Select your nearest branch — your booking message goes directly to our local Mysuru, Bengaluru, or Hassan installation team.'
                  : 'ನಿಮ್ಮ ಹತ್ತಿರದ ಬ್ರಾಂಚ್ ಆಯ್ಕೆ ಮಾಡಿ — ತ್ವರಿತ ಇನ್‌ಸ್ಟಾಲೇಷನ್‌ಗಾಗಿ ನೇರವಾಗಿ ನಮ್ಮ ಮೈಸೂರು, ಬೆಂಗಳೂರು ಅಥವಾ ಹಾಸನ ಲೋಕಲ್ ಟೀಮ್‌ಗೆ ಮೆಸೇಜ್ ಹೋಗುತ್ತದೆ.'}
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {lang === 'en'
                  ? 'Transparent All-Inclusive Pricing'
                  : 'ಪಾರದರ್ಶಕ ಬೆಲೆ ವಿವರ'}
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-slate-100">
                  <dt className="text-slate-600">
                    {lang === 'en'
                      ? 'Model 1 (Sump-to-Tank) · Box / Installed'
                      : 'ಮಾಡೆಲ್ 1 (ಸಂಪ್ → ಟ್ಯಾಂಕ್) · ಬಾಕ್ಸ್ / ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಸಹಿತ'}
                  </dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                    ₹3,500 / <span className="text-emerald-700">₹4,200</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-slate-100">
                  <dt className="text-slate-600">
                    {lang === 'en'
                      ? 'Model 2 (Borewell + Sump + Tank) · Box / Installed'
                      : 'ಮಾಡೆಲ್ 2 (ಬೋರ್‌ವೆಲ್ + ಸಂಪ್ + ಟ್ಯಾಂಕ್) · ಬಾಕ್ಸ್ / ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಸಹಿತ'}
                  </dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                    ₹5,800 / <span className="text-emerald-700">₹6,500</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">
                    {lang === 'en'
                      ? 'Warranty & Spare Parts Support'
                      : 'ವಾರಂಟಿ ಮತ್ತು ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್ ಸಪೋರ್ಟ್'}
                  </dt>
                  <dd className="font-medium text-slate-900 whitespace-nowrap">
                    {lang === 'en' ? '1 Year · Ready Stock' : '1 ವರ್ಷ · ರೆಡಿ ಸ್ಟಾಕ್'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right 7 columns: Form or Confirmed Ready-to-Send WhatsApp Card */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
            {submission ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-mono text-emerald-700 font-semibold mb-1">
                      {lang === 'en'
                        ? 'Booking Ready for WhatsApp'
                        : 'WhatsApp ಬುಕಿಂಗ್ ಸಿದ್ಧವಾಗಿದೆ'}
                    </p>
                    <h3 className="text-xl font-bold text-slate-900">
                      {lang === 'en'
                        ? `Send to FLOVIX ${submission.branchName} Team`
                        : `FLOVIX ${submission.branchName} ಟೀಮ್‌ಗೆ ಕಳುಹಿಸಿ`}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmission(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-md border border-slate-200 bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Edit' : 'ಬದಲಿಸಿ'}</span>
                  </button>
                </div>

                {/* Summary Readout */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-white border border-slate-200 rounded-lg p-5">
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'en' ? 'Customer Name' : 'ಗ್ರಾಹಕರ ಹೆಸರು'}
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submission.customerName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'en' ? 'Area / Village' : 'ಏರಿಯಾ / ಊರು'}
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submission.customerCity}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'en' ? 'Selected Model' : 'ಆಯ್ಕೆ ಮಾಡಿದ ಮಾಡೆಲ್'}
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submission.model}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'en' ? 'Package & Branch' : 'ಪ್ಯಾಕೇಜ್ ಮತ್ತು ಬ್ರಾಂಚ್'}
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submission.pkg} · {submission.branchName}
                    </dd>
                  </div>
                </dl>

                {/* Primary WhatsApp Launch Anchor (safe across iframes & mobile) */}
                <div className="space-y-3">
                  <a
                    href={submission.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? 'Open WhatsApp & Send Booking'
                        : 'WhatsApp ತೆರೆದು ಬುಕಿಂಗ್ ಕಳುಹಿಸಿ'}
                    </span>
                    <ExternalLink className="w-4 h-4 shrink-0 opacity-80" />
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white border border-slate-300 hover:border-slate-400 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>
                            {lang === 'en' ? 'Message Copied' : 'ಮೆಸೇಜ್ ಕಾಪಿ ಆಗಿದೆ'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-500" />
                          <span>
                            {lang === 'en' ? 'Copy Booking Text' : 'ಬುಕಿಂಗ್ ಟೆಕ್ಸ್ಟ್ ಕಾಪಿ ಮಾಡಿ'}
                          </span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:+${submission.whatsappNumber}`}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white border border-slate-300 hover:border-slate-400 text-slate-800 text-sm font-semibold font-mono tabular-nums transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-sky-600" />
                      <span>{formatPhoneFromWa(submission.whatsappNumber)}</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm font-medium"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="branchSelect"
                    className="block text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    {lang === 'en'
                      ? 'Select Nearest Branch / District *'
                      : 'ನಿಮ್ಮ ಹತ್ತಿರದ ಬ್ರಾಂಚ್ / ಜಿಲ್ಲೆ ಆಯ್ಕೆ ಮಾಡಿ *'}
                  </label>
                  <select
                    id="branchSelect"
                    required
                    value={branchValue}
                    onChange={(e) => setBranchValue(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                  >
                    {BRANCHES.map((branch) => (
                      <option key={branch.id} value={branch.selectValue}>
                        {branch.selectLabel}
                      </option>
                    ))}
                    <option value={OTHER_BRANCH_OPTION.selectValue}>
                      {OTHER_BRANCH_OPTION.selectLabel[lang]}
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custName"
                      className="block text-sm font-semibold text-slate-900 mb-1.5"
                    >
                      {lang === 'en' ? 'Your Name *' : 'ನಿಮ್ಮ ಹೆಸರು *'}
                    </label>
                    <input
                      id="custName"
                      type="text"
                      required
                      value={custName}
                      onChange={(e) => {
                        setCustName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder={
                        lang === 'en' ? 'e.g. Mahesh Kumar' : 'ಉದಾ: ಮಹೇಶ್ ಕುಮಾರ್'
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custCity"
                      className="block text-sm font-semibold text-slate-900 mb-1.5"
                    >
                      {lang === 'en'
                        ? 'Area / Village Name *'
                        : 'ಏರಿಯಾ / ಊರಿನ ಹೆಸರು *'}
                    </label>
                    <input
                      id="custCity"
                      type="text"
                      required
                      value={custCity}
                      onChange={(e) => {
                        setCustCity(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder={
                        lang === 'en'
                          ? 'e.g. Hootagalli / Vijayanagar / Arsikere'
                          : 'ಉದಾ: ಹೂಟಗಳ್ಳಿ / ವಿಜಯನಗರ / ಅರಸೀಕೆರೆ'
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modelSelect"
                      className="block text-sm font-semibold text-slate-900 mb-1.5"
                    >
                      {lang === 'en'
                        ? 'Select Product Model *'
                        : 'ಮಾಡೆಲ್ ಆಯ್ಕೆ ಮಾಡಿ *'}
                    </label>
                    <select
                      id="modelSelect"
                      required
                      value={selectedModel}
                      onChange={(e) => onModelChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    >
                      <option value="Model 1: FLOVIX Sump-to-Tank">
                        {lang === 'en'
                          ? 'Model 1: Sump → Tank (No Borewell)'
                          : 'ಮಾಡೆಲ್ 1: ಸಂಪ್ → ಟ್ಯಾಂಕ್ (ಕೇವಲ ಸಂಪ್)'}
                      </option>
                      <option value="Model 2: FLOVIX Borewell + Sump + Tank Pro">
                        {lang === 'en'
                          ? 'Model 2: Borewell → Sump → Tank (2-Stage)'
                          : 'ಮಾಡೆಲ್ 2: ಬೋರ್‌ವೆಲ್ → ಸಂಪ್ → ಟ್ಯಾಂಕ್'}
                      </option>
                      <option value="Need Guidance on Model">
                        {lang === 'en'
                          ? 'Not Sure — Please Guide Me'
                          : 'ಖಚಿತವಿಲ್ಲ — ದಯವಿಟ್ಟು ಮಾರ್ಗದರ್ಶನ ನೀಡಿ'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="packageSelect"
                      className="block text-sm font-semibold text-slate-900 mb-1.5"
                    >
                      {lang === 'en'
                        ? 'Package Preference *'
                        : 'ಪ್ಯಾಕೇಜ್ ಆಯ್ಕೆ *'}
                    </label>
                    <select
                      id="packageSelect"
                      required
                      value={packageValue}
                      onChange={(e) => setPackageValue(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                    >
                      <option value="With Installation">
                        {lang === 'en'
                          ? 'Complete Package (With Installation)'
                          : 'ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಸಹಿತ ಸಂಪೂರ್ಣ ಪ್ಯಾಕೇಜ್'}
                      </option>
                      <option value="Box Only (Self/Local Electrician)">
                        {lang === 'en'
                          ? 'Product Box Only (Without Installation)'
                          : 'ಕಂಟ್ರೋಲರ್ ಬಾಕ್ಸ್ ಮಾತ್ರ (ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಇಲ್ಲದೆ)'}
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base transition-colors shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Prepare WhatsApp Booking Message'
                      : 'WhatsApp ನಲ್ಲಿ ಬುಕಿಂಗ್ ಕಳುಹಿಸಿ'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
