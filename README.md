# Team New Sun Foundation — Web Platform

The web platform for **Team New Sun Foundation**, a social welfare organization focused on community support, child welfare, awareness, cultural initiatives, and volunteer participation.

Built with **Next.js 14**, **React 18**, and **Tailwind CSS**, the application brings the foundation's public information and member-facing workflows into one place.

## Features

- **Foundation website:** Organization overview, goals, team information, and participation opportunities.
- **Projects and initiatives:** Project listings and individual project detail pages.
- **Community gallery:** Category-based browsing, load-more functionality, and image previews.
- **Member onboarding:** Registration with profile image upload and email OTP verification.
- **Member accounts:** Authentication, password recovery, and member profiles.
- **Donations:** Cause-based donations through Razorpay checkout.
- **Member contributions:** Authenticated contribution workflow with configurable contribution periods.
- **Event sponsorship:** Enquiry form for supporting community initiatives through special occasions.
- **Admin dashboard:** Paginated management views for members, donations, and contributions.
- **Feedback and contact:** Community feedback and communication experiences.

## Tech Stack

| Area | Technologies |
|---|---|
| Framework | Next.js 14 (Pages Router) |
| Frontend | React 18 |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| State Management | Redux Toolkit, React Redux |
| Icons | React Icons, Font Awesome, Heroicons |
| Media | Next.js Image, Cloudinary |
| Payments | Razorpay |
| Build Tools | PostCSS, Autoprefixer |

## Project Structure

```text
.
├── components/
│   ├── about/          # Organization story, goals, and team
│   ├── adminpanel/     # Admin data tables
│   ├── donation/       # Donation and payment components
│   ├── feedback/       # Feedback and ratings
│   ├── home/           # Landing-page sections
│   ├── login/          # Login and password recovery
│   ├── navbar/         # Navigation and account UI
│   ├── profile/        # Member profile components
│   ├── projects/       # Project detail components
│   ├── registration/   # Registration and email verification
│   ├── sponsor/        # Sponsorship enquiry form
│   └── ui/             # Shared UI components
├── data/               # Project, gallery, and form data
├── hooks/              # HTTP, async, and authentication hooks
├── pages/              # Next.js application routes
├── public/             # Static assets
├── store/              # Redux store and slices
├── styles/             # Global styles
├── utils/              # Currency and date helpers
└── validation/         # Form validation rules
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Access to the Team New Sun Foundation backend API for server-dependent functionality

### 1. Clone the repository

```bash
git clone https://github.com/Sourik719/NEW_SUN_UI.git
cd NEW_SUN_UI
```

The default branch is `sourik_main`.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

The frontend currently communicates with:

```text
https://api.teamnewsunfoundation.org
```

This API origin is configured in `hooks/use-http.js`.

Keep secret credentials, including the Razorpay key secret, on the backend.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Production build

```bash
npm run build
npm run start
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Generate production build |
| `npm run start` | Start production server |
| `npm run lint` | Run configured lint script |

## Backend Integration

The frontend uses a custom HTTP hook (`hooks/use-http.js`) to communicate with the foundation API.

Major integration points include:

| Functionality | API endpoints |
|---|---|
| Registration | `POST /signup` |
| Email verification | `POST /signup-verify` |
| Authentication | `POST /signin` |
| Session validation | `GET /authenticate` |
| Event sponsorship | `POST /queries` |
| Member administration | `GET /admin/allMember` |
| Donation administration | `GET /admin/allDonation` |
| Contribution administration | `GET /admin/allContribution` |

Donation and contribution workflows additionally rely on backend payment-order creation and verification.

## Deployment

The application can be deployed to Vercel or another Node.js-compatible hosting platform.

Before deployment:

1. Configure the Razorpay public key environment variable.
2. Verify backend connectivity and CORS configuration.
3. Configure backend payment credentials and payment verification.
4. Verify Cloudinary image availability.
5. Test registration, authentication, payments, and admin authorization.

## Contributing

Contributions and improvements are welcome.

1. Create a feature branch from `sourik_main`.
2. Follow the existing component and folder conventions.
3. Test affected functionality.
4. Submit a pull request with a clear description of the changes.

---

Built for **Team New Sun Foundation**.
