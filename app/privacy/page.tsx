import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How MOMO Air Care collects, uses and protects your information, including text messages (SMS).',
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 22, 2026"
      sections={[
        { h: 'Who we are', p: [`MOMO Air Care (MOMO Air Care LLC), 250 Pehle Ave, Saddle Brook, NJ 07663. Phone ${SITE.phoneDisplay}, email ${SITE.email}.`] },
        { h: 'What we collect', p: ['When you contact us (through our website, phone, text message, Facebook or WhatsApp) we may collect your name, phone number, email, service address, the messages you send us and details about the service you request.'] },
        { h: 'How we use it', p: ['We use this information only to answer your questions, give quotes, schedule and perform service, send appointment updates, estimates, invoices and receipts, and follow up about your service.'] },
        { h: 'Sharing', p: ['We do not sell your information. We share it only with our technicians and with service providers that help us run our business (for example messaging, scheduling, payment and email providers), and only as needed to serve you, or when required by law.'] },
        {
          h: 'Text messages (SMS)',
          p: [
            'If you give us your mobile number and agree to receive text messages, MOMO Air Care may text you about your service: scheduling, appointment confirmations and reminders, technician arrival updates, estimates, invoices, payment links and answers to your questions. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time. Reply HELP for help, or call ' + SITE.phoneDisplay + '. Carriers are not liable for delayed or undelivered messages.',
            'No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties. Information may be shared only with providers that deliver our text messages on our behalf.',
          ],
        },
        { h: 'Retention', p: ['We keep your information as long as needed to provide service and keep business records, then delete it.'] },
        { h: 'Your choices', p: [`You can ask us at any time to see, correct or delete your information: email ${SITE.email} or call ${SITE.phoneDisplay}. We complete deletion requests within 30 days.`] },
      ]}
    />
  );
}
