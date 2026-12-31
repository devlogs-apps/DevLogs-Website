import type { Metadata } from "next"
import { PrivacyAppPage } from "@/components/legal/legal-pages"

const APP = "Jujutsu JJK Anime Wallpaper HD"

export const metadata: Metadata = {
  title: `Privacy Policy · ${APP}`,
  description: `Privacy Policy for the ${APP} app by DevLogs. GDPR, CCPA, COPPA and Google Play compliant.`,
}

export default function Page() {
  return (
    <PrivacyAppPage
      appName={APP}
      disclaimer={
        <p>
          <strong>{APP}</strong> is an unofficial, fan-made app. It is not affiliated with,
          endorsed by or officially connected with Gege Akutami, Shueisha, MAPPA or any other
          rights holder of Jujutsu Kaisen. Related names, characters and trademarks belong to
          their respective owners.
        </p>
      }
    />
  )
}
