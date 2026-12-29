export function FooterCurtain({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div>
      <div className="relative z-10 bg-white dark:bg-zinc-950">{children}</div>
      <footer className="sticky bottom-0 z-0 bg-[#14163a] p-6 text-white">
        {footer}
      </footer>
    </div>
  );
}
