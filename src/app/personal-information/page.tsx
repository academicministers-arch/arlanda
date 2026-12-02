import Link from "next/link";
import { loadPublishedForm } from "@/lib/forms/server";
import { SiteShell, PageHeader } from "@/components/site/SiteShell";
import { IMG } from "@/lib/media";
import { FeedbackForm } from "@/components/feedback/FeedbackForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Personal Information" };

const INTRO = "Thank you for choosing Arlanda Tours and Travel for your safari experience in Uganda. To help us prepare a comfortable, safe and memorable safari tailored to your interests and preferences, kindly complete the following form. The information provided will be used to assist with safari planning, guest comfort, special arrangements and customer care.";

export default async function PersonalInformationPage() {
  const data = await loadPublishedForm("accommodation");
  return (
    <SiteShell backdrop={IMG.giraffe}>
      <PageHeader eyebrow="Personal information" title="Safari Guest Personal Information Form" intro={INTRO} onPhoto />
      <section className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6">
        {data ? (
          <FeedbackForm kind="accommodation" versionId={data.ver.id} questions={data.questions} />
        ) : (
          <div className="card p-8 text-center"><h2 className="text-xl">This form is not available right now</h2><p className="mt-2 text-ink-soft">Please try again later or contact us directly.</p><Link href="/contact" className="btn-outline mt-5">Contact us</Link></div>
        )}
      </section>
    </SiteShell>
  );
}
