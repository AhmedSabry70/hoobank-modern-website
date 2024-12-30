import { quotes } from "../assets/images";

const FeedbackCard = ({
  name,
  title,
  content,
  img,
}: {
  name: string;
  title: string;
  content: string;
  img: string;
}) => {
  return (
    <div className="max-w-[370px] flex flex-col justify-between px-10 py-12 md:rm-10 sm:mr-5 my-5 rounded-[20px] feedback-card">
      <img
        src={quotes}
        alt="double_quotes"
        className="w-[42px] h-7 object-contain"
      />
      <p className="my-10 font-poppins font-normal text-lg leading-8 text-white">
        {content}
      </p>

      <div className="flex flex-row">
        <img src={img} alt={name} className="size-12 rounded-full" />
        <div className="flex flex-col ms-4">
          <h4 className="font-poppins font-semibold text-xl leading-8 text-white">{name}</h4>
          <p className="font-poppins font-normal text-base leading-6">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
