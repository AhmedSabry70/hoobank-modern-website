import classNames from "classnames"


const Button = ({className}:{className?:string}) => {
  return (
    <button className={classNames("py-4 px-6 bg-blue-gradient font-poppins font-medium text-lg text-primary outline-none rounded-[10px]",className)}>
      Get Started
    </button>
  )
}

export default Button