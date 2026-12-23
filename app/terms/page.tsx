import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for MOMO Air Care, including our text message (SMS) terms.',
  alternates: { canonical: '/terms' },
};

export default function Page() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 22, 2026"
      sections={[
        { h: 'Our service', p: ['MOMO Air Care provides air duct, dryer vent, furnace and HVAC cleaning and related services in North and Central New Jersey. Prices are confirmed before work starts.'] },
        {
          h: 'Text message (SMS) terms',
          p: [
            'Program: MOMO Air Care customer care and appointment messages. When you give us your mobile number and agree to be contacted, we may text you about your request and service: scheduling, confirmations, reminders, technician arrival updates, estimates, invoices and payment links.',
            'Message frequency varies. Message and data rates may apply. Reply STOP to cancel at any time; you will get one message confirming you are unsubscribed. Reply HELP for help, or contact us at ' + SITE.phoneDisplay + ' or ' + SITE.email + '.',
            'Carriers are not liable for delayed or undelivered messages. Consent to receive texts is not a condition of purchase. See our Privacy Policy at ' + SITE.url + '/privacy.',
          ],
        },
        { h: 'Contact', p: [`MOMO Air Care, 250 Pehle Ave, Saddle Brook, NJ 07663 · ${SITE.phoneDisplay} · ${SITE.email}`] },
      ]}
    />
  );
}
