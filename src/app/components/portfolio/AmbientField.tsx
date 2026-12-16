export function AmbientField() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle static architectural radial depth — restrained, zero composite churn */}
      <div
        className="absolute -top-44 -left-32 w-[680px] h-[520px] rounded-full opacity-25 dark:opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--accent-violet) 26%, transparent) 0%, transparent 68%)",
        }}
      />
      <div
        className="absolute -top-36 right-[-10%] w-[560px] h-[480px] rounded-full opacity-20 dark:opacity-[0.15]"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--primary) 24%, transparent) 0%, transparent 68%)",
        }}
      />
      <div
        className="absolute bottom-[-220px] left-1/3 w-[620px] h-[420px] rounded-full opacity-15 dark:opacity-[0.12]"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--accent-violet) 20%, transparent) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
