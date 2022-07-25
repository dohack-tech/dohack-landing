import Section from "../components/section";
import Layout from "../components/layout";
import BudgetForm from "../components/forms/budget-form";
import React from "react";

export default function ContactUs() {
  return (
    <Section className="my-[80px]">
      <div className="w-full flex items-end mb-[45px]">
        <h2 className="text-[80px] font-highlight font-[600] text-7xl w-[532px] mr-[25px]">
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
      <BudgetForm />
    </Section>
  );
}

ContactUs.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
