import type { Metadata } from "next"
import {
  Bullets,
  Callout,
  Clauses,
  InfoGrid,
  LegalSection,
  LegalShell,
  type TocItem,
} from "@/components/legal/legal-shell"
import { SITE } from "@/lib/site"

// This app has accounts and stores live location on our server, so the shared
// PrivacyContent ("no account", "never stored") would be untrue for it.
// The URL is hardcoded in the app (AppConstants.privacyPolicyUrl): do not rename.
const APP = "Family Locator: Tracker & GPS"
const DELETE_URL = "https://api.devlogs.pro/apps/familyLocator/account_deletion.php"

export const metadata: Metadata = {
  title: `Privacy Policy · ${APP}`,
  description: `How the ${APP} app by DevLogs collects, uses, shares and deletes account and location data, including background location.`,
}

const TOC: TocItem[] = [
  { id: "introduction", label: "1. Introduction" },
  { id: "location", label: "2. Location data" },
  { id: "data-we-collect", label: "3. Information we collect" },
  { id: "permissions", label: "4. Permissions" },
  { id: "family-sees", label: "5. What your family sees" },
  { id: "how-we-use", label: "6. How we use information" },
  { id: "legal-bases", label: "7. Legal bases" },
  { id: "sharing", label: "8. Service providers" },
  { id: "ads", label: "9. Ads and analytics" },
  { id: "retention", label: "10. Data retention" },
  { id: "deletion", label: "11. Deleting your data" },
  { id: "security", label: "12. Security" },
  { id: "transfers", label: "13. International transfers" },
  { id: "your-rights", label: "14. Your rights" },
  { id: "children", label: "15. Children" },
  { id: "changes", label: "16. Changes" },
  { id: "contact", label: "17. Contact" },
]

const email = <a href={SITE.emailHref}>{SITE.email}</a>
const googlePrivacy = (
  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
    Google Privacy Policy
  </a>
)

