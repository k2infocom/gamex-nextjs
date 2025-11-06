"use client";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import banner from "../../assets/offcanvas-banner.jpg";

export default function Nav() {
  const [isActive, setIsActive] = useState(false);

  const toggleSidebar = () => setIsActive(!isActive);
  const closeSidebar = () => setIsActive(false);

  const [isScroll, setIsScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsScroll(true);
      } else {
        setIsScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className={`navbar w-full flex justify-between items-center h-[70px] px-[2%] sm:px-[8%] lg:px-[12%] fixed top-0 left-0 z-40 transition-all duration-500 ${isScroll ? 'bg-[#0b0f12] shadow-lg' : 'bg-transparent'}`}>
        <div className="nav-icons space-x-3 w-auto hidden lg:flex">
          {[faInstagram, faFacebook, faTwitter, faLinkedin].map((icon, idx) => (
            <FontAwesomeIcon
              key={idx}
              icon={icon}
              className="bg-[#1C1D20] min-h-[20px] min-w-[20px] p-2 text-white border border-[#ffffff33] transition-colors cursor-pointer duration-300 hover:bg-[#FF0808] rounded-sm"
            />
          ))}
        </div>
        <div className="logo">
          <a href="#" className="font-semibold text-white uppercase text-3xl">
            Game<span className="text-[#FF0808] uppercase font-bold">x</span>
          </a>
        </div>
        <div className="toggle-btn cursor-pointer" onClick={toggleSidebar}>
          <FontAwesomeIcon icon={faBars} className="text-white text-xl" />
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`sidebar fixed flex justify-between items-start flex-col top-0 right-0 h-full bg-white shadow-lg z-50 transform transition-transform duration-700 ${isActive ? "translate-x-0" : "translate-x-full"
          } overflow-y-auto`}
      >
        {/* Sidebar top */}
        <div className="sidebar-top w-full py-5 relative h-[100px] border-b-2 border-[#FF0808]">
          <marquee
            behavior="smooth"
            direction="right"
            className="w-[90%] flex gap-3 h-full items-center"
          >
            {Array(6)
              .fill(0)
              .map((_, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-base font-semibold uppercase text-[#63605E] px-1"
                >
                  Expert Gamer
                </a>
              ))}
          </marquee>
          <button
            className="sidebar-close-btn absolute top-0 right-0 h-full w-[100px] cursor-pointer p-5 bg-[#FF0808] transition-colors duration-300 hover:bg-black"
            onClick={closeSidebar}
          >
            <span className="uppercase text-white text-lg font-semibold tracking-wide">
              Close
            </span>
          </button>
        </div>

        {/* Sidebar menu */}
        <ul className="nav-menu px-3 w-full flex flex-col gap-3 mt-5">
          {["Home", "About", "Team", "Blogs", "Contact"].map((item, idx) => (
            <li key={idx} className="py-4 w-full border-b border-[#ABABAB]">
              <a
                href={"#"+ item}
                className="uppercase text-[#ababab] font-bold text-2xl sm:text-4xl lg:text-6xl transition-colors duration-500 hover:text-[#ff0808]"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Sidebar banner */}
        <div className="w-full h-[250px] relative mt-5">
          <Image
            src={banner}
            alt="Banner"
            className="h-full object-cover w-full"
          />
        </div>
      </div>

      {/* Optional overlay */}
      {isActive && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={closeSidebar}
        />
      )}
    </>
  );
}
