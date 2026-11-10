import type { ReactNode } from 'react';

import { cn } from '../cn';

// Ícones do 07: 24 px, traço 2 px, cor do contexto (currentColor).
function Svg({ className, children, fill = 'none' }: { className?: string; children: ReactNode; fill?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('size-5 shrink-0', className)}
    >
      {children}
    </svg>
  );
}

type P = { className?: string };

/** Triângulo de "subir" (07, Button): sempre cheio. */
export const UpIcon = ({ className }: P) => (
  <Svg className={className} fill="currentColor">
    <path d="M12 5.5 20 18H4z" stroke="none" />
  </Svg>
);
export const DownIcon = ({ className }: P) => (
  <Svg className={className} fill="currentColor">
    <path d="M12 18.5 4 6h16z" stroke="none" />
  </Svg>
);
export const PlayIcon = ({ className }: P) => (
  <Svg className={className} fill="currentColor">
    <path d="M7 4.5 19 12 7 19.5z" stroke="none" />
  </Svg>
);
export const DotsIcon = ({ className }: P) => (
  <Svg className={className} fill="currentColor">
    <circle cx="6" cy="12" r="2" stroke="none" />
    <circle cx="12" cy="12" r="2" stroke="none" />
    <circle cx="18" cy="12" r="2" stroke="none" />
  </Svg>
);
export const BackIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </Svg>
);
export const CheckIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);
export const CrossIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
export const AlertIcon = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.5v.01" />
  </Svg>
);
export const LockIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M5.5 11h13v9.5h-13zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11" />
  </Svg>
);
export const DownloadIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </Svg>
);
export const RetryIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V8h-3.5" />
  </Svg>
);
/** Ícone do botão "Floors" do celular (07, Nav): quatro discos, um aceso. */
export const FloorsIcon = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 16 16" className={cn('size-4 shrink-0', className)}>
    <circle cx="4" cy="4" r="3" className="fill-accent-on-ink" />
    <circle cx="12" cy="4" r="3" className="fill-accent-on-ink" />
    <circle cx="4" cy="12" r="3" className="fill-signal" />
    <circle cx="12" cy="12" r="3" className="fill-accent-on-ink" />
  </svg>
);
