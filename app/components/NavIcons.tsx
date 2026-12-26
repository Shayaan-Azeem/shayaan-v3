export default function NavIcon({ href, active = false }: { href: string; active?: boolean }) {
  const fill = active ? "currentColor" : "none";

  switch (href) {
    case "/projects":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" fill={fill} />
          <path d="m10 9-3 3 3 3" fill="none" stroke={active ? "var(--background)" : "currentColor"} />
          <path d="m14 15 3-3-3-3" fill="none" stroke={active ? "var(--background)" : "currentColor"} />
        </svg>
      );
    case "/fieldnotes":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
            fill={fill}
          />
          <path d="M12 7v14" fill="none" stroke={active ? "var(--background)" : "currentColor"} />
        </svg>
      );
    case "/events":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" fill={fill} />
          <path d="M3 10h18" fill="none" stroke={active ? "var(--background)" : "currentColor"} />
        </svg>
      );
    case "/favourites":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
        </svg>
      );
    default:
      return null;
  }
}
