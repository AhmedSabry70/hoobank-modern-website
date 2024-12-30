import { card } from "../assets/images";
import Button from "./Button";

const CardDeal = () => {
  return (
    <section className="section">
      <div className="section-info">
        <h2 className="heading2">
          Find a better card deal <br className="hidden sm:block" /> in few easy
          steps.
        </h2>
        <p className="paragraph max-w-[470px] mt-5">
          Arcu tortor, purus in mattis at sed integer faucibus. Aliquet quis
          aliquet eget mauris tortor.ç Aliquet ultrices ac, ametau.
        </p>
        <Button className='mt-10' />
      </div>

      <div className="section-img">
        <img src={card} alt="card" className="size-full"/>
      </div>

    </section>
  );
};

export default CardDeal;
