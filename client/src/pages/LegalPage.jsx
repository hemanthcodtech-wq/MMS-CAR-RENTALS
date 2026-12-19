import { Link, useParams } from 'react-router-dom';
import aboutHero from '../assets/heroes/about-hero.jpg';
import SEOHead from '../components/SEOHead';
import { siteConfig } from '../data/siteConfig';

const legalDocs = {
  'privacy-policy': {
    title: 'Privacy Policy',
    lastUpdated: 'December 2026',
    intro:
      'AM CAR TRAVELS ("we", "our", or "us") is committed to protecting your privacy and handling your personal data responsibly in accordance with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (DPDP Act).',
    sections: [
      {
        heading: '1. Information We Collect',
        items: [
          'Personal Identification & Contact Details: Full name, mobile number, email address, and residential or pickup/drop-off addresses submitted via our booking enquiry or contact forms.',
          'Trip & Booking Information: Travel dates, pickup times, destination details, passenger count, luggage requirements, and preferred vehicle category.',
          'Payment & Transaction Information: When online payments are enabled, transactions are processed securely through Razorpay. We do not store your credit/debit card numbers, CVV, net banking credentials, or UPI PINs on our servers.',
          'Technical & Usage Data: Basic browser type, device information, and session data necessary for website functionality and security.',
        ],
      },
      {
        heading: '2. Purpose of Data Collection',
        items: [
          'To process and respond to your car rental, outstation, airport transfer, or tour package enquiries.',
          'To confirm vehicle availability, assign chauffeurs, and coordinate pickup and drop-off logistics.',
          'To process authorized payments, issue invoices/receipts, and handle refunds or billing queries.',
          'To comply with applicable legal, regulatory, and transport authority requirements.',
        ],
      },
      {
        heading: '3. Payment Gateway & Razorpay Compliance',
        items: [
          'Online payments (when applicable) are powered by Razorpay Software Private Limited, a PCI-DSS compliant payment gateway.',
          'All payment communications are encrypted using industry-standard SSL/TLS protocols.',
          'Razorpay may collect and process payment instrument details in accordance with RBI guidelines and Razorpay’s own Privacy Policy.',
        ],
      },
      {
        heading: '4. Data Sharing & Disclosure',
        items: [
          'We do not sell, rent, or trade your personal information to third parties.',
          'Your trip details may be shared with our assigned drivers or operational partners strictly for fulfilling your confirmed journey.',
          'We may disclose information if required by law enforcement agencies, courts, or government authorities under applicable Indian law.',
        ],
      },
      {
        heading: '5. Data Retention & Security',
        items: [
          'We retain personal data only for as long as necessary to fulfill the purposes outlined in this policy or as required by tax and transport regulations.',
          'We implement reasonable administrative, technical, and physical safeguards to protect your data against unauthorized access or disclosure.',
        ],
      },
      {
        heading: '6. Your Rights & Grievance Redressal',
        items: [
          'You have the right to access, correct, or request deletion of your personal data held by us, subject to legal retention obligations.',
          `For any privacy concerns or data requests, please contact our Grievance Officer at ${siteConfig.contact.email}.`,
        ],
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Terms & Conditions',
    lastUpdated: 'December 2026',
    intro:
      'These Terms & Conditions govern your use of the AM CAR TRAVELS website and transportation services. By submitting a booking enquiry or using our services, you agree to be bound by these terms in accordance with the Indian Contract Act, 1872, the Motor Vehicles Act, 1988, and the Consumer Protection Act, 2019.',
    sections: [
      {
        heading: '1. Booking Enquiries & Confirmation',
        items: [
          'All requests submitted through our website are treated as booking enquiries and do not constitute a confirmed reservation until approved by the AM CAR TRAVELS team.',
          'Final confirmation is subject to vehicle availability, route feasibility, and acceptance of the quoted fare.',
          'Customers must provide accurate pickup/drop locations, travel dates, and contact details.',
        ],
      },
      {
        heading: '2. Pricing, Payments & Razorpay',
        items: [
          'Applicable fares, driver allowances, night charges, and package inclusions/exclusions are communicated clearly prior to booking confirmation.',
          'Toll charges, state entry taxes, and parking fees are billed as per actuals unless explicitly included in your confirmed quote.',
          'Payments made online via Razorpay (UPI, cards, net banking, or wallets) are subject to successful authorization. In case of payment failure or duplicate debit, the amount is reconciled per banking and Razorpay timelines.',
        ],
      },
      {
        heading: '3. Vehicle Usage & Passenger Conduct',
        items: [
          'Passengers are requested to adhere to seating capacity limits as per Motor Vehicles Act regulations. Overloading is strictly prohibited.',
          'Carrying illegal substances, hazardous materials, or contraband in the vehicle is strictly forbidden.',
          'Smoking or consuming alcohol inside the vehicle is prohibited to maintain cabin hygiene and safety for all guests.',
          'Any damage caused to the vehicle interior or exterior due to passenger negligence may be chargeable.',
        ],
      },
      {
        heading: '4. Delays, Force Majeure & Liability',
        items: [
          'While we strive for punctual pickups, AM CAR TRAVELS is not liable for delays caused by traffic congestion, roadblocks, weather conditions, natural disasters, strikes, or other force majeure events.',
          'Passengers are advised to keep sufficient buffer time for airport transfers and time-sensitive appointments.',
          'Passengers are responsible for their personal belongings and luggage during the journey.',
        ],
      },
      {
        heading: '5. Governing Law & Jurisdiction',
        items: [
          'These Terms & Conditions are governed by the laws of India. Any disputes arising out of or in connection with our services shall be subject to the exclusive jurisdiction of the competent courts at our primary place of business.',
        ],
      },
    ],
  },
  'cancellation-policy': {
    title: 'Cancellation & Refund Policy',
    lastUpdated: 'December 2026',
    intro:
      'MMS CAR RENTALS maintains a transparent Cancellation & Refund Policy in compliance with consumer protection standards and Razorpay merchant guidelines. Please review the terms below before confirming your booking.',
    sections: [
      {
        heading: '1. How to Cancel or Reschedule',
        items: [
          `To cancel or reschedule a confirmed booking, please contact our team via phone or email (${siteConfig.contact.email}) with your booking reference number as early as possible.`,
          'Rescheduling requests are subject to vehicle availability on the revised dates and any applicable fare difference.',
        ],
      },
      {
        heading: '2. Cancellation Charges',
        items: [
          'Before Dispatch / Early Cancellation: Cancellations made well in advance of the scheduled pickup time (as specified in your booking confirmation) may qualify for a full or partial refund of any advance paid.',
          'Last-Minute Cancellation: Cancellations made shortly before the scheduled pickup time or after the vehicle has been dispatched may incur a cancellation or minimum dispatch fee to cover driver and vehicle allocation costs.',
          'No-Show: If the passenger is unreachable or fails to board at the confirmed pickup location and time without prior notice, the booking may be treated as a no-show with no refund of the advance.',
        ],
      },
      {
        heading: '3. Refund Processing & Timelines (Razorpay)',
        items: [
          'All approved refunds for online payments made through Razorpay will be processed back to the original payment method (credit/debit card, UPI, or bank account) used during the transaction.',
          'Once initiated, refunds typically take 5 to 7 business days to reflect in your account, depending on your bank or card issuer’s processing timelines.',
          'We do not issue cash refunds for transactions completed online via Razorpay.',
        ],
      },
      {
        heading: '4. Cancellations by MMS CAR RENTALS',
        items: [
          'In the rare event that we must cancel a confirmed booking due to unforeseen vehicle breakdown or force majeure, we will either arrange an equivalent alternative vehicle or provide a 100% refund of any advance payment received.',
        ],
      },
    ],
  },
  'self-drive-policy': {
    title: 'Self-Drive Rental Policy',
    lastUpdated: 'December 2026',
    intro:
      'These Self-Drive Rental Terms apply to all self-drive vehicle bookings with MMS CAR RENTALS. Final rates, kilometre limits, and security deposit terms are confirmed at the time of booking approval.',
    sections: [
      {
        heading: '1. Driver Eligibility & Required Documentation',
        items: [
          'The primary driver must hold a valid Indian Driving Licence and a government-issued identity proof (Aadhaar / Passport).',
          'Minimum driver age and driving experience requirements apply as per company policy and are verified prior to vehicle handover.',
          'Additional drivers must be declared and verified at the time of booking.',
        ],
      },
      {
        heading: '2. Rental Duration, Kilometre Limits & Fuel Policy',
        items: [
          'Rental duration is calculated from the confirmed pickup date and time to the confirmed return date and time.',
          'Included kilometres, additional kilometre charges, and late return charges are specified in your confirmed booking quote.',
          'Fuel policy: Vehicles must be returned with the same fuel level as provided at handover unless otherwise agreed.',
        ],
      },
      {
        heading: '3. Security Deposit, Damage & Insurance',
        items: [
          'A refundable security deposit (where applicable) is collected prior to handover and refunded after vehicle inspection upon return.',
          'Insurance coverage and exclusions are governed by the vehicle’s commercial insurance policy. Any damage resulting from negligence, unauthorized use, or policy violations is the renter’s responsibility.',
        ],
      },
      {
        heading: '4. Traffic Fines, Accidents & Prohibited Usage',
        items: [
          'All traffic fines, challans, tolls, and parking charges incurred during the rental period are the responsibility of the renter.',
          'In case of any accident or breakdown, the renter must notify MMS CAR RENTALS immediately and follow official reporting procedures.',
          'Prohibited usage includes racing, commercial sub-leasing, carrying illegal goods, driving under the influence, or travelling outside permitted areas without prior approval.',
        ],
      },
    ],
  },
};

export default function LegalPage() {
  const { type } = useParams();
  const doc = legalDocs[type] || legalDocs['privacy-policy'];

  return (
    <>
      <SEOHead title={doc.title} description={doc.intro} />
      <section className="relative bg-[#031725] pt-36 pb-16 text-[#FFF9EE] text-center px-6 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${aboutHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031725]/65 via-[#031725]/40 to-[#031725]/80" />
        <div className="relative z-10">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            LEGAL &amp; COMPLIANCE
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold">{doc.title}</h1>
          <p className="mt-3 text-xs text-[#FFF9EE]/65">Last Updated: {doc.lastUpdated}</p>
        </div>
      </section>

      <section className="py-16 bg-[#FFF9EE]">
        <div className="mx-auto max-w-4xl px-6 space-y-8">
          <div className="rounded-2xl border border-[#E8E2D8] bg-white p-8 sm:p-10 shadow-sm space-y-8">
            <p className="text-sm sm:text-base leading-relaxed text-[#06283D] border-b border-[#E8E2D8] pb-6">
              {doc.intro}
            </p>

            {doc.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#06283D]">
                  {section.heading}
                </h2>
                <ul className="list-disc list-inside space-y-2 text-sm leading-relaxed text-[#64748B]">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#06283D]">
            <Link to="/legal/privacy-policy" className="hover:text-[#C9A45C] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#E8E2D8]">•</span>
            <Link to="/legal/terms-and-conditions" className="hover:text-[#C9A45C] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-[#E8E2D8]">•</span>
            <Link to="/legal/cancellation-policy" className="hover:text-[#C9A45C] transition-colors">
              Cancellation Policy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
