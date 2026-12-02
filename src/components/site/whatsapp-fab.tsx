import { SITE_URL } from "@/lib/company";

/**
 * Floating "Chat on WhatsApp" button. Opens WhatsApp on Everest's recruitment
 * number with a driver-job message already typed, so a visitor sends in one tap
 * and becomes a WhatsApp lead (the number is answered by the Everest agent).
 */
const WA_NUMBER = "918044318964"; // +91 80 4431 8964, the Direct / recruitment number
const WA_TEXT = "Hi, I want a driver job with Everest.";

export function WhatsappFab() {
  const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;
  // A data attribute lets the call-style beacon count taps without this being a client component.
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp about a driver job"
      data-wa-lead="driver-job"
      data-wa-site={new URL(SITE_URL).hostname}
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-[0_6px_20px_rgba(37,211,102,0.45)] transition-transform hover:scale-105 active:scale-95"
    >
      <svg width="24" height="24" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className="shrink-0">
        <path d="M16.004 3C9.38 3 4 8.38 4 15.004c0 2.117.553 4.185 1.603 6.01L4 29l8.17-1.57a11.94 11.94 0 005.83 1.49h.005C22.63 28.92 28 23.54 28 16.92 28 9.9 22.628 3 16.004 3zm0 21.84h-.004a9.9 9.9 0 01-5.05-1.384l-.362-.215-3.7.71.743-3.6-.236-.37a9.86 9.86 0 01-1.51-5.267c0-5.45 4.44-9.884 9.9-9.884 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.896 6.99c0 5.45-4.44 9.884-9.9 9.884zm5.43-7.4c-.297-.15-1.758-.868-2.03-.967-.273-.1-.472-.15-.67.15-.198.297-.768.966-.942 1.164-.173.198-.347.223-.644.074-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.76-1.653-2.057-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.148-.174.198-.298.297-.496.1-.198.05-.372-.025-.52-.074-.15-.67-1.612-.917-2.207-.242-.58-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.478s1.065 2.875 1.213 3.073c.148.198 2.095 3.2 5.076 4.487.71.306 1.263.49 1.695.627.712.227 1.36.195 1.872.118.571-.085 1.758-.718 2.006-1.412.248-.694.248-1.29.173-1.412-.074-.124-.272-.198-.57-.347z" />
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
