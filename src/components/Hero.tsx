import { discount, robot } from "../assets/images";
import GetStarted from "./GetStarted";

const Hero = () => (
    <section id="home" className="flex md:flex-row flex-col paddingY">
      <div className="flex-1 flexStart flex-col xl:px-0 sm:px-4 px-6">
        <div className="flex flex-row items-center py-[6px] px-4 mb-2 bg-discount-gradient rounded-[10px] ">
          <img src={discount} alt="discount" className="size-8" />
          <p className="paragraph ms-2">
            <span className="text-white">20%</span> Discount For 
            <span className="text-white"> 1 Month</span> Account
          </p>
        </div>
        <div className="flex flex-row justify-between items-center w-full">
          <h1 className="flex-1 font-poppins font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100px] leading-[75px]">
            The Next <br className="sm:block hidden" />
            <span className="text-gradient">Generation </span>
          </h1>
          <div className="hidden ss:flex md:me-4 me-0">
            <GetStarted />
          </div>
        </div>

        <h1 className="w-full flex-1 font-poppins font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100px] leading-[75px]">
            Payment Method
          </h1>
          <p className="paragraph max-w-[470px mt-5]">
          Our team of experts uses a methodology to identify the credit cards most likely to fit your needs. 
          We examine annual percentage rates, annual fees.
          </p>
      </div>

      <div className="relative flex-1 flex flexCenter md:my-0 my-10">
        <img src={robot} alt="billing" className="size-full relative z-[5]"/>
        <div className="absolute top-0 z-[0] w-[40%] h-[35%] pink__gradient" />
        <div className="absolute bottom-40 z-[1] w-[80%] h-[80%] rounded-full white__gradient" />
        <div className="absolute end-20 bottom-20 z-[0] w-1/2 h-1/2 blue__gradient" />
      </div>
      
      
      <div className='ss:hidden flexCenter'>
        <GetStarted />
      </div>
    </section>
  );


export default Hero;
