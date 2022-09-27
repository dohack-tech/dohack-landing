export default function ButtonLink({
  children,
  href,
  light,
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  light?: boolean;
  className?: string;
}) {
  // TODO: Use next js link
  return (
    <a
      href={href}
      className={`inline-block font-highlight text-sm uppercase px-9 py-4
    border border-white shadow-[3px_3px_0px_0px_#FFFFFF]
    origin-top-left transition-transform hover:scale-110
    ${
      light ? "bg-white text-black border-black shadow-black" : ""
    } ${className}`}
    >
      {children}
    </a>
  );
}
