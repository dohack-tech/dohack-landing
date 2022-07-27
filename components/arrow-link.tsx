export default function ArrowLink({
  children,
  href,
  light,
}: {
  children: React.ReactNode;
  href: string;
  light?: boolean;
}) {
  // TODO: Use next js link
  return (
    <a
      href={href}
      className="inline-block font-highlight text-highlight text-sm uppercase whitespace-pre
                 origin-top-left transition-transform hover:scale-110
                 after:font-numans after:text-2xl after:content-['_↗'] after:align-middle"
    >
      {children}
    </a>
  );
}
