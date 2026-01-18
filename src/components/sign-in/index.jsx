"use client";
import FooterFive from "@/layout/footers/footer-5";
import HeaderSeven from "@/layout/headers/header-7";
import SingnInArea from "./singn-in-area";
import HeaderFive from "@/layout/headers/header-5";
import FooterTwo from "@/layout/footers/footer-2";

const SignIn = () => {
  return (
    <>
      <HeaderFive />
      <SingnInArea />
      <FooterTwo style_contact={true} style_team={true} />
    </>
  );
};

export default SignIn;
