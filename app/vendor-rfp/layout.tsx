import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Vendor Registration & Request for Proposal (RFP)',
  description:
    'Submit your project details and drawings to request an MEPF engineering proposal, or register as an approved vendor with Trimity Consultants in Ahmedabad, Gujarat.',
  alternates: {
    canonical: 'https://www.trimity.co.in/vendor-rfp',
  },
}

export default function VendorRFPLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
