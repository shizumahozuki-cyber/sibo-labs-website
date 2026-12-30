import { Legal } from "@/components/layout/legal";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Privacy Policy", "How the Sibo Labs website handles personal information.", "/privacy");
export default function Privacy() {
  return <Legal title="Privacy Policy" intro="What we collect through this website, why we collect it and the choices you have." sections={[
    { h: "Information you give us", p: ["When you send a project inquiry or partner application, we collect the details you enter: your name, business, email, phone number and message.", "Fields marked optional can be left empty."] },
    { h: "How we use it", p: ["We use your details to respond to you, assess the request and prepare a proposal or partner conversation. We do not sell personal information."] },
    { h: "The Sibo assistant", p: ["The assistant on this website currently gives prepared answers inside your browser. What you type is not sent to an AI provider. If a live AI service is added, this section will be updated first."] },
    { h: "Technical information", p: ["Our hosting provider may process technical data such as your IP address to deliver the site and protect it from abuse. The inquiry form uses it briefly to limit spam. This website does not set advertising cookies."] },
    { h: "Sharing and storage", p: ["We share information only with service providers that help us run the website and respond to you, or when the law requires it. Our website host, Netlify, stores the forms you send, including in the private dashboard our team uses to answer you, and can notify us by email. We keep inquiries for as long as needed for the conversation and our legal obligations."] },
    { h: "Your rights", p: ["Under the Philippine Data Privacy Act of 2012, you may ask to access, correct or delete your personal information, or object to its use. Contact us through the contact page to make a request."] },
    { h: "Changes", p: ["We will update this page when our practices change."] },
  ]} />;
}
