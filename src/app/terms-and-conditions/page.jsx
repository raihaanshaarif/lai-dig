"use client";
import React from "react";
import HeaderFive from "@/layout/headers/header-5";
import FooterTwo from "@/layout/footers/footer-2";

const TermsAndConditions = () => {
  return (
    <>
      <HeaderFive />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6  mt-120">
          TERMS AND CONDITIONS
        </h1>
        <p className="mb-4">Effective Date: December 1, 2025</p>
        <p className="mb-4">
          Welcome to Laika Digital Network LLC ("Company", "Laika Digital
          Network", "we", "our", or "us"). These Terms of Service ("Terms")
          govern your access to and use of our website
          [https://laikadigitalnetwork.com/] ("Website"), platform, and services
          (collectively, the "Service"). By accessing or using our Service, you
          agree to be bound by these Terms. If you do not agree, please do not
          use the Service.
        </p>
        <ol className="list-decimal list-inside mb-4">
          <li className="mb-2">
            <strong>Eligibility:</strong> To use our platform, you must be at
            least 18 years old (or the age of majority in your jurisdiction). By
            using Laika Digital Network, you confirm that you have the legal
            right and authority to enter into this binding agreement.
          </li>
          <li className="mb-2">
            <strong>Your Account:</strong> To access specific features, you’ll
            need to set up an account.
            <ul className="list-disc list-inside ml-4">
              <li>
                Accuracy: You agree to provide honest and complete information
                during sign-up.
              </li>
              <li>
                Security: Keeping your login details safe is your
                responsibility.
              </li>
              <li>
                Safety: If you suspect someone else has accessed your account,
                please notify us immediately at contact@laikadigitalnetwork.com.
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Services Offered:</strong> Laika Digital Network provides a
            comprehensive suite of digital services and management tools.
            Detailed descriptions of specific features and updates are available
            through your user dashboard.
          </li>
          <li className="mb-2">
            <strong>User Responsibilities:</strong> When you use our services,
            you represent and warrant that:
            <ul className="list-disc list-inside ml-4">
              <li>
                You own or have the legal rights to distribute and monetize any
                content you submit.
              </li>
              <li>
                Your content does not infringe on any copyrights or intellectual
                property.
              </li>
              <li>You will comply with all local and international laws.</li>
              <li>
                Zero Tolerance for Fraud: You will not engage in “fake” or
                artificial activities, metadata manipulation, or unauthorized
                distribution. You are solely responsible for everything uploaded
                through your account.
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Payments & Royalties</strong>
            <ul className="list-disc list-inside ml-4">
              <li>
                Earnings: Payouts are handled according to your specific
                agreement and schedule.
              </li>
              <li>
                Thresholds: Minimum payout limits and self-billing practices
                apply as outlined in your agreement.
              </li>
              <li>
                Taxes: You are responsible for any taxes owed in your country of
                residence.
              </li>
              <li>
                Holds: We reserve the right to hold payments if we suspect
                fraudulent activity or if required by law during an
                investigation.
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Intellectual Property</strong>
            <ul className="list-disc list-inside ml-4">
              <li>
                Your Content: You keep ownership of your content. However, you
                grant Laika Digital Network a worldwide, non-exclusive license
                to distribute, market, and monetize that content as per your
                agreement.
              </li>
              <li>
                Our Brand: The Laika Digital Network logo, website design, and
                branding are our exclusive property. Please do not use our
                intellectual property without prior written consent.
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Account Termination:</strong> We want to keep our community
            safe. Therefore, we reserve the right to:
            <ul className="list-disc list-inside ml-4">
              <li>Suspend or close your account if you violate these terms.</li>
              <li>
                Close accounts that have been inactive for more than 12 months.
              </li>
              <li>
                Remove your content from service providers upon termination,
                subject to contractual terms.
              </li>
              <li>
                Your Choice: You can close your account at any time by emailing
                contact@laikadigitalnetwork.com.
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Limitation of Liability:</strong> Laika Digital Network
            provides its services “as is.” While we strive for perfection, we
            cannot guarantee the service will be 100% error-free or
            uninterrupted. We are not liable for indirect or consequential
            damages, or for the actions of third-party platforms that are
            outside of our direct control.
          </li>
          <li className="mb-2">
            <strong>Indemnification:</strong> You agree to protect and hold
            harmless Laika Digital Network and its team from any legal claims,
            losses, or expenses that arise from your breach of these terms, your
            violation of third-party rights, or any content distributed via your
            account.
          </li>
          <li className="mb-2">
            <strong>Privacy:</strong> Your privacy matters to us. Our Privacy
            Policy explains exactly how we handle your data. Please take a
            moment to review it
            <a href="/privacy-policy" className="text-blue-500">
              here
            </a>
            .
          </li>
          <li className="mb-2">
            <strong>Policy Updates:</strong> We may update these terms from time
            to time. When we do, we will update the “Effective Date.” By
            continuing to use our services after these changes, you agree to the
            new terms.
          </li>
          <li className="mb-2">
            <strong>Governing Law:</strong> These terms are governed by the laws
            of the State of Delaware, USA. Any disputes will be handled
            exclusively in the courts of Wilmington County, Delaware, unless
            both parties agree to international arbitration.
          </li>
          <li className="mb-2">
            <strong>How to Contact Us:</strong> If you have any questions or
            need clarification, please reach out:
            <br />
            Laika Digital Network LLC
            <br />
            1209 MOUNTAIN ROAD PL NE, STE R, ALBUQUERQUE, NM 87110, USA
            <br />
            Email: contact@laikadigitalnetwork.com
          </li>
        </ol>
      </div>
      <FooterTwo />
    </>
  );
};

export default TermsAndConditions;
