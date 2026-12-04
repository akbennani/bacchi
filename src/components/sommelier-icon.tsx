/** Custom, hand-drawn-style sommelier emoticon: a face with a moustache and a wine glass. */
export function SommelierIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#8c1c2e" />
      <circle cx="24" cy="21" r="11" fill="#f6efe1" />
      <circle cx="19.5" cy="19.5" r="1.6" fill="#16130f" />
      <circle cx="28.5" cy="19.5" r="1.6" fill="#16130f" />
      <path
        d="M15 25c2 3 4.5 4.6 9 4.6s7-1.6 9-4.6c-1.8 1-3.6 1.6-5 .2-1 1.4-2.6 1.8-4 1.8s-3-.4-4-1.8c-1.4 1.4-3.2.8-5-.2Z"
        fill="#16130f"
      />
      <path d="M15 33c3 4 6 5.6 9 5.6s6-1.6 9-5.6" stroke="#f6efe1" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M17 40.5v-4.2M31 40.5v-4.2" stroke="#f6efe1" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 41h6M28 41h6" stroke="#f6efe1" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
