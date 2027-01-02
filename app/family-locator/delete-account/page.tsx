import type { Metadata } from "next"
import {
  Bullets,
  Callout,
  Clauses,
  LegalSection,
  LegalShell,
  type TocItem,
} from "@/components/legal/legal-shell"
import { SITE } from "@/lib/site"

// Submitted to Google Play as the account-deletion and data-deletion URL: do not rename.
const APP = "Family Locator: Tracker & GPS"
const FORM_URL = "https://api.devlogs.pro/apps/familyLocator/account_deletion.php"
const MAIL_HREF = `${SITE.emailHref}?subject=${encodeURIComponent("Delete my Family Locator account")}`

export const metadata: Metadata = {
  title: `Delete your account · ${APP}`,
  description: `How to delete your ${APP} account and data, in the app, online or by email.`,
}

const TOC: TocItem[] = [
  { id: "in-app", label: "1. Delete in the app" },
  { id: "without-app", label: "2. Without the app" },
  { id: "some-data", label: "3. Delete only some data" },
  { id: "what-is-deleted", label: "4. What is deleted" },
  { id: "what-is-kept", label: "5. What is kept" },
]

const email = <a href={MAIL_HREF}>{SITE.email}</a>

export default function Page() {
  return (
    <LegalShell
      kind="Account deletion"
      headline="Delete your account and data"
      intro={`How to delete your account and data from ${APP}, an Android app by ${SITE.legalName} ("Dev Logs" on Google Play).`}
      lastUpdated="January 2, 2027"
      badge={APP}
      toc={TOC}
    >
      <LegalSection id="in-app" number={1} title="Delete your account in the app">
        <Clauses
          section={1}
          items={[
            "Open Family Locator and go to Settings.",
            "Under Account, tap Delete account.",
            "Enter your password if the app asks for it.",
            <>
              Tick &quot;I understand this can&apos;t be undone&quot;, then tap{" "}
              <strong>Delete my account</strong>.
            </>,
          ]}
        />
        <p>Your account is deleted straight away. This is permanent.</p>
        <Callout title="Uninstalling is not enough">
          Removing the app from your phone does not delete your account or your last saved location.
        </Callout>
      </LegalSection>

      <LegalSection id="without-app" number={2} title="Delete your account without the app">
        <Clauses
          section={2}
          items={[
            <>
              <strong>By email, for any account.</strong> Write to {email} from the email address on
              your account and ask us to delete it. We may ask you to confirm that the account is
              yours. We complete confirmed requests within 30 days.
            </>,
            <>
              <strong>Online, if you have a password.</strong> Use the{" "}
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
                deletion form
              </a>{" "}
              to delete your account immediately. The form may show the app&apos;s earlier name,
              FamilySafe.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="some-data" number={3} title="Delete some data and keep your account">
        <Bullets
          items={[
            <>
              <strong>Your saved location:</strong> in Settings, switch off &quot;Share my
              location&quot; while you are online. It is deleted from our server straight away.
            </>,
            <>
              <strong>Your family membership:</strong> open Family, then Family options, then Leave
              family. This also deletes your saved location.
            </>,
            <>
              <strong>Your profile photo or other data:</strong> email {email} and tell us what you
              want deleted.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="what-is-deleted" number={4} title="What is deleted with your account">
        <Bullets
          items={[
            "Your name, email address, password hash and current profile photo.",
            "Your saved location.",
            "Your family memberships and roles. A family you own passes to another member, or is deleted if you are its only member.",
            "Your sign-in sessions and password-reset records.",
          ]}
        />
        <p>
          Two items may need a separate request: profile photos you replaced earlier, and the sign-in
          record Google Firebase creates if you used Continue with Google. Email {email} and we will
          delete them too. If you ask us to delete your account by email, we include them.
        </p>
      </LegalSection>

      <LegalSection id="what-is-kept" number={5} title="What is kept, and for how long">
        <Bullets
          items={[
            "Emails you send us, including deletion requests: up to 24 months.",
            "Server logs and backups: for the limited period set by our hosting provider, after which they are overwritten.",
          ]}
        />
        <p>
          Read the{" "}
          <a href="/privacy-policy/family-locator">Family Locator privacy policy</a> for more about
          how we handle your data.
        </p>
      </LegalSection>
    </LegalShell>
  )
}
