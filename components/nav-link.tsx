import React from "react";
import Link from "next/link";
import styles from "./nav-link.module.css";

export default function NavLink({
  children,
  href,
  light,
}: {
  children: React.ReactNode;
  href: string;
  light?: boolean;
}) {
  return (
    <Link href={href}>
      <li
        className={`relative items-center cursor-pointer bg-gray_02 md:bg-inherit hover:bg-gray_02 mb-4 rounded-lg p-3 md:py-1 md:px-1 lg:px-2 md:mb-0${
          light ? "text-black" : ""
        }`}
      >
        {children}
      </li>
    </Link>
  );
}
