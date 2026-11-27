/**
 * Decorative scene for the 404 page: a green car parked on a city street.
 * Pure flat shapes on the brand palette, same spirit as the Icon set.
 */
export default function NotFoundScene({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 320"
      role="img"
      aria-label="A green car parked on an empty city street"
    >
      <g fill="var(--line)">
        <rect x="8" y="118" width="58" height="150" rx="4" />
        <rect x="76" y="86" width="48" height="182" rx="4" />
        <rect x="476" y="96" width="54" height="172" rx="4" />
        <rect x="538" y="128" width="50" height="140" rx="4" />
      </g>

      <g fill="var(--green-soft-2)">
        <circle cx="150" cy="260" r="30" />
        <circle cx="432" cy="258" r="34" />
        <circle cx="474" cy="262" r="24" />
      </g>

      <rect x="0" y="264" width="600" height="32" fill="var(--surface-2)" />
      <g fill="var(--bg)">
        <rect x="38" y="278" width="38" height="6" rx="3" />
        <rect x="140" y="278" width="38" height="6" rx="3" />
        <rect x="242" y="278" width="38" height="6" rx="3" />
        <rect x="344" y="278" width="38" height="6" rx="3" />
        <rect x="446" y="278" width="38" height="6" rx="3" />
        <rect x="548" y="278" width="38" height="6" rx="3" />
      </g>

      <g transform="translate(130 148)">
        <path
          d="M10 92V68l20-46a18 18 0 0 1 16-10h148a18 18 0 0 1 16 10l20 46v24a10 10 0 0 1-10 10h-10v6a9 9 0 0 1-18 0v-6H48v6a9 9 0 0 1-18 0v-6H20a10 10 0 0 1-10-10Z"
          fill="var(--green)"
        />
        <path
          d="M34 54l14-30a8 8 0 0 1 7-4h78a8 8 0 0 1 7 4l14 30H34Z"
          fill="var(--ink-800)"
          opacity="0.85"
        />
        <rect x="6" y="88" width="208" height="8" rx="4" fill="var(--ink-800)" opacity="0.5" />
        <circle cx="38" cy="104" r="12" fill="var(--ink-900)" />
        <circle cx="38" cy="104" r="4.5" fill="var(--line)" />
        <circle cx="182" cy="104" r="12" fill="var(--ink-900)" />
        <circle cx="182" cy="104" r="4.5" fill="var(--line)" />
      </g>
    </svg>
  );
}
