export function AtmosphericCanvas() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-left cool mist blue diffusion */}
      <div
        className="absolute -left-[15%] -top-[18%] h-[70vh] w-[70vw] rounded-full opacity-90 blur-3xl transition-colors duration-500"
        style={{
          background:
            "radial-gradient(circle at center, var(--bg-mist-blue) 0%, transparent 70%)",
        }}
      />
      {/* Top-right warm blush diffusion */}
      <div
        className="absolute -right-[10%] top-[6%] h-[65vh] w-[60vw] rounded-full opacity-85 blur-3xl transition-colors duration-500"
        style={{
          background:
            "radial-gradient(circle at center, var(--bg-warm-glow) 0%, transparent 72%)",
        }}
      />
      {/* Lower calm mist balance */}
      <div
        className="absolute bottom-[-20%] left-[20%] h-[60vh] w-[65vw] rounded-full opacity-75 blur-3xl transition-colors duration-500"
        style={{
          background:
            "radial-gradient(circle at center, var(--bg-mist-blue) 0%, transparent 74%)",
        }}
      />
    </div>
  );
}
