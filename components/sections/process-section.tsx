import GlitchedImage from "../../components/glitched-image";
import Section from "../../components/section";
import apolloStatueFull from "../../public/apolloStatueFull.png";
import ProcessStep from "../../components/process-step";

export default function ProcessSection() {
  return (
    <Section className="min-h-screen pt-96 pb-80">
      <div className="relative z-0">
        <div className="absolute -z-10 bg-black -top-28 md:-top-96">
          <GlitchedImage src={apolloStatueFull} />
        </div>
        <h2 className="font-highlight">
          <p className="text-7xl">Product</p>
          <p className="text-highlight text-[7rem] leading-none -mt-8">
            development
          </p>
          <p className="text-[6.2rem] -mt-14">process</p>
        </h2>
        <p>We are an awesome team</p>
        <p>
          for your{" "}
          <span className="font-highlight text-highlight">business dream</span>
        </p>
        <div className="flex flex-row space-x-8 mt-32">
          <ProcessStep
            number={1}
            title="Product Validation 💡​"
            description="We design the value proposition and validate hypotheses"
          />
          <ProcessStep
            number={2}
            title="Product definition ⚙️​"
            description="Research, strategy design Scope definition and UX analysis"
          />
          <ProcessStep
            number={3}
            title="Product Design ✏️​"
            description="We design the value proposition and validate hypotheses"
          />
          <ProcessStep
            number={4}
            title="MVP Product Building 🛴"
            description="Product development using agile methodologies"
          />
          <ProcessStep
            number={5}
            title="Product Iteration 🚀​​"
            description="Product iteration with real data"
          />
        </div>
      </div>
    </Section>
  );
}
