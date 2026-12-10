import { Link } from "react-router-dom";
import { Card, Email } from "./components";
import type { LegalDoc } from "./types";

export const termsOfService: LegalDoc = {
  path: "/terms",
  file: "terms.html",
  label: "Terms of Service",
  title: "Terms of Service | ShowSeek",
  description:
    "The terms for using the ShowSeek movie and TV tracker: accounts, acceptable use, TMDB content, your ratings and lists, disclaimers, and termination.",
  h1: "Terms of Service",
  updated: "2025-12-11",
  intro: (
    <p>
      <strong>Welcome to ShowSeek!</strong> By using our app, you agree to these terms. Please read them carefully.
    </p>
  ),
  sections: [
    {
      id: "acceptance-of-terms",
      heading: "1. Acceptance of terms",
      body: (
        <>
          <p>
            By downloading, installing, or using ShowSeek (&quot;the App&quot;), you agree to be bound by these Terms of
            Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use the App.
          </p>
          <p>
            These Terms constitute a legal agreement between you and ShowSeek (&quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;). We reserve the right to modify these Terms at any time, and such modifications will be
            effective immediately upon posting.
          </p>
        </>
      ),
    },
    {
      id: "description-of-service",
      heading: "2. Description of service",
      body: (
        <>
          <p>ShowSeek is a mobile application that allows users to:</p>
          <ul>
            <li>Discover and search for movies and TV shows</li>
            <li>Browse detailed information about films, television series, and cast members</li>
            <li>Create and manage personal watchlists and favorites</li>
            <li>Rate movies and TV shows</li>
            <li>Track watched episodes for TV series</li>
            <li>Receive notifications about upcoming movie releases</li>
            <li>Create custom lists to organize content</li>
          </ul>
          <p>
            Movie and TV show data is provided by The Movie Database (TMDB) API. ShowSeek is not affiliated with TMDB,
            and all content information is sourced from their database.
          </p>
        </>
      ),
    },
    {
      id: "user-accounts",
      heading: "3. User accounts",
      body: (
        <>
          <h3>3.1 Account creation</h3>
          <p>
            To access certain features of the App, you may need to create an account. You can sign up using your email
            address or continue as a guest with limited functionality.
          </p>
          <h3>3.2 Account security</h3>
          <p>You are responsible for:</p>
          <ul>
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use of your account</li>
          </ul>
          <h3>3.3 Guest access</h3>
          <p>
            Guest users may browse content but will have limited access to features such as ratings, watchlists, and
            personalized lists. To unlock full functionality, you must create an account.
          </p>
        </>
      ),
    },
    {
      id: "user-conduct",
      heading: "4. User conduct",
      body: (
        <>
          <p>
            When using ShowSeek, you agree <strong>not</strong> to:
          </p>
          <ul>
            <li>Use the App for any illegal or unauthorized purpose</li>
            <li>Attempt to gain unauthorized access to the App&apos;s systems or other users&apos; accounts</li>
            <li>Interfere with or disrupt the App&apos;s servers or networks</li>
            <li>Reverse engineer, decompile, or disassemble any part of the App</li>
            <li>Use automated systems or bots to access the App</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe upon the intellectual property rights of others</li>
          </ul>
        </>
      ),
    },
    {
      id: "content-and-intellectual-property",
      heading: "5. Content and intellectual property",
      body: (
        <>
          <h3>5.1 Third-party content</h3>
          <p>
            The App displays movie and TV show information, images, trailers, and other content sourced from The Movie
            Database (TMDB). This content is the property of their respective owners and is used in accordance with
            TMDB&apos;s terms of use.
          </p>
          <h3>5.2 App content</h3>
          <p>
            The ShowSeek App, including its design, code, features, and branding, is our intellectual property and is
            protected by copyright and other intellectual property laws.
          </p>
          <h3>5.3 User-generated content</h3>
          <p>
            Any ratings, lists, or other content you create within the App remains your property. However, by using the
            App, you grant us a non-exclusive license to store and display this content as necessary to provide the
            service.
          </p>
        </>
      ),
    },
    {
      id: "privacy-and-data",
      heading: "6. Privacy and data",
      body: (
        <>
          <p>
            Your privacy is important to us. Our collection and use of personal data is governed by our{" "}
            <Link to="/privacy">Privacy Policy</Link>. By using the App, you consent to:
          </p>
          <ul>
            <li>The collection and storage of your account information</li>
            <li>The storage of your watchlists, favorites, ratings, and episode tracking data</li>
            <li>The use of Firebase for authentication and data storage</li>
            <li>The receipt of push notifications (if enabled) for movie release reminders</li>
          </ul>
        </>
      ),
    },
    {
      id: "notifications",
      heading: "7. Notifications",
      body: (
        <p>
          ShowSeek may send push notifications to remind you about upcoming movie releases and other relevant updates.
          You can manage notification preferences through your device settings at any time.
        </p>
      ),
    },
    {
      id: "disclaimers",
      heading: "8. Disclaimers",
      body: (
        <>
          <h3>8.1 &quot;As is&quot; service</h3>
          <p>
            The App is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either
            express or implied, including but not limited to:
          </p>
          <ul>
            <li>Implied warranties of merchantability</li>
            <li>Fitness for a particular purpose</li>
            <li>Non-infringement</li>
          </ul>
          <h3>8.2 Content accuracy</h3>
          <p>
            We do not guarantee the accuracy, completeness, or timeliness of movie and TV show information displayed in
            the App. This information is sourced from third parties and may contain errors or become outdated.
          </p>
          <h3>8.3 Service availability</h3>
          <p>
            We do not guarantee uninterrupted or error-free operation of the App. Service may be temporarily unavailable
            due to maintenance, updates, or technical issues.
          </p>
        </>
      ),
    },
    {
      id: "limitation-of-liability",
      heading: "9. Limitation of liability",
      body: (
        <>
          <p>
            To the maximum extent permitted by law, ShowSeek and its affiliates, officers, employees, and agents shall
            not be liable for:
          </p>
          <ul>
            <li>Any indirect, incidental, special, consequential, or punitive damages</li>
            <li>Any loss of profits, data, or goodwill</li>
            <li>Any damages arising from your use or inability to use the App</li>
            <li>Any content or conduct of third parties on or through the App</li>
          </ul>
        </>
      ),
    },
    {
      id: "indemnification",
      heading: "10. Indemnification",
      body: (
        <>
          <p>
            You agree to indemnify, defend, and hold harmless ShowSeek and its affiliates from any claims, damages,
            losses, or expenses (including legal fees) arising from:
          </p>
          <ul>
            <li>Your use of the App</li>
            <li>Your violation of these Terms</li>
            <li>Your violation of any rights of another party</li>
          </ul>
        </>
      ),
    },
    {
      id: "termination",
      heading: "11. Termination",
      body: (
        <>
          <p>
            We reserve the right to suspend or terminate your access to the App at any time, without notice, for any
            reason, including violation of these Terms. You may also delete your account at any time through the App
            settings.
          </p>
          <p>
            Upon termination, your right to use the App will immediately cease, and your stored data may be deleted in
            accordance with our Privacy Policy.
          </p>
        </>
      ),
    },
    {
      id: "changes-to-terms",
      heading: "12. Changes to terms",
      body: (
        <p>
          We may update these Terms from time to time. When we do, we will revise the &quot;Last updated&quot; date at
          the top of this page. Continued use of the App after changes constitutes acceptance of the modified Terms.
        </p>
      ),
    },
    {
      id: "governing-law",
      heading: "13. Governing law",
      body: (
        <p>
          These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict
          of law principles. Any disputes arising from these Terms or your use of the App shall be resolved in the
          appropriate courts.
        </p>
      ),
    },
    {
      id: "severability",
      heading: "14. Severability",
      body: (
        <p>
          If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue
          in full force and effect.
        </p>
      ),
    },
    {
      id: "entire-agreement",
      heading: "15. Entire agreement",
      body: (
        <p>
          These Terms, together with our Privacy Policy, constitute the entire agreement between you and ShowSeek
          regarding your use of the App and supersede any prior agreements.
        </p>
      ),
    },
    {
      id: "contact-us",
      heading: "Contact us",
      body: (
        <Card>
          <p>
            If you have any questions about these Terms of Service, please contact us at <Email />.
          </p>
        </Card>
      ),
    },
  ],
};
