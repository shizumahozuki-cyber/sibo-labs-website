import { ActionForm, TextField } from "@/components/admin/form";
import { Panel, Title } from "@/components/admin/parts";
import { saveSiteDetails } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/auth/session";
import { getSiteDetails } from "@/lib/site/details";

export const metadata = { title: "Website details" };

export default async function WebsiteDetails() {
  await requireAdmin();
  const d = await getSiteDetails();
  return (
    <>
      <Title note="These appear on the public website, in the footer and on the Contact page. Leave a field empty to keep it off the site.">Website details</Title>
      <Panel>
        <ActionForm action={saveSiteDetails} submit="Save and publish" className="grid gap-5 sm:grid-cols-2">
          <h2 className="col-span-full text-lg font-extrabold">Contact</h2>
          <TextField name="email" label="Public email" type="email" defaultValue={d.email ?? ""} hint="Anyone can see it." />
          <TextField name="phone" label="Phone" type="tel" defaultValue={d.phone ?? ""} hint="With the country code, for example +63." />
          <TextField name="address" label="Address" defaultValue={d.address ?? ""} maxLength={300} />
          <TextField name="hours" label="Opening hours" defaultValue={d.hours ?? ""} maxLength={200} placeholder="Monday to Friday, 9 AM to 6 PM" />
          <h2 className="col-span-full mt-4 text-lg font-extrabold">Social links</h2>
          <TextField name="facebook" label="Facebook" type="url" defaultValue={d.facebook ?? ""} placeholder="https://" />
          <TextField name="linkedin" label="LinkedIn" type="url" defaultValue={d.linkedin ?? ""} placeholder="https://" />
          <TextField name="youtube" label="YouTube" type="url" defaultValue={d.youtube ?? ""} placeholder="https://" />
          <TextField name="instagram" label="Instagram" type="url" defaultValue={d.instagram ?? ""} placeholder="https://" />
          <h2 className="col-span-full mt-4 text-lg font-extrabold">Google Search Console</h2>
          <TextField name="google" label="Verification tag" className="sm:col-span-2" defaultValue={d.google ?? ""} maxLength={400} spellCheck={false} placeholder={'<meta name="google-site-verification" content="…" />'} hint="In Search Console, choose HTML tag, copy the whole line and paste it here. Keep it after verifying, because Google checks again." />
        </ActionForm>
      </Panel>
    </>
  );
}
