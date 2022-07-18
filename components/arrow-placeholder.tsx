export default function ArrowPlaceholder({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`font-highlight text-sm uppercase origin-top-left transition-transform hover:scale-110 after:font-numans after:text-2xl after:content-['_↗'] ${className}`}
    >
      {children}
    </div>
  );
}
