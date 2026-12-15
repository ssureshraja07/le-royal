import { waLink } from '../data/site';

export default function WhatsAppButton() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Le Royal Hospitality on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 min-h-12 bg-emerald-700 text-white rounded-full px-5 py-3 shadow-2xl border border-gold/40 font-semibold text-sm hover:bg-emerald-800 transition-colors"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="w-5 h-5 fill-current shrink-0"
      >
        <path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.95L2 22l5.2-1.45A9.92 9.92 0 1 0 12.04 2Zm5.78 13.99c-.24.68-1.41 1.29-1.95 1.37-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.66-.62-2.92-1.26-4.82-4.2-4.96-4.39-.14-.19-1.19-1.58-1.19-3.02 0-1.44.75-2.15 1.02-2.44.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.14.14-.29.29-.12.58.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.14.49.22.56.34.07.12.07.69-.17 1.37Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
