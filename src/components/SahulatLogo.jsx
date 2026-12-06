export default function SahulatLogo({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#1E7A3E" />
      <path
        d="M18 7.5C13.0294 7.5 9 11.5294 9 16.5V26.5H13.5V16.5C13.5 14.0147 15.5147 12 18 12C20.4853 12 22.5 14.0147 22.5 16.5V26.5H27V16.5C27 11.5294 22.9706 7.5 18 7.5Z"
        fill="#FFFFFF"
      />
      <circle cx="18" cy="21.5" r="2.5" fill="#A7F3D0" />
    </svg>
  );
}
