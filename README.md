# Innomarks Tech

**A production-ready marketing platform and lead-management system for Innomarks Tech (Pty) Ltd.**

[![Live Application](https://img.shields.io/badge/Live%20Application-Visit%20Site-2563eb?style=for-the-badge)](https://innomarks-tech-seven.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)

The application combines a polished public-facing marketing website with a secure internal lead-management portal. It was designed to deliver a complete enquiry-to-management experience: prospects can submit project requirements, while authorised team members can review, organise and advance leads through a structured pipeline.

**Live application:** [innomarks-tech-seven.vercel.app](https://innomarks-tech-seven.vercel.app)

## Overview

Innomarks Tech is a full-stack web application built with modern, scalable technologies and deployed on Vercel.

### Public website

- Professional, responsive marketing experience
- Brand-focused hero, service, about and team sections
- Accessible project discovery form
- Client-side validation and server-side data validation
- Successful submission feedback and lead notification support
- Search-engine metadata and responsive layouts

### Internal lead portal

- Secure administrator authentication with Supabase Auth
- Protected dashboard routes
- Lead listing with status filtering and date sorting
- Detailed lead views
- Eight-stage lead pipeline
- Status updates with immediate interface feedback
- Loading, empty and error states

## Lead Management Pipeline

```text
New → In Review → Contacted → Proposal Sent → Negotiation → Won / Lost / On Hold
```

## Technology Stack

| Area | Technology |
|---|---|
| Framework | Next.js 14, App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Deployment | Vercel |
| Email Notifications | Web3Forms |
| Security | Row Level Security and protected admin routes |

## Key Features

- End-to-end lead capture and administration
- Server- and client-side form validation
- Supabase Row Level Security for controlled data access
- Secure email/password authentication
- Protected `/admin/*` routes
- Optimised lead filtering and sorting
- Type-safe shared lead models
- Responsive desktop, tablet and mobile design
- Reusable UI components and clear separation of concerns
- PostgreSQL indexes and updated-at tracking

## Architecture

```text
app/
├── page.tsx                 # Public marketing website
├── admin/                   # Authentication and lead-management portal
│   ├── login/
│   ├── dashboard/
│   └── leads/[id]/
├── api/leads/               # Lead submission API
components/                  # Marketing and administration components
lib/                         # Supabase, email and application utilities
types/                       # Shared TypeScript types and validation
supabase/                    # Database schema and seed data
public/                      # Brand assets and static files
```

## Local Development

### Requirements

- Node.js 18 or newer
- npm
- A configured Supabase project

### Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public browser-safe Supabase key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key; never expose this value to the browser |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Lead notification email access key |
| `NEXT_PUBLIC_WEB3FORMS_ENDPOINT` | Optional Web3Forms endpoint override |
| `NEXT_PUBLIC_EMAIL_FROM_NAME` | Optional notification sender name |

Configure the same values in the Vercel project settings for hosted deployments.

## Database

The Supabase schema provides:

- A structured `leads` table
- A status pipeline constraint
- Public lead submission access
- Authenticated lead-management access
- Row Level Security policies
- Status and submission-date indexes
- Automatic `updated_at` tracking

The schema is available at [`supabase/schema.sql`](supabase/schema.sql).

## Security

- Supabase authentication protects the administrative portal
- Middleware validates sessions for `/admin/*` routes
- A client-side session guard provides an additional interface check
- Row Level Security separates public submission permissions from administrative data access
- Sensitive server configuration remains outside the browser
- Lead input is validated before storage

## Deployment

The production application is hosted on Vercel and connected to Supabase.

```bash
npm run build
npm start
```

The build uses Next.js production compilation and TypeScript validation.

## About the Project

Innomarks Tech demonstrates practical full-stack development across:

- Modern Next.js application architecture
- Responsive interface implementation
- PostgreSQL database design
- Authentication and route protection
- Lead workflow and status management
- Form validation and API integration
- Secure environment and deployment configuration
- Branded, production-focused user experience

---

**Innomarks Tech (Pty) Ltd** · Whitby Manor Office Estate, 167 14th Road, Noordwyk, Midrand · [068 598 6184](tel:+27685986184) · [info@innomarkstech.co.za](mailto:info@innomarkstech.co.za)
