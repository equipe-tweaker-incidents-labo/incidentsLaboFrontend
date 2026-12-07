
export default function Logo({ taille = 32 }) {
  return (
    <svg
      width={taille}
      height={taille}
      viewBox="0 0 32 32"
      role="img"
      aria-label="logo"
    >
      <path
        d="M16 2 4 6.5v8.2c0 7.3 4.9 12.4 12 14.8 7.1-2.4 12-7.5 12-14.8V6.5L16 2Z"
        fill="#0f766e"
      />
      <path
        d="M7.5 15.5C9.6 12 12.6 10.2 16 10.2s6.4 1.8 8.5 5.3c-2.1 3.5-5.1 5.3-8.5 5.3s-6.4-1.8-8.5-5.3Z"
        fill="#ccfbf1"
      />
      <circle cx="16" cy="15.5" r="3" fill="#134e4a" />
      <circle cx="17.1" cy="14.4" r="0.9" fill="#99f6e4" />
    </svg>
  );
}
