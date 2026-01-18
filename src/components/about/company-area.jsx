import { useVideoModal } from "@/provider/VideoProvider";
import React from "react";

const company_content = {
  sub_title: "ABOUT THE COMPANY",
  title: (
    <>
      Laika Digital Network <br />
      Empowering Digital Innovation.
    </>
  ),
  info_1: (
    <>
      Laika Digital Network is a leading provider of comprehensive digital
      services, dedicated to helping businesses thrive in the digital age. We
      specialize in cutting-edge solutions that drive growth, enhance user
      experiences, and transform traditional operations into modern, efficient
      digital workflows.
    </>
  ),
  info_2: (
    <>
      Our team of experts combines technical expertise with creative vision to
      deliver tailored solutions that meet the unique needs of each client.
    </>
  ),
  info_3: (
    <>
      Our clean and simple APIs and transparent service model will give you
      complete peace of mind.
    </>
  ),
};
const { sub_title, title, info_1, info_2, info_3 } = company_content;

const CompanyArea = () => {
  const { playVideo } = useVideoModal();

  return (
    <div className="ab-company-area pt-105 pb-100">
      <div className="container">
        <div className="row ab-company-section-space">
          <div className="col-xl-6">
            <div className="ab-company-section-box">
              <h4 className="inner-section-subtitle">{sub_title}</h4>
              <h3 className="tp-section-title">{title}</h3>
            </div>
          </div>
          <div
            className="col-xl-6 wow tpfadeRight"
            data-wow-duration=".9s"
            data-wow-delay=".5s"
          >
            <div className="ab-company-right">
              <div className="ab-company-section-text">
                <p className="pb-10">{info_1}</p>
                <p className="pb-10">{info_2}</p>
                <p>
                  <span>{info_3}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="row align-items-center">
          <div className="col-xl-4">
            <div className="ab-company-video">
              <a
                className="popup-video"
                onClick={() => playVideo("w82a1FT5o88")}
              >
                <i className="fas fa-play"></i>
              </a>
              <span>Watch Demo</span>
            </div>
          </div>
          <div className="col-xl-8">
            <div className="row">
              <div className="col-md-4 col-sm-4 mb-40">
                <div className="ab-company-fun-fact-wrap d-flex justify-content-start">
                  <div className="ab-company-fun-fact">
                    <span>SERVED</span>
                    <h4>
                      500<em>+</em>
                    </h4>
                    <p>Clients</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-sm-4 mb-40">
                <div className="ab-company-fun-fact-wrap d-flex justify-content-md-center justify-content-left">
                  <div className="ab-company-fun-fact">
                    <span>PROJECTS</span>
                    <h4>
                      1000<em>+</em>
                    </h4>
                    <p>Completed</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-sm-4 mb-40">
                <div className="ab-company-fun-fact-wrap ab-company-border-none d-flex justify-content-md-center justify-content-left">
                  <div className="ab-company-fun-fact">
                    <span>IN</span>
                    <h4>
                      50<em>+</em>
                    </h4>
                    <p>Countries Served</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyArea;
