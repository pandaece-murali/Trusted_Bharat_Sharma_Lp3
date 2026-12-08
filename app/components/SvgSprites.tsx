export function SvgSprites() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".35" stopColor="#f5d77a" />
          <stop offset=".6" stopColor="#d4af37" />
          <stop offset="1" stopColor="#8a6a1c" />
        </linearGradient>
      </defs>
      <symbol id="kenvora-mark" viewBox="0 0 64 64">
        <path
          d="M16 10 L16 54"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M21 35 L46 52"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M20 33 L48 14"
          stroke="#1ed49a"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <path
          d="M35 12 L49 13 L47 27"
          fill="none"
          stroke="#1ed49a"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="crown" viewBox="0 0 64 56">
        <path
          d="M8 40 L4 12 L19 24 L32 4 L45 24 L60 12 L56 40 Z"
          fill="url(#goldGrad)"
        />
        <path
          d="M8 40 L4 12 L19 24 L32 4 L45 24 L60 12 L56 40 Z"
          fill="none"
          stroke="#fff1b8"
          strokeOpacity=".5"
          strokeWidth="1"
        />
        <rect x="8" y="44" width="48" height="7" rx="2.5" fill="url(#goldGrad)" />
        <circle cx="32" cy="4" r="3.6" fill="#fff6d6" />
        <circle cx="4" cy="11" r="3" fill="#f5d77a" />
        <circle cx="60" cy="11" r="3" fill="#f5d77a" />
        <circle cx="32" cy="30" r="3.4" fill="#0b0b0e" opacity=".55" />
        <circle cx="19" cy="33" r="2.4" fill="#0b0b0e" opacity=".45" />
        <circle cx="45" cy="33" r="2.4" fill="#0b0b0e" opacity=".45" />
      </symbol>
      <symbol id="i-tg" viewBox="0 0 24 24">
        <path d="M21.94 4.3 18.7 19.6c-.24 1.08-.88 1.35-1.79.84l-4.94-3.64-2.38 2.3c-.26.26-.48.48-.99.48l.35-5.02 9.14-8.26c.4-.35-.09-.55-.62-.2L6.17 13.2 1.3 11.68c-1.06-.33-1.08-1.06.22-1.57L20.55 2.78c.88-.32 1.65.2 1.39 1.52Z" />
      </symbol>
      <symbol id="i-wa" viewBox="0 0 24 24">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 7 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.9 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41" />
      </symbol>
    </svg>
  );
}
