import Button from "./Button"


const CAT = () => {
  return (
    <section className="flexCenter sm:flex-row flex-col  marginY padding bg-black-gradient-2 rounded-[20px] box-shadow">
      <div className="flex-1 flex flex-col">
        <h2 className="heading2">Let’s try our service now!</h2>
        <p className="paragraph max-w-[470px] mt-5">Everything you need to accept card payments and grow your business anywhere on the planet.</p>
      </div>
      <div className="flexCenter sm:ms-10 ms-0 sm:mt-0 mt-10">
        <Button />
      </div>
    </section>
  )
}

export default CAT