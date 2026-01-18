import ServiceIconOne from "../svg/service/service-icon-1";
import ServiceIconTwo from "../svg/service/service-icon-2";
import ServiceIconThree from "../svg/service/service-icon-3";
import ServiceIconFoure from "../svg/service/service-icon-4";
import ServiceIconFive from "../svg/service/service-icon-5";
import ServiceIconsix from "../svg/service/service-icon-6";
import ServiceIconSeven from "../svg/service/service-icon-7";

// images import
import img_1 from "../../public/assets/img/service/sv-icon-1.png";
import img_2 from "../../public/assets/img/service/sv-icon-2.png";
import img_3 from "../../public/assets/img/service/sv-icon-3.png";
import img_4 from "../../public/assets/img/service/sv-icon-4.png";
import img_5 from "../../public/assets/img/service/sv-icon-5.png";
// for home 04
import icon_1 from "../../public/assets/img/service/sv-icon-4-1.png";
import icon_2 from "../../public/assets/img/service/sv-icon-4-2.png";
import icon_3 from "../../public/assets/img/service/sv-icon-4-3.png";
import icon_4 from "../../public/assets/img/service/sv-icon-4-4.png";

// for home 05
import img_6 from "../../public/assets/img/service/sv-icon-5-1.png";
import img_7 from "../../public/assets/img/service/sv-icon-5-2.png";
import img_8 from "../../public/assets/img/service/sv-icon-5-3.png";
import img_9 from "../../public/assets/img/service/sv-icon-5-4.png";

// import img_10 from "../../public/";
// import img_11 from "../../public/";
// import img_12 from "../../public/";
// import img_13 from "../../public/";
// import img_14 from "../../public/";
// import img_15 from "../../public/";

