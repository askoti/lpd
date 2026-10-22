import Link from "next/link";
import { ContactButtons } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="section bg-paper">
      <div className="container-x max-w-2xl">
        <p className="eyebrow text-brand">404</p>
        <h1 className="h1 mt-5">Faqja nuk u gjet</h1>
        <p className="lead mt-6">
          Kjo faqe nuk ekziston ose është zhvendosur. Kthehuni te{" "}
          <Link href="/" className="font-semibold text-brand underline">kryefaqja</Link> ose na kontaktoni
          drejtpërdrejt.
        </p>
        <div className="mt-8">
          <ContactButtons />
        </div>
      </div>
    </section>
  );
}
