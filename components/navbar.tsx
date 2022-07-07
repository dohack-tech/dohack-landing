import Image from "next/image";
import dohackLogoWhite from "../public/dohackLogoWhite.png";
import NavLink from "./nav-link";

const ENABLE_LINKS = true;

export default function NavBar() {
  return (
    <nav className="max-w-7xl m-auto px-20 flex flex-1 flex-row p-6 justify-between">
      <Image
        src={dohackLogoWhite}
        alt="dohack"
        objectFit="contain"
        layout="fixed"
        width="137px"
      />
      {ENABLE_LINKS && (
        <ul className="hidden md:flex flex-row space-x-16">
          <NavLink>
            <a href="/about">Projects</a>
          </NavLink>
          <NavLink>
            <a href="/about">Blockchain</a>
          </NavLink>
          <NavLink>
            <a href="/contact">About Us</a>
          </NavLink>
          <NavLink>
            <a href="/press">Academy</a>
          </NavLink>
          <li className="p-1">
            <a href="/press">Contact Us 🖖 👽​ ​</a>
          </li>
        </ul>
      )}
    </nav>
  );
}
