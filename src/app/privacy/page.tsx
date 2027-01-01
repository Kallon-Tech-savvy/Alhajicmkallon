import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy and performance measurement',
  description:
    'How alhajikallon.com handles optional anonymous website-performance measurements and communication.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-midnight text-ivory">
      <Navbar />
      <header className="page-intro site-gutter">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <p className="editorial-kicker mb-6 text-accent">Privacy</p>
          <h1 className="page-title max-w-4xl">
            Your visit should not <span>require tracking.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            This website does not require an account to browse the work, writing or knowledge notes.
            Its optional performance-measurement feature is disabled unless deliberately activated.
          </p>
        </div>
      </header>
      <section className="section-space site-gutter">
        <div className="mx-auto max-w-[var(--layout-max)]">
          <div className="max-w-3xl divide-y divide-border border-y border-border text-sm leading-7 text-muted">
            <section className="py-7">
              <h2 className="mb-3 text-xl font-medium tracking-tight text-ivory">
                Website performance
              </h2>
              <p>
                If enabled, approximately one in five page visits may send basic measurements such as
                page loading speed, visual stability and responsiveness. These reports include the
                metric name and value, a broad page category (such as Work or Writing), and whether
                the viewport is small or large. They do not include your name, full page URL, search
                terms, cookies or a persistent visitor identifier. Browsers signaling Global Privacy
                Control or Do Not Track are excluded.
              </p>
            </section>
            <section className="py-7">
              <h2 className="mb-3 text-xl font-medium tracking-tight text-ivory">
                Where information goes
              </h2>
              <p>
                Performance reports go to this website’s own server and, when collection is enabled,
                appear in application logs. They are not sent to a third-party analytics SDK. The
                hosting or security provider may independently process ordinary request metadata, such
                as IP addresses, for delivering and protecting the website. Their retention practices
                are separate from the anonymous application-level measurement.
              </p>
            </section>
            <section className="py-7">
              <h2 className="mb-3 text-xl font-medium tracking-tight text-ivory">Theme and chat</h2>
              <p>
                Your colour-theme preference is stored in this browser. The protocol course also
                offers optional local progress: after you enable it, your last lesson and the lessons
                you explicitly mark practised are stored in this browser. This record is not
                transmitted to the server or synced to other devices. Use “Forget saved progress” in
                the course to remove the record and stop remembering. Chat messages stay in page
                memory until you clear the chat or reload. Published FAQ answers can be handled
                locally by the server; other questions and recent conversation history may be sent to
                OpenAI for moderation and an answer. Avoid sending confidential or sensitive
                information. The assistant cannot send an enquiry on your behalf.
              </p>
            </section>
            <section className="py-7">
              <h2 className="mb-3 text-xl font-medium tracking-tight text-ivory">
                Contact and enquiries
              </h2>
              <p>
                If you voluntarily contact me, I use the details you provide to respond to your
                enquiry. Contact form submissions use Cloudflare Turnstile for abuse checks and Resend
                to send email to a configured inbox. Submitted details include your name, email,
                enquiry topic, message and, optionally, organisation. The form does not store
                submissions in a separate site database, but the email service and recipient mailbox may retain copies under their
                own policies. Optional acknowledgement emails are sent only when enabled. For
                questions about website privacy or your communication, email{' '}
                <a
                  className="text-accent underline underline-offset-4"
                  href="mailto:info@alhajikallon.com"
                >
                  info@alhajikallon.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
