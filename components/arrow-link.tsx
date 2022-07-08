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
    <div className="font-highlight text-highlight text-sm uppercase origin-top-left transition-transform hover:scale-110 after:font-numans after:text-2xl after:content-['_↗']">
      <a href={href}>{children}</a>
    </div>
  );
}
