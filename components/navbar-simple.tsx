import Image from "next/image";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import backIcon from "../public/icons/back.svg";

export default function NavBarSimple({ href = "/" }: { href?: string }) {
  const { t } = useTranslation("navbar-simple");
  return (
    <nav className="mx-auto w-full flex items-center h-[92px] md:max-w-7xl p-4 md:p-12 md:pl-10 ">
      <Link href={href}>
        <a>
          <Image
            src={backIcon}
            alt={t("back button icon")}
            objectFit="contain"
            width={34}
            height={34}
          />
        </a>
      </Link>
    </nav>
  );
}
