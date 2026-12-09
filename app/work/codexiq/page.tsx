import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { Footer } from "@/components/footer/Footer";

const description = "How CodexIQ answers questions about a codebase only from indexed code, with every answer citing the file and lines it came from.";

export const metadata: Metadata = {
  title: "CodexIQ case study, Nixon Paul",
  description,
  alternates: { canonical: "/work/codexiq" },
  openGraph: { title: "CodexIQ case study, Nixon Paul", description, url: "/work/codexiq" },
};

export default function Page() {
  return (
    <>
      <CaseStudy />
      <Footer home={false} />
    </>
  );
}
