import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/landing/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that govern your use of FastBird's eSIM data plans, direct payment at checkout, refunds, and website.",
};

const sections: LegalSection[] = [
  {
    heading: "Agreement",
    body: [
      "These Terms & Conditions form a binding agreement between you and FastBird. By creating a FastBird account or buying a plan, you confirm that you have read, understood, and agree to these terms. If you do not agree, please do not use the service.",
      "You must be old enough to enter into a binding contract in your country of residence to use FastBird.",
    ],
  },
  {
    heading: "The service",
    body: [
      "FastBird sells eSIM data plans by destination. Plans provide mobile data only and do not include calls or SMS on your existing phone number.",
      "Coverage, connection speeds, supported networks, and availability depend on the local mobile operators at each destination and may change without notice. Your device must be eSIM-capable and carrier-unlocked to use our plans.",
    ],
  },
  {
    heading: "Ordering and payment",
    body: [
      "You choose a destination and an eSIM plan, and pay for that plan directly at checkout with a one-time payment. FastBird does not hold a stored balance, wallet, or prepaid credit on your account. The price in EUR, including any promo code discount, and the plan conditions are shown before you confirm your purchase.",
      "Payments are handled by our third-party payment providers. FastBird does not store your full card details. You are responsible for ensuring you have authority to use the chosen payment method.",
      "You are responsible for keeping your account credentials secure and for all activity that takes place under your account.",
    ],
  },
  {
    heading: "Refunds and the eSIM return window",
    body: [
      "Where a refund is approved, it covers the payment for the specific order concerned and is always issued to the original payment method used for that order — never to a different card, account, or person.",
      "If you have a problem with an eSIM, you may request a return or refund within 4 hours of the eSIM being delivered to your account; after that window the eSIM is treated as accepted and is no longer refundable. All refund and return requests must be sent by email to support@myfastbird.com. Full details are in our Refund & Return Policy.",
    ],
  },
  {
    heading: "Delivery and activation",
    body: [
      "eSIMs are delivered digitally to your FastBird account, usually within minutes of a successful purchase. It is your responsibility to install and activate the eSIM on a compatible device following the instructions provided.",
      "We recommend installing and testing your eSIM promptly so that any issue can be reported within the 4-hour return window.",
    ],
  },
  {
    heading: "Acceptable use",
    body: [
      "You agree to use plans lawfully and in line with the fair-use and acceptable-use conditions of the local networks.",
      "You must not resell, redistribute, or commercially exploit the service, use it for fraud, spam, or unlawful activity, or attempt to disrupt or reverse-engineer the platform.",
    ],
  },
  {
    heading: "Liability",
    body: [
      "FastBird provides the service with reasonable care and skill but cannot guarantee uninterrupted or error-free coverage, as this depends on local networks.",
      "To the maximum extent permitted by law, FastBird's total liability for any claim relating to a plan is limited to the value of the affected plan. We are not liable for indirect or consequential losses.",
    ],
  },
  {
    heading: "Changes and governing law",
    body: [
      "We may update these terms from time to time. Material changes will be communicated through the service, and continued use after changes take effect means you accept them.",
      "These terms are governed by the laws of the jurisdiction in which FastBird is registered, and the courts of that jurisdiction will have non-exclusive jurisdiction over any dispute.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "Questions about these terms, or any refund request, should be sent to support@myfastbird.com.",
    ],
  },
];

const TermsPage = () => (
  <LegalPage
    title="Terms & Conditions"
    intro="The straightforward terms for using FastBird — including how payment at checkout, refunds, and the 4-hour eSIM return window work. Plain language, no traps."
    lastUpdated="December 2026"
    sections={sections}
  />
);

export default TermsPage;
