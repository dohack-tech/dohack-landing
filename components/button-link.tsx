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
      className={`inline-block font-inter font-medium text-xs rounded-full px-6 py-3
    ${className}`}
    >
      {children}
    </a>
  );
}
