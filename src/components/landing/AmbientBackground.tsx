export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_-10%,#fbf6ec_0%,#f4ecd9_55%,#e9dfc4_100%)]" />
      <div className="animate-blob-1 absolute -left-32 -top-24 h-[32rem] w-[32rem] rounded-full bg-fern/35 blur-[100px]" />
      <div className="animate-blob-2 absolute -right-24 top-10 h-[28rem] w-[28rem] rounded-full bg-sunflower/40 blur-[110px]" />
      <div className="animate-blob-3 absolute left-1/3 top-1/2 h-[26rem] w-[26rem] rounded-full bg-peachtree/40 blur-[110px]" />
      <div className="animate-blob-2 absolute -bottom-32 left-1/4 h-[30rem] w-[30rem] rounded-full bg-meadow/40 blur-[120px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(251,246,236,0)_0%,rgba(251,246,236,0.9)_92%)]" />
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-multiply"
        width="100%"
        height="100%"
      >
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
