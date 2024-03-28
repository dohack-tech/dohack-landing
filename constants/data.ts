import { StaticImageData } from "next/image";

import servicesappmobile from "../public/servicesCardImages/services-app-mobile.png";
import serviceswebplatform from "../public/servicesCardImages/services-web-platform.png";
import servicesintegrations from "../public/servicesCardImages/services-integrations.png";
import servicesteamaugmentation from "../public/servicesCardImages/services-team-augmentation.png";
import icMobile from "../public/icons/icMobile.svg";
import icGlobal from "../public/icons/icGlobal.svg";
import icApi from "../public/icons/icApi.svg";
import icSmile from "../public/icons/icSmile.svg";

export interface SolutionsData {
  title: string;
  content: string;
  extraContent: string;
  extraImage: StaticImageData;
  containerClassname: string;
  backgroundColor: string;
  logoBgColor: string;
  buttonClassname: string;
  logo: StaticImageData;
}

export const solutionWeOfferYouData: SolutionsData[] = [
  {
    title: "App Mobile",
    content:
      "Our experienced team develops user-friendly and feature-rich mobile applications.",
    extraContent:
      "From concept to launch, our experienced team develops user-friendly and feature-rich mobile applications. Whether it's iOS, Android, or cross-platform development, we ensure seamless performance and an exceptional user experience.",
    extraImage: servicesappmobile,
    containerClassname: "text-black",
    backgroundColor: "#7CDD5F",
    logoBgColor: "#5DA647",
    buttonClassname: "solutions-app-mobile",
    logo: icMobile,
  },
  {
    title: "Web Platform",
    content:
      "Unlock the full potential of your online presence with our web development expertise.",
    extraContent:
      "Whether it's a corporate website, e-commerce platform, or a custom web application, we build robust, responsive, and scalable solutions.",
    extraImage: serviceswebplatform,
    containerClassname: "text-green-dohack",
    backgroundColor: "#1E4F1E",
    logoBgColor: "#113811",
    buttonClassname: "solutions-web-platform",
    logo: icGlobal,
  },
  {
    title: "Integrations",
    content:
      "Connect your product to the APIs of the most recognized open solutions on the market.",
    extraContent:
      "Payment gateways so you can receive payments anywhere in the USA or LATAM, Integrations with the main Ecommerce solutions on the market.",
    extraImage: servicesintegrations,
    containerClassname: "text-white",
    backgroundColor: "#6660D5",
    logoBgColor: "#413D88",
    buttonClassname: "solutions-integrations",
    logo: icApi,
  },
  {
    title: "Team Augmentation",
    content: "Scale your Team & Process and Accelerate your roadmap delivery.",
    containerClassname: "",
    extraContent:
      "Payment gateways so you can receive payments anywhere in the USA or LATAM, Integrations with the main Ecommerce solutions on the market.",
    extraImage: servicesteamaugmentation,
    backgroundColor: "#FAA9cB",
    logoBgColor: "#DE7Ba5",
    buttonClassname: "solutions-team-augmentation",
    logo: icSmile,
  },
];

export interface CompaniesData {
  logo: string;
  logoActive: string;
  name: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  backgroundColor: string;
  imageBackgroundColor: string;
  appImage: string;
  width: number;
  height: number;
}

export const companies: CompaniesData[] = [
  {
    name: "increase",
    logo: "/companies/increase/logo.png",
    logoActive: "/companies/increase/logo-white.png",
    width: 146,
    height: 34,
    quote:
      "“The dynamic of working with the DoHack team and their knowledge of the product and technology provided the agility we needed. Two other points to highlight are the ease with which they understood our business and their ability to plan tasks to meet committed delivery times.”",
    authorName: "Sebastian Cadenas",
    authorRole: "CEO at Increase",
    authorAvatar: "/companies/increase/avatar.png",
    appImage: "/companies/increase/app.png",
    backgroundColor: "#FB8014",
    imageBackgroundColor: "#C65C00",
  },
  {
    name: "ccoins",
    logo: "/companies/ccoins/logo.png",
    logoActive: "/companies/ccoins/logo-white.png",
    width: 127,
    height: 54,
    quote:
      "“Choosing Do Hack for the project development was the best decision for our company. At each stage, the team showed creativity, knowledge and support to meet the objectives set. It has been a positive experience and I will continue to trust Do Hack for my future endeavors.”",
    authorName: "Liliana Serrano Luna",
    authorRole: "Project Management",
    authorAvatar: "/companies/ccoins/avatar.png",
    appImage: "/companies/ccoins/app.png",
    backgroundColor: "#4F9600",
    imageBackgroundColor: "#4A651A",
  },
  {
    name: "skydropx",
    logo: "/companies/skydropx/logo.png",
    logoActive: "/companies/skydropx/logo-white.png",
    width: 170,
    height: 54,
    quote:
      "“Choosing Do Hack for the project development was the best decision for our company. At each stage, the team showed creativity, knowledge and support to meet the objectives set. It has been a positive experience and I will continue to trust Do Hack for my future endeavors.”",
    authorName: "skydropx",
    authorRole: "CEO",
    authorAvatar: "/companies/skydropx/avatar.png",
    appImage: "/companies/skydropx/app.png",
    backgroundColor: "#DC5063",
    imageBackgroundColor: "#A6293A",
  },
  {
    name: "pzo",
    logo: "/companies/pzo/logo.png",
    logoActive: "/companies/pzo/logo-white.png",
    width: 69,
    height: 54,
    quote:
      "“Choosing Do Hack for the project development was the best decision for our company. At each stage, the team showed creativity, knowledge and support to meet the objectives set. It has been a positive experience and I will continue to trust Do Hack for my future endeavors.”",
    authorName: "José Nelton Gonzalez",
    authorRole: "President at ANJE",
    authorAvatar: "/companies/pzo/avatar.png",
    appImage: "/companies/pzo/app.png",
    backgroundColor: "#6878EE",
    imageBackgroundColor: "#424EA4",
  },
  // {
  //   name: "maxikash",
  //   logo: "/companies/maxikash/logo.png",
  //   logoActive: "/companies/maxikash/logo-white.png",
  //   width: 157,
  //   height: 54,
  //   quote:
  //     "“Choosing Do Hack for the project development was the best decision for our company. At each stage, the team showed creativity, knowledge and support to meet the objectives set. It has been a positive experience and I will continue to trust Do Hack for my future endeavors.”",
  //   authorName: "Maxikash",
  //   authorRole: "CEO",
  //   authorAvatar: "/companies/maxikash/avatar.png",
  //   appImage: "/companies/maxikash/app.png",
  //   backgroundColor: "#5233EA",
  //   imageBackgroundColor: "#7A73FF",
  // },
];
