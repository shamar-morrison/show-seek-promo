import { Callout, Card, Email, LegalTable } from "./components";
import type { LegalDoc } from "./types";

export const privacyPolicy: LegalDoc = {
  path: "/privacy",
  file: "privacy.html",
  label: "Privacy Policy",
  title: "Privacy Policy | ShowSeek",
  description:
    "How ShowSeek collects, uses, stores and shares your data: account details, lists, ratings and reminders, the services involved, and how to delete your account.",
  h1: "Privacy Policy",
  updated: "2026-12-26",
  intro: (
    <>
      <p>
        ShowSeek (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This
        Privacy Policy explains how we collect, use, store, and share information when you use our ShowSeek mobile
        application (&quot;App&quot;). Our website, show-seek.app, is covered in{" "}
        <a href="#website">a section of its own</a>.
      </p>
      <p>By using ShowSeek, you agree to the collection and use of information in accordance with this policy.</p>
    </>
  ),
  sections: [
    {
      id: "developer-information",
      heading: "Developer information",
      body: (
        <dl className="grid gap-x-6 gap-y-2 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-[auto_1fr] sm:p-6">
          <dt className="font-medium text-fg">App name</dt>
          <dd>ShowSeek</dd>
          <dt className="mt-2 font-medium text-fg sm:mt-0">Developer</dt>
          <dd>TheAvgCoder</dd>
          <dt className="mt-2 font-medium text-fg sm:mt-0">Contact email</dt>
          <dd>
            <Email />
          </dd>
        </dl>
      ),
    },
    {
      id: "information-we-collect",
      heading: "Information we collect",
      body: (
        <>
          <h3>1. Account information</h3>
          <p>When you create an account with ShowSeek, we collect:</p>
          <ul>
            <li>
              <strong>Email Address</strong>: used for account authentication and password recovery
            </li>
            <li>
              <strong>Authentication Credentials</strong>: securely managed through Firebase Authentication
            </li>
          </ul>
          <p>
            We also offer <strong>Guest Mode</strong>, which allows limited use of the app without creating an account.
            Guest users cannot save personal lists, ratings, or reminders.
          </p>

          <h3>2. User-generated content</h3>
          <p>When you use ShowSeek, we collect and store data you create:</p>
          <ul>
            <li>
              <strong>Personal Lists</strong>: watchlists, favorites, &quot;currently watching,&quot; &quot;already
              watched,&quot; &quot;dropped,&quot; and custom lists
            </li>
            <li>
              <strong>Ratings</strong>: your ratings for movies, TV shows, and individual episodes
            </li>
            <li>
              <strong>Episode Tracking</strong>: records of which TV episodes you have watched
            </li>
            <li>
              <strong>Reminders</strong>: preferences for release date notifications for movies and TV shows
            </li>
          </ul>

          <h3>3. Automatically collected information</h3>
          <ul>
            <li>
              <strong>Device Identifiers</strong>: for delivering push notifications (via Expo Push Notifications)
            </li>
            <li>
              <strong>App Usage Data</strong>: basic analytics to improve app performance and user experience
            </li>
          </ul>

          <h3>4. Third-party data</h3>
          <p>
            We retrieve movie and TV show information from <strong>The Movie Database (TMDB)</strong> API. This content
            data (titles, posters, release dates, cast information) is publicly available and is not personal data.
          </p>
        </>
      ),
    },
    {
      id: "how-we-use-your-information",
      heading: "How we use your information",
      body: (
        <>
          <p>We use the information we collect to:</p>
          <ol>
            <li>
              <strong>Provide Core App Features</strong>: enable you to track movies and TV shows, create and manage
              personal lists, rate content, and track episode progress
            </li>
            <li>
              <strong>Send Notifications</strong>: deliver release reminders you have opted into for upcoming movies and
              TV episodes
            </li>
            <li>
              <strong>Account Management</strong>: allow you to sign in, manage your account, and recover your password
            </li>
            <li>
              <strong>Improve the App</strong>: analyze aggregated usage patterns to enhance features and fix issues
            </li>
          </ol>
          <Callout title="We do not use your data for:">
            <ul>
              <li>Advertising or ad personalization</li>
              <li>Selling to third parties</li>
              <li>Profiling or behavioral tracking beyond basic app functionality</li>
            </ul>
          </Callout>
        </>
      ),
    },
    {
      id: "data-storage-and-security",
      heading: "Data storage and security",
      body: (
        <>
          <h3>Storage location</h3>
          <p>
            All user data is stored securely using <strong>Google Firebase</strong> services:
          </p>
          <ul>
            <li>
              <strong>Firebase Authentication</strong>: manages user accounts and authentication
            </li>
            <li>
              <strong>Cloud Firestore</strong>: stores lists, ratings, episode tracking, and reminders
            </li>
          </ul>
          <p>Data is stored on Google Cloud infrastructure located in the United States.</p>

          <h3>Security measures</h3>
          <ul>
            <li>
              <strong>Encryption in Transit</strong>: all data is transmitted using HTTPS/TLS encryption
            </li>
            <li>
              <strong>Firebase Security Rules</strong>: database access is restricted to authenticated users accessing
              only their own data
            </li>
            <li>
              <strong>Secure Authentication</strong>: passwords are handled securely through Firebase Authentication (we
              never see or store your actual password)
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "data-sharing",
      heading: "Data sharing",
      body: (
        <>
          <h3>Third-party services</h3>
          <p>We share data with the following service providers to operate the App:</p>
          <LegalTable
            head={["Service", "Purpose", "Data shared"]}
            rows={[
              ["Firebase Authentication", "User login and account management", "Email, authentication tokens"],
              ["Cloud Firestore", "Data storage", "Lists, ratings, episode tracking, reminders"],
              ["Expo Notifications", "Push notifications", "Device push token"],
              ["TMDB API", "Movie/TV data retrieval", "None (read-only API access)"],
            ]}
          />
          <Callout title="We do not:">
            <ul>
              <li>
                <strong>Sell</strong> your personal data to any third party
              </li>
              <li>Share data with advertising networks</li>
              <li>Provide data to data brokers</li>
              <li>Transfer data for purposes other than providing the App</li>
            </ul>
          </Callout>
          <p>
            <strong>Legal Disclosure:</strong> We may disclose your information if required by law or in response to
            valid legal requests from public authorities.
          </p>
        </>
      ),
    },
    {
      id: "website",
      heading: "This website",
      body: (
        <>
          <p>
            This section covers show-seek.app only. The rest of this policy is about the App. You don&apos;t need an
            account here, and we don&apos;t ask for your name, email address or any other contact details.
          </p>
          <h3>Google Analytics</h3>
          <p>We use Google Analytics to see how many people visit and what leads them to the App. It collects:</p>
          <ul>
            <li>The pages you view, and clicks on our Google Play and review links</li>
            <li>How you got here, for example from a link on TikTok or from another website</li>
            <li>Your type of device, browser, language and screen size, and your approximate location, such as the city</li>
          </ul>
          <p>
            Google processes this data for us. We have turned off Google&apos;s advertising features, and we don&apos;t
            connect website visits to App accounts. Learn{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              how Google uses this data
            </a>
            .
          </p>
          <h3>Cookies and similar storage</h3>
          <ul>
            <li>
              <strong>_ga</strong> and <strong>_ga_*</strong>: set by Google Analytics to tell visits apart, and kept
              for up to two years
            </li>
            <li>
              <strong>visit</strong>: remembers which of our links brought you here, until you close the tab
            </li>
          </ul>
          <h3>Where we don&apos;t measure</h3>
          <p>
            Visits from the European Union, the European Economic Area, the United Kingdom and Switzerland are not
            measured, and none of the storage above is used there. Our hosting provider, Cloudflare, tells the page which
            country a visit comes from.
          </p>
          <h3>The link to Google Play</h3>
          <p>
            When a visit is measured, our download links tell Google Play how it reached us, for example &quot;from
            TikTok&quot;. This helps us see which of our links lead to installs. It doesn&apos;t say who you are.
          </p>
          <h3>Your choice</h3>
          <p>
            To opt out, block cookies and scripts from Google Analytics in your browser, or install{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google&apos;s opt-out add-on
            </a>
            . The website works the same without them.
          </p>
        </>
      ),
    },
    {
      id: "data-retention-and-deletion",
      heading: "Data retention and deletion",
      body: (
        <>
          <h3>Retention period</h3>
          <p>
            We retain your data for as long as your account is active. User-generated content (lists, ratings, tracking
            data) is retained to provide you with continuous service.
          </p>

          <h3>Account deletion</h3>
          <p>You have the right to delete your account and all associated data at any time.</p>
          <Card title="To delete your account:">
            <ol>
              <li>Open the ShowSeek app</li>
              <li>
                Navigate to the <strong>Profile</strong> tab
              </li>
              <li>
                Tap <strong>Delete Account</strong>
              </li>
              <li>Confirm the deletion</li>
            </ol>
          </Card>
          <Callout title="Upon account deletion:">
            <ul>
              <li>Your authentication account will be permanently deleted</li>
              <li>
                All associated data (lists, ratings, episode tracking, reminders) will be permanently deleted from our
                servers
              </li>
              <li>
                This action is <strong>irreversible</strong>
              </li>
            </ul>
          </Callout>
          <p>
            If you are unable to access the app, you may request account deletion by emailing us at <Email /> with the
            email address associated with your account.
          </p>
        </>
      ),
    },
    {
      id: "your-rights",
      heading: "Your rights",
      body: (
        <>
          <p>Depending on your location, you may have the following rights:</p>
          <ul>
            <li>
              <strong>Access</strong>: request a copy of the personal data we hold about you
            </li>
            <li>
              <strong>Correction</strong>: request correction of inaccurate data
            </li>
            <li>
              <strong>Deletion</strong>: request deletion of your data (see{" "}
              <a href="#data-retention-and-deletion">Account deletion</a> above)
            </li>
            <li>
              <strong>Data Portability</strong>: request your data in a portable format
            </li>
            <li>
              <strong>Withdraw Consent</strong>: withdraw consent for data processing where applicable
            </li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at <Email />.
          </p>
          <Card title="For EU/EEA/UK users (GDPR)">
            <p>
              If you are located in the European Union, European Economic Area, or United Kingdom, you have additional
              rights under the General Data Protection Regulation (GDPR). Our legal basis for processing your data is:
            </p>
            <ul>
              <li>
                <strong>Consent</strong>: for optional features like notifications
              </li>
              <li>
                <strong>Contract Performance</strong>: to provide the service you signed up for
              </li>
              <li>
                <strong>Legitimate Interests</strong>: for basic analytics and app improvement
              </li>
            </ul>
          </Card>
          <Card title="For California users (CCPA)">
            <p>California residents have the right to:</p>
            <ul>
              <li>Know what personal information we collect</li>
              <li>Request deletion of personal information</li>
              <li>Opt-out of the sale of personal information (we do not sell personal information)</li>
            </ul>
          </Card>
        </>
      ),
    },
    {
      id: "childrens-privacy",
      heading: "Children's privacy",
      body: (
        <p>
          ShowSeek is <strong>not directed at children under the age of 13</strong>. We do not knowingly collect personal
          information from children under 13. If you are a parent or guardian and believe your child has provided us
          with personal information, please contact us at <Email />, and we will delete such information.
        </p>
      ),
    },
    {
      id: "permissions",
      heading: "Permissions",
      body: (
        <>
          <p>ShowSeek requests the following device permissions:</p>
          <LegalTable
            head={["Permission", "Purpose", "Required?"]}
            rows={[["Notifications", "To send release reminders for movies and TV shows", "Optional"]]}
          />
          <p>
            We do <strong>not</strong> request access to: Camera, Microphone, Location, Contacts, or Storage (beyond
            app-specific storage).
          </p>
        </>
      ),
    },
    {
      id: "changes-to-this-policy",
      heading: "Changes to this policy",
      body: (
        <>
          <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by:</p>
          <ul>
            <li>Posting the updated policy here with a new &quot;Last updated&quot; date</li>
            <li>Providing notice within the App for significant changes</li>
          </ul>
          <p>We encourage you to review this Privacy Policy periodically.</p>
        </>
      ),
    },
    {
      id: "contact-us",
      heading: "Contact us",
      body: (
        <p>
          If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please
          contact us at <Email />.
        </p>
      ),
    },
  ],
};
