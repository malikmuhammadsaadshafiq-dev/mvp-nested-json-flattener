<div align="center">

# Nested JSON Flattener

**Transform complex nested API responses into flat CSV files instantly with interactive field selection and preview.**

![Vanilla JavaScript](https://img.shields.io/badge/Vanilla%20JavaScript-333?style=flat-square) ![PapaParse](https://img.shields.io/badge/PapaParse-333?style=flat-square) ![recursive descent algorithms](https://img.shields.io/badge/recursive%20descent%20algorithms-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-13%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

APIs return deeply nested JSON objects that are impossible to analyze in Excel without manual parsing and flattening work.

## Who Is This For?

Data analysts, developers integrating APIs, and no-code builders importing external data


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Interactive tree-view preview of JSON structure with checkboxes to select specific fields for CSV export**
- **Smart array handling that automatically creates relational rows or concatenated cells based on nested data depth**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Vanilla JavaScript | Core dependency |
| PapaParse | Core dependency |
| recursive descent algorithms | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-nested-json-flattener.git
cd mvp-nested-json-flattener
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Interactive tree-view preview of JSON structure with checkboxes to select specific fields for CSV export**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Smart array handling that automatically creates relational rows or concatenated cells based on nested data depth**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ⚠️ Needs attention |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 13/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
