import Image from "next/image";
import Section from "../section";
import apolloStatueHead from "../../public/apolloStatueHead.png";

export default function StartSection() {
  return (
    <Section main>
      <div className="relative z-10">
        <h2 className="font-highlight">
          <p className="text-7xl">Your Journey</p>
          <p className="text-7xl">to the future</p>
          <p className="text-highlight text-9xl -mt-7">starts</p>
          <p className="text-highlight text-9xl -mt-7">here</p>
        </h2>
        <p>We design software solutions</p>
        <p>
          to grow your business{" "}
          <span className="font-highlight text-highlight">robust</span>
        </p>
        <div className="absolute -z-10 bottom-0 left-48">
          <Image
            priority
            alt=""
            layout="fixed"
            objectFit="contain"
            width={349}
            height={349}
            src={apolloStatueHead}
          />
        </div>
      </div>
    </Section>
  );
}
