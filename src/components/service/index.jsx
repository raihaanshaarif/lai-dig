"use client";
import Breadcrumb from "@/common/breadcrumbs/breadcrumb";
import HeroBanner from "@/common/hero-banner";
import FooterFive from "@/layout/footers/footer-5";
import HeaderSix from "@/layout/headers/header-6";
import CardArea from "../../common/card-area";
import SalesArea from "../../common/sales-area";
import TestimonialArea from "../../common/testimonial-area";
import CtaArea from "../contact/cta-area";
import FaqArea from "../homes/home-2/faq-area";
import ServiceArea from "./service-area";
import HeaderFive from "@/layout/headers/header-5";
import FooterTwo from "@/layout/footers/footer-2";

const Service = () => {
  return (
    <>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Breadcrumb title_top={"Our"} title_bottom={"Services"} />
            {/* <HeroBanner
              title="Our"
              subtitle="Services"
              bg_img="/assets/img/breadcrumb/breadcrumb-2.jpg"
            /> */}
            <ServiceArea />
            {/* <CardArea style_service={true} spacing="pt-100 pb-175" /> */}
            {/* <SalesArea style_service={true} /> */}
            {/* <TestimonialArea /> */}
            {/* <FaqArea style_service={true} /> */}
            <CtaArea />
          </main>
          <FooterTwo style_contact={true} style_team={true} />
        </div>
      </div>
    </>
  );
};

export default Service;
