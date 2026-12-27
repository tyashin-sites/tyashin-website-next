import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import LegalDoc from '@/components/LegalDoc';

const base = pageMetadata({
  title: 'Privacy Policy',
  description:
    'What personal data Tyashin collects and why, who we share it with, how long we keep it, your rights in India, the EU, the UK and elsewhere, and how to complain.',
  path: '/privacy',
});

export const metadata: Metadata = {
  ...base,
  alternates: { canonical: '/privacy', languages: { en: '/privacy', hi: '/privacy/hi' } },
};

export default function PrivacyPage() {
  return (
    <section className="relative py-28">
      <div className="bg-radial-fade pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="text-cyan-glow text-sm font-medium uppercase tracking-[0.2em]">Legal</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p className="mt-5 text-white/55">Last updated: 27 December 2026</p>
          <p className="mt-2 text-white/55">
            <a
              href="/privacy/hi"
              lang="hi"
              hrefLang="hi"
              className="underline underline-offset-2 hover:text-white/80"
            >
              हिन्दी में पढ़ें
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <LegalDoc>
            <p>
              This policy explains what personal data Tyashin collects, why we collect it, who
              we share it with and what rights you have. It covers tyashin.com, the Tyashin
              admin app at admin.tyashin.com, and the websites and stores we host for our
              customers. Our LinkedIn product at linkedin.tyashin.com has its own privacy
              policy.
            </p>

            <h2 id="who-we-are">1. Who we are</h2>
            <p>
              Tyashin is run by three companies in the same group. Which one you deal with
              depends on where you are. For a business account, that is the country of the
              business's billing address.
            </p>
            <ul>
              <li>
                <strong>India:</strong> Aapastech Private Limited (CIN U72900DL2022PTC395508;
                registered office 8/3, 2nd Floor, Roop Nagar, Delhi 110007, India). It is the
                data fiduciary for your personal data under Indian law.
              </li>
              <li>
                <strong>European Union and United Kingdom:</strong> Aapastech OÜ (registry code
                16453146, VAT EE102489493, Tornimäe tn 3 // 5 // 7, 10145 Tallinn, Estonia). It
                is the controller of your personal data under the GDPR and the UK GDPR.
              </li>
              <li>
                <strong>Everywhere else:</strong> 14818032 Canada Inc. (Burlington, Ontario,
                Canada). It is the controller of your personal data.
              </li>
            </ul>
            <p>
              The three companies share engineering, hosting and support, and each processes
              personal data for the others under a written intra-group agreement. In this
              document "Tyashin", "we" and "us" mean whichever of them you deal with.
            </p>
            <p>
              For the personal data described in sections 2 and 3, the company you deal with
              decides why and how it is used. For personal data that our customers collect on
              their own sites, the customer decides and we process it on their behalf (see
              section 4).
            </p>

            <h2 id="what-we-collect">2. What we collect and why</h2>
            <p>
              <strong>Your account.</strong> When you sign up we collect your name, email
              address and password, the name of your business, your country and your
              currency. We store your password only in hashed form. If you sign in with Google,
              Google shares your name, email address and profile photo with us. We use this
              data to create and run your account, sign you in, keep the account secure and
              contact you about it.
            </p>
            <p>
              <strong>Billing.</strong> If you buy a plan or a credit top-up, we keep your billing
              details, the products you bought, your invoices and your payment records. You
              enter card or bank details with Razorpay or Stripe, not with us; they tell us
              whether a payment succeeded and give us a reference for it. We use this data to
              take payment, issue tax invoices and meet our accounting and tax duties.
            </p>
            <p>
              <strong>How you use Tyashin.</strong> When you use the admin app we record the
              pages you open, links and downloads you click, errors and page speed, linked to
              your account ID, email address, name and role. Our servers also log your IP
              address, browser and device details and the time of each request, and we work
              out your approximate country from your IP address. We use this to run, secure,
              fix and improve Tyashin.
            </p>
            <p>
              <strong>Your sites and content.</strong> We store what you and your team put into
              Tyashin: pages, products, images, blog posts, brand details, briefs for Website
              Studio and the information your chatbot answers from. This can include personal
              data, such as the names and photos of your staff. We use it to build, host and
              run your site and to provide the features you turn on, including AI features.
              Section 5 names the AI providers.
            </p>
            <p>
              <strong>When you contact us.</strong> If you use our contact form we receive your
              name, email address, company, topic and message, your phone number if you give
              it, the page you wrote from and your country. If you sign up for product updates
              we keep your email address and where you signed up. If you chat with the
              assistant on tyashin.com, we keep the conversation. We also keep the emails and
              WhatsApp messages you send us. We use all of this to answer you, support you and
              send the updates you asked for.
            </p>
            <p>
              <strong>Your sites' results.</strong> For each site you run on Tyashin we keep a
              record of results: the number of leads, orders and chat conversations, and the
              value of orders. It holds nothing about your visitors. If you run your business
              as an individual, these figures can relate to you, so we treat them as your
              personal data. We use them to run, bill, secure and improve Tyashin, and keep them
              while your account is open. Section 9 of our <a href="/terms">terms</a> explains
              this and the YOM analytics account we open for your sites.
            </p>
            <p>
              <strong>Visits to tyashin.com.</strong> When you browse tyashin.com we record the
              pages you view, the page you came from, your browser, screen size and language,
              and a random visitor ID. If a page shows an error, we receive the error message
              and the page address. We use this to count visits, see which pages are useful
              and fix problems.
            </p>

            <h2 id="cookies">3. Cookies and browser storage</h2>
            <p>
              tyashin.com does not use advertising cookies and does not load tracking scripts
              from other companies. The only cookie it may set is one that keeps you on the
              same version of the site while we test a new version; it records only which
              version you see. Our pages also keep a few items in your browser's storage:
            </p>
            <ul>
              <li>
                a random visitor ID (<code>aapas_vid</code>) that our analytics uses to tell
                new visits from return visits;
              </li>
              <li>
                the chat assistant's conversation and visitor IDs and a few display settings
                (items named <code>aapas_chat_</code>, <code>aapas_visit_count</code> and{' '}
                <code>aapas_nav_count</code>), so the assistant can pick up a conversation where
                you left it;
              </li>
              <li>
                a random session ID (<code>__tyTelSid</code>) attached to error reports, which
                your browser deletes when you close the tab.
              </li>
            </ul>
            <p>
              In the admin app we keep your sign-in session in your browser's local storage
              (<code>auth-storage</code>) so you stay signed in. Our analytics, YOM, stores a
              random ID (<code>yom_anon_id</code>) and a session ID, and it records nothing if
              your browser sends a Do Not Track or Global Privacy Control signal.
            </p>
            <p>
              Sites we host for our customers may use cookies or browser storage for sign-in,
              shopping carts, consent choices and their chat assistant. The business that runs
              each site decides this, and its own privacy policy should explain it.
            </p>
            <p>
              You can clear or block cookies and browser storage in your browser settings.
              tyashin.com still works if you do, but the chat assistant will forget your
              conversation.
            </p>

            <h2 id="customer-data">4. Data we process for our customers</h2>
            <p>
              Businesses that use Tyashin collect personal data from the people who visit and
              buy from their sites: contact form and lead details, orders and delivery
              addresses, newsletter sign-ups, shopper accounts, chat conversations, analytics,
              error reports, and visitors' IP addresses and device details. For this data the
              business is the data fiduciary (or controller) and we are its processor. We process the data only
              to run the site and the features the business has turned on, and only on its
              instructions. The <a href="/dpa">Tyashin Data Processing Addendum</a> sets out
              the terms.
            </p>
            <p>
              If you visited or bought from a site hosted on Tyashin and want to use your
              rights, contact the business that runs the site. If you write to us instead, we
              will pass your request to that business and help it respond.
            </p>

            <h2 id="sub-processors">5. Who we share data with</h2>
            <p>
              We share personal data with the service providers below, which process it for us
              so we can run Tyashin. This is our sub-processors list. Where a provider runs a
              global network, your data can be processed in any country where it operates.
            </p>
            <ul>
              <li>
                <strong>Aapastech Private Limited</strong> (India), our group company. Builds
                and operates the platform, and processes personal data for Aapastech OÜ and
                14818032 Canada Inc.
              </li>
              <li>
                <strong>14818032 Canada Inc.</strong> (Canada), our group company. It is the
                controller for users outside India, the European Union and the United Kingdom.
                It operates YOM together with Aapastech Private Limited, bills its own
                customers, and processes personal data for Aapastech OÜ. The European Commission
                and the United Kingdom recognise Canada as giving adequate protection.
              </li>
              <li>
                <strong>Cloudflare, Inc.</strong> (United States; global network). Hosts and
                delivers tyashin.com, the admin app, our customers' sites and our API. Holds
                site data such as form submissions, chat conversations and analytics, stores
                uploaded files, protects against attacks, runs the servers behind Website
                Studio, and runs the search that finds answers for the chat assistant in a
                site's knowledge base.
              </li>
              <li>
                <strong>MongoDB, Inc.</strong> (MongoDB Atlas, hosted on Google Cloud in Mumbai,
                India). Our main database: accounts, teams, projects, billing records and store
                orders.
              </li>
              <li>
                <strong>Razorpay Software Private Limited</strong> (India). Takes payments in
                Indian rupees. The Razorpay account is held by Aapastech Private Limited.
              </li>
              <li>
                <strong>Stripe</strong> (United States and other countries where Stripe
                operates). Takes card payments from customers outside India, for Aapastech OÜ (European
                Union and United Kingdom) and 14818032 Canada Inc. (everywhere else).
              </li>
              <li>
                <strong>Resend</strong> (United States). Sends emails from Tyashin, such as
                sign-in links, receipts and notices, and the emails our customers' sites send
                to their own customers, such as order confirmations.
              </li>
              <li>
                <strong>Google LLC</strong> (Google Workspace and Gemini; United States and
                other countries). Our company email, including contact@aapastech.com and
                hello@tyashin.com. Gemini also answers questions for AI Answer Visibility, the
                feature that checks whether AI assistants mention a business. For that it
                receives the questions the business chose to track.
              </li>
              <li>
                <strong>Anthropic</strong> (United States). Writes the chat assistant's replies
                on sites that use our chatbot, including tyashin.com. Writes blog posts, powers
                our SEO and writing features, builds sites in Website Studio, powers AI editing
                in the site editor, fixes failed site builds and answers questions for AI
                Answer Visibility. It receives the chat messages, briefs, site content and code
                these features need.
              </li>
              <li>
                <strong>Replicate, LLC</strong> (United States). Runs the AI model that creates
                images for blog posts and sites. It receives the description of the image and,
                for product scenes, the product photos. Google makes the model and may also
                process them to create the image.
              </li>
              <li>
                <strong>OpenAI</strong> (United States). Used only for AI Answer Visibility,
                which asks ChatGPT the questions a business chose to track. It receives those
                questions and the business's city and country. It does not receive chat
                messages or data about visitors.
              </li>
              <li>
                <strong>GitHub, Inc.</strong> (United States). Stores the source code of the
                sites we build and host, and runs their build and deploy jobs.
              </li>
              <li>
                <strong>Slack Technologies</strong> (United States). Carries our internal alerts
                about errors, service health and account usage. An alert can include a business
                or site name, the page where an error happened and the error message.
              </li>
              <li>
                <strong>YOM</strong> (yom.aapastech.com; India and Canada, running on
                Cloudflare), operated by our group companies Aapastech Private Limited and
                14818032 Canada Inc. Analytics for the admin app and for sites that use our
                analytics features.
              </li>
            </ul>
            <p>
              <strong>Services you choose to connect.</strong> If you sign in with Google, or
              connect Google Analytics, Google Search Console, Bing Webmaster Tools, a GitHub
              repository or Thridify to your project, data passes between us and that service
              so the connection works, and the service handles it under its own terms. If you
              message us on WhatsApp, WhatsApp handles the message under its own terms.
            </p>
            <p>
              <strong>Aggregated statistics.</strong> We may publish statistics built from data
              across many sites, such as benchmarks. They contain no personal data, and our{' '}
              <a href="/terms#aggregated-data">terms</a> set out the rules we follow.
            </p>
            <p>
              <strong>When the law requires it.</strong> We disclose personal data to courts,
              government agencies and law enforcement when the law requires us to.
            </p>
            <p>We do not sell personal data.</p>

            <h2 id="your-rights">6. Your rights in India</h2>
            <p>
              You can ask us for a summary of the personal data we hold about you and what we
              do with it, ask us to correct, complete, update or delete it, withdraw any
              consent you gave (as easily as you gave it), and nominate someone to act for you
              if you die or become unable to act. Email{' '}
              <a href="mailto:contact@aapastech.com">contact@aapastech.com</a>. We answer within
              one month, and never later than the law allows. We may ask you to confirm your
              identity, but only with information we already hold.
            </p>

            <h2 id="gdpr">7. Your rights under the GDPR and the UK GDPR</h2>
            <p>
              <strong>If you are in the European Union or the United Kingdom.</strong> Aapastech
              OÜ is the controller. We process your account and billing data to perform our
              contract with you, tax records to meet legal obligations, and security logs, fraud
              checks and aggregate usage statistics on the basis of our legitimate interest in
              running a safe and reliable service; you can object to that last use at any time.
              We send marketing email only with your consent. You can ask for access to your
              data, correction, deletion, restriction, a portable copy, and you can object or
              withdraw consent, by emailing{' '}
              <a href="mailto:contact@aapastech.com">contact@aapastech.com</a>. You can complain
              to the Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon,{' '}
              <a href="https://www.aki.ee">www.aki.ee</a>), to the authority where you live, or
              in the United Kingdom to the Information Commissioner's Office{' '}
              (<a href="https://ico.org.uk">ico.org.uk</a>). Our group companies operate the
              services for Aapastech OÜ: 14818032 Canada Inc. in Canada, which the European
              Commission and the United Kingdom recognise as giving adequate protection, and
              Aapastech Private Limited in India. Some of our service providers are in the
              United States. Transfers to India and the United States are covered by the
              European Commission's Standard Contractual Clauses with the UK Addendum, or by the
              EU-U.S. and UK-U.S. Data Privacy Framework where the provider is certified. You
              can ask us for a copy.
            </p>

            <h2 id="canada">8. Your rights in Canada</h2>
            <p>
              <strong>If you are in Canada.</strong> 14818032 Canada Inc. is the controller.
              Under the Personal Information Protection and Electronic Documents Act (PIPEDA)
              you can ask for access to the personal information we hold about you and ask us
              to correct it. You can withdraw your consent at any time, subject to legal or
              contractual limits and reasonable notice, and we will tell you what that means
              for the service. You can also challenge how we comply with PIPEDA. Write to our
              Privacy Officer at <a href="mailto:contact@aapastech.com">contact@aapastech.com</a>.
              If you are not satisfied with our answer, you can complain to the Office of the
              Privacy Commissioner of Canada (<a href="https://www.priv.gc.ca">priv.gc.ca</a>).
            </p>
            <p>
              <strong>If you are in Quebec.</strong> Quebec&apos;s Act respecting the protection
              of personal information in the private sector, as amended by Law 25, gives you the
              same rights of access and correction. You can also ask us to stop disseminating
              your personal information, or to de-index a link attached to your name that gives
              access to it, where the law allows. You can ask to receive the computerized
              personal information we collected from you in a structured, commonly used
              technological format. If we make a decision about you based exclusively on
              automated processing of your personal information, we will tell you, and you can
              submit your observations to a member of our staff who can review the decision.
              You can reach the person in charge of the protection of personal information at{' '}
              <a href="mailto:contact@aapastech.com">contact@aapastech.com</a>. You can complain
              to the Commission d&apos;accès à l&apos;information du Québec (
              <a href="https://www.cai.gouv.qc.ca">cai.gouv.qc.ca</a>).
            </p>

            <h2 id="retention">9. How long we keep data</h2>
            <p>
              We keep personal data while your account is active and as long as we need it for
              the purpose you gave it for, then delete it. Some records stay longer because the
              law requires it: invoices and tax records for 8 years, and security logs for 180 days under Indian cyber security rules (we are extending this to
              every system by 31 December 2026). From 13 May 2027 Indian law will also require us to keep personal
              data, related traffic data and processing logs for one year from processing. From
              then, when we delete your data from our systems we will keep a sealed copy for
              the rest of that year, which nobody uses except to meet that legal duty, and then
              destroy it.
            </p>

            <h2 id="transfers">10. Where data goes</h2>
            <p>
              We use service providers in other countries, listed on our{' '}
              <a href="#sub-processors">sub-processors list</a>. Transfers out of India follow
              section 16 of the Digital Personal Data Protection Act, 2023; we will not
              transfer data to any country the Government of India restricts.
            </p>

            <h2 id="security">11. Security</h2>
            <p>
              We keep a documented information security programme: encryption in transit,
              access limited to staff who need it, logging, and incident response. If a breach
              affects your personal data we will tell you and the authorities as the law
              requires.
            </p>

            <h2 id="children">12. Children</h2>
            <p>
              Tyashin is a service for businesses and is not for anyone under 18. Do not create
              an account or send us personal data if you are under 18. If you think a child
              has given us personal data, tell us at{' '}
              <a href="mailto:contact@aapastech.com">contact@aapastech.com</a> and we will
              delete it.
            </p>

            <h2 id="complaints">13. Complaints and our Grievance Officer</h2>
            <p>
              Contact our Grievance Officer (see <a href="/grievance">/grievance</a>). If you
              are not satisfied, you can complain to the Data Protection Board of India once
              the relevant provisions apply. If you are in the European Union or the United
              Kingdom, section 7 explains how to complain to a data protection authority. If
              you are in Canada, the <a href="/grievance">Grievance Officer page</a> explains
              how to contact the Office of the Privacy Commissioner of Canada.
            </p>
            <p>
              <strong>Grievance Officer:</strong> Shikha Gupta, Aapastech Private Limited, 8/3,
              2nd Floor, Roop Nagar, Delhi 110007, India. Email{' '}
              <a href="mailto:contact@aapastech.com">contact@aapastech.com</a>, phone{' '}
              <a href="tel:+919667747082">+91 96677 47082</a>. Shikha Gupta is also the privacy
              contact for Aapastech OÜ and our Privacy Officer for 14818032 Canada Inc.{' '}
              (<a href="tel:+14378000190">+1 437 800 0190</a>).
            </p>

            <h2 id="changes">14. Changes to this policy</h2>
            <p>
              We may update this policy. When we do, we change the date at the top of this
              page, and if a change matters to you we tell you by email or in the product
              before it takes effect.
            </p>

            <h2 id="contact">15. Contact us</h2>
            <p>
              Email <a href="mailto:contact@aapastech.com">contact@aapastech.com</a>, or write to
              the company you deal with:
            </p>
            <ul>
              <li>
                <strong>Aapastech Private Limited</strong>, CIN U72900DL2022PTC395508.
                Registered office: 8/3, 2nd Floor, Roop Nagar, Delhi 110007, India.
              </li>
              <li>
                <strong>Aapastech OÜ</strong>, registry code 16453146, VAT EE102489493.
                Tornimäe tn 3 // 5 // 7, 10145 Tallinn, Estonia.
              </li>
              <li>
                <strong>14818032 Canada Inc.</strong>, Burlington, Ontario, Canada.
              </li>
            </ul>
            <p>
              A Hindi version is available:{' '}
              <a href="/privacy/hi" lang="hi" hrefLang="hi">
                हिन्दी में पढ़ें
              </a>
              . Ask us at contact@aapastech.com if you need this policy in another language
              listed in the Eighth Schedule to the Constitution of India, and we will send it
              within 7 days.
            </p>
          </LegalDoc>
        </Reveal>
      </div>
    </section>
  );
}
