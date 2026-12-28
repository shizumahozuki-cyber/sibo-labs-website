import { Legal } from "@/components/layout/legal";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Terms and Conditions", "Terms for using the Sibo Labs website.", "/terms");
export default function Terms() {
  return <Legal title="Terms and Conditions" intro="The terms that apply when you use this website. Client and partner work is covered by separate written agreements." sections={[
    { h: "Using this website", p: ["You may browse this website and contact us for legitimate business purposes. Do not try to disrupt it, gain unauthorized access or send unlawful or misleading content."] },
    { h: "Information on the site", p: ["Content is provided for general information. Example workflows are illustrations and do not describe specific client results. Services and prices are confirmed only in a written agreement."] },
    { h: "Products in progress", p: ["Products marked Concept, In Development or Beta may change or be discontinued. Joining a waitlist does not create a purchase or guarantee access."] },
    { h: "Partner program", p: ["Applying does not make you a partner. Partner relationships, commission and responsibilities are set out in a signed partner agreement. Sibo Labs does not promise income."] },
    { h: "Intellectual property", p: ["The Sibo Labs name, logo, mascot and website content belong to Sibo Labs or its licensors. Do not reuse them without permission."] },
    { h: "Liability", p: ["We aim to keep the site accurate and available but cannot guarantee it will always be error free. Nothing here limits rights that cannot be limited by law."] },
    { h: "Governing law", p: ["These terms are intended to be governed by the laws of the Republic of the Philippines, subject to legal review."] },
  ]} />;
}
