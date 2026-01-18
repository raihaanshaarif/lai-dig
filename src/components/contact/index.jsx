"use client";
import FooterFive from "@/layout/footers/footer-5";
import HeaderSix from "@/layout/headers/header-6";
import Breadcrumb from "../../common/breadcrumbs/breadcrumb";
import ContactFormArea from "./contact-form-area";
import ContactInner from "./contact-inner";
import CtaArea from "./cta-area";
import HeroBanner from "../../common/hero-banner";
import OfficeLocation from "./office-location";
import FooterTwo from "@/layout/footers/footer-2";
import HeaderFive from "@/layout/headers/header-5";

const Contact = () => {
  return (
    <>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Breadcrumb title_top="Contact" title_bottom="Us" />
            <HeroBanner
              bg_img="/assets/img/contact/contact-banner.jpg"
              title="Contact"
              subtitle="Us"
            />
            <OfficeLocation />
            <ContactFormArea />
            <ContactInner />
            <CtaArea />
          </main>
          <FooterTwo style_contact={true} style_team={true} />
        </div>
      </div>
    </>
  );
};

export default Contact;
