import { feedback } from "../constants"
import FeedbackCard from "./FeedbackCard"


const Testimonials = () => {
  return (
    <section id="clients" className="relative flexCenter flex-col paddingY ">
       <div className="absolute  bottom-40 -right-[50%] size-[60%]  rounded-full blue__gradient z-[0]" />

      <div className="relative w-full flex md:flex-row flex-col justify-between items-center  sm:mb-16 mb-6 z-[1]">
        <h1 className="heading2">What people are<br className="hidden sm:block" /> saying about us</h1>
        <p className="paragraph text-start max-w-[450px]">Everything you need to accept card payments and grow your business anywhere on the planet.</p>
      </div>

      <div className="relative w-full flex flex-wrap sm:justify-start justify-center z-[1] feedback-container ">
        {feedback.map(card=>(
          <FeedbackCard key={card.id} {...card}/>
        ))}
      </div>
    </section>
  )
}

export default Testimonials