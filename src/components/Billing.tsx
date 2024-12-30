import { apple, bill, google } from "../assets/images";

const Billing = () => {
  return (
    <section id="product" className="section-reverse">
      <div className="section-img-reverse  relative">
        <img src={bill} alt="billing" className="size-full relative z-[5]" />

        <div className="absolute z-[3] -start-1/2 top-0 size-1/2 rounded-full white__gradient" />
        <div className="absolute z-[0] size-1/2 -start-1/2 bottom-0 rounded-full pink__gradient" />
      </div>

      <div className="section-info">
        <h2 className="heading2">
          Easily control your <br className="hidden sm:block" /> billing
          invoicing
        </h2>
        <p className="paragraph max-w-[470px] mt-5">
          Elit enim sed massa etiam. Mauris eu adipiscing ultrices ametodio
          aenean neque. Fusce ipsum orci rhoncus aliporttitor integer platea
          placerat.
        </p>
        <div className="flex flex-row flex-wrap sm:mt-10 mt6">
          <img src={apple} alt="apple_store" className="w-32 h-11 object-contain me-5 cursor-pointer" />
          <img src={google} alt="google_store" className="w-32 h-11 object-contain me-5 cursor-pointer" />

        </div>
      </div>
    </section>
  );
};

export default Billing;
