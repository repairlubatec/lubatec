interface BrandProps {
  inverse?: boolean;
  className?: string;
}

const Brand = ({ inverse = false, className = '' }: BrandProps) => {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 44 44"
        className="h-10 w-10 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect width="44" height="44" rx="12" fill="#2563EB" />
        <path
          d="M13 11v19a3 3 0 0 0 3 3h7"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 17h7l5-5M19 23h10l5 5M20 29h6l4 4"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="33" cy="12" r="2.4" fill="white" />
        <circle cx="36" cy="28" r="2.4" fill="white" />
        <circle cx="32" cy="33" r="2.4" fill="white" />
      </svg>
      <span className="flex flex-col">
        <span
          className={`font-heading text-[1.45rem] font-bold leading-none tracking-[-0.045em] ${
            inverse ? 'text-white' : 'text-[#101828]'
          }`}
        >
          Luba<span className={inverse ? 'text-[#8fb3ff]' : 'text-[#2563eb]'}>Tech</span>
        </span>
        <span
          className={`mt-1.5 text-[0.55rem] font-semibold uppercase leading-none tracking-[0.24em] ${
            inverse ? 'text-white/60' : 'text-[#667085]'
          }`}
        >
          Digital Studio
        </span>
      </span>
    </span>
  );
};

export default Brand;
