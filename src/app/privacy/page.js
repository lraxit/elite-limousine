import { createMetadata } from '@/app/utils/metadata.js'

export const metadata = createMetadata('privacy')

const sections = [
  {
    title: 'Information We Collect',
    paragraphs: [
      `When you request a quote, submit a booking request, or contact
      Elite Limousine, we collect the information you provide. This
      may include your name, email address, phone number, pickup and
      drop-off addresses, additional stops, travel dates and times,
      passenger count, selected vehicle or package, flight information,
      and special instructions.`,

      `We may also collect technical information about your visit,
      including your browser type, device type, operating system,
      pages visited, referring website, and approximate geographic
      region.`,

      `Please do not include payment card numbers, passwords, or other
      sensitive information in booking notes or ordinary email.`,
    ],
  },

  {
    title: 'How We Use Your Information',
    paragraphs: [
      `We use your information to respond to inquiries, prepare quotes,
      coordinate transportation, arrange pickups and drop-offs, and
      communicate with you regarding your requested services.`,

      `We also use technical and usage information to maintain website
      security, identify technical issues, improve performance, and
      understand how visitors interact with our website.`,

      `We do not use your contact information for promotional
      marketing or unsolicited advertising.`,
    ],
  },

  {
    title: 'Address Search and Suggestions',
    paragraphs: [
      `Our website uses Geoapify to provide address suggestions and
      assist with entering transportation locations.`,

      `When you type an address into a location field, the text you
      enter may be sent to Geoapify to retrieve relevant suggestions.
      This may occur before you submit a booking request.`,

      `Selecting an address may provide associated geographic
      coordinates and location identifiers to help identify your
      requested transportation locations.`,

      `Our website does not request access to your device's GPS
      or browser location permissions.`,
    ],
  },

  {
    title: 'Booking Requests and Communications',
    paragraphs: [
      `Booking and quote requests are processed through our website
      and delivered using Resend, a third-party email delivery
      service.`,

      `Information submitted through our booking form is used to
      deliver confirmation emails to customers and transportation
      requests to Elite Limousine.`,

      `We maintain submitted booking requests through email and do
      not maintain a separate website booking database.`,

      `Submitting a quote request does not guarantee a reservation.
      Our team will contact you to confirm availability, pricing,
      and transportation arrangements.`,
    ],
  },

  {
    title: 'Website Hosting and Analytics',
    paragraphs: [
      `Our website is hosted by Vercel, which provides infrastructure,
      content delivery, security, and website performance services.
      Vercel may process technical information, including IP addresses
      and request information, to provide these services.`,

      `We use Vercel Web Analytics to understand website traffic
      and Vercel Speed Insights to monitor loading times,
      responsiveness, and overall website performance.`,

      `These services may process information such as pages visited,
      referring websites, browser and device characteristics,
      approximate geographic information, and performance metrics.`,

      `Our website also uses Featurable to retrieve and display
      publicly available Google reviews.`,
    ],
  },

  {
    title: 'Cookies, Browser Storage and Tracking',
    paragraphs: [
      `We do not use advertising cookies, targeted advertising
    technologies, or third-party marketing pixels.`,

      `Our website analytics are designed to provide aggregated
    information about website usage and performance without
    following visitors across unrelated websites.`,

      `We use temporary browser session storage to transfer
    information between our quick booking feature and booking
    form. This information is removed from session storage when
    retrieved by the booking form and is not used for advertising
    or tracking purposes.`,

      `We do not knowingly permit third parties to collect personal
    information through our website for the purpose of tracking
    your activities over time and across different websites.`,

      `Because we do not engage in cross-site behavioral tracking,
    our website does not change its behavior in response to
    browser Do Not Track signals.`,
    ],
  },

  {
    title: 'How We Share Information',
    paragraphs: [
      `We share information with authorized staff and drivers as
      necessary to arrange and provide transportation services.`,

      `We may share information with third-party service providers
      that support our website, address search functionality,
      email delivery, analytics, and business operations.`,

      `We do not sell or rent your personal information, or share
      it for cross-context behavioral advertising.`,

      `We may disclose information when required by law or when
      reasonably necessary to protect the rights, property, or
      safety of our customers, employees, or others.`,
    ],
  },

  {
    title: 'Information Retention and Security',
    paragraphs: [
      `Booking requests and customer communications are retained
      through our email systems. Retention periods may vary depending
      on business needs, transportation arrangements, recordkeeping
      requirements, and applicable legal obligations.`,

      `Our third-party service providers may retain information
      in accordance with their own retention policies and service
      requirements.`,

      `No method of electronic transmission or storage is completely
      secure. If you are uncomfortable providing certain information
      online, please contact us by phone.`,
    ],
  },

  {
    title: 'Third-Party Websites',
    paragraphs: [
      `Our website may contain links to third-party websites and
      services. These websites operate independently and maintain
      their own privacy policies.`,

      `We encourage you to review their privacy policies before
      providing personal information.`,
    ],
  },

  {
    title: 'Your Privacy Choices',
    paragraphs: [
      `You may contact us to request access to, correction of,
      or deletion of your personal information, subject to
      applicable legal requirements and permitted exceptions.`,

      `We may need to verify your identity before processing a
      request. Certain information may need to be retained to
      fulfill legal, accounting, or business obligations.`,

      `To submit a privacy-related request, please contact us
      using the information provided below.`,
    ],
  },

  {
    title: 'Changes to This Policy',
    paragraphs: [
      `We may update this privacy policy periodically to reflect
      changes to our website, business practices, or applicable
      legal requirements.`,

      `We will notify visitors of material changes by posting
      the updated policy on this page and revising its effective
      date. Additional notice will be provided when required
      by applicable law.`,
    ],
  },
]

export default function Privacy() {
  return (
    <main className="bg-[#F8F7F4] px-6 py-16 text-primary-dark md:px-12 md:py-24">
      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-primary">Elite Limousine</p>

        <h1 className="font-serif text-5xl leading-tight md:text-7xl">Privacy Policy</h1>

        <p className="mt-6 text-sm text-slate-600">Effective date: December 29, 2026</p>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          This policy explains how Elite Limousine collects, uses, and shares personal information when you use our
          website, request transportation, or contact us.
        </p>

        {/* Policy sections */}
        <div className="mt-12">
          {sections.map((section) => (
            <section key={section.title} className="border-t border-divider py-8">
              <h2 className="mb-4 font-serif text-2xl md:text-3xl">{section.title}</h2>

              <div className="space-y-4 leading-8 text-slate-600">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          {/* Contact */}
          <section className="border-t border-divider pt-8">
            <h2 className="mb-4 font-serif text-2xl md:text-3xl">Contact Us</h2>

            <p className="leading-8 text-slate-600">
              For questions about this policy or your personal information, contact Elite Limousine at{' '}
              <a href="tel:5308935466" className="font-medium text-primary hover:underline">
                530-893-LIMO (5466)
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
