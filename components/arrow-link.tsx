import Link from "next/link";
import * as Scroll from "react-scroll";

export default function ArrowLink({
  children,
  className = "",
  href,
  scrollTo,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  scrollTo?: string;
}) {
  const finalClassName =
    "inline-block font-[600] font-firaSansCondensed text-green-dohack text-sm uppercase whitespace-pre origin-top-left transition-transform " +
    "hover:scale-110 after:font-numans after:text-2xl after:content-['_↗'] after:align-middle cursor-pointer " +
    className;

  if (scrollTo) {
    return (
      <Scroll.Link
        to={scrollTo}
        spy={true}
        smooth={true}
        offset={50}
        duration={500}
        className={finalClassName}
      >
        {children}
      </Scroll.Link>
    );
  }

  return (
    <Link href={href}>
      <a className={finalClassName}>{children}</a>
    </Link>
  );
}
