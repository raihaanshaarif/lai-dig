import React, { useState, useEffect } from "react";
import { Navigation, Scrollbar } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// slider setting
const setting = {
  loop: true,
  slidesPerView: 5,
  spaceBetween: 30,
  breakpoints: {
    1200: {
      slidesPerView: 5,
    },
    992: {
      slidesPerView: 3,
    },
    768: {
      slidesPerView: 2,
    },
    576: {
      slidesPerView: 2,
    },
    0: {
      slidesPerView: 1,
    },
  },
  scrollbar: {
    el: ".tp-scrollbar",
    clickable: true,
  },
};
// journey_data
const journey_data = [
  {
    id: "01",
    date: "JAN 2020",
    title: (
      <>
        Foundation <br /> of Laika Digital
      </>
    ),
    description: (
      <>
        Laika Digital Network LLC was established <br />
        with a vision to revolutionize digital services <br /> and innovation.
      </>
    ),
  },
  {
    id: "02",
    date: "MAR 2021",
    title: (
      <>
        First Major <br /> Client Partnership
      </>
    ),
    description: (
      <>
        Secured our first enterprise client, <br />
        marking the beginning of our growth <br /> in digital solutions.
      </>
    ),
  },
  {
    id: "03",
    date: "JUN 2022",
    title: (
      <>
        Expansion <br /> Phase
      </>
    ),
    description: (
      <>
        Expanded our team and service offerings <br />
        to meet growing demand for digital <br /> transformation services.
      </>
    ),
  },
  {
    id: "04",
    date: "DEC 2023",
    title: (
      <>
        Global <br /> Reach Achievement
      </>
    ),
    description: (
      <>
        Achieved international presence with <br />
        clients across 50+ countries and <br /> multiple continents.
      </>
    ),
  },
  {
    id: "05",
    date: "Present",
    title: (
      <>
        Leading Digital <br /> Innovation
      </>
    ),
    description: (
      <>
        Continuing to lead in digital services <br />
        with 1000+ completed projects and <br /> 500+ satisfied clients.
      </>
    ),
  },
];

const JourneyArea = () => {
  const [isDragged, setIsDragged] = useState(false);

  const handleSlideChange = () => {
    setIsDragged(true);
  };

  const handleTransitionEnd = () => {
    setIsDragged(false);
  };

  return (
    <>
      <div className="journey-area p-relative fix">
        <div className="journey-grey-bg grey-bg"></div>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="journey-section-box">
                <h5 className="inner-section-subtitle pb-10">TIMELINE</h5>
                <h3 className="ab-brand-title pb-0 mb-0">
                  Journey Was Started
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid g-0">
          <div className="row g-0">
            <div className="col-xl-12">
              <div className="journey-slider-wrapper">
                <Swiper
                  {...setting}
                  onSliderMove={handleSlideChange}
                  onTransitionEnd={handleTransitionEnd}
                  modules={[Navigation, Scrollbar]}
                  className={`swiper-container journey-slider-active ${
                    isDragged ? "dragged" : ""
                  }`}
                >
                  {journey_data.map((item, i) => (
                    <SwiperSlide
                      key={i}
                      className="journey-slider-item p-relative"
                    >
                      <div className="journey-stroke-text">
                        <h2>{item.id}</h2>
                      </div>
                      <div className="journey-slider-meta">
                        <span>{item.date}</span>
                      </div>
                      <div className="journey-slider-content">
                        <h4 className="journey-slider-title">{item.title}</h4>
                        <p>{item.description}</p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="tp-scrollbar"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JourneyArea;
