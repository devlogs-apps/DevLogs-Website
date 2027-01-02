import type { ReactNode } from "react"
import { Callout, LegalShell, LEGAL_LAST_UPDATED, PRIVACY_LAST_UPDATED } from "./legal-shell"
import { PRIVACY_TOC, PrivacyContent } from "./privacy-content"
import { TERMS_TOC, TermsContent } from "./terms-content"

export function PrivacyAppPage({
  appName,
  disclaimer,
  childDirected,
  microphone,
  location,
  recording,
}: {
  appName: string
  /** App records audio and edits audio/video files on-device (voice changer): adds the disclosure. */
  recording?: boolean
  /** App reads device location (GPS/maps): adds the disclosure and fixes the "never collect" list. */
  location?: boolean
  /** App listens through the microphone (clap detection): adds the disclosure. */
  microphone?: boolean
  /** Optional notice shown above the policy, e.g. a fan-made / trademark disclaimer. */
  disclaimer?: ReactNode
  /** Kids/family app: COPPA + Google Play Families wording, no personalized ads. */
  childDirected?: boolean
}) {
  return (
    <LegalShell
      kind="Privacy Policy"
      headline={appName}
      intro={`How the ${appName} app collects, uses and protects your data, and the control you have over it.`}
      lastUpdated={PRIVACY_LAST_UPDATED}
      badge="Google Play"
      toc={PRIVACY_TOC}
    >
      {disclaimer ? <Callout title="Disclaimer">{disclaimer}</Callout> : null}
      <PrivacyContent appName={appName} childDirected={childDirected} microphone={microphone} location={location} recording={recording} />
    </LegalShell>
  )
}

export function TermsAppPage({
  appName,
  familyLocator,
  lastUpdated = LEGAL_LAST_UPDATED,
}: {
  appName: string
  /** Family location-sharing app: account, tracking-consent and no-emergency-use terms, no ads. */
  familyLocator?: boolean
  lastUpdated?: string
}) {
  return (
    <LegalShell
      kind="Terms & Conditions"
      headline={appName}
      intro={`The terms that apply when you download and use the ${appName} app.`}
      lastUpdated={lastUpdated}
      badge="Google Play"
      toc={TERMS_TOC}
    >
      <TermsContent appName={appName} familyLocator={familyLocator} />
    </LegalShell>
  )
}

export function TermsCommonPage() {
  return (
    <LegalShell
      kind="Terms & Conditions"
      headline={
        <>
          The terms behind our apps.
        </>
      }
      intro="The agreement between you and DevLogs when you use any of the apps we publish."
      lastUpdated={LEGAL_LAST_UPDATED}
      badge="Applies to all DevLogs apps"
      toc={TERMS_TOC}
    >
      <TermsContent />
    </LegalShell>
  )
}
