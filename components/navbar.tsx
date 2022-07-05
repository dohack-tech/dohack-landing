import Image from "next/image";
import dohackLogoWhite from "../public/dohackLogoWhite.png";

export default function NavBar() {
  return (
    <nav className="flex flex-1 flex-row p-6">
      <Image src={dohackLogoWhite} alt="dohack" />
      <ul className="flex flex-1 flex-row justify-around">
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
        <li>
          <a href="/press">Press</a>
        </li>
      </ul>
    </nav>
  );
}
