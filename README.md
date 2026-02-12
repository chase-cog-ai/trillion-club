# The Trillion Dollar Club

A live visualization of companies valued over $1 trillion, tracking historical market cap milestones and illustrating the AI valuation premium.

## Features

- **Live Stock Data**: Pulls real-time market data from Yahoo Finance
- **Milestone Annotations**: Visual markers when companies crossed $500B, $1T, $2T, and $3T
- **AI Premium Tracking**: Highlights AI-related companies and their valuation premiums
- **Apple Stocks-Inspired Design**: Dark theme with clean, modern UI
- **Context Panel**: Explains the semiconductor manufacturing challenges and geopolitical considerations

## The Discussion

This visualization accompanies a conversation about:
- The concentration of semiconductor manufacturing in Taiwan (TSMC)
- The 15-year timeline to diversify chip manufacturing
- How AI involvement has driven a "huge valuation premium"
- The historical shift from $500B to $1T+ market caps

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view.

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/trillion-club)

The easiest way to deploy is via Vercel - just push to GitHub and import the project.

## Tech Stack

- **Next.js 15** - React framework
- **Tailwind CSS** - Styling
- **Recharts** - Interactive charts
- **Lucide React** - Icons
- **Yahoo Finance API** - Live stock data

## Data Notes

- Market caps are estimates based on shares outstanding
- Data refreshes every 5 minutes
- Historical data spans up to 15 years where available
