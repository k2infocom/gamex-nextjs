
"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiscord, faFacebookF, faInstagram, faLinkedin, faTwitch, faTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";

import Image from "next/image";
import herooverlay from "../../assets/hero-overlay.png";
import hero from "../../assets/hero-image.png";

import brand1 from '../../assets/brand-01.jpg'
import brand2 from '../../assets/brand-02.jpg'
import brand3 from '../../assets/brand-03.jpg'
import brand4 from '../../assets/brand-04.jpg'
import brand5 from '../../assets/brand-05.jpg'
import brand6 from '../../assets/brand-06.jpg'
import brand7 from '../../assets/brand-07.jpg'
import brand8 from '../../assets/brand-08.jpg'
import brand9 from '../../assets/brand-09.jpg'
import brand10 from '../../assets/brand-10.jpg'
import blur from '../../assets/blur-image.png'


import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import about1 from '../../assets/about-01.jpg'
import about2 from '../../assets/about-02.png'
import redshap from '../../assets/red-shape.jpg'

import team1 from '../../assets/team-01.png'
import team2 from '../../assets/team-02.png'
import team3 from '../../assets/team-03.png'

const teamMembers = [
    {
        role: "Game Director",
        name: "Shikhon Islam",
        image: team1,
    },
    {
        role: "Game Designer",
        name: "Misel Strack",
        image: team2,
    },
    {
        role: "Game Artist",
        name: "Henry Clasen",
        image: team3,
    },
    {
        role: "Executive Producer",
        name: "Andru Clark",
        image: team1,
    },
];

import gaming1 from '../../assets/gaming-1.jpg'
import gaming2 from '../../assets/gaming-2.jpg'
import gaming3 from '../../assets/gaming-3.jpg'
import gaming4 from '../../assets/gaming-4.jpg'


const gamingItems = [
    { image: gaming1, title: "Sweet revenge gameplay" },
    { image: gaming2, title: "Battlefield show" },
    { image: gaming3, title: "Last hero standing" },
    { image: gaming4, title: "Night raid mission" },
];

import news1 from '../../assets/news-01.jpg'
import news2 from '../../assets/news-02.jpg'
import news3 from '../../assets/news-03.jpg'
import news4 from '../../assets/news-04.jpg'
import news5 from '../../assets/news-05.jpg'
import news6 from '../../assets/news-06.jpg'
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";

// Blog Data
const blogs = [
    { id: 1, img: news1, position: "top" },
    { id: 2, img: news2, position: "bottom" },
    { id: 3, img: news3, position: "top" },
    { id: 4, img: news4, position: "bottom" },
    { id: 5, img: news5, position: "top" },
    { id: 6, img: news6, position: "bottom" },
    { id: 3, img: news3, position: "top" },

];

import payment1 from '../../assets/payment-01.webp';
import payment2 from '../../assets/payment-02.webp';
import payment3 from '../../assets/payment-03.webp';
import payment4 from '../../assets/payment-04.webp';
import payment5 from '../../assets/payment-05.webp';
import payment6 from '../../assets/payment-06.webp';

