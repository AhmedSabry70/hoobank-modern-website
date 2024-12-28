import { arrowUp } from "../assets/images"

const GetStarted = () => (
    <div className="flexCenter size-[140px] p-0.5  bg-blue-gradient rounded-full cursor-pointer">
      <div className="flexCenter flex-col size-full bg-primary rounded-full">
        <div className="flexStart flex-row">
          <p className="font-poppins font-medium text-lg leading-6 me-2">
            <span className="text-gradient">Get</span>
          </p>
            <img src={arrowUp} alt="arrow up" className="size-6 object-contain"/>

        </div>
          <p className="font-poppins font-medium text-lg leading-6">
            <span className="text-gradient">Started.</span>
          </p>
      </div>
    </div>
  )


export default GetStarted