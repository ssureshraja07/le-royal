export default function SectionTitle({
  title,
  sub,
  eyebrow,
  center = true,
  as = 'h2',
  light = false,
}) {
  const Heading = as;
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.22em] mb-2 ${
            light ? 'text-sky' : 'text-brand-light'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        className={`text-3xl md:text-4xl font-semibold ${
          light ? '!text-white' : ''
        } ${as === 'h1' ? 'md:text-5xl' : ''}`}
      >
        {title}
      </Heading>
      <div
        className={`h-0.5 w-16 mt-3 ${light ? 'bg-sky' : 'bg-periwinkle'} ${
          center ? 'mx-auto' : ''
        }`}
      />
      {sub && (
        <p
          className={`mt-4 max-w-2xl ${center ? 'mx-auto' : ''} ${
            light ? 'text-cream/90' : 'text-muted'
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
