import { StyleHTMLAttributes } from "react";

export interface SolutionsData {
  title: string;
  content: string;
  extraContent: string;
  extraImage: string;
  containerClassname: string;
  backgroundColor: string;
  logoBgColor: string;
  buttonClassname: string;
  logo: string;
}

export const solutionWeOfferYouData: SolutionsData[] = [
  {
    title: "App Mobile",
    content:
      "Our experienced team develops user-friendly and feature-rich mobile applications.",
    extraContent:
      "From concept to launch, our experienced team develops user-friendly and feature-rich mobile applications. Whether it's iOS, Android, or cross-platform development, we ensure seamless performance and an exceptional user experience.",
    extraImage: "/servicesCardImages/services-app-mobile.png",
    containerClassname: "text-black",
    backgroundColor: "#7CDD5F",
    logoBgColor: "#5DA647",
    buttonClassname: "solutions-app-mobile",
    logo: "/icons/icMobile.svg",
  },
  {
    title: "Web Platform",
    content:
      "Unlock the full potential of your online presence with our web development expertise.",
    extraContent:
      "Whether it's a corporate website, e-commerce platform, or a custom web application, we build robust, responsive, and scalable solutions.",
    extraImage: "/servicesCardImages/services-web-platform.png",
    containerClassname: "text-green-dohack",
    backgroundColor: "#1E4F1E",
    logoBgColor: "#113811",
    buttonClassname: "solutions-web-platform",
    logo: "/icons/icGlobal.svg",
  },
  {
    title: "Integrations",
    content:
      "Connect your product to the APIs of the most recognized open solutions on the market.",
    extraContent:
      "Payment gateways so you can receive payments anywhere in the USA or LATAM, Integrations with the main Ecommerce solutions on the market.",
    extraImage: "/servicesCardImages/services-integrations.png",
    containerClassname: "text-white",
    backgroundColor: "#6660D5",
    logoBgColor: "#413D88",
    buttonClassname: "solutions-integrations",
    logo: "/icons/icApi.svg",
  },
  {
    title: "Team Augmentation",
    content: "Scale your Team & Process and Accelerate your roadmap delivery.",
    containerClassname: "",
    extraContent:
      "Payment gateways so you can receive payments anywhere in the USA or LATAM, Integrations with the main Ecommerce solutions on the market.",
    extraImage: "/servicesCardImages/services-team-augmentation.png",
    backgroundColor: "#FAA9cB",
    logoBgColor: "#DE7Ba5",
    buttonClassname: "solutions-team-augmentation",
    logo: "/icons/icSmile.svg",
  },
];
