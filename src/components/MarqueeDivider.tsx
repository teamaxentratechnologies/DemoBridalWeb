interface MarqueeDividerProps {
  items: string[];
  tone?: 'dark' | 'light';
}

export function MarqueeDivider({ items, tone = 'light' }: MarqueeDividerProps) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y py-4 ${
        tone === 'dark'
          ? 'border-[#FAF7F2]/12 bg-[#1A1816] text-[#D4B483]/85'
          : 'border-[#1A1816]/10 bg-[#F3EDE3] text-[#5C544B]'
      }`}
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-serif text-lg italic tracking-[0.06em] sm:text-xl">
              {item}
            </span>
            <span
              className={`h-1 w-1 rotate-45 ${
                tone === 'dark' ? 'bg-[#D4B483]/60' : 'bg-[#B08D57]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
