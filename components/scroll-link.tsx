import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import * as Scroll from "react-scroll";

export default function ScrollLink({
  children,
  href,
  light,
  path,
  onClick,
  offset = 50,
}: {
  children: React.ReactNode;
  href: string;
  light?: boolean;
  path: string;
  onClick?: () => void;
  offset?: number;
}) {
  const router = useRouter();

  function renderLink() {
    if (router.route === path) {
      return (
        <Scroll.Link
          to={href}
          spy={true}
          smooth={true}
          offset={offset}
          duration={500}
          onClick={onClick}
        >
          {children}
        </Scroll.Link>
      );
    } else {
      return (
        <Link href={`${path}#${href}`} onClick={onClick}>
          <a>{children}</a>
        </Link>
      );
    }
  }

  return (
    <li
      className={`flex items-center cursor-pointer bg-gray_02 hover:bg-gray_02 rounded-lg p-3 md:p-1 md:px-2 md:mb-0 md:bg-inherit${
        light ? "text-black" : ""
      }`}
    >
      {renderLink()}
    </li>
  );
}
