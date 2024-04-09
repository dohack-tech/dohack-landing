import { ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import NavLink from "./nav-link";

interface Props extends ComponentProps<"div"> {
  className?: string;
  boxClassName?: string;
  children?: React.ReactNode;
  name: string;
  description: string;
  href?: string;
}

export default function ProjectContainer({
  className = "",
  boxClassName = "",
  children,
  name,
  description,
  href,
  ...props
}: Props) {
  const { t } = useTranslation("common");

  return (
    <div className={`m-2 mb-4 height-full ${className}`} {...props}>
      {children && (
        <div
          className={`relative overflow-hidden rounded-[50px] p-2 border-8 mb-2 ${boxClassName}`}
        >
          <div className="absolute left-0 right-0 top-0 bottom-0">
            {children}
          </div>
        </div>
      )}
      <div className="flex w-full flex-row items-end">
        <div className="flex flex-col">
          <h3 className="font-firaSansCondensed text-2xl font-bold">{name}</h3>
          <p className="text-sm pr-4">{description}</p>
        </div>
        <div className="flex flex-1 justify-end">
          {href && (
            <a href={href}>
              <button className="py-3 px-4 rounded-full font-inter font-medium text-xs bg-black text-white w-24 hover:scale-110 hover:bg-[#113811] hover:text-[#7CDD5F] transition-all">
                {t("View case")}
              </button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
