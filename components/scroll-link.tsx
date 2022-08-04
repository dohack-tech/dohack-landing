import Link from "next/link";
import { useRouter } from "next/router";
import React, { ReactNode } from "react";
import * as Scroll from "react-scroll";
import NavLink from "./nav-link";
import styles from "./nav-link.module.css";

export default function ScrollLink({
  children,
  href,
  light,
  path,
}: {
  children: React.ReactNode;
  href: string;
  light?: boolean;
  path: string;
}) {
  const router = useRouter();
  const className = `hover:scale-110 transition-all ${
    light ? "text-gray-800" : "text-gray-400"
  }`;

  function renderLink() {
    if (router.asPath === path) {
      return (
        <Scroll.Link
          className={className}
          to={href}
          spy={true}
          smooth={true}
          offset={50}
          duration={500}
        >
          {children}
        </Scroll.Link>
      );
    } else {
      return (
        <Link href={`${path}#${href}`}>
          <a className={className}>{children}</a>
        </Link>
      );
    }
  }

  return (
    <li
      className={`group p-1 relative flex items-center cursor-pointer ${
        light ? "text-black" : ""
      }`}
    >
      {renderLink()}
    </li>
  );
}
