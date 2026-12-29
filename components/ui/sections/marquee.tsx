export function Marquee({ items, seconds = 15 }: { items: string[]; seconds?: number }) {
  return (
    <div className="w-full overflow-hidden">
      <div className="marquee-track flex w-max" style={{ animation: `marquee ${seconds}s linear infinite` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex gap-10 pr-10 text-2xl font-semibold">
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
