import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Refund & Return Policy",
  description:
    "When FastBird offers refunds on eSIM orders, how refunds are returned to your original payment method, the 4-hour eSIM return window, and how to request a refund by email.",
};

const sections: LegalSection[] = [
  {
    heading: "Our approach",
    body: [
      "You buy each FastBird eSIM plan directly: you choose a plan and pay for it at checkout with a one-time payment. Because eSIM plans are digital goods that are delivered and can be activated almost instantly, this policy explains exactly when the payment for an order can be refunded and the time limits that apply.",
      "We aim to be fair and clear. If something goes wrong on our side, we will always try to fix it first, and where a refund is due we will process it as described below.",
    ],
  },
  {
    heading: "Refunds to your original payment method",
    body: [
      "A refund always relates to the payment for a specific order and is returned to the original payment method used to pay for that order. We cannot send a refund to a different card, bank account, wallet, or person than the one used for the original payment.",
      "Once approved, refunds are returned through our payment provider. The time it takes for the money to appear depends on your bank or card issuer and is outside FastBird's control (typically a few business days).",
    ],
  },
  {
    heading: "How refunds are calculated",
    body: [
      "Refunds are made per order. If an order is approved for a refund, the amount actually paid for that order (after any promo code discount) is returned in full to the original payment method. Other orders on your account are not affected.",
      "If an order contained several eSIMs, we will tell you which of them the refund covers, based on the issue you reported.",
    ],
  },
  {
    heading: "eSIM problems — 4-hour return window",
    body: [
      "If you experience a problem with an eSIM (for example it cannot be installed, delivered, or activated), you may request a return or refund within 4 hours of the eSIM being delivered to your account.",
      "After this 4-hour window has passed, the eSIM is considered accepted and is no longer eligible for a return or refund. We strongly recommend testing your eSIM as soon as you receive it so any issue can be raised within the window.",
    ],
  },
  {
    heading: "Eligible for a refund",
    body: [
      "A plan or eSIM that failed to deliver, install, or activate due to a technical issue on our side, reported within the 4-hour window.",
      "A duplicate purchase made in error that has not yet been used or activated.",
      "An order that was charged incorrectly or more than once.",
    ],
  },
  {
    heading: "Not usually eligible",
    body: [
      "eSIMs or plans reported after the 4-hour return window has closed.",
      "Plans that have already been activated, used, or partially consumed.",
      "Issues caused by an incompatible, carrier-locked, or misconfigured device — please check device compatibility before you buy.",
      "Change of mind after an eSIM has been successfully delivered and activated.",
    ],
  },
  {
    heading: "How to request a refund",
    body: [
      "All refund and return requests must be sent by email to support@myfastbird.com. Requests made through other channels may not be processed.",
      "Please include the email address on your FastBird account, the order or transaction reference, the destination and plan, and a short description of the problem (screenshots help). For eSIM issues, remember the request must be sent within 4 hours of delivery.",
      "We will review your request, respond promptly, and — where a refund is approved — return the payment for the relevant order to the original payment method used for that order, as described above.",
    ],
  },
];

const RefundPolicyPage = () => (
  <LegalPage
    title="Refund & Return Policy"
    intro="Fair and clear. Here's when an order is refunded, how the money is returned, the 4-hour eSIM return window, and how to ask."
    lastUpdated="December 2026"
    sections={sections}
  />
);

export default RefundPolicyPage;
