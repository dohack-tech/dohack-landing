import * as Scroll from "react-scroll";

export default function ArrowLink({
  children,
  href,
  scrollTo,
}: {
  children: React.ReactNode;
  href?: string;
  scrollTo?: string;
}) {
  const className =
    "inline-block font-highlight text-highlight text-sm uppercase whitespace-pre origin-top-left transition-transform" +
    "hover:scale-110 after:font-numans after:text-2xl after:content-['_↗'] after:align-middle cursor-pointer";

  if (scrollTo) {
    return (
      <Scroll.Link
        to={scrollTo}
        spy={true}
        smooth={true}
        offset={50}
        duration={500}
        className={className}
      >
        {children}
      </Scroll.Link>
    );
  }

  // TODO: Use next js link
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
