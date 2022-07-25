import Section from "../components/section";
import Layout from "../components/layout";
import React from "react";

export default function ContactUs() {
  return (
    <Section className="">
      <div className="w-full flex my-[170px]">
        <h2 className="font-highlight font-[600] text-7xl w-[502px]">
          Let's work together!
        </h2>
        <div className="w-[432px]">
          <p className="font-highlight text-highlight text-2xl w-[259px]">
            Connect with our global team
          </p>
          <p className="text-2xl mt-[5px]">
            regarding an upcoming project or transformation need.
          </p>
        </div>
      </div>
    </Section>
  );
}

ContactUs.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
