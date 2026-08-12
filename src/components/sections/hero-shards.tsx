/**
 * Diagonal gradient shard motif — navy → blue → transparent.
 * Angular clip shapes bleeding from the right edge (project.md §3).
 */
export function HeroShards({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 900 1000"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="hero-shard-primary"
            x1="120"
            y1="40"
            x2="880"
            y2="920"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#142B6B" />
            <stop offset="48%" stopColor="#2F6FED" />
            <stop offset="100%" stopColor="#8FB6F5" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="hero-shard-secondary"
            x1="280"
            y1="0"
            x2="900"
            y2="700"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2F6FED" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#8FB6F5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="hero-shard-accent"
            x1="400"
            y1="200"
            x2="900"
            y2="500"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#142B6B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8FB6F5" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Primary large shard — main brand cut */}
        <path
          d="M380 0L900 0V1000L220 1000L510 520L380 0Z"
          fill="url(#hero-shard-primary)"
        />
        {/* Secondary overlapping shard */}
        <path
          d="M520 0L900 0V640L640 420L520 0Z"
          fill="url(#hero-shard-secondary)"
        />
        {/* Thin accent shard for depth */}
        <path
          d="M620 180L900 80V420L700 360L620 180Z"
          fill="url(#hero-shard-accent)"
        />
      </svg>
    </div>
  );
}
