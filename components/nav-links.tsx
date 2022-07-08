import ButtonLink from "./button-link";
import NavLink from "./nav-link";

const ENABLE_LINKS = true;

export default function NavLinks({
  children,
  className = "",
  light,
}: {
  children?: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    ENABLE_LINKS && (
      <ul
        className={`mt-8 md:mt-0 flex flex-wrap flex-row space-x-16 ${className}`}
      >
        <NavLink light={light} href="/projects">
          Projects
        </NavLink>
        <NavLink light={light} href="/blockchain">
          Blockchain
        </NavLink>
        <NavLink light={light} href="/about">
          About Us
        </NavLink>
        <NavLink light={light} href="/academy">
          Academy
        </NavLink>
        {children}
      </ul>
    )
  );
}
