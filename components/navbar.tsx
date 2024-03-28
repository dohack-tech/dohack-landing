import React from "react";

import useMediaQuery from "./useMediaQuery";

import NavbarMobile from "./navbar-mobile";
import NavbarWeb from "./navbar-web";

export default function Navbar() {
  const isSM = useMediaQuery("(max-width: 768px)");
  if (isSM === undefined) return null;

  return isSM ? <NavbarMobile /> : <NavbarWeb />;
}
