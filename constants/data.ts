import { StaticImageData } from "next/image";

import increaseLogo from "../public/companies/increase/logo.png";
import increaseLogoActive from "../public/companies/increase/logo-white.png";
import increaseAppImage from "../public/companies/increase/app.png";
import increaseAuthorAvatar from "../public/companies/increase/avatar.png";
import ccoinsLogo from "../public/companies/ccoins/logo.png";
import ccoinsLogoActive from "../public/companies/ccoins/logo-white.png";
import ccoinsAppImage from "../public/companies/ccoins/app.png";
import ccoinsAuthorAvatar from "../public/companies/ccoins/avatar.png";
import skydropxLogo from "../public/companies/skydropx/logo.png";
import skydropxLogoActive from "../public/companies/skydropx/logo-white.png";
import skydropxAppImage from "../public/companies/skydropx/app.png";
import skydropxAuthorAvatar from "../public/companies/skydropx/avatar.png";
import pzoLogo from "../public/companies/pzo/logo.png";
import pzoLogoActive from "../public/companies/pzo/logo-white.png";
import pzoAppImage from "../public/companies/pzo/app.png";
import pzoAuthorAvatar from "../public/companies/pzo/avatar.png";
import maxikashLogo from "../public/companies/maxikash/logo.png";
import maxikashLogoActive from "../public/companies/maxikash/logo-white.png";
import maxikashAppImage from "../public/companies/maxikash/app.png";
import maxikashAuthorAvatar from "../public/companies/maxikash/avatar.png";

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
    title: "Mobile App",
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
    title: "Web",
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
  logo: StaticImageData;
  logoActive: StaticImageData;
  name: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorAvatar: StaticImageData;
  backgroundColor: string;
  imageBackgroundColor: string;
  appImage: StaticImageData;
}

export const companies: CompaniesData[] = [
  {
    name: "increase",
    logo: increaseLogo,
    logoActive: increaseLogoActive,
    appImage: increaseAppImage,
    authorAvatar: increaseAuthorAvatar,
    quote:
      "“The dynamic of working with the DoHack team and their knowledge of the product and technology provided the agility we needed. Two other points to highlight are the ease with which they understood our business and their ability to plan tasks to meet committed delivery times.”",
    authorName: "Sebastian Cadenas",
    authorRole: "CEO at Increase",
    backgroundColor: "#FB8014",
    imageBackgroundColor: "#C65C00",
  },
  {
    name: "ccoins",
    logo: ccoinsLogo,
    logoActive: ccoinsLogoActive,
    appImage: ccoinsAppImage,
    authorAvatar: ccoinsAuthorAvatar,
    quote:
      "“We are very satisfied with the service we received from Do Hack. While there were some minor challenges along the way, overall, the team demonstrated a high level of professionalism and commitment. The delivered software has been helpful for our operations, and we appreciate the consultanc’s customer-oriented approach.”",
    authorName: "Liliana Serrano",
    authorRole: "Marketing Director",
    backgroundColor: "#4F9600",
    imageBackgroundColor: "#4A651A",
  },
  {
    name: "skydropx",
    logo: skydropxLogo,
    logoActive: skydropxLogoActive,
    appImage: skydropxAppImage,
    authorAvatar: skydropxAuthorAvatar,
    quote:
      "“We’ve had a satisfactory experience working with Do Hack. We appreciate their ability to adapt to our evolving needs and their willingness to address any issues that arose during software development. Overall, we would recommend Do Hack to other companies in search of reliable software solutions, and we are happy to have worked with them.”",
    authorName: "Oscar Victorin",
    authorRole: "Co-Founder & CDO",
    backgroundColor: "#DC5063",
    imageBackgroundColor: "#A6293A",
  },
  {
    name: "pzo",
    logo: pzoLogo,
    logoActive: pzoLogoActive,
    appImage: pzoAppImage,
    authorAvatar: pzoAuthorAvatar,
    quote:
      "“Choosing Do Hack for the project development was the best decision for our company. At each stage, the team showed creativity, knowledge and support to meet the objectives set. It has been a positive experience and I will continue to trust Do Hack for my future endeavors.”",
    authorName: "José Nelton Gonzalez",
    authorRole: "President at ANJE",
    backgroundColor: "#6878EE",
    imageBackgroundColor: "#424EA4",
  },
  /*   {
    name: "maxikash",
    logo: maxikashLogo,
    logoActive: maxikashLogoActive,
    appImage: maxikashAppImage,
    authorAvatar: maxikashAuthorAvatar,
    quote:
      "“Choosing Do Hack for the project development was the best decision for our company. At each stage, the team showed creativity, knowledge and support to meet the objectives set. It has been a positive experience and I will continue to trust Do Hack for my future endeavors.”",
    authorName: "Maxikash",
    authorRole: "CEO",
    backgroundColor: "#5233EA",
    imageBackgroundColor: "#7A73FF",
  }, */
];
