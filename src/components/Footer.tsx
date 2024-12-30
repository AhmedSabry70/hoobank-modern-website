import { logo } from "../assets/images"
import { footerLinks, socialMedia } from "../constants"


const Footer = () => {
  return (
    <footer className="flexCenter flex-col paddingY">
      <div className="w-full flexStart md:flex-row flex-col mb-8 space-y-7">
        <div className="flex-1 flex flex-col justify-start me-10">
          <img src={logo} alt="logo" className="w-[266px] h-[72px] object-contain"/>
          <p className="paragraph max-w-[310px] mt-4">A new way to make the payments easy, reliable and secure.</p>
        </div>

        <div className="flex-[1.5] w-full flex flex-row justify-between flex-wrap md:mt-0 mt:10">
          {footerLinks.map(footerLink=>(
            <div key={footerLink.title} className="flex flex-col ss:my-0 my-4 min-w-[150px]">
              <h4 className="font-poppins font-medium text-lg leading-7 text-white">
                {footerLink.title}
              </h4>
              <ul className="mt-4">
                {footerLink.links.map(link=>(
                  <li key={link.name} className="font-poppins font-normal text-base leading-6 text-dimWhite hover:text-secondary cursor-pointer mb-4 last:mb-0">
                    <a href={'#!'}>{link.name}</a>
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>
      </div>

      <div className="w-full flex justify-between items-center md:flex-row flex-col pt-6 border-t-[1px] border-t-[#3F3E45]">
        <p className="font-poppins font-normal text-base leading-7 text-white">Copyright &copy; {new Date().getFullYear().toString()} HooBank. All Rights Reserved.</p>
        <div className="flex flex-row mt-6 md:mt-0">
        {socialMedia.map((social, index) => (
          <img
            key={social.id}
            src={social.icon}
            alt={social.id}
            className="size-[21px] object-contain cursor-pointer mr-6 last:mr-0"
            onClick={() => window.open(social.link)}
          />
        ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer