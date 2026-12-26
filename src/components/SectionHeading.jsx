export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  light = false,
  compact = false,
}) {
  const alignment =
    align === 'left'
      ? 'text-left items-start w-full'
      : 'text-center items-center mx-auto max-w-5xl';

  const titleSize = compact
    ? 'text-xl sm:text-2xl lg:text-[1.5rem] xl:text-[1.75rem]'
    : 'text-xl sm:text-2xl lg:text-[1.85rem] xl:text-[2.15rem]';

  const subtitleClass = compact
    ? 'mt-3 text-sm leading-relaxed max-w-full'
    : 'mt-3 text-sm sm:text-base leading-relaxed max-w-5xl 2xl:whitespace-nowrap';

  return (
    <div className={`flex flex-col ${alignment}`}>
      {badge && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase mb-3 ${
            light
              ? 'bg-white/10 text-[#e6f2fb] border border-[#c8a762]/35'
              : 'bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5]'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${light ? 'bg-[#c8a762]' : 'bg-[#b29556]'}`} />
          {badge}
        </span>
      )}
      <h2
        className={`${titleSize} font-bold tracking-tight leading-tight ${
          compact ? '2xl:whitespace-nowrap' : 'lg:whitespace-nowrap'
        } ${
          light ? 'text-white' : 'text-[#11284d]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`${subtitleClass} ${light ? 'text-slate-200/90' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
