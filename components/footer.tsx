import Image from "next/image";
import apolloVector from "../public/apolloVector.png";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";

export default function Footer() {
  return (
    <footer className="bg-highlight p-20">
      <div className="font-highlight">
        <Image alt="Apollo" src={apolloVector} />
        <p className="text-black">Your Journey</p>
        <p className="text-black">to the future</p>
        <p className="text-purple-dohack">starts</p>
        <p className="text-purple-dohack">here</p>
        <p>do|hack| ®</p>
      </div>
      <NavLinks className="flex-col items-end space-y-5" light />
      <ButtonLink light href="/contact-us">
        Contact Us 🖖 👽​ ​
      </ButtonLink>
    </footer>
  );
}
