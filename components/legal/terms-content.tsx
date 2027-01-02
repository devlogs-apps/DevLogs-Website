import { Bullets, Callout, Clauses, InfoGrid, LegalSection, type TocItem } from "./legal-shell"
import { SITE } from "@/lib/site"

export const TERMS_TOC: TocItem[] = [
  { id: "agreement", label: "1. Agreement" },
  { id: "definitions", label: "2. Definitions" },
  { id: "eligibility", label: "3. Eligibility" },
  { id: "license", label: "4. Licence to use" },
  { id: "acceptable-use", label: "5. Acceptable use" },
  { id: "ads-purchases", label: "6. Ads and purchases" },
  { id: "intellectual-property", label: "7. Intellectual property" },
  { id: "third-parties", label: "8. Third-party services" },
  { id: "disclaimers", label: "9. Disclaimers" },
  { id: "liability", label: "10. Liability" },
  { id: "indemnification", label: "11. Indemnification" },
  { id: "termination", label: "12. Termination" },
  { id: "governing-law", label: "13. Governing law" },
  { id: "general", label: "14. General" },
  { id: "changes", label: "15. Changes" },
  { id: "trader", label: "16. Trader information" },
  { id: "consumer-rights", label: "17. Consumer rights" },
  { id: "contact", label: "18. Contact" },
]

