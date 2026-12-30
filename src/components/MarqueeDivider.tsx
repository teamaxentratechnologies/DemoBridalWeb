interface MarqueeDividerProps {
  items: string[];
  tone?: 'maroon' | 'light';
}

export function MarqueeDivider({ items, tone = 'light' }: MarqueeDividerProps) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y py-4 ${
        tone === 'maroon'
          ? 'border-[#E0C38A]/18 bg-[#330D14] text-[#E0C38A]'
          : 'border-[#231712]/10 bg-[#F5EFE4] text-[#5C483E]'
      }`}
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-10 whitespace-nowrap"
          >
            <span className="font-serif text-lg italic tracking-[0.06em] sm:text-xl">
              {item}
            </span>
            <span
              className={`h-1 w-1 rotate-45 ${
                tone === 'maroon' ? 'bg-[#E0C38A]/70' : 'bg-[#8C682F]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
