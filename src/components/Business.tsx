import classNames from "classnames";
import { features } from "../constants";
import Button from "./Button";

const FeatureCard = ({
  icon,
  title,
  content,
  index,
}: {
  icon: string;
  title: string;
  content: string;
  index: number;
}) => {
  return (
    <div
    id="features"
      className={classNames(
        "feature-card flex flex-row p-6 rounded-3xl",
        index === features.length - 1 ? "mb-6" : "mb-0"
      )}
    >
      <div className="size-[64px] rounded-full flexCenter bg-dimBlue">
        <img src={icon} alt={title} className="size-1/2 object-contain" />
      </div>

      <div className="flex-1 flex flex-col ms-3">
        <h4 className="mb-1 font-poppins font-semibold text-white text-lg leading-[23px]">
          {title}
        </h4>
        <p className="font-poppins font-normal text-dimWhite text-base leading-6 mb-1">
          {content}
        </p>
      </div>

    </div>
  );
};

const Business = () => {
  return (
    <section id="feature" className="section space-y-6">
      <div className="sectionInfo">
        <h2 className="heading2">
          You do the business, <br className="sm:block hidden" /> We'll handle
          the money.
        </h2>
        <p className="paragraph max-w-[470px] mt-5">
          With the right credit card, you can improve your financial life by
          building credit, earning rewards and saving money. But with hundreds
          of credit cards on the market.
        </p>
        
        <Button className="mt-10 rounded-md" /> 
      </div>

      <div className="sectionImg flex-col">
        {features.map((feature, idx) => (
          <FeatureCard key={feature.id} index={idx} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default Business;
