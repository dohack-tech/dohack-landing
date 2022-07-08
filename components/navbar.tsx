import Image from "next/image";
import dohackLogoWhite from "../public/dohackLogoWhite.png";
import ButtonLink from "./button-link";
import NavLink from "./nav-link";

const ENABLE_LINKS = true;

export default function NavBar() {
  return (
    <nav className="max-w-7xl m-auto px-4 md:px-20 flex flex-1 flex-col md:flex-row p-6 justify-between">
      <Image
        src={dohackLogoWhite}
        alt="dohack"
        objectFit="contain"
        layout="fixed"
        width="137px"
      />
      {ENABLE_LINKS && (
        <ul className="mt-8 md:mt-0 flex flex-wrap flex-row space-x-16">
          <NavLink href="/projects">Projects</NavLink>
          <NavLink href="/blockchain">Blockchain</NavLink>
          <NavLink href="/about">About Us</NavLink>
          <NavLink href="/academy">Academy</NavLink>
          <li className="p-1">
            <ButtonLink href="/contact-us">Contact Us 🖖 👽​ ​</ButtonLink>
          </li>
        </ul>
      )}
    </nav>
  );
}
