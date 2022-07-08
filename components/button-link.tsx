export default function ButtonLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  // TODO: Use next js link
  return (
    <a
      className="font-highlight text-sm uppercase px-9 py-4 border border-white shadow-[3px_3px_0px_0px_#FFFFFF] origin-top-left transition-transform hover:scale-110"
      href={href}
    >
      {children}
    </a>
  );
}
