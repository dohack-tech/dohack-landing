import Section from "../components/section";
import Layout from "../components/layout";
import ContactForm from "../components/forms/contact-form";
import React from "react";

export default function ContactUs() {
  return (
    <Section className="py-5 min-h-[100vh] lg:py-0">
      <div className="w-full mb-4 flex flex-col lg:items-end lg:flex-row lg:max-w-[804px] lg:mb-[45px]">
        <h2 className="font-highlight font-[600] mr-[20px] text-2xl	md:text-5xl  lg:text-7xl lg:w-[479px]">
          Sounds like you?
        </h2>
        <div className="mt-3 w-full text-lg lg:text-2xl lg:w-[432px] lg:mt-0">
          <p className="font-highlight text-highlight lg:w-[235px]">Write us</p>
          <p className="font-highlight mt-[5px] lg:w-[235px]">
            to tell you a little more
          </p>
        </div>
      </div>
      <ContactForm />
    </Section>
  );
}

ContactUs.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