export function TermsContent({
  appName,
  familyLocator,
}: {
  appName?: string
  familyLocator?: boolean
}) {
  const app = appName ? `the ${appName} app` : "our apps"
  const App = appName ? appName : "Our apps"

  return (
    <>
      <LegalSection id="agreement" number={1} title="Agreement to these terms">
        <Clauses
          section={1}
          items={[
            <>
              These Terms and Conditions (&quot;Terms&quot;) form a binding agreement
              between you and <strong>{SITE.legalName}</strong> (&quot;DevLogs&quot;,
              &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) governing your use of{" "}
              {app}.
            </>,
            "By downloading, installing or using the app, you agree to be bound by these Terms. If you do not agree, you must not download, install or use the app.",
            "These Terms incorporate our Privacy Policy by reference. Please read it to understand how we handle your personal data.",
          ]}
        />
        <Callout title="Plain language">
          {familyLocator
            ? "Use the App only with people who know about it and agree to share their location. Never use it to track someone secretly, and do not rely on it in an emergency."
            : "You can use our apps for personal, non-commercial enjoyment. Do not misuse them, and understand that free apps are supported by ads."}
        </Callout>
      </LegalSection>

      <LegalSection id="definitions" number={2} title="Definitions">
        <Bullets
          items={[
            <>
              <strong>&quot;App&quot;</strong> means {app}, including all software,
              content, updates and related documentation we make available.
            </>,
            <>
              <strong>&quot;Content&quot;</strong> means all text, graphics, wallpapers,
              artwork, audio, code and other materials provided in or through the App.
            </>,
            <>
              <strong>&quot;Store&quot;</strong> means Google Play, through which the App is
              distributed.
            </>,
            <>
              <strong>&quot;You&quot;</strong> means the individual or entity using the App.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="eligibility" number={3} title="Eligibility">
        <Clauses
          section={3}
          items={[
            "You must be at least the age of majority in your country of residence to accept these Terms.",
            "If you are a minor, you may use the App only with the consent and supervision of a parent or legal guardian who agrees to these Terms on your behalf.",
            "By using the App, you represent and warrant that you meet these requirements and that the information you provide to us is accurate.",
            ...(familyLocator
              ? [
                  "You must be at least 13, or older where your country sets a higher age for consenting to online services, to have an account.",
                  "You need an account to use the App. Keep your password and your family's invitation code safe, and tell us if you think someone else has used your account. Anyone with the invitation code can join your family.",
                ]
              : []),
          ]}
        />
      </LegalSection>

      <LegalSection id="license" number={4} title="Licence to use the app">
        <Clauses
          section={4}
          items={[
            "We grant you a personal, limited, non-exclusive, non-transferable, non-sublicensable and revocable licence to download and use the App on devices you own or control, for your own non-commercial use.",
            "This licence is subject to these Terms and to the rules of Google Play.",
            "We reserve all rights not expressly granted to you under these Terms.",
          ]}
        />
      </LegalSection>

      <LegalSection id="acceptable-use" number={5} title="Acceptable use">
        {familyLocator ? (
          <Callout title="Consent to location sharing">
            The App is for families and friends who agree to share their location with each
            other. Each person must know the App is on their phone and choose to turn sharing
            on. Tracking someone without their knowledge or consent can be a crime. A parent
            or guardian may set up the App with a child old enough to have an account, where
            the law allows, and should tell the child that their location is shared.
          </Callout>
        ) : null}
        <p>You agree that you will not:</p>
        <Clauses
          section={5}
          items={[
            "Copy, modify, decompile, reverse engineer or create derivative works from the App, except to the extent that the law expressly permits.",
            "Resell, rent, lease, sublicense or otherwise commercially exploit the App or its Content.",
            "Use the App to break the law or to infringe the rights of others.",
            "Interfere with, disrupt or attempt to gain unauthorized access to the App or its related systems or networks.",
            "Remove, obscure or alter any ownership, copyright or other legal notices.",
            ...(familyLocator
              ? [
                  "Use the App to stalk, harass, threaten, control or secretly monitor anyone, including a partner, employee or other adult.",
                  "Install the App or turn on sharing on another person's phone without their knowledge and consent, or hide the App or its notification from them.",
                  "Share another member's location, photo or details outside the family without their permission.",
                  "Impersonate anyone, or upload a name or photo that is unlawful, offensive or not yours to use.",
                ]
              : []),
          ]}
        />
      </LegalSection>

      <LegalSection id="ads-purchases" number={6} title="Ads, purchases and subscriptions">
        <Clauses
          section={6}
          items={
            familyLocator
              ? [
                  "The App is currently free, shows no ads and offers no in-app purchases or subscriptions.",
                  "If we add ads or paid features, we will update these Terms and our Privacy Policy first. Any purchase would be processed by Google Play under its terms.",
                  "Your mobile operator may charge you for the data the App uses.",
                ]
              : [
                  "Free versions of the App may display advertising provided by third parties. How advertising data is handled is explained in our Privacy Policy.",
                  "Some apps may offer optional in-app purchases or subscriptions, such as removing ads or unlocking content.",
                  "Purchases are processed by Google Play under its terms. Billing, cancellations and refunds are governed by the Store's policies, and we are not responsible for the Store's payment processing.",
                ]
          }
        />
      </LegalSection>

      <LegalSection id="intellectual-property" number={7} title="Intellectual property">
        <Clauses
          section={7}
          items={[
            <>
              {App} and all related Content, design, code, logos and trademarks are owned by
              DevLogs or its licensors and are protected by intellectual-property laws.
            </>,
            "These Terms do not transfer any ownership or intellectual-property rights to you.",
            familyLocator
              ? "You keep your rights in the name, photo and other details you add. You allow us to store them and show them to your family so that the App can work. This permission ends when you delete them or your account."
              : "Wallpapers, artwork and other assets are licensed for personal use within the App only and may not be redistributed.",
          ]}
        />
      </LegalSection>

      <LegalSection id="third-parties" number={8} title="Third-party services">
        <p>
          The App relies on third-party services such as{" "}
          {familyLocator
            ? "Google Play services, Google Maps, Google Sign-In and Firebase"
            : "Google Play services, Google AdMob and Firebase"}
          . Your use of those services is also subject to their own terms and
          privacy policies. We are not responsible for third-party services or for content
          they provide, and your dealings with them are solely between you and the relevant
          provider.
        </p>
      </LegalSection>

      <LegalSection id="disclaimers" number={9} title="Disclaimers of warranties">
        <p>
          To the maximum extent permitted by law, the App is provided on an &quot;as
          is&quot; and &quot;as available&quot; basis, without warranties of any kind,
          whether express, implied or statutory, including warranties of merchantability,
          fitness for a particular purpose, title and non-infringement. We do not warrant
          that the App will be uninterrupted, error free or free of harmful components,
          though we work to keep it reliable. Some jurisdictions do not allow the exclusion
          of certain warranties, so some of the above may not apply to you.
        </p>
        {familyLocator ? (
          <Callout title="Not for emergencies">
            The App is not an emergency or safety-monitoring service and does not contact the
            police, an ambulance or anyone else. Locations can be wrong, late or missing
            because of GPS, network, battery, permission or phone settings. Distances are
            straight-line estimates. Do not rely on the App to protect anyone&apos;s life or
            safety. In an emergency, call your local emergency number.
          </Callout>
        ) : null}
      </LegalSection>

      <LegalSection id="liability" number={10} title="Limitation of liability">
        <p>
          To the maximum extent permitted by law, DevLogs and its licensors will not be
          liable for any indirect, incidental, special, consequential or punitive damages,
          or for any loss of data, profits or goodwill, arising from or related to your use
          of or inability to use the App. To the extent liability cannot be excluded, our
          total aggregate liability is limited to the greater of the amount you paid us for
          the App in the twelve months before the claim, or USD 50. Nothing in these Terms
          limits liability that cannot be limited under applicable law, including your
          statutory consumer rights.
        </p>
      </LegalSection>

      <LegalSection id="indemnification" number={11} title="Indemnification">
        <p>
          You agree to indemnify and hold harmless DevLogs and its officers, employees and
          licensors from any claims, damages, liabilities, costs and expenses (including
          reasonable legal fees) arising out of your misuse of the App, your violation of
          these Terms, or your infringement of any third-party right, except to the extent
          such claims arise from our own breach or negligence.
        </p>
      </LegalSection>

      <LegalSection id="termination" number={12} title="Termination">
        <Clauses
          section={12}
          items={[
            familyLocator
              ? "You may stop using the App at any time. Uninstalling it does not delete your account. To do that, open Settings in the App and choose Delete account, or follow the deletion steps in our Privacy Policy."
              : "You may stop using the App at any time by uninstalling it.",
            ...(familyLocator
              ? [
                  "We may suspend or delete an account without notice if we reasonably believe it is being used to track someone without consent or to put anyone at risk.",
                ]
              : []),
            "We may suspend or terminate your access if you breach these Terms or if we discontinue an app, with notice where practicable.",
            "Sections that by their nature should survive termination, including intellectual property, disclaimers, limitation of liability, indemnification and governing law, continue to apply after termination.",
          ]}
        />
      </LegalSection>

      <LegalSection id="governing-law" number={13} title="Governing law and dispute resolution">
        <Clauses
          section={13}
          items={[
            "These Terms are governed by the laws of the Islamic Republic of Pakistan, without regard to its conflict-of-law rules.",
            "Subject to the clause below, the courts of Pakistan have exclusive jurisdiction over any dispute arising out of or relating to these Terms or the App.",
            "Nothing in this section deprives you of the protection of mandatory consumer-protection laws, or of the right to bring proceedings in the courts of your country of residence, where such laws so provide.",
            "Before commencing formal proceedings, you agree to contact us so that we can try to resolve the dispute informally.",
          ]}
        />
      </LegalSection>

      <LegalSection id="general" number={14} title="General provisions">
        <Clauses
          section={14}
          items={[
            "Entire agreement: these Terms and our Privacy Policy are the entire agreement between you and DevLogs regarding the App and replace any prior understanding.",
            "Severability: if any provision is found unenforceable, the remaining provisions remain in full effect and the unenforceable part is applied as closely as the law allows.",
            "No waiver: our failure to enforce any right or provision is not a waiver of that right or provision.",
            "Assignment: you may not assign these Terms without our prior written consent. We may assign them to a successor entity, such as in a merger, acquisition or transfer of an app.",
            "Force majeure: we are not liable for any failure or delay caused by events beyond our reasonable control.",
          ]}
        />
      </LegalSection>

      <LegalSection id="changes" number={15} title="Changes to these terms">
        <p>
          We may update these Terms as our apps or the law change. The latest version will
          always be posted here with a new effective date. Your continued use of {app} after
          an update means you accept the revised Terms.
        </p>
      </LegalSection>

      <LegalSection id="trader" number={16} title="Trader information">
        <Clauses
          section={16}
          items={[
            <>
              {SITE.legalName} acts as a <strong>trader</strong> for the purposes of
              European Economic Area (EEA) and United Kingdom (UK) consumer law in relation
              to {app}.
            </>,
            "We commit to only offer products and services through our apps that comply with applicable laws.",
            "Our trader contact details are listed in the Contact section below and are also shown on our Google Play listings.",
          ]}
        />
      </LegalSection>

      <LegalSection id="consumer-rights" number={17} title="Consumer rights (EEA and UK)">
        <Clauses
          section={17}
          items={[
            "If you are a consumer in the EEA or the UK, nothing in these Terms removes or limits the mandatory consumer rights you have under the law of your country of residence, including rights relating to digital content and digital services that are faulty or not as described.",
            "Where a clause in these Terms (including the disclaimers, limitation of liability and governing-law clauses) conflicts with those mandatory rights, the mandatory rights prevail.",
            "Purchases are made through Google Play. Withdrawal, cancellation and refund rights for purchases are handled under Google Play's terms and the law that applies to you.",
          ]}
        />
      </LegalSection>

      <LegalSection id="contact" number={18} title="Contact us">
        <p>
          Questions about these Terms can be sent to us using the details below.
        </p>
        <InfoGrid
          items={[
            { title: "Trader", body: SITE.legalName },
            { title: "Email", body: <a href={SITE.emailHref}>{SITE.email}</a> },
            { title: "Phone", body: <a href={SITE.phoneHref}>{SITE.phone}</a> },
            { title: "Address", body: SITE.address },
          ]}
        />
      </LegalSection>
    </>
  )
}
