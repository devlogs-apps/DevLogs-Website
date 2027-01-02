import type { Metadata } from "next"
import { TermsAppPage } from "@/components/legal/legal-pages"

// The URL is hardcoded in the app (AppConstants.termsUrl): do not rename.
const APP = "Family Locator: Tracker & GPS"

export const metadata: Metadata = {
  title: `Terms & Conditions · ${APP}`,
  description: `Terms and Conditions for the ${APP} app by DevLogs.`,
}

export default function Page() {
  return <TermsAppPage appName={APP} familyLocator lastUpdated="January 2, 2027" />
}
