type P = { size?: number }
const s = (size = 20) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
})

export const Chevron = ({ size = 14 }: P) => <svg {...s(size)}><path d="m6 9 6 6 6-6" /></svg>
export const Arrow = ({ size = 18 }: P) => <svg {...s(size)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const ArrowUR = ({ size = 20 }: P) => <svg {...s(size)} strokeWidth={2}><path d="M7 17 17 7M8 7h9v9" /></svg>
export const Menu = ({ size = 22 }: P) => <svg {...s(size)}><path d="M4 8h16M4 16h16" /></svg>
export const Close = ({ size = 22 }: P) => <svg {...s(size)}><path d="M6 6l12 12M18 6 6 18" /></svg>
export const Chat = ({ size = 20 }: P) => <svg {...s(size)}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth={2.4} /></svg>
export const Car = ({ size = 20 }: P) => <svg {...s(size)}><path d="M3 15V9.5L5 6h7l2 4h5.5a1.5 1.5 0 0 1 1.5 1.5V15" /><path d="M3 15h18" /><circle cx="7" cy="16.5" r="2" /><circle cx="17" cy="16.5" r="2" /></svg>
export const Bolt = ({ size = 40 }: P) => <svg {...s(size)}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
export const Cloud = ({ size = 40 }: P) => <svg {...s(size)}><path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5a4.3 4.3 0 0 1-.5 8.5H7Z" /><path d="M10 14h.01M13 12h.01" strokeWidth={2.2} /></svg>
export const Wallet = ({ size = 40 }: P) => <svg {...s(size)}><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18M16 14.5h2" /><path d="M6 6l9-3 1.5 3" /></svg>
export const Sparkle = ({ size = 16 }: P) => <svg {...s(size)} fill="currentColor" stroke="none"><path d="M12 2c.6 4.8 2.6 7.4 8 8-5.4.6-7.4 3.2-8 8-.6-4.8-2.6-7.4-8-8 5.4-.6 7.4-3.2 8-8Z" /></svg>
export const Mail = ({ size = 18 }: P) => <svg {...s(size)}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>
export const Joy = ({ size = 20 }: P) => <svg {...s(size)}><circle cx="12" cy="6" r="3.2" /><path d="M12 9.2V15" /><path d="M4 16.5 6 14h12l2 2.5v1.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5Z" /><path d="M7.5 17h.01M16.5 17h.01" strokeWidth={2.2} /></svg>
export const Instagram = ({ size = 20 }: P) => <svg {...s(size)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" strokeWidth={2.4} /></svg>
export const Facebook = ({ size = 20 }: P) => <svg {...s(size)}><path d="M14 21v-7.5h2.8l.5-3.3H14V8.1c0-1 .5-1.7 1.8-1.7h1.7V3.4c-.5-.1-1.4-.2-2.3-.2-2.6 0-4.4 1.6-4.4 4.4v2.6H8v3.3h2.8V21" /></svg>
export const Tiktok = ({ size = 20 }: P) => <svg {...s(size)}><path d="M14 3v12.2a3.8 3.8 0 1 1-3.8-3.8" /><path d="M14 3c.3 2.8 2.2 4.7 5 5" /></svg>
export const Pin = ({ size = 20 }: P) => <svg {...s(size)}><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
export const Check = ({ size = 28 }: P) => <svg {...s(size)} strokeWidth={2}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
