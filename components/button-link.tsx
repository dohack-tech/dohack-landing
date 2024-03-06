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
      className={`inline-block font-inter font-semibold text-sm rounded-full px-6 py-4 self-center
    ${className}`}
    >
      {children}
    </a>
  );
}
