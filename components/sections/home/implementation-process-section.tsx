import React from "react";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import Appear from "../../appear";

export default function ImplementationProcessSection() {
  function Card({
    children,
    number,
    content,
    style,
    contentStyle,
    numberStyle,
  }: {
    children: React.ReactNode;
    number: string;
    content: string;
    style: React.CSSProperties;
    contentStyle?: string;
    numberStyle?: string;
  }) {
    return (
      <div className="rounded-[35px] py-6 px-10 md:mx-1" style={style}>
        <p
          className={`font-firaSansCondensed font-bold text-4xl ${numberStyle}`}
        >
          {number}
        </p>
        {children}
        <p className={`font-inter text-lg ${contentStyle}`}>{content}</p>
      </div>
    );
  }

  const { t } = useTranslation();

  function Discovery() {
    return (
      <Appear className="mb-2">
        <Card
          number="1."
          content={t(
            "From wireframing to prototypes, we prioritize delivering functional solutions that empower your audience."
          )}
          style={{ backgroundColor: "#7CDD5F" }}
        >
          <div className="flex-col w-fit mt-6">
            <div className="flex justify-center">
              <Image
                src={"/implementationProcess/discovery.png"}
                width={58}
                height={53}
                alt=""
                objectFit="contain"
              />
            </div>
            <p className="flex self-start p-2 bg-black text-white font-inter text-3xl my-4">
              {t("Discovery")}
            </p>
          </div>
        </Card>
      </Appear>
    );
  }

  function Design() {
    return (
      <Appear className="mb-2">
        <Card
          number="2."
          content={t(
            "Create user-centric and intuitive digital products with our specialized UX UI design services."
          )}
          style={{ backgroundColor: "#FAA9CB" }}
        >
          <div className="flex-col w-fit mt-28">
            <div className="flex">
              <Image
                src={"/implementationProcess/design.png"}
                width={58}
                height={53}
                alt=""
                objectFit="contain"
              />
            </div>
            <p className="flex self-start p-2 bg-black text-white font-inter text-3xl mt-2 mb-4 ml-10">
              {t("Design")}
            </p>
          </div>
        </Card>
      </Appear>
    );
  }

  function Build() {
    return (
      <Appear className="mb-2 md:mb-0">
        <Card
          number="3."
          content={t(
            "Build the product with experienced developers who make your product robust and a trustable development."
          )}
          style={{ backgroundColor: "#1E4F1E" }}
          contentStyle="text-white"
          numberStyle="text-white"
        >
          <div className="flex-row items-center w-fit p-2 bg-black text-white font-inter text-3xl mt-52 mb-2">
            <p className="text-green-dohack inline">{"<"}</p>
            <p className="inline">{t("Build /")}</p>
            <p className="text-green-dohack inline">{">"}</p>
          </div>
        </Card>
      </Appear>
    );
  }

  function Launch() {
    return (
      <Appear>
        <Card
          number="4."
          content={t(
            "Launch the solution with our services, we make sure you solution is in web, apple store and android store."
          )}
          style={{ backgroundColor: "#1840C3" }}
          numberStyle="text-white"
          contentStyle="text-white"
        >
          <div className="flex-col w-fit relative mb-6">
            <div className="absolute -right-7 -bottom-6">
              <Image
                src={"/implementationProcess/launch.png"}
                width={43}
                height={54}
                alt=""
                objectFit="contain"
              />
            </div>
            <p className="flex self-start p-2 bg-black text-white font-inter text-3xl mt-36 mb-4">
              {t("Launch")}
            </p>
          </div>
        </Card>
      </Appear>
    );
  }

  return (
    <div className="bg-gray_01 flex flex-col justify-center items-center py-32 px-4 mx-4 md:mx-14 lg:mx-32">
      <p className="font-firaSansCondensed font-extrabold text-center text-5xl mb-12">
        {t("Implementation Process")}
      </p>
      <div className="flex-none md:hidden">
        <Discovery />
        <Design />
        <Build />
        <Launch />
      </div>
      <div className="hidden md:flex md:flex-row md:max-w-3xl">
        <div>
          <Discovery />
          <Build />
        </div>
        <div>
          <Design />
          <Launch />
        </div>
      </div>
    </div>
  );
}
