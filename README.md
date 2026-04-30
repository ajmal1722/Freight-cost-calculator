# LogiCalc Freight Engine

## Overview

LogiCalc is a single-page logistics freight cost calculator built to provide instant, transparent cost estimates for international shipping. It evaluates user inputs for cargo weight and volume, determines the chargeable basis according to standard logistics metrics, and generates an itemized cost breakdown.

## Features

- Dynamic calculation of chargeable volume based on physical dimensions versus volumetric weight.
- Itemized breakdown of ocean freight costs and optional documentation fees.
- Real-time input validation and type coercion.
- Graceful error handling for calculation failures via error boundaries.
- Fully responsive, component-driven UI.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod

## Calculation Logic

The freight calculation follows standard shipping industry logic, pivoting between actual volume and weight-based volume to determine the chargeable basis.

- **Weight CBM:** Calculated by dividing the gross weight (kg) by a standard density factor (500).
- **Chargeable CBM:** The greater value between the Weight CBM and the Actual Volume.
- **Freight Cost:** Chargeable CBM multiplied by a base rate of $265.
- **Documentation Fee:** A flat fee of $150, applied conditionally based on user selection.
- **Total Cost:** The sum of the Freight Cost and Documentation Fee.

## UI/UX Highlights

- **Separation of Concerns:** The application cleanly separates the data input form from the result breakdown, utilizing a shared state container for seamless updates.
- **Analytical Matrix:** The breakdown visually compares the volumetric weight against the actual volume to clarify the chargeable basis to the user.
- **Data Validation:** Zod schema validation ensures robust handling of empty states, numeric coercion, and edge cases before computation.
- **Component Modularity:** Complex views are broken down into atomic components to maintain code readability and predictability.

## Getting Started

### Prerequisites

Ensure you have Node.js (v18 or higher) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd ziron-pro-task
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`.

## Folder Structure

```text
/
├── app/
│   └── page.tsx                 # Main application entry point (Server Component)
├── components/
│   ├── breakdown/               # Modular components for the cost breakdown view
│   ├── ui/                      # Reusable UI primitives (Buttons, Inputs, Typography)
│   ├── ErrorBoundary.tsx        # Fallback UI for computation errors
│   ├── FreightCalculator.tsx    # State container managing Form and Breakdown
│   ├── FreightCostBreakdown.tsx # Assembled breakdown view
│   └── QuoteForm.tsx            # User input form
├── lib/
│   ├── calculator.ts            # Core business logic and constants
│   └── utils.ts                 # Shared utility functions
└── types/
    └── quote.ts                 # Zod schemas and TypeScript interfaces
```

## Deployment

This Next.js application is optimized for deployment on Vercel.

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket).
2. Import the project into your Vercel dashboard.
3. Vercel will automatically detect Next.js and apply the correct build settings.
4. Deploy.

## Future Improvements

- **Unit Testing:** Implement test coverage (e.g., using Vitest or Jest) for the core logic in `calculator.ts` to ensure stability across edge cases.
- **State Persistence:** Utilize `localStorage` or URL query parameters to maintain form state across page reloads.
- **API Integration:** Transition the simulated calculation delay to a real backend API call for dynamic rate fetching.
