import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Black Cardinal" },
  description: "Privacy Policy explaining how Black Cardinal collects, uses, stores and protects enquiry and website data.",
  alternates: { canonical: "/privacy-policy" },
};

const sections = [
  {
    title: "1. Who we are",
    content: <p>Black Cardinal is a digital marketing agency based in Morena, Madhya Pradesh, India. In this policy, &ldquo;Black Cardinal&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; refer to Black Cardinal.</p>,
  },
  {
    title: "2. Information we collect",
    content: (
      <>
        <p>When you submit an enquiry, we may collect your full name, business name, email address, phone or WhatsApp number, interested service, estimated budget, preferred contact method and project message.</p>
        <p>Our enquiry form may also send the page URL, referring page and campaign or UTM parameters so we can understand where an enquiry came from. Please do not send passwords, payment-card details, government ID numbers or other sensitive information through the form.</p>
      </>
    ),
  },
  {
    title: "3. How we use information",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>To respond to your enquiry and discuss whether our services are suitable.</li>
        <li>To prepare a proposal, estimate or project communication.</li>
        <li>To provide, administer and improve agreed services.</li>
        <li>To understand website usage and campaign sources when analytics is enabled.</li>
        <li>To protect the website, prevent misuse and maintain business records.</li>
        <li>To comply with applicable legal obligations or protect legal rights.</li>
      </ul>
    ),
  },
  {
    title: "4. Consent and communications",
    content: <p>By submitting the enquiry form, you consent to Black Cardinal using the information provided to respond to your request. We may contact you using the method you select. You can withdraw consent for future enquiry-related processing by contacting us, although this may mean we cannot continue the requested conversation or service.</p>,
  },
  {
    title: "5. Service providers and sharing",
    content: (
      <>
        <p>We may use service providers to operate the website and respond to enquiries. Depending on configuration, these may include Supabase for enquiry storage and authentication, Resend for email notifications, Google Analytics 4 for website measurement, and WhatsApp when you choose to contact us there.</p>
        <p>We do not sell your personal information. We may share information where necessary with a service provider acting on our instructions, where you ask us to use a third-party platform, where required by law, or to protect our rights and security.</p>
      </>
    ),
  },
  {
    title: "6. Cookies and analytics",
    content: (
      <p>This website may use essential cookies or similar technologies needed for website operation. If Google Analytics 4 is enabled, analytics cookies or similar identifiers may be used to understand visits, pages and general usage. You can manage or block cookies through your browser settings. Blocking some cookies may affect website functionality.</p>
    ),
  },
  {
    title: "7. Retention",
    content: <p>We aim to retain enquiry information for up to 60 days after the enquiry or relevant conversation, unless a longer period is needed to complete an active project, resolve a dispute, meet a legal obligation or protect our rights. After the applicable period, we will delete or anonymise the information where reasonably possible.</p>,
  },
  {
    title: "8. Your choices and rights",
    content: (
      <>
        <p>You may ask us to access, correct or delete personal information you have provided, or ask questions about how it is used. We may need to verify your identity before completing a request. Send requests to <a className="text-[#E32636] hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
        <p>You can also choose not to provide optional information. If required information is not provided, we may be unable to respond fully or prepare a proposal.</p>
      </>
    ),
  },
  {
    title: "9. Security",
    content: <p>We use reasonable technical and organisational measures for the information handled through this website. No online transmission or storage method can be guaranteed completely secure, so please use care when sending information online.</p>,
  },
  {
    title: "10. Third-party links",
    content: <p>This website may link to third-party services such as social networks, WhatsApp, Google or advertising platforms. Their privacy practices are controlled by their own policies, and you should review them before sharing information.</p>,
  },
  {
    title: "11. Children and policy changes",
    content: (
      <>
        <p>Our services are intended for businesses and are not directed at children. We do not knowingly ask children to submit personal information.</p>
        <p>We may update this policy when our services, technology or legal obligations change. The latest version will be published on this page.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#08090B] text-white">
      <section className="border-b border-white/[0.08] px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-44 xl:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-[11px] font-bold tracking-[2.5px] text-[#E32636]">BLACK CARDINAL / LEGAL</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight md:text-6xl">Privacy <span className="text-[#E32636]">Policy.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#A5A5A5]">How Black Cardinal collects, uses, stores and protects information from this website.</p>
          <p className="mt-4 text-sm text-white/50">Last updated: 11 December 2026</p>
        </div>
      </section>

      <main className="px-5 py-16 md:px-8 md:py-24 xl:px-12">
        <article className="mx-auto max-w-4xl space-y-12 text-[15px] leading-8 text-[#C5C5C8]">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-bold text-white md:text-3xl">{section.title}</h2>
              <div className="mt-4 space-y-4">{section.content}</div>
            </section>
          ))}

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-white">Privacy questions</h2>
            <p className="mt-4">For access, correction, deletion or other privacy questions, contact {siteConfig.name} at <a className="text-[#E32636] hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
            <Link className="mt-5 inline-flex text-sm font-semibold text-[#E32636] hover:text-white" href="/contact">Contact Black Cardinal ↗</Link>
          </section>
        </article>
      </main>
    </div>
  );
}
