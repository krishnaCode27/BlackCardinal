import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Terms and Conditions | Black Cardinal" },
  description: "Terms and Conditions for using Black Cardinal's website and digital marketing services.",
  alternates: { canonical: "/terms-and-conditions" },
};

const sections = [
  {
    title: "1. About these terms",
    content: (
      <>
        <p>These Terms and Conditions apply to your use of the Black Cardinal website and to digital marketing services discussed or provided by Black Cardinal, based in Morena, Madhya Pradesh, India.</p>
        <p>By using this website, submitting an enquiry or accepting a proposal, you agree to these terms. A written proposal, scope or project-specific agreement may add to these terms. If there is a conflict, the written project agreement will apply to that project.</p>
      </>
    ),
  },
  {
    title: "2. Services",
    content: (
      <>
        <p>Black Cardinal may provide services including digital marketing, SEO, social media marketing, Google Ads, website development, branding, lead generation and related strategy or creative support.</p>
        <p>The exact scope, deliverables, timelines and fees will depend on the proposal or written agreement for your project. We may ask for information, approvals, access or materials before work can begin.</p>
      </>
    ),
  },
  {
    title: "3. Fees and advance payment",
    content: (
      <>
        <p>Projects require a 40% advance payment before work is scheduled to begin. The remaining balance is payable as agreed in the proposal and must be paid in full before final deliverables are transferred, unless a written agreement says otherwise.</p>
        <p>Work may be paused if an agreed payment is late. Any applicable taxes, domain, hosting, advertising spend, platform charges or third-party costs will be discussed separately.</p>
      </>
    ),
  },
  {
    title: "4. Cancellation and refund",
    content: (
      <>
        <p>You may request cancellation before processing or project work has started. In that case, 50% of the advance payment will be retained as a cancellation and administrative charge, and the remaining 50% of the advance will be refunded.</p>
        <p>Once processing or project work has started, cancellation and refund are not available for the work already begun, unless Black Cardinal agrees otherwise in writing. Any approved refund will be handled using the original payment method where reasonably possible.</p>
      </>
    ),
  },
  {
    title: "5. No guaranteed results",
    content: (
      <>
        <p>Digital marketing results depend on the market, competition, budget, offer, website, audience, approvals and third-party platforms. Black Cardinal does not guarantee search rankings, leads, sales, reach, engagement, advertising results or a specific business outcome.</p>
        <p>Google, Meta, Instagram, hosting providers and other platforms may change their policies, algorithms, availability or pricing. We are not responsible for changes made by those platforms.</p>
      </>
    ),
  },
  {
    title: "6. Client responsibilities",
    content: (
      <>
        <p>You are responsible for providing accurate information, approvals, access, brand assets and content needed for the project. You must have the right to use any text, images, logos, data, customer lists or other materials you provide.</p>
        <p>You are also responsible for ensuring that your business, content, advertising claims and instructions comply with applicable law and the rules of the platforms you use.</p>
      </>
    ),
  },
  {
    title: "7. Ownership and use of deliverables",
    content: (
      <>
        <p>After full payment has been received, final approved deliverables created specifically for your project will be transferred to you, subject to any third-party licences, stock assets, fonts, software or platform terms.</p>
        <p>Until full payment, Black Cardinal may retain ownership of unpaid work. After transfer, you are responsible for future edits, hosting, backups, security, platform use and any changes made by you or another provider, unless ongoing support has been agreed separately.</p>
      </>
    ),
  },
  {
    title: "8. Timelines, delays and termination",
    content: (
      <>
        <p>Timelines depend on timely payment, information, access, feedback and approvals. A delay caused by missing client materials, late approvals, third-party services or events outside reasonable control may move the delivery date.</p>
        <p>Either party may ask to end a project in writing. Amounts due for work already completed, approved expenses or third-party commitments remain payable. Access to accounts and confidential materials should be returned or removed when the project ends.</p>
      </>
    ),
  },
  {
    title: "9. Website use and acceptable conduct",
    content: (
      <p>You must not misuse this website, attempt unauthorised access, interfere with its operation, upload harmful material or use its content in a way that infringes another person&apos;s rights.</p>
    ),
  },
  {
    title: "10. Liability",
    content: (
      <p>To the maximum extent permitted by applicable law, Black Cardinal is not responsible for indirect, incidental or consequential loss arising from website use, platform changes, lost data, lost profits or business interruption. Nothing in these terms excludes liability that cannot legally be excluded.</p>
    ),
  },
  {
    title: "11. Changes and applicable law",
    content: (
      <>
        <p>We may update these terms when our services, website or legal obligations change. The latest version will be published on this page.</p>
        <p>These terms are intended to be interpreted under the applicable laws of India. If you have a question about a project or these terms, contact us before proceeding.</p>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#08090B] text-white">
      <section className="border-b border-white/[0.08] px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-44 xl:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-[11px] font-bold tracking-[2.5px] text-[#E32636]">BLACK CARDINAL / LEGAL</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight md:text-6xl">Terms and <span className="text-[#E32636]">Conditions.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#A5A5A5]">The rules for using our website and working with Black Cardinal.</p>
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
            <h2 className="font-display text-2xl font-bold text-white">Contact</h2>
            <p className="mt-4">For questions about these terms, contact {siteConfig.name} at <a className="text-[#E32636] hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call {siteConfig.phones[0].display}.</p>
            <Link className="mt-5 inline-flex text-sm font-semibold text-[#E32636] hover:text-white" href="/contact">Contact Black Cardinal ↗</Link>
          </section>
        </article>
      </main>
    </div>
  );
}