export default function Page() {
  return (
    <LegalShell
      kind="Privacy Policy"
      headline={APP}
      intro={`How the ${APP} app collects, uses, shares and protects your account and location data, and the control you have over it.`}
      lastUpdated="January 2, 2027"
      badge="Google Play"
      toc={TOC}
    >
      <LegalSection id="introduction" number={1} title="Introduction">
        <Clauses
          section={1}
          items={[
            <>
              This Privacy Policy explains how <strong>{SITE.legalName}</strong>{" "}
              (&quot;DevLogs&quot;, &quot;we&quot;, &quot;us&quot;) handles personal data when
              you use the <strong>{APP}</strong> app (the &quot;App&quot;), published on Google
              Play under the developer name &quot;Dev Logs&quot;. We are the data controller for
              that data.
            </>,
            <>
              In this Policy, a &quot;family&quot; is a private group created in the App. People
              join it with an invitation code or QR code.
            </>,
            <>
              This Policy is specific to the App. Where it differs from our general privacy
              policy, this one applies.
            </>,
          ]}
        />
        <Callout title="The short version">
          The App needs an account. It shares your live location with your family only after you
          turn sharing on, and it keeps doing so in the background, even when the App is closed,
          until you turn it off. We store only your latest position, not a history. There are no
          ads and no analytics in the App, and we do not sell your data.
        </Callout>
      </LegalSection>

      <LegalSection id="location" number={2} title="Location data, including in the background">
        <Callout title="Background location">
          {APP} collects precise location data to show you on the map and share your live location
          with the members of your family, even when the App is closed or not in use. This happens
          only while location sharing is on.
        </Callout>
        <Clauses
          section={2}
          items={[
            <>
              <strong>It is off until you turn it on.</strong> Sharing is off when you create or
              join a family. It turns on when you switch on &quot;Share my location&quot;, or when
              you allow location access on the App&apos;s location screen while you are in a family.
              No other member, including the family owner, can turn it on for you.
            </>,
            <>
              <strong>What is sent.</strong> While sharing is on, the App sends your latitude,
              longitude and location accuracy to our server about every 15 seconds and when you
              move. Our server records the time of each update.
            </>,
            <>
              <strong>When it runs.</strong> On Android, sharing runs as a foreground service. It
              continues when you close the App and starts again after you restart your phone or
              update the App. Android shows an ongoing &quot;Sharing your location&quot;
              notification while it runs, provided you allow notifications for the App.
            </>,
            <>
              <strong>Only the latest position is kept.</strong> Each update replaces the one
              before it. We do not build a location history.
            </>,
            <>
              <strong>Turning it off.</strong> Switch off &quot;Share my location&quot; in the
              App&apos;s Settings. Uploads stop and your saved position is deleted from our server.
              Leaving the family, being removed from it, or deleting your account also deletes it.
            </>,
            <>
              <strong>Other ways of stopping.</strong> If you only revoke the location permission,
              switch off your phone&apos;s location, lose your connection, log out while offline or
              uninstall the App, new updates stop but your last saved position can stay visible to
              your family. To remove it, turn sharing off in the App while you are online, or
              delete your account.
            </>,
            "We never use location data for advertising, and we never sell it.",
          ]}
        />
      </LegalSection>

      <LegalSection id="data-we-collect" number={3} title="Information we collect">
        <InfoGrid
          items={[
            {
              title: "3.1 Account details",
              body: "Your name, email address and password if you sign up by email. We store the password only as a secure hash, never as readable text.",
            },
            {
              title: "3.2 Google sign-in",
              body: "If you continue with Google, we receive your name, email address, profile picture link and a user ID. We never see your Google password.",
            },
            {
              title: "3.3 Profile photo",
              body: "Optional. If you choose a photo for your profile, it is uploaded to our server and shown to your family.",
            },
            {
              title: "3.4 Family details",
              body: "The family name, its invitation code, its members, who owns it, each member's role (such as Mother, Son or Friend) and whether each member is sharing.",
            },
            {
              title: "3.5 Precise location",
              body: "Your latest latitude, longitude, accuracy and update time, only while sharing is on. See Section 2.",
            },
            {
              title: "3.6 Sign-in and server records",
              body: "Session records (a hashed token and its dates), hashed password-reset codes, and standard web server logs, which can include your IP address and the time of a request.",
            },
            {
              title: "3.7 Support messages",
              body: "Your email address and whatever you write if you contact us.",
            },
            {
              title: "3.8 Kept on your phone",
              body: "Your language, your sign-in session and your sharing setting. The session and sharing setting are kept in encrypted storage.",
            },
          ]}
        />
        <p>
          We do not collect your contacts, call logs, text messages, microphone audio, browsing
          history or payment details.
        </p>
      </LegalSection>

      <LegalSection id="permissions" number={4} title="Android permissions and why we ask">
        <Bullets
          items={[
            <>
              <strong>Location (precise and approximate)</strong>, to read your position for the
              family map.
            </>,
            <>
              <strong>Location all the time (background location)</strong>, so your family can
              still see you when the App is closed. The App explains this before asking. Without
              it, sharing and the map are not available.
            </>,
            <>
              <strong>Foreground service (location)</strong> and <strong>run at startup</strong>,
              to keep sharing running, and to resume it after a restart if you had it on.
            </>,
            <>
              <strong>Notifications</strong>, to show that your location is being shared. We do not
              send push messages.
            </>,
            <>
              <strong>Camera</strong>, only to scan a family&apos;s QR code. Scanning happens on
              your phone, and camera images are not saved or sent to us. You can type the code
              instead.
            </>,
            <>
              <strong>Internet and network access</strong>, to sign you in, load the map and sync
              your family.
            </>,
          ]}
        />
        <p>
          When you pick a profile photo or a picture of a QR code, the App opens only the image you
          choose. QR pictures are read on your phone and are not uploaded. You can change any
          permission in Android settings.
        </p>
      </LegalSection>

      <LegalSection id="family-sees" number={5} title="What your family sees">
        <Clauses
          section={5}
          items={[
            "Every member of your family can see your name, profile photo, role and whether you are sharing. They cannot see your email address in the App.",
            "While sharing is on, every member can also see your position on the map, your coordinates, their accuracy, when they were last updated and how far away you are. They can open directions to you.",
            <>
              <strong>Anyone with the invitation code or QR code can join</strong> without further
              approval, and can then see members who are sharing. Any member can pass the code on.
              Share it only with people you trust, and check your member list.
            </>,
            "The family owner can remove members. A removed person who still has the code can join again.",
            "We cannot control what members do with information they have seen, such as taking a screenshot.",
          ]}
        />
      </LegalSection>

      <LegalSection id="how-we-use" number={6} title="How we use information">
        <Bullets
          items={[
            "To create your account, sign you in and reset your password.",
            "To run families, and show members who are sharing on the map.",
            "To keep the App and our server secure and working, and to prevent misuse.",
            "To answer your support and privacy requests.",
            "To meet our legal obligations.",
          ]}
        />
        <p>
          We do not use your data for advertising, for profiling, or for automated decisions that
          have legal or similarly significant effects.
        </p>
      </LegalSection>

      <LegalSection id="legal-bases" number={7} title="Legal bases for processing">
        <p>Where the GDPR or UK GDPR applies, we rely on:</p>
        <Clauses
          section={7}
          items={[
            <>
              <strong>Consent</strong>, for collecting and sharing your location and for camera
              access. You can withdraw it at any time by turning sharing off or revoking the
              permission.
            </>,
            <>
              <strong>Performance of a contract</strong>, for your account, profile and family
              membership.
            </>,
            <>
              <strong>Legitimate interests</strong>, for security, preventing misuse and fixing
              problems.
            </>,
            <>
              <strong>Legal obligation</strong>, where the law requires us to keep or disclose data.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="sharing" number={8} title="Service providers and other disclosures">
        <p>
          Apart from your family, data goes only to the providers that make the App work:
        </p>
        <InfoGrid
          items={[
            {
              title: "Hostinger",
              body: "Hosts our server and database, where account, family, photo and location data is stored.",
            },
            {
              title: "Google Sign-In and Firebase Authentication",
              body: "Verify your identity if you continue with Google. Email and password accounts are not sent to Firebase Authentication.",
            },
            {
              title: "Google Maps",
              body: "Draws the map, and receives your IP address, device data and the map area viewed. If you tap Get directions, the chosen member's coordinates are passed to Google Maps.",
            },
            {
              title: "Firebase Cloud Messaging",
              body: "Included to show Android's notification request. It may create an app installation identifier with Google. We do not use it to send messages.",
            },
            {
              title: "Google ML Kit",
              body: "Reads QR codes on your phone. Google may receive device and performance data about the scanner, but not the images.",
            },
            {
              title: "Google's processing",
              body: <>Covered by the {googlePrivacy}.</>,
            },
          ]}
        />
        <Clauses
          section={8}
          items={[
            <>
              <strong>We do not sell your personal data</strong>, and we do not share it for
              cross-context behavioral advertising.
            </>,
            "We may disclose data where the law requires it, or where necessary to protect someone's rights, property or safety.",
            "If the App or our company is sold or merged, data may pass to the new owner, and this Policy will continue to apply to it.",
            "When you share an invitation through another app, that app handles it under its own policy.",
          ]}
        />
      </LegalSection>

      <LegalSection id="ads" number={9} title="Ads, analytics and purchases">
        <p>
          The App shows no ads, contains no advertising or analytics tools and offers no in-app
          purchases. If that changes, we will update this Policy and the App&apos;s Data safety
          section on Google Play first.
        </p>
      </LegalSection>

      <LegalSection id="retention" number={10} title="Data retention">
        <Bullets
          items={[
            <>
              <strong>Location:</strong> only the latest position, until you turn sharing off,
              leave or are removed from the family, or delete your account.
            </>,
            <>
              <strong>Account, profile and family membership:</strong> until you delete your
              account. A family is deleted when its last member leaves.
            </>,
            <>
              <strong>Sign-in sessions:</strong> expire after no more than 90 days. The session
              record is deleted with your account.
            </>,
            <>
              <strong>Password-reset codes:</strong> expire after 15 minutes. The hashed record is
              deleted when you request another code or delete your account.
            </>,
            <>
              <strong>Support emails:</strong> up to 24 months.
            </>,
            <>
              <strong>Server logs and backups:</strong> for the limited period set by our hosting
              provider, after which they are overwritten.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="deletion" number={11} title="Deleting your account and data">
        <Clauses
          section={11}
          items={[
            <>
              <strong>In the App:</strong> open Settings, then Delete account. This works for
              every account.
            </>,
            <>
              <strong>On the web:</strong> if you have a password, use our{" "}
              <a href={DELETE_URL} target="_blank" rel="noopener noreferrer">
                account deletion page
              </a>
              . You do not need the App installed.
            </>,
            <>
              <strong>By email:</strong> write to {email} from the address on your account. Use
              this if you signed up with Google and no longer have the App.
            </>,
            "Deletion permanently removes your profile, current profile photo, saved location, family memberships, sessions and reset codes from our database. A family you own passes to another member, or is deleted if you are its only member.",
            <>
              Two items may need a separate request: profile photos you replaced earlier, and the
              sign-in record Google Firebase creates when you continue with Google. Email {email}{" "}
              and we will delete them too.
            </>,
            "Uninstalling the App does not delete your account or your last saved position.",
          ]}
        />
      </LegalSection>

      <LegalSection id="security" number={12} title="Information security">
        <p>
          The App connects to our server over encrypted HTTPS. Passwords, session tokens and reset
          codes are stored only in hashed form, and the server checks that you belong to a family
          before returning its data. Profile photos are stored at long, random web addresses, and
          anyone who has the exact address can open the picture. No system is completely secure. If
          a breach affects your data, we will notify you and the authorities where the law requires.
        </p>
      </LegalSection>

      <LegalSection id="transfers" number={13} title="International data transfers">
        <p>
          We are based in Pakistan, and our providers may process data in the United States and
          other countries whose laws differ from yours. Where the GDPR or UK GDPR requires it, we
          rely on appropriate safeguards, such as the Standard Contractual Clauses offered by those
          providers.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" number={14} title="Your rights">
        <Clauses
          section={14}
          items={[
            <>
              <strong>EEA and UK.</strong> You can ask to access, correct, erase, restrict or
              receive a copy of your data, object to its use, and withdraw consent. You can also
              complain to your local data protection authority.
            </>,
            <>
              <strong>California and other US states.</strong> You can ask to know, correct and
              delete your personal information. Precise location is sensitive personal information.
              We use it only to provide the sharing you turn on. We do not sell or share personal
              information, and we will not treat you differently for using your rights.
            </>,
            <>
              <strong>Other regions.</strong> We honor comparable rights under your local law, such
              as those in Brazil, Canada and Australia.
            </>,
            <>
              You can change your name, photo and role in the App. For anything else, email {email}.
              We may need to verify your identity, and we reply within the time the law allows.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="children" number={15} title="Children's privacy">
        <Clauses
          section={15}
          items={[
            "The App is for a general audience and is not directed to children under 13. You must be at least 13, or older where your country sets a higher age for consenting to online services, to have an account.",
            "Anyone under 18 should use the App only with the permission of a parent or guardian, who should explain that the family can see their location.",
            <>
              We do not knowingly collect data from children below the minimum age. If you believe a
              child has an account, email {email} and we will delete it promptly.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="changes" number={16} title="Changes to this policy">
        <p>
          We may update this Policy as the App or the law changes. The latest version will always be
          here with a new date. If we make a material change to how we use location data, we will
          tell you in the App and ask for consent where the law requires it.
        </p>
      </LegalSection>

      <LegalSection id="contact" number={17} title="Contact us">
        <InfoGrid
          items={[
            { title: "Data controller", body: SITE.legalName },
            { title: "Email", body: email },
            { title: "Phone", body: <a href={SITE.phoneHref}>{SITE.phone}</a> },
            { title: "Address", body: SITE.address },
          ]}
        />
      </LegalSection>
    </LegalShell>
  )
}
