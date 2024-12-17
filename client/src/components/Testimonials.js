import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import ellipseT from '../assets/EllipseT.png';
import q from '../assets/quotation.png';
import stars from '../assets/Stars.png';
import sa4 from '../assets/SA4.jpg';
import sa7 from '../assets/SA7.jpg';
import sa1 from '../assets/SA1.jpg';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonialsData = [
  {
    img: sa4,
    name: "Charlie",
    position: "CTO",
    text: "Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus."
  },
  {
    img: sa7,
    name: "David",
    position: "Programmer",
    text: "Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus."
  },
  {
    img: sa1,
    name: "Ana",
    position: "Designer",
    text: "Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus."
  }
];

export function Testimonials() {
  const [sliderRef, setSliderRef] = useState(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
  };

  useEffect(() => {
    const interval = setInterval(() => {
      sliderRef?.slickNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderRef]);

  return (
    <section className="bg-white antialiased">
      <div className="container mx-auto flex flex-col items-center justify-center gap-5 px-8 pt-8 pb-16 sm:py-20 md:pt-12 md:pb-20 lg:py-0">
        <h3 className="font-manrope text-lg font-bold text-myPurple">Testimonials</h3>
        <h1 className="text-[40px] lg:text-[45px] 2xl:text-[60px] leading-10 lg:leading-[1.20] text-center font-extrabold font-manrope mb-10 lg:mb-5">
          What Our Happy<br /> Users Say
        </h1>
        <div className="w-full">
          <Slider ref={setSliderRef} {...settings}>
            {testimonialsData.map((testimonial, index) => (
              <div key={index} className="p-4">
                {/* Center-slide styling */}
                <div
                  className={`flex flex-col items-center text-center lg:text-start lg:items-start transition-transform duration-500 ${
                    sliderRef?.innerSlider?.state.currentSlide + 1 === index ||
                    sliderRef?.innerSlider?.state.currentSlide === index
                      ? "transform scale-105"
                      : ""
                  }`}
                >
                  <img src={ellipseT} alt="" />
                  <img src={q} alt="" className="relative bottom-9 lg:left-4" />
                  <img src={stars} alt="" className="mb-5" />
                  <p className="mb-5 px-10 sm:px-14 md:px-28 lg:px-0">{testimonial.text}</p>
                  <div className="flex-row gap-4 flex justify-center items-center">
                    <div className="flex-shrink-0">
                      <div className="block relative">
                        <img alt="customer" src={testimonial.img} className="object-cover rounded-full h-10 w-10" />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-600 dark:text-white text-base font-medium">{testimonial.name}</span>
                      <span className="text-gray-400 text-xs">{testimonial.position}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
