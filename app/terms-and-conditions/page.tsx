import type { Metadata } from "next"
import { TermsCommonPage } from "@/components/legal/legal-pages"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms-and-conditions" },
  description:
    "The terms that apply when you download and use any app published by DevLogs on Google Play.",
}

export default function Page() {
  return <TermsCommonPage />
}
