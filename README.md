# RO TeleCare Lite

Lightweight telemedicine booking for rural Romania where specialist and even GP access is scarce (cardiovascular deserts, 60%+ of population far from proper care).

**Context**: New national 116117 helpline is coming. Private teleconsults already work for non-emergencies. Rural patients travel hours for simple advice.

**What this does**: Patients request a video/phone consult. Available doctors (GPs, specialists) claim slots. Simple calendar + status.

## Profit model
- 40-80 RON per completed consult (doctor takes 70%, platform 30%).
- Monthly package for pharmacies that host video rooms.
- Start with diabetes, hypertension, mental health, general advice — highest telemed demand.

## Action plan
1. **Week 1**: Partner with 3-5 doctors already doing private consults. Offer free platform.
2. **Week 2**: Approach 10 rural pharmacies in one county (e.g. Suceava, Vaslui, Mehedinți). They get a tablet + quiet room, you get the patients.
3. **Week 3**: Deploy this app. Patients book via phone or simple form. Doctors get WhatsApp link.
4. **Week 4**: Measure show-up rate. If >70%, formalize payments (Netopia or bank transfer) and expand.

## Tech
Next.js, mobile-first, mock data. Production: add Stripe/Netopia + Twilio/WhatsApp for reminders.

## Deploy
`npm i && npm run dev` → Vercel or Docker.
