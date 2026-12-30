import LegalPage, { Mail, A } from '../components/LegalPage'
import { CONTACT_EMAIL, COMPANY_LEGAL, WAITLIST } from '../config'

const sections = [
  {
    heading: 'Who we are',
    blocks: [
      {
        p: (
          <>
            Vault is operated by {COMPANY_LEGAL}. If you have any questions about this policy or
            your data, contact us at <Mail to={CONTACT_EMAIL} />.
          </>
        ),
      },
    ],
  },
  {
    heading: 'Information Vault handles',
    blocks: [
      { sub: 'a. Audio clips and clip details' },
      {
        p: 'When you record a clip, or import one from the Files app, Voice Memos, a video, the iOS share sheet, or Shortcuts, Vault stores the resulting audio file and the details you give it (such as the clip’s name and whether you mark it as a favorite) on your device.',
      },
      {
        p: 'Audio you import from a video is extracted on your device using the system media picker. Vault only receives the specific item you select; it does not browse or access your broader photo or video library.',
      },
      { sub: 'b. iCloud storage and sync (CloudKit)' },
      {
        p: `Clips you create are uploaded to your own private iCloud database associated with your Apple Account, using Apple’s CloudKit. This is used to back up your clips and to enable sharing. Vault stores your clips only in your private iCloud database, never in a public database. (Vault does use its public iCloud database for two small things that contain no clips: invite records for shared vaults and our ban list. See sections l and “Content moderation and bans” below.) We (${COMPANY_LEGAL}) cannot see the contents of your private iCloud data; it is governed by Apple’s iCloud terms and your device’s iCloud settings.`,
      },
      { sub: 'c. Sharing clips (CKShare and iMessage)' },
      {
        p: 'When you send a clip through the Vault iMessage extension, Vault creates a read‑only share link to that clip in iCloud and sends it in your message. To let the recipient play the clip and to support safety features (blocking and reporting), the share includes:',
      },
      {
        list: [
          'the audio clip, its name, and its length;',
          'your display name, if you have set one in Settings; and',
          'your iCloud identity information, specifically a stable Apple user record identifier and the name associated with your Apple Account. If you have not set a display name, the name associated with your Apple Account is shown to the recipient as the sender’s name.',
        ],
      },
      {
        p: 'Recipients can play clips you send them. Received clips are cached temporarily on the recipient’s device (for up to 24 hours) so they load quickly, and are then re‑checked against iCloud.',
      },
      {
        p: 'You can share a clip outside Vault as a sound file. Vault can’t delete or block a file once it’s shared.',
      },
      { sub: 'd. Display name' },
      {
        p: 'If you set a display name in Settings, it is stored locally on your device (in Vault’s shared app storage) and is included in each clip you send, where it is shown to recipients as the sender’s name. If you leave it blank, recipients see the name associated with your Apple Account instead, as described above. You can change or clear your display name at any time.',
      },
      { sub: 'e. Age verification' },
      {
        p: 'When you first use Vault, we ask for your date of birth to confirm you are at least 13 years old. Your date of birth is used only to make this calculation and is not stored. Vault saves only a pass/fail result and the date the check occurred.',
      },
      { sub: 'f. App Lock (Face ID / Touch ID)' },
      {
        p: 'If you enable App Lock, Vault uses Face ID, Touch ID, or your device passcode to unlock the app and the Vault iMessage drawer in Messages. This authentication is handled entirely by iOS. Vault never receives or stores your biometric data.',
      },
      { sub: 'g. Blocking and hiding' },
      {
        list: [
          <><strong className="text-white/85">Blocking a sender:</strong> The sender’s Apple user record identifier is stored on your device and in your private iCloud database so your blocks stay in sync across your devices.</>,
          <><strong className="text-white/85">Hiding a clip:</strong> The hidden clip’s identifier (and name, for display) is stored only on your device.</>,
        ],
      },
      { sub: 'h. Reporting content' },
      {
        p: 'If you report a clip, a shared vault or a vault member, Vault sends a report to our report‑handling provider, Formspree, which emails it to CoastLab. We review every report within 24 hours. A report includes the clip’s name or the vault’s title (or, for a member, their display name), the clip’s identifier, the Apple user record identifier of the sender, vault owner or member and the original author’s identifier, a timestamp, the type of report (clip, shared-vault clip, vault or member), the reason you choose, the shared vault’s identifier for vault reports, and the description you write. This information is used solely to review reports and enforce our content and safety rules. (The reported audio itself is not transmitted with the report.)',
      },
      { sub: 'i. Microphone' },
      {
        p: 'Vault uses your device’s microphone only while you are actively recording a clip. Recordings are saved as described above.',
      },
      { sub: 'j. Diagnostic logs' },
      {
        p: 'Vault writes diagnostic messages to the device’s system log to help with troubleshooting. These stay on the device, are managed by iOS, and are not sent to us. They may include technical identifiers such as clip and iCloud record identifiers, but not the contents of your clips.',
      },
      { sub: 'k. Analytics' },
      {
        p: 'Vault includes an analytics framework, but it is turned off by default and currently collects nothing — no usage events are recorded, stored, or transmitted. If we ever enable analytics, we will update this Privacy Policy and the App Store privacy disclosures before doing so.',
      },
      { sub: 'l. Shared Vaults' },
      {
        p: 'Vault lets you create and join shared vaults: group collections of clips shared with other people through an iCloud share link you send in iMessage or copy and share. When you create a shared vault, it is stored in your private iCloud database and shared with the members who join. Please note:',
      },
      {
        list: [
          <><strong className="text-white/85">Read‑write membership:</strong> shared‑vault content is read‑write between members. Any member can add clips, and any member can delete any clip in that vault, rename the vault, or change its cover image.</>,
          <><strong className="text-white/85">Visible display names:</strong> members of a shared vault can see each other’s display names (or, if no display name is set, the name associated with your Apple Account), the picture color you choose (or a default color) and the emoji you choose.</>,
          <><strong className="text-white/85">Sending and saving vault clips:</strong> any member can send or save a clip from a shared vault. This makes a copy in their own Vault, shown as sent by them and originally by its author, and people who receive it can see the author’s name and account identifier. Deleting the vault clip doesn’t remove copies.</>,
          <><strong className="text-white/85">Offline caching beyond 24 hours:</strong> unlike single clips you receive in a chat, clips in shared vaults are cached on your device beyond 24 hours so the vault stays available offline. This cached copy is removed when you leave or delete the vault, clear Vault’s data, or remove the app.</>,
          <><strong className="text-white/85">Invite links:</strong> anyone with an invite link can see the vault’s name, cover and number of members. They can join until it’s full or the owner resets the link. When you invite people to a shared vault, Vault stores a small invite record in Vault’s public iCloud database. It contains a random code, the one‑time links used to join, the date it was made, and Apple’s identifier for the vault’s owner. It contains no clips, titles or names. When you reset the link, remove someone or delete the vault, the record is emptied and kept, so that an old link can never be reused. Our ban list (identifiers of banned clips or senders) is also kept in the public database.</>,
        ],
      },
      { sub: 'm. Purchases (Vault Plus)' },
      {
        p: `Vault Plus is a one‑time in‑app purchase. Purchases, restores, and refunds are processed entirely by Apple through the App Store. ${COMPANY_LEGAL} does not receive your payment details. Vault checks your purchase on your device using Apple’s StoreKit and stores only whether Vault Plus is unlocked, in Vault’s shared app storage on your device. No purchase or receipt information is sent to us or to any other third party.`,
      },
    ],
  },
  {
    heading: 'How we use information',
    blocks: [
      { p: 'We use the information above to:' },
      {
        list: [
          'provide core features — recording, importing, organizing, storing, syncing, and sharing clips;',
          'deliver shared clips to recipients and show who sent a clip;',
          'provide safety tools, including age gating, blocking, hiding, and reporting;',
          'protect Vault and its users by reviewing reports and enforcing a ban list for abusive content or senders; and',
          'diagnose and fix problems.',
        ],
      },
    ],
  },
  {
    heading: 'How information is shared',
    blocks: [
      {
        p: 'We do not sell your personal information and do not use it for advertising. Information is shared only in these limited ways:',
      },
      {
        list: [
          <><strong className="text-white/85">Apple (iCloud / CloudKit / iMessage):</strong> to store, sync, and share your clips and to deliver messages. This data is handled under Apple’s privacy policy.</>,
          <><strong className="text-white/85">Apple (App Store):</strong> processes Vault Plus purchases, restores, and refunds under Apple’s terms and privacy policy. We do not receive your payment details.</>,
          <><strong className="text-white/85">People you share clips with:</strong> recipients receive the clips you send, along with your display name or Apple Account name as described above.</>,
          <><strong className="text-white/85">Members of your shared vaults:</strong> see the clips you add to a shared vault and your display name or Apple Account name, as described above.</>,
          <><strong className="text-white/85">Formspree:</strong> receives the abuse reports you submit and emails them to us, so we can review them.</>,
          <><strong className="text-white/85">Google:</strong> stores the Vault waitlist (emails people enter on our website) in a private Google Sheet and sends the waitlist confirmation email. See “Vault waitlist (website)” below.</>,
          <><strong className="text-white/85">Legal and safety:</strong> we may disclose information if required by law or to protect the rights, safety, or property of Vault, our users, or the public.</>,
        ],
      },
    ],
  },
  {
    heading: 'Content moderation and bans',
    blocks: [
      {
        p: 'To keep Vault safe, we maintain a ban list. When a clip is opened, Vault checks whether the sender or the specific clip has been banned for abuse, and blocks playback if so. This check uses non‑content identifiers (a sender identifier and/or a clip identifier). The ban list is kept in Vault’s public iCloud database.',
      },
      {
        p: 'Vault has zero tolerance for objectionable content or abusive users. Reports are emailed to CoastLab and reviewed within 24 hours. When a report is valid, we remove the content by adding it to the ban list and, where needed, remove the user’s access by banning the sender.',
      },
    ],
  },
  {
    heading: 'Data retention',
    blocks: [
      {
        list: [
          <><strong className="text-white/85">Clips on your device and in your private iCloud:</strong> kept until you delete them or remove the app. Deleting a clip removes it from your device and requests deletion of the corresponding iCloud record.</>,
          <><strong className="text-white/85">Shared clips:</strong> when you delete a clip, recipients lose access as their cached copy expires (within about 24 hours).</>,
          <><strong className="text-white/85">Shared vaults:</strong> using “Delete All Data” deletes the shared vaults you own for everyone, and leaves the vaults you joined (your membership and the clips you added by copy are removed from your side) while they remain for the other members. Leaving a vault you own hides it from your own list but keeps it for everyone else; only “Delete Vault” removes it for everyone.</>,
          <><strong className="text-white/85">What Delete All Data keeps:</strong> Delete All Data doesn’t remove your block list, your display name, or emptied invite records, which hold no content.</>,
          <><strong className="text-white/85">Reports:</strong> retained by us and Formspree as needed to review abuse and keep records of enforcement.</>,
          <><strong className="text-white/85">Age‑check result and preferences:</strong> kept on your device until you remove the app.</>,
        ],
      },
    ],
  },
  {
    heading: 'Your choices and rights',
    blocks: [
      {
        list: [
          <><strong className="text-white/85">Delete clips:</strong> delete any clip at any time within the app.</>,
          <><strong className="text-white/85">Clear your data:</strong> Settings includes options to delete your clips and clear Vault’s local data.</>,
          <><strong className="text-white/85">Manage iCloud:</strong> control Vault’s iCloud usage from your device’s iCloud settings; signing out of iCloud stops syncing.</>,
          <><strong className="text-white/85">Permissions:</strong> you can change microphone and Face ID permissions in the iOS Settings app at any time.</>,
          <><strong className="text-white/85">Blocking and reporting:</strong> block senders, hide clips, and report abusive content from within the app.</>,
        ],
      },
      {
        p: (
          <>
            Depending on where you live, you may have additional rights to access, correct, or
            delete personal information, or to object to certain processing. To make a request,
            contact us at <Mail to={CONTACT_EMAIL} />. Note that clip contents stored in your
            private iCloud are under your control and under Apple’s terms.
          </>
        ),
      },
    ],
  },
  {
    heading: 'Children’s privacy',
    blocks: [
      {
        p: (
          <>
            Vault is not intended for children under 13, and we ask for your date of birth to
            enforce this. We do not knowingly collect personal information from children under 13.
            If you believe a child under 13 has used Vault, contact us at{' '}
            <Mail to={CONTACT_EMAIL} /> and we will take appropriate action.
          </>
        ),
      },
    ],
  },
  {
    id: 'waitlist',
    heading: 'Vault waitlist (website)',
    blocks: [
      {
        p: 'If you join the Vault waitlist at coastlab.dev/vault/waitlist, we collect the email address you enter, your confirmation that you are 13 or older, the date you signed up, and which link brought you to the page (for example, a TikTok ad or our TikTok profile). We do not collect your name, phone number, or anything from the Vault app through the waitlist.',
      },
      {
        p: `We use this information only to email you about Vault: one confirmation email right after you sign up (sent from our Google account, with no tracking), and later news such as when Vault launches on the App Store. We do not sell it or share it with advertisers. The list is stored in a private Google Sheet, so ${WAITLIST.providerName} stores it for us as our service provider.`,
      },
      {
        p: (
          <>
            Every email we send includes a way to unsubscribe. You can also ask us to remove your
            email at any time by contacting <Mail to={CONTACT_EMAIL} />. We delete the waitlist
            once we no longer need it to tell people about Vault&rsquo;s launch and major updates.
            The waitlist is not intended for anyone under 13, and we delete any sign-up we learn
            came from a child under 13.
          </>
        ),
      },
      {
        p: 'The rest of coastlab.dev has no accounts, cookies, or analytics. The site is hosted on GitHub Pages, and pages load fonts from Google Fonts, so your browser sends your IP address to GitHub and Google when you visit.',
      },
    ],
  },
  {
    heading: 'Security',
    blocks: [
      {
        p: 'Clips are stored within your device’s app sandbox and your private iCloud database, protected by your device and Apple Account security. App Lock adds optional Face ID/Touch ID protection to the app and the Vault iMessage drawer. No method of storage or transmission is completely secure, but we work to protect your information using reasonable safeguards.',
      },
    ],
  },
  {
    heading: 'International users',
    blocks: [
      {
        p: 'Vault relies on Apple’s iCloud infrastructure and the Formspree service, which may process and store information in countries other than your own. By using Vault, you understand that your information may be processed in those locations in accordance with this policy.',
      },
    ],
  },
  {
    heading: 'Changes to this policy',
    blocks: [
      {
        p: 'We may update this Privacy Policy from time to time. When we do, we will revise the “Last updated” date above and, where appropriate, provide additional notice. Significant changes — such as enabling analytics — will be reflected here and in our App Store disclosures before they take effect.',
      },
    ],
  },
  {
    heading: 'Contact us',
    blocks: [
      { p: 'If you have questions or requests regarding this Privacy Policy or your information, contact us at:' },
      {
        p: (
          <>
            {COMPANY_LEGAL}
            <br />
            Email: <Mail to={CONTACT_EMAIL} />
            <br />
            Help Center: <A href="/support">coastlab.dev/support</A>
          </>
        ),
      },
    ],
  },
]

export default function Privacy() {
  return (
    <LegalPage
      title="Vault — Privacy Policy"
      effective="December 4, 2026"
      updated="December 6, 2026"
      intro={[
        `Vault (“Vault,” “we,” “us,” or “our”) is a voice‑clip app developed by ${COMPANY_LEGAL} that lets you record, import, organize, and share short audio clips, including through an iMessage extension. This Privacy Policy explains what information Vault handles, how it is used, and the choices you have.`,
        'We designed Vault to keep your data on your own device and in your own private iCloud account wherever possible. Vault does not have its own user accounts, does not sell your data, and does not use your data for advertising.',
        'This policy also covers our website, coastlab.dev, including the Vault waitlist.',
      ]}
      sections={sections}
      footer={<>See also the <A href="/terms">Vault Terms of Service</A>.</>}
    />
  )
}
