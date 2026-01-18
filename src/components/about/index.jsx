"use client";
import AboutArea from "@/common/about-area";
import FooterFive from "@/layout/footers/footer-5";
import HeaderSix from "@/layout/headers/header-6";
import Breadcrumb from "../../common/breadcrumbs/breadcrumb";
import HeroBanner from "../../common/hero-banner";
import CtaArea from "../contact/cta-area";
import TeamArea from "../homes/home-4/team-area";
import Brand from "./brand";
import CompanyArea from "./company-area";
import JobArea from "./job-area";
import JourneyArea from "./journey-area";
import HeaderFive from "@/layout/headers/header-5";
import FooterTwo from "@/layout/footers/footer-2";

const About = () => {
  return (
    <>
      <HeaderFive />
      <Breadcrumb title_top="About" title_bottom="Laika Digital" />
      {/* <HeroBanner
        title="About"
        subtitle="Laika Digital"
        bg_img="/assets/img/breadcrumb/breadcrumb-2.jpg"
      /> */}
      {/* <Brand /> */}
      <CompanyArea />
      {/* <AboutArea /> */}
      {/* <TeamArea bg_style={true} /> */}
      {/* <JourneyArea /> */}
      {/* <JobArea /> */}
      <CtaArea />
      <FooterTwo style_contact={true} style_team={true} />
    </>
  );
};

export default About;
