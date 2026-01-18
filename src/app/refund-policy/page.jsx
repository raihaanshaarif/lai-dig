"use client";
import React from "react";
import HeaderFive from "@/layout/headers/header-5";
import FooterTwo from "@/layout/footers/footer-2";

const RefundPolicy = () => {
  return (
    <>
      <HeaderFive />
      <div className="container mx-auto px-4 py-8 ">
        <h1 className="text-3xl font-bold mb-6 mt-120">REFUND POLICY</h1>
        <p className="mb-4">
          Thank you for choosing Laika Digital Network LLC. This Refund Policy
          applies to purchases made through our website and governs our refund
          policy.
        </p>
        <ol className="list-decimal list-inside mb-4">
          <li className="mb-2">
            <strong>Refund Eligibility:</strong> We offer refunds within 30 days
            of your purchase date for any subscription fees or purchases made
            through our website, subject to the terms outlined in this Refund
            Policy. To be eligible for a refund, you must meet the following
            criteria: Your request for a refund must be made within 30 days of
            your purchase date. The service or product for which you are seeking
            a refund must not have been used or accessed. Your refund request
            must be in compliance with any additional terms and conditions
            associated with the specific product or service.
          </li>
          <li className="mb-2">
            <strong>How to Request a Refund:</strong> To request a refund,
            please contact us at contact@laikadigitalnetwork.com. Please provide
            the following information in your refund request:
            <ul className="list-disc list-inside ml-4">
              <li>Your full name</li>
              <li>Email address associated with your account</li>
              <li>Date of purchase</li>
              <li>Reason for requesting a refund</li>
            </ul>
            <p>
              We reserve the right to refuse a refund if the request does not
              meet the eligibility criteria outlined in this Refund Policy or if
              the request is made after the 30-day refund period.
            </p>
          </li>
          <li className="mb-2">
            <strong>Refund Process:</strong> Once your refund request is
            received and approved, we will process the refund within a
            reasonable timeframe. Refunds will be issued to the original payment
            method used for the purchase. Please note that it may take some time
            for the refunded amount to appear in your account, depending on your
            financial institution’s processing times.
          </li>
          <li className="mb-2">
            <strong>Exceptions:</strong> Certain products or services may not be
            eligible for refunds. These include but are not limited to:
            Customized services or products Digital downloads Services that have
            already been performed or accessed Additionally, refunds may be
            subject to processing fees or deductions for any discounts or
            promotions applied at the time of purchase.
          </li>
          <li className="mb-2">
            <strong>Contact Us:</strong> If you have any questions about our
            Refund Policy or would like to request a refund, please contact us
            at contact@laikadigitalnetwork.com.
          </li>
        </ol>
        <p className="mb-4">
          By using our website and purchasing our products or services, you
          agree to abide by this Refund Policy. Laika Digital Network LLC
          reserves the right to update or modify this Refund Policy at any time
          without prior notice.
        </p>
      </div>
      <FooterTwo />
    </>
  );
};

export default RefundPolicy;
