# RFID Attendance PWA

Progressive Web App for RFID student attendance system that consumes data from ThingsBoard, providing real-time dashboard and mobile access with a single codebase.

## Features

- Real-time attendance monitoring
- Student personal attendance view
- Admin/Dosen dashboard
- PWA support (installable on mobile)
- Responsive design
- ThingsBoard integration

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI:** React + TailwindCSS
- **PWA:** next-pwa
- **Data:** ThingsBoard REST API
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- ThingsBoard instance running
- Git installed

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rfid-attendance-pwa
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your ThingsBoard configuration:
```env
NEXT_PUBLIC_THINGSBOARD_URL=http://your-thingsboard-url:8080
NEXT_PUBLIC_THINGSBOARD_DEVICE_TOKEN=your-device-token
THINGSBOARD_USERNAME=your-username
THINGSBOARD_PASSWORD=your-password
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Usage

### Login
- Use your ThingsBoard credentials to login
- Username: Your ThingsBoard user email
- Password: Your ThingsBoard user password
- The app will authenticate with ThingsBoard and fetch real data

### Dashboard
- View real-time attendance data
- Monitor student presence
- Check attendance statistics

### PWA Installation
- Open the app in a mobile browser
- Tap "Add to Home Screen" (iOS) or "Install App" (Android)
- Use as a native app

## Project Structure

```
rfid-attendance-pwa/
├── src/
│   ├── app/
│   │   ├── login/          # Login page
│   │   ├── dashboard/      # Main dashboard
│   │   └── page.tsx        # Home (redirects to login)
│   └── lib/
│       ├── thingsboard.ts  # ThingsBoard API client
│       └── utils.ts        # Utility functions
├── public/                 # Static assets
└── package.json
```

## Development

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Self-hosted
```bash
npm run build
npm start
```

## Future Enhancements

- [ ] Export reports (Excel/PDF)
- [ ] Email notifications
- [ ] Advanced filtering
- [ ] Offline support
- [ ] Push notifications

## License

MIT
