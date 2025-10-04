# Pokemon Collection Tracker

A modern web application for tracking Pokemon card investments and collection portfolio performance.

## Features

- 📊 **Portfolio Dashboard**: Real-time portfolio analytics with profit/loss charts
- 📦 **Collection Management**: Track current Pokemon cards with detailed metadata
- 💰 **Sales Tracking**: Monitor sold items and calculate returns
- 🔄 **Grading Tracker**: Manage cards sent for professional grading
- 📈 **Performance Analytics**: Visual charts showing portfolio value over time
- 🎯 **Single User**: Simplified single-user design (no authentication required)

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **UI**: Tailwind CSS, Radix UI components
- **Database**: Supabase (PostgreSQL)
- **Charts**: Recharts for data visualization
- **Authentication**: None (single user mode)

## Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pokemon-collection-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Create a new Supabase project
   - Get your project URL and anon key
   - Create `.env.local` file:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Set up the database:
   - Run `scripts/create_simple_tables.sql` in Supabase SQL Editor
   - (Optional) Run `scripts/FINAL_EXACT_DATA.sql` to add sample data

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The app uses three main tables:

- `current_items`: Currently owned Pokemon cards
- `sold_items`: Previously sold cards with sales data  
- `grading_items`: Cards being sent for professional grading

## Usage

1. **Dashboard**: View overall portfolio metrics and performance charts
2. **Portfolio**: Add, edit, or manage current collection items
3. **Sold Items**: Track sales history and profit/loss metrics  
4. **Grading**: Manage cards being graded and update when completed

## Deployment

The app is configured for deployment on Vercel:

```bash
npm run build
npm start
```

Make sure to set the environment variables in your deployment platform.

## Project Structure

```
pokemon-collection-tracker/
├── app/                    # Next.js app router pages
├── components/             # React components
├── lib/                    # Utilities and configuration
├── scripts/               # Database migration scripts
└── public/                # Static assets
```

## Contributing

This is a single-user application designed for personal Pokemon collection tracking.
