import Section from "../components/section";
import Layout from "../components/layout";
import React from "react";

export default function ContactUs() {
  return (
    <Section className="">
      <div className="w-full flex items-end my-[170px]">
        <h2 className="font-highlight font-[600] text-7xl w-[449px]">
          Sounds like you?
        </h2>
        <div className="w-[432px]">
          <p className="font-highlight text-highlight text-2xl w-[235px]">
            Write us
          </p>
          <p className="font-highlight text-2xl mt-[5px] w-[235px]">
            to tell you a little more
          </p>
        </div>
      </div>
    </Section>
  );
}

ContactUs.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
