import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebook,
    faFacebookF,
    faInstagram,
    faLinkedin,
    faTwitter,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
    return (
        <>
            <div className="footer-content text-center py-[30px]">
                <div className="logo pb-5">
                    <a href="#" className="font-semibold text-white uppercase text-3xl">
                        Game<span className="text-[#FF0808] uppercase font-bold">x</span>
                    </a>
                </div>
                <p className="text-xl text-[#ababab] w-full md:w-[60%] mx-auto">
                    A game studio crafting exciting, high-quality video games, prioritizing immersive gameplay and mechanics. Hac habitasse platea
                </p>
            </div>

            <div className="w-full flex flex-wrap justify-between items-center gap-3 px-[4%] py-8 border-y border-[#ffffff29] gap-8 lg:gap-0">
                <ul className="flex gap-8 items-center text-white">
                    <li className="uppercase font-semibold text-base hover:text-[#FF0808] transition-colors duration-300">
                        <a href="#">Home</a>
                    </li>
                    <li className="uppercase font-semibold text-base hover:text-[#FF0808] transition-colors duration-300">
                        <a href="#">About Us</a>
                    </li>
                    <li className="uppercase font-semibold text-base hover:text-[#FF0808] transition-colors duration-300">
                        <a href="#">Shop</a>
                    </li>
                    <li className="uppercase font-semibold text-base hover:text-[#FF0808] transition-colors duration-300">
                        <a href="#">Blogs</a>
                    </li>
                    <li className="uppercase font-semibold text-base hover:text-[#FF0808] transition-colors duration-300">
                        <a href="#">Contact Us</a>
                    </li>
                </ul>
                <div className="nav-icons space-x-3">
                    {[faInstagram, faFacebookF, faTwitter, faLinkedin].map((icon, idx) => (
                        <FontAwesomeIcon
                            key={idx}
                            icon={icon}
                            className="bg-[#1C1D20] min-h-[20px] min-w-[20px] p-2 text-white border border-[#ffffff33] transition-colors cursor-pointer duration-300 hover:bg-[#FF0808] rounded-sm"
                        />
                    ))}
                </div>
            </div>

            <p className="text-[#ababab] uppercase font-bold py-5 text-center">
                © 2025 All Rights Reserved by <a href="#" className="text-white">K2infocom</a>
            </p>
        </>
    )
}