export default function Hero() {
    return (
        <>
            <div  id="Home" className="hero relative w-full h-screen px-[2%] py-[50px] lg:py-[90px] sm:px-[8%] lg:px-[12%] overflow-hidden">
                <Image
                    alt="Hero Background"
                    fill
                    className="object-cover"
                    style={{ zIndex: 1 }}
                />
                <div className="hero-overlay-image absolute inset-0 w-full h-full z-10">
                    <Image
                        src={herooverlay}
                        alt="Overlay"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex gap-3 h-full justify-between items-center hero-content">
                    <div className="z-20 relative text-white hero-content">
                        <span className="relative section-subtitle text-base font-bold uppercase rounded-full pb-1">Level Up Your <span>Game</span></span>
                        <h2 className="text-4xl xl:text-6xl capitalize font-semibold py-5">Your victory begins with <span >ultra performance</span></h2>
                        <ul className="flex flex-wrap gap-3 items-center capitalize pb-3">
                            <li>
                                <span className="uppercase tracking-widest font-semibold">live stream gamer</span>
                            </li>
                            <li className="border border-[#ffffff29] px-2 py-1 rounded-md cursor-pointer">
                                <FontAwesomeIcon
                                    icon={faYoutube}
                                    className="text-base pe-2"
                                />
                                <span>Youtube</span>
                            </li>
                            <li className="border border-[#ffffff29] px-2 py-1 rounded-md cursor-pointer">
                                <FontAwesomeIcon
                                    icon={faDiscord}
                                    className="text-base pe-2"
                                />
                                <span>Discord</span>
                            </li>
                        </ul>
                        <p>
                            Gamers can join local gaming meetups, participate in gaming events, or connect with like-minded individuals through online forums.
                        </p>
                        <button className="btn custom-btn max-w-[200px] h-[55px] py-[18px] px-[30px] text-center mt-10">
                            <a href="#" className="text-base font-bold tracking-widest text-white uppercase">Get In Touch</a>
                        </button>
                    </div>
                    <div className="w-5/12 xl:w-6/12 hero-image relative z-20 hidden md:flex">
                        <Image src={hero} alt="hero-image" />
                    </div>
                </div>
            </div>

            <div  className="experience relative w-full py-[50px] lg:py-[90px] relative overflow-hidden">
                <h2 className="experience-title font-bold text-center uppercase relative">
                    I'm a
                    <span className="animated-title">life time</span>
                    Experience gamer, Lead & Entrepreneur who makes clean games.
                </h2>

                <div className="experience-overlay">
                    <Image
                        src={blur}
                        alt="blur-image"
                    />
                </div>

                <div className="experience-swiper w-full flex justify-center items-center">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={20}
                        loop={true}
                        slidesPerView={9.5}
                        speed={5000}
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                        }}
                        className="mt-20 flex justify-center items-center"
                        breakpoints={{
                            1399: {
                                slidesPerView: 9,
                            },
                            991: {
                                slidesPerView: 7,
                            },
                            767: {
                                slidesPerView: 5,
                            },
                            575: {
                                slidesPerView: 4,
                            },
                            500: {
                                slidesPerView: 3,
                            },
                            0: {
                                slidesPerView: 2,
                            }
                        }}
                    >
                        {[brand1, brand2, brand3, brand4, brand5, brand6, brand7, brand8, brand9, brand10].map((brand, index) => (
                            <SwiperSlide key={index}>
                                <div className="brand-image h-[150px] w-full bg-red-500 rounded-xl overflow-hidden">
                                    <Image
                                        src={brand}
                                        alt={`Slide ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            <div id="About" className="about relative w-full px-[2%] py-[50px] lg:py-[90px] sm:px-[8%] lg:px-[12%] flex justify-between items-start gap-14 flex-wrap lg:flex-nowrap">
                <div className="about-image w-full lg:w-6/12 h-[550px] flex justify-between items-end flex-col relative">
                    <Image src={about1} className="about-image-01 w-full h-[250px] md:h-[280px] object-cover" alt="abouyt-image" />
                    <Image src={about2} className="about-image-02 w-full absolute bottom-0 right-0 object-cover sm:object-contain" alt="abouyt-image" />
                    <Image src={redshap} className="object-cover" alt="red-shap" />
                </div>
                <div className="about-content w-full lg:w-6/12 section-content">
                    <span className="relative section-subtitle text-white text-base font-bold uppercase rounded-full pb-1">about Gamex</span>
                    <h2 className="uppercase font-bold py-5 text-white section-title">I approach all things game
                        blend of play
                    </h2>
                    <p className="text-[#ababab]">
                        Emerging trends in the esports industry include the growth of mobile esports, the integration of virtual reality in gaming experiences, and the increasing involvement of traditional sports.
                    </p>
                    <ul className="flex items-start flex-col w-full md:flex-row justify-between mt-10 flex-wrap lg:flex-nowrap gap-4">
                        <li className="md:border-0 border-l border-[#ffffff33] pr-5 px-5">
                            <h3 className="uppercase text-white text-5xl font-bold pb-1">320+</h3>
                            <p className="text-[#ababab] uppercase text-sm">
                                GAME PLAYED
                            </p>
                        </li>
                        <li className="border-l border-[#ffffff33] px-5">
                            <h3 className="uppercase text-white text-5xl font-bold pb-1">175+</h3>
                            <p className="text-[#ababab] uppercase text-sm">
                                FLAGS TAKEN
                            </p>
                        </li>
                        <li className="border-l border-[#ffffff33] px-5">
                            <h3 className="uppercase text-white text-5xl font-bold pb-1">69+</h3>
                            <p className="text-[#ababab] uppercase text-sm">
                                DEATH MATCHES
                            </p>
                        </li>
                        <li className="border-l border-[#ffffff33] px-5">
                            <h3 className="uppercase text-white text-5xl font-bold pb-1">99%</h3>
                            <p className="text-[#ababab] uppercase text-sm">
                                WINING GAME
                            </p>
                        </li>
                    </ul>
                    <button className="btn custom-btn max-w-[200px] h-[55px] py-[18px] px-[30px] text-center mt-10">
                        <a href="#" className="text-base font-bold tracking-widest text-white uppercase">Get In Touch</a>
                    </button>
                </div>
            </div>

            <div id="Team" className="our-team relative bg-[#1d1c20] w-[95%] mx-auto py-[50px] lg:py-[90px]">
                <div className="out-team-content text-center w-full mb-5">
                    <span className="relative section-subtitle text-white text-base font-bold uppercase rounded-full pb-1">team player</span>
                    <h2 className="uppercase font-bold py-5 text-white section-title">our team player
                    </h2>
                </div>
                <div className="our-team-wrapper">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="our-team-item py-5 px-10 lg:px-20 xl:px-40 relative overflow-hidden w-full flex flex-col md:flex-row justify-between items-center gap-4 md:gap-2"
                        >
                            <div className="our-team-info mb-3 md:mb-0 text-center md:text-start z-1 relative">
                                <span className="uppercase tracking-wide text-[#FF0808] font-bold">
                                    {member.role}
                                </span>
                                <h3>{member.name}</h3>
                            </div>

                            <div className="our-team-icons z-1 relative space-x-4 m-0">
                                {[faFacebookF, faTwitter, faLinkedin, faInstagram].map(
                                    (icon, i) => (
                                        <FontAwesomeIcon
                                            key={i}
                                            icon={icon}
                                            className="bg-[#0a0e12] text-white hover:bg-[#FF0808] transition-colors duration-300 min-h-[20px] min-w-[20px] p-3 rounded-full cursor-pointer"
                                        />
                                    )
                                )}
                            </div>

                            {/* Image */}
                            <div className="our-team-image z-1 relative rounded-full h-[150px] w-[150px]">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="upcoming-live-streaming relative py-[50px] lg:py-[90px] px-[2%]">
                <div className="live-streaming-content text-center w-full mb-5">
                    <span className="relative section-subtitle text-white text-base font-bold uppercase rounded-full pb-1">recent live sreaming</span>
                    <h2 className="uppercase font-bold py-5 text-white section-title">
                        complete live streaming
                    </h2>
                </div>

                <div className="live-streaming-wrapper">
                    <Swiper
                        modules={[Autoplay]}
                        loop={true}
                        spaceBetween={20}
                        slidesPerView={3.5}
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                        }}
                        speed={5000}
                        breakpoints={{
                            1199: {
                                slidesPerView: 3,
                            },
                            991: {
                                slidesPerView: 2.5,
                            },
                            767: {
                                slidesPerView: 2,
                            },
                            575: {
                                slidesPerView: 1.5,
                            },
                            500: {
                                slidesPerView: 1,
                            },
                        }}
                    >
                        {gamingItems.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div
                                    className="live-streaming-item"
                                    style={{ backgroundImage: `url(${item.image.src})` }}
                                >
                                    <div className="live-streaming-info z-1 relative flex justify-end items-start flex-col h-full w-full text-white p-5">
                                        <span className="uppercase font-bold pb-2">Watch Live in</span>
                                        <ul className="live-streaming-list flex flex-wrap gap-3">
                                            <li className="bg-[#1c1d20] rounded-[4px] p-[10px] border border-[#ffffff33] text-md uppercase font-bold">
                                                <FontAwesomeIcon icon={faTwitch} className="pe-1" />
                                                <span>Twitch</span>
                                            </li>
                                            <li className="bg-[#1c1d20] rounded-[4px] p-[10px] border border-[#ffffff33] text-md uppercase font-bold">
                                                <FontAwesomeIcon icon={faYoutube} className="pe-1" />
                                                <span>YouTube</span>
                                            </li>
                                            <li className="bg-[#1c1d20] rounded-[4px] p-[10px] border border-[#ffffff33] text-md uppercase font-bold">
                                                <FontAwesomeIcon icon={faDiscord} className="pe-1" />
                                                <span>Discord</span>
                                            </li>
                                        </ul>
                                        <h2 className="pt-2">
                                            <a href="#">{item.title}</a>
                                        </h2>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            <div id="Blogs" className="blog relative w-full py-[50px] lg:py-[90px] px-[2%]">
                <div className="blog-content flex-wrap w-full mb-5 flex justify-between items-end px-[2%] sm:px-[8%] lg:px-[12%]">
                    <div>
                        <span className="relative section-subtitle text-white text-base font-bold uppercase rounded-full pb-1">latest news</span>
                        <h2 className="uppercase font-bold py-5 text-white section-title">our latest news
                        </h2>
                    </div>
                    <button className="btn custom-btn max-w-[210px] h-[55px] py-[18px] px-[30px] text-center">
                        <a href="#" className="text-base font-bold tracking-widest text-white uppercase">View All Blogs</a>
                    </button>
                </div>

                <Swiper
                    spaceBetween={20}
                    loop={true}
                    slidesPerView={6}
                    className="mt-20 flex justify-center items-center"
                    breakpoints={{
                        1399: {
                            slidesPerView: 5,
                        },
                        991: {
                            slidesPerView: 4.5,
                        },
                        767: {
                            slidesPerView: 3,
                        },
                        575: {
                            slidesPerView: 2,
                        },
                        500: {
                            slidesPerView: 2,
                        },
                        0: {
                            slidesPerView: 1,
                        }
                    }}
                >
                    {blogs.map((blog) => (
                        <SwiperSlide>
                            <div className="blog-item w-full border border-[#ffffff29]">
                                {blog.position === "top" && (
                                    <div className="blog-image h-[200px] group overflow-hidden">
                                        <Image
                                            src={blog.img}
                                            alt="news-image"
                                            className="w-full h-full group-hover:scale-110 object-cover transition-all duration-500"
                                        />
                                    </div>
                                )}

                                <div className="blog-content p-5">
                                    <h3 className="mb-1">
                                        <a href="#">Mobile Gaming The Next Big Revolution</a>
                                    </h3>
                                    <span className="text-[#AAA] uppercase font-bold text-sm">
                                        <FontAwesomeIcon
                                            icon={faCalendarDays}
                                            className="text-[#FF0808] pr-1"
                                        />
                                        10 May 2025
                                    </span>
                                </div>

                                {blog.position === "bottom" && (
                                    <div className="blog-image h-[200px] group overflow-hidden">
                                        <Image
                                            src={blog.img}
                                            alt="news-image"
                                            className="w-full h-full group-hover:scale-110 object-cover transition-all duration-500"
                                        />
                                    </div>
                                )}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div id="Contact" className="contact w-full px-[2%] py-[50px] lg:py-[90px] sm:px-[8%] lg:px-[12%]">
                <div className="out-team-content text-center w-full mb-5">
                    <span className="relative section-subtitle text-white text-base font-bold uppercase rounded-full pb-1">Contact Us</span>
                    <h2 className="uppercase font-bold py-5 text-white section-title">Your message
                    </h2>
                </div>

                <form className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-white font-semibold mb-2">Name</label>
                            <input type="text" placeholder="Your Name"
                                className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none" />
                        </div>

                        <div>
                            <label className="block text-white font-semibold mb-2">Email</label>
                            <input type="email" placeholder="Your Email"
                                className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none" />
                        </div>

                        <div>
                            <label className="block text-white font-semibold mb-2">Phone</label>
                            <input type="text" placeholder="Your Phone"
                                className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-white font-semibold mb-2">Message</label>
                        <textarea rows="10" placeholder="Your Message"
                            className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none"></textarea>
                    </div>
                </form>
                <button className="btn custom-btn max-w-[200px] h-[55px] py-[18px] px-[30px] text-center mt-10">
                    <a href="#" className="text-base font-bold tracking-widest text-white uppercase">Send Message</a>
                </button>
            </div>

            <div className="payment w-full px-[2%] py-[50px] lg:py-[90px] sm:px-[8%] lg:px-[12%]">
                <div className="payment-content text-center w-full mb-5">
                    <span className="relative section-subtitle text-white text-base font-bold uppercase rounded-full pb-1">Payment Methods</span>
                    <h2 className="uppercase font-bold py-5 text-white section-title">We accept
                    </h2>
                </div>
                <div className="payment-section flex lg:flex-nowrap flex-wrap items-center justify-center gap-5">
                    <Image src={payment1} alt="payment1" className="bg-white h-[90px] rounded-lg" />
                    <Image src={payment2} alt="payment2" className="bg-white h-[90px] rounded-lg object-contain" />
                    <Image src={payment3} alt="payment3" className="bg-white h-[90px] rounded-lg object-contain" />
                    <Image src={payment4} alt="payment4" className="bg-white h-[90px] rounded-lg object-contain" />
                    <Image src={payment5} alt="payment5" className="bg-white h-[90px] rounded-lg object-contain" />
                    <Image src={payment6} alt="payment6" className="bg-white h-[90px] rounded-lg object-contain" />
                </div>
            </div>
        </>
    );
}
