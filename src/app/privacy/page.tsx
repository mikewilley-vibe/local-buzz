import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCT_NAME, SUPPORT_EMAIL } from "@/lib/brand";

const LAST_UPDATED = "December 27, 2026";

export const metadata: Metadata = {
  title: `Privacy Policy — ${PRODUCT_NAME}`,
  description: `How ${PRODUCT_NAME} collects, uses, and shares information, and how to request deletion.`,
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto grid max-w-2xl gap-8">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--amber-deep)]">
          {PRODUCT_NAME}
        </p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Last updated {LAST_UPDATED}
        </p>
      </header>

      <div className="grid gap-8 text-base leading-relaxed text-[var(--ink)]">
        <p>
          {PRODUCT_NAME} is a guide to happy hours, food specials, trivia,
          and events in Hampton Roads and Richmond, on the website and in the
          mobile app.
          This policy explains what we collect, how we use it, and how to ask
          us to delete it.
        </p>
        <p>
          You can browse listings without an account. The website and earlier
          mobile app versions may offer account and contribution features.
          The planned iPhone Version 1.0 is designed for browsing without
          registering or creating an anonymous account, with listing corrections
          sent by email. Existing accounts are not automatically deleted.
        </p>

        <section className="grid gap-3">
          <h2 className="font-display text-2xl text-[var(--ink)]">
            Information we collect
          </h2>
          <p>
            <strong className="font-medium">Account email.</strong> If you
            create or sign in to an account, we collect your email address.
            The website sends a sign-in link; earlier mobile app versions may
            send a one-time code. Email is optional for browsing.
          </p>
          <p>
            <strong className="font-medium">Display name.</strong> On the
            website, a contributor account can include a display name. We show
            it on your account page. We do not put it on public listings.
          </p>
          <p>
            <strong className="font-medium">Account identifier.</strong> When
            use account-based contribution features on the website or in
            earlier app versions, we may create or reuse an account ID
            to associate those actions with your account. Until you add
            an email, that account may be anonymous. A session and local
            account-related information may be stored on your device.
          </p>
          <p>
            <strong className="font-medium">Listings you submit.</strong> A
            submission can include the venue name, city, listing type, days,
            times, description, an optional source link, street address, and
            ZIP code. After review, venue details can appear on the public
            calendar. Your email is not shown with the listing.
          </p>
          <p>
            <strong className="font-medium">Reports and confirmations.</strong>{" "}
            If you tell us a listing is wrong, we store the reason, an
            optional note, and your account id. If you confirm a listing is
            still accurate, we store that confirmation and any contribution
            points connected to your account, where these contribution
            features are available.
          </p>
          <p>
            <strong className="font-medium">Support communications.</strong>{" "}
            When you email us, we receive your email address, message, and
            any attachments you choose to send. We use this information to
            respond, investigate issues, and review listing corrections.
            Please do not send passwords or verification codes.
          </p>
          <p>
            <strong className="font-medium">Location.</strong> The mobile app
            may request foreground location permission while you use the map.
            With permission, your device can use its location for map
            functionality. Platform mapping services also turn venue addresses
            into map pins. Background location and friend-alert features are
            not planned for iPhone Version 1.0. The website does not ask for
            device location. If you open directions, the venue address is sent
            to Apple Maps or Google Maps.
          </p>
          <p>
            <strong className="font-medium">Technical data.</strong> We do not
            add a separate analytics or advertising tool. Supabase, which
            stores accounts and listings, and Vercel, which hosts the website,
            may process basic technical data needed to run the service, such
            as IP address, device or browser type, and the time of a request.
            The mobile app is built with Expo. We do not use a separate Expo
            analytics product.
          </p>
        </section>

        <section className="grid gap-3">
          <h2 className="font-display text-2xl text-[var(--ink)]">
            How we use information
          </h2>
          <ul className="grid list-disc gap-2 pl-5">
            <li>Run {PRODUCT_NAME} and show listings</li>
            <li>Sign you in and keep your contributions with your account</li>
            <li>Review submissions, reports, and support messages</li>
            <li>Place venue pins on the map</li>
            <li>
              Keep the service secure and understand basic usage so we can
              improve it
            </li>
          </ul>
          <p>We do not sell personal information.</p>
        </section>

        <section className="grid gap-3">
          <h2 className="font-display text-2xl text-[var(--ink)]">
            Who we share information with
          </h2>
          <p>
            We share information with providers that help us run{" "}
            {PRODUCT_NAME}:
          </p>
          <ul className="grid list-disc gap-2 pl-5">
            <li>
              <strong className="font-medium">Supabase</strong> stores
              accounts, sessions, listings, reports, confirmations, and
              contribution points.
            </li>
            <li>
              <strong className="font-medium">Vercel</strong> hosts the
              website.
            </li>
            <li>
              <strong className="font-medium">Gmail</strong> handles email
              sent to our support inbox.
            </li>
            <li>
              <strong className="font-medium">Apple and Google</strong> when
              you download the app from the App Store or Google Play, when the
              phone’s map tools turn a venue address into a pin, or when you
              open directions in Apple Maps or Google Maps.
            </li>
          </ul>
          <p>
            We may also share information if the law requires it, or to protect{" "}
            {PRODUCT_NAME}, our users, or the public. We do not share personal
            information for advertising across other companies’ apps or
            websites.
          </p>
        </section>

        <section className="grid gap-3">
          <h2 className="font-display text-2xl text-[var(--ink)]">
            How long we keep information
          </h2>
          <p>
            We keep account information while your account is active and as
            long as we need it to operate {PRODUCT_NAME}. Venue listings that
            we approve may stay public because they describe a place.
          </p>
          <p>
            For account deletion or other privacy requests, contact{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-[var(--amber-deep)] underline underline-offset-4 outline-none ring-[var(--amber)] focus-visible:ring-2"
            >
              {SUPPORT_EMAIL}
            </a>. If your account has a linked email, use that address when
            possible. Otherwise, tell us that the account is unlinked.
            We may need to verify account ownership before processing your
            request. Do not send passwords or verification codes. We may
            retain limited information where needed for security or legal
            obligations. Signing out removes the session on that device;
            it does not delete the account.
          </p>
        </section>

        <section className="grid gap-3">
          <h2 className="font-display text-2xl text-[var(--ink)]">
            Children’s privacy
          </h2>
          <p>
            {PRODUCT_NAME} is not directed at children under 13, and we do not
            knowingly collect personal information from children under 13. If
            you believe a child has given us personal information, email us
            and we will delete it.
          </p>
        </section>

        <section className="grid gap-3">
          <h2 className="font-display text-2xl text-[var(--ink)]">Contact</h2>
          <p>
            Privacy questions go to{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-[var(--amber-deep)] underline underline-offset-4 outline-none ring-[var(--amber)] focus-visible:ring-2"
            >
              {SUPPORT_EMAIL}
            </a>
            . For help using {PRODUCT_NAME}, visit the{" "}
            <Link
              href="/support"
              className="text-[var(--amber-deep)] underline underline-offset-4 outline-none ring-[var(--amber)] focus-visible:ring-2"
            >
              support page
            </Link>
            .
          </p>
          <p>
            If this policy changes, we will update the date at the top of this
            page.
          </p>
        </section>
      </div>
    </article>
  );
}