const service_data = [
  // for home 01
  {
    id: 1,
    icon: img_1,
    img: img_1,
    title: "AI Data Analysis",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".4s",
  },
  {
    id: 2,
    icon: img_2,
    img: img_2,
    title: "Machine Learning",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".6s",
  },
  {
    id: 3,
    icon: img_3,
    img: img_3,
    title: "Data Visualization",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".7s",
  },
  {
    id: 4,
    icon: img_4,
    img: img_4,
    title: "Business Intelligence",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".8s",
  },
  {
    id: 5,
    icon: img_5,
    img: img_5,
    title: "Artificial Intelligence",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".9s",
  },

  // for home 03
  {
    id: 6,
    icon: <ServiceIconOne />,
    img: <ServiceIconOne />,
    title: "Project management jamil",
    description: (
      <>
        Automate Workflows <br /> and Monitor your Sales.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 7,
    icon: <ServiceIconTwo />,
    img: <ServiceIconTwo />,
    title: "Sales analytics",
    description: <>Track your Marketing to see the best Results.</>,
    delay: ".9s",
  },
  {
    id: 8,
    icon: <ServiceIconThree />,
    img: <ServiceIconThree />,
    title: "Easy Invoicing",
    description: <>Automate recurring invoices and save time.</>,
    delay: ".9s",
  },
  {
    id: 9,
    icon: <ServiceIconFoure />,
    img: <ServiceIconFoure />,
    title: "Complete Visibility",
    description: <>Get real-time visibility into every expense.</>,
    delay: ".9s",
  },

  // for home 04
  {
    id: 10,
    icon: icon_1,
    img: icon_1,
    title: "Cyber Security Solustions jamil",
    sub_title: "Cloud Backup",
    cls: "1",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".9s",
  },
  {
    id: 11,
    icon: icon_2,
    img: icon_2,
    title: "AI Data Cloud Solution",
    sub_title: "Cloud Backup",
    cls: "2",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".9s",
  },
  {
    id: 12,
    icon: icon_3,
    img: icon_3,
    title: (
      <>
        Content <br /> Management
      </>
    ),
    sub_title: "Digital Platform",
    cls: "3",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".9s",
  },
  {
    id: 13,
    icon: icon_4,
    img: icon_4,
    title: "24//7 Customer Support",
    sub_title: "Cloud Backup",
    cls: "4",
    description: (
      <>
        Lorem Ipsum is simply dummy text <br /> of the printing
      </>
    ),
    delay: ".9s",
  },

  // for home 05
  {
    id: 14,
    icon: img_6,
    img: img_6,
    title: (
      <>
        Digital Content <br /> Distribution
      </>
    ),
    sub_title: "Platform Reach",
    cls: "4",
    description: (
      <>
        Deliver your content across all major platforms and keep 100% of your
        rights
      </>
    ),
    delay: ".9s",
  },
  {
    id: 15,
    icon: img_7,
    img: img_7,
    title: (
      <>
        Digital <br /> Marketing
      </>
    ),
    sub_title: "Growth Strategies",
    cls: "4",
    description: (
      <>
        Comprehensive digital marketing solutions to boost your online presence
      </>
    ),
    delay: ".9s",
  },
  {
    id: 16,
    icon: img_8,
    img: img_8,
    title: (
      <>
        Cloud <br /> Solutions
      </>
    ),
    sub_title: "Infrastructure Management",
    cls: "4",
    description: (
      <>
        Scalable cloud infrastructure and migration services for modern
        businesses
      </>
    ),
    delay: ".9s",
  },
  {
    id: 17,
    icon: img_9,
    img: img_9,
    title: (
      <>
        Data <br /> Analytics
      </>
    ),
    sub_title: "Business Intelligence",
    cls: "4",
    description: (
      <>
        Transform your data into actionable insights for better decision making
      </>
    ),
    delay: ".9s",
  },

  // service page
  {
    id: 18,
    icon: <ServiceIconOne />,
    img: <ServiceIconOne />,
    title: "Digital Content Distribution",
    description: (
      <>
        Deliver your content across all major platforms. <br /> Keep 100% of
        your rights and control.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 19,
    icon: <ServiceIconTwo />,
    img: <ServiceIconTwo />,
    title: "Digital Rights Management",
    description: (
      <>
        Protect your digital assets from theft and unauthorized use with our
        advanced rights management service.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 20,
    icon: <ServiceIconThree />,
    img: <ServiceIconThree />,
    title: "Multi-Channel Marketing Network",
    description: (
      <>
        Boost your revenue with 100% security and protect your content from
        piracy with advanced systems.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 21,
    icon: <ServiceIconFoure />,
    img: <ServiceIconFoure />,
    title: "Content Publishing Administration",
    description: (
      <>
        Get credited and manage your digital content publishing with our expert
        team support.
      </>
    ),
    delay: ".9s",
  },

  {
    id: 22,
    icon: <ServiceIconFive />,
    img: <ServiceIconFive />,
    title: "Digital Content Promotion",
    description: (
      <>
        We promote your content organically on targeted platforms with higher
        engagement and visibility.
      </>
    ),
    delay: ".9s",
  },

  {
    id: 24,
    icon: <ServiceIconSeven />,
    img: <ServiceIconSeven />,
    title: "Transparent Analytics Reports",
    description: (
      <>
        We provide detailed analytics reports collected directly from platforms
        into your dashboard.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 25,
    icon: <ServiceIconOne />,
    img: <ServiceIconOne />,
    title: "Social Media Monetization",
    description: (
      <>
        Your target market is already out there. Monetize your social media
        presence with billions using social platforms daily.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 26,
    icon: <ServiceIconTwo />,
    img: <ServiceIconTwo />,
    title: "Intellectual Property Protection",
    description: (
      <>
        Feel comfortable with exclusive rights to your digital content and
        protect your intellectual property.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 27,
    icon: <ServiceIconThree />,
    img: <ServiceIconThree />,
    title: "Media & PR Promotion",
    description: (
      <>
        Get your content featured in media outlets to reach wider audiences,
        build credibility, and grow beyond digital platforms.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 28,
    icon: <ServiceIconFoure />,
    img: <ServiceIconFoure />,
    title: "Dedicated Support Team",
    description: (
      <>
        Get expert, real-human support whenever you need it—fast, reliable, and
        built around your digital journey.
      </>
    ),
    delay: ".9s",
  },
  {
    id: 29,
    icon: <ServiceIconFive />,
    img: <ServiceIconFive />,
    title: "Smart Links & URL Management",
    description: (
      <>
        We provide smart links that simplify your digital content distribution
        journey across all platforms.
      </>
    ),
    delay: ".9s",
  },
];
export default service_data;
