import classNames from "classnames";
import { close, logo, menu } from "../assets/images";
import { navLinks } from "../constants";
import { useState } from "react";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <nav className="w-full flex justify-between items-center py-6">
      <img src={logo} alt="hoobank" className="w-[124px] h-8" />
      <ul className="sm:flex hidden justify-end items-center flex-1">
        {navLinks.map((nav, idx) => (
          <li
            key={nav.id}
            className={classNames(
              "font-poppins font-normal text-base text-white",
              idx === navLinks.length - 1 ? "mr-0" : "mr-10"
            )}
          >
            <a href={`#${nav.id}`}>{nav.title}</a>
          </li>
        ))}
      </ul>

      <div className="sm:hidden flex flex-1 justify-end items-center">
        <img
          src={toggle ? close : menu}
          alt="menu"
          className="size-7 object-contain"
          onClick={() => setToggle((b) => !b)}
        />

        <div
          className={classNames(
            "p-6 bg-black-gradient absolute top-20 end-0 mx-4 my-2 min-w-[140px] rounded-xl sidebar",
            toggle ? "flex" : "hidden"
          )}
        >
          <ul className="flex flex-col justify-end items-center flex-1">
            {navLinks.map((nav, idx) => (
              <li
                key={nav.id}
                className={classNames(
                  "font-poppins font-normal text-base text-white",
                  idx === navLinks.length - 1 ? "mr-0" : "mb-4"
                )}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
