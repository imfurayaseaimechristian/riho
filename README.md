# Rock of Hope (ROHO) Website

A responsive Next.js 16, Tailwind CSS and PostgreSQL application for the ROHO public website and content administration dashboard.

## Public website

- Home
- About us
- Our programmes
- Our impact
- Get involved
- News and stories
- Contact
- Privacy notice

The implementation follows the supplied ROHO brand identity and website content documents. Unverified legal, contact, donation and impact information is deliberately not presented as fact.

## Admin dashboard

- `/admin` - overview
- `/admin/content` - posts and editorial workflow
- `/admin/enquiries` - submitted enquiries
- `/admin/impact` - verified impact records
- `/admin/team` - team and role administration
- `/admin/settings` - organisation settings

The admin interface is currently a functional front-end shell. Authentication, role enforcement and database-backed enquiry management should be enabled before any production deployment.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template:

   ```bash
   copy .env.example .env
   ```

3. Set `DATABASE_URL` to a PostgreSQL connection string.

4. Generate the Prisma client and create the database tables:

   ```bash
   npm run db:generate
   npm run db:push
   ```

5. Start development:

   ```bash
   npm run dev
   ```

Open `http://localhost:3000`. The running server may use another port if 3000 is occupied.

## Production checks

```bash
npm run build
npm start
```

Before launch, ROHO must confirm:

- Legal name and registration status
- Governance and leadership information
- Verified office, telephone and email details
- Approved consent, privacy and safeguarding processes
- Authentic and consented programme photography
- Partner permissions
- Verified impact data
- Secure donation and payment arrangements

## Photography

The current website uses locally stored illustrative stock photography. It must not be presented as ROHO staff, programmes, beneficiaries or verified project activity. Replace stock images with original, consented ROHO photographs as programmes begin.

When accepting a stock image for publication, record the source URL, photographer, licence and download date. For identifiable people, obtain written consent; for children, obtain guardian consent and follow safeguarding procedures.
