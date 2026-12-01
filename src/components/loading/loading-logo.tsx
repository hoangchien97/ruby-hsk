import {LogoIcon} from '@/components/logo/logo-icon';

export function LoadingLogo({label}: {label: string}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="grid min-h-[60vh] place-items-center"
    >
      <div className="text-center">
        <div className="mx-auto animate-bounce">
          <LogoIcon className="h-20 w-20" />
        </div>
        <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 animate-pulse rounded-[var(--radius-full)] bg-[var(--color-primary)]" />
          <span className="h-2 w-2 animate-pulse rounded-[var(--radius-full)] bg-[var(--color-secondary-container)] [animation-delay:150ms]" />
          <span className="h-2 w-2 animate-pulse rounded-[var(--radius-full)] bg-[var(--color-tertiary-container)] [animation-delay:300ms]" />
        </div>
        <p className="mt-4 text-label-lg font-bold text-[var(--color-on-surface)]">
          {label}
        </p>
      </div>
    </div>
  );
}
