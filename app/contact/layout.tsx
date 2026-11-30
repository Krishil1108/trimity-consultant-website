import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Head Office Ahmedabad | Phone, Email & Location',
  description:
    'Connect with Trimity Consultants Head Office on Ashram Road, Navrangpura, Ahmedabad. Call +91 96624 74538 / +91 95121 73874 or email trimitybackoffice@gmail.com to consult on your next MEPF engineering project.',
  alternates: {
    canonical: 'https://www.trimity.co.in/contact',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
