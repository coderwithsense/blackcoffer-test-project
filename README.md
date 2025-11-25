# Blackcoffer Data Visualization Dashboard

An interactive, modern web dashboard for visualizing and analyzing data insights from the Blackcoffer dataset. Built with Next.js 16, React 19, TypeScript, and Recharts.

![Dashboard Preview](https://img.shields.io/badge/Next.js-16.0.4-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

### **Interactive Visualizations**
- **8 Key Variables**: Intensity, Likelihood, Relevance, Year, Country, Topics, Region, City
- **Multiple Chart Types**: Bar charts, line charts, area charts, scatter plots, pie charts, and donut charts
- **Real-time Updates**: Charts update instantly based on filter selections

### **Advanced Filtering System**
All filters work in combination to provide precise data views:
- **End Year Filter**: Multi-select year ranges
- **Topics Filter**: Searchable topic selection
- **Sector Filter**: Industry sector filtering
- **Region Filter**: Geographic region selection
- **PEST Filter**: Political, Economic, Social, Technological analysis
- **Source Filter**: Data source filtering (searchable)
- **Country Filter**: Country-based filtering (searchable)
- **City Filter**: City-level filtering (searchable)
- **Reset Functionality**: One-click filter reset

### **Modern UI/UX**
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Glassmorphism Effects**: Modern card designs with backdrop blur
- **Smooth Animations**: Polished transitions and hover effects
- **Gradient Accents**: Vibrant color palette with custom gradients

### **Performance Optimized**
- **Client-Side Filtering**: Fast, in-memory data filtering
- **Lazy Loading**: Efficient component rendering
- **Optimized Bundle**: Tree-shaking and code splitting

## 📊 Dashboard Components

### Statistics Overview
- **Average Intensity**: Computed across all filtered data points
- **Average Likelihood**: Mean likelihood score
- **Average Relevance**: Mean relevance score
- **Total Records**: Dynamic count based on active filters

### Visualizations

1. **Intensity by Sector** (Horizontal Bar Chart)
   - Shows top 10 sectors by average intensity
   - Color-coded bars with tooltips

2. **Likelihood vs Relevance** (Scatter Plot)
   - Correlation analysis between likelihood and relevance
   - Bubble size represents intensity
   - Interactive data points

3. **Trends Over Years** (Multi-Line Chart)
   - Intensity, likelihood, and relevance trends
   - Time-series analysis
   - Legend for easy metric identification

4. **Relevance Over Time** (Area Chart)
   - Smooth gradient area visualization
   - Year-based relevance tracking

5. **Top Countries** (Horizontal Bar Chart)
   - Top 15 countries by data point count
   - Easy comparison of geographic distribution

6. **Top Topics** (Pie Chart)
   - Top 8 topics by frequency
   - Percentage labels
   - Color-coded segments

7. **Regional Distribution** (Donut Chart)
   - Geographic region breakdown
   - Percentage-based visualization
   - Interactive legend

8. **Top Cities** (Vertical Bar Chart)
   - Top 10 cities by data points
   - Rotated labels for readability

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository** (or use the existing folder)
   ```bash
   cd /Users/rmvfsx/Documents/Job/_Tests/blackcoffer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
blackcoffer/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── data/
│   │   │       ├── route.ts           # Main data API with filters
│   │   │       ├── stats/
│   │   │       │   └── route.ts       # Statistics API
│   │   │       └── filters/
│   │   │           └── route.ts       # Filter options API
│   │   ├── globals.css                # Global styles & utilities
│   │   ├── layout.tsx                 # Root layout
│   │   └── page.tsx                   # Main dashboard page
│   ├── components/
│   │   ├── charts/
│   │   │   ├── IntensityChart.tsx     # Intensity visualization
│   │   │   ├── LikelihoodChart.tsx    # Likelihood scatter plot
│   │   │   ├── RelevanceChart.tsx     # Relevance area chart
│   │   │   ├── YearChart.tsx          # Multi-line trends
│   │   │   ├── CountryChart.tsx       # Country distribution
│   │   │   ├── TopicsChart.tsx        # Topics pie chart
│   │   │   ├── RegionChart.tsx        # Regional donut chart
│   │   │   └── CityChart.tsx          # City bar chart
│   │   ├── dashboard/
│   │   │   └── FilterPanel.tsx        # Comprehensive filter UI
│   │   └── ui/
│   │       ├── StatCard.tsx           # Reusable stat cards
│   │       └── LoadingSpinner.tsx     # Loading indicator
│   ├── hooks/
│   │   └── useData.ts                 # Custom React hooks
│   └── lib/
│       ├── data/
│       │   └── jsondata.json          # Source data (1000 records)
│       ├── types.ts                   # TypeScript interfaces
│       └── utils.ts                   # Utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🛠️ Technology Stack

### Core
- **Framework**: Next.js 16.0.4 (App Router)
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS v4

### Charts & Visualization
- **Primary**: Recharts 2.10.4 (responsive charts)
- **Additional**: D3.js 7.8.5 (advanced visualizations)
- **Chart.js**: 4.4.1 (alternative chart types)

### Utilities
- **Date Handling**: date-fns 3.0.6
- **Class Management**: clsx 2.1.0

## 📡 API Routes

### GET `/api/data`
Fetches filtered data from JSON file.

**Query Parameters**:
- `endYear`: Comma-separated years
- `topics`: Comma-separated topics
- `sector`: Comma-separated sectors
- `region`: Comma-separated regions
- `pestle`: Comma-separated PEST types
- `source`: Comma-separated sources
- `country`: Comma-separated countries
- `city`: Comma-separated cities

**Example**:
```
/api/data?sector=Energy&region=Northern%20America&topics=oil,gas
```

**Response**:
```json
{
  "success": true,
  "data": [...],
  "count": 150,
  "totalCount": 1000
}
```

### GET `/api/data/stats`
Returns pre-computed statistics.

**Response**:
```json
{
  "success": true,
  "stats": {
    "totalRecords": 1000,
    "avgIntensity": 12.5,
    "avgLikelihood": 3.2,
    "avgRelevance": 2.8,
    "topSectors": [...],
    "topTopics": [...],
    "topCountries": [...],
    "topRegions": [...]
  }
}
```

### GET `/api/data/filters`
Returns all unique filter values for dropdowns.

**Response**:
```json
{
  "success": true,
  "filters": {
    "endYear": ["2017", "2018", ...],
    "topics": ["oil", "gas", ...],
    "sector": ["Energy", "Environment", ...],
    ...
  }
}
```

## 🎨 Design Philosophy

### Color Palette
- **Primary**: Indigo (#6366f1) - Main actions and intensity
- **Secondary**: Pink (#ec4899) - Likelihood and accents
- **Success**: Green (#10b981) - Relevance and positive indicators
- **Warning**: Amber (#f59e0b) - Countries and alerts

### Gradient Themes
- **Primary Gradient**: Purple to violet (#667eea → #764ba2)
- **Secondary Gradient**: Pink to red (#f093fb → #f5576c)
- **Success Gradient**: Blue to cyan (#4facfe → #00f2fe)
- **Warning Gradient**: Pink to yellow (#fa709a → #fee140)

### Typography
- **Font**: Geist Sans (primary), Geist Mono (code)
- **Headings**: Bold, 1.5-2.5rem
- **Body**: Regular, 0.875-1rem

## 🧪 Testing

### Manual Testing Checklist
- [ ] Dashboard loads without errors
- [ ] All 8 charts render with data
- [ ] Filter panel opens/closes smoothly
- [ ] Each filter type works individually
- [ ] Multiple filters work in combination
- [ ] Reset filters button clears all selections
- [ ] Charts update when filters change
- [ ] Hover interactions work on all charts
- [ ] Responsive design works on mobile (< 768px)
- [ ] Dark mode toggles correctly
- [ ] Loading states appear during data fetch

### Development Server
```bash
npm run dev
```
Visit http://localhost:3000

### Production Build
```bash
npm run build
npm start
```

## 📝 Data Source

The dashboard uses `src/lib/data/jsondata.json` containing 1000+ data points with fields:
- end_year, start_year
- intensity, likelihood, relevance
- sector, topic, region, country, city
- pestle, source, swot
- insight, title, url
- added, published dates

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
The project can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway
- Render

## 📄 License

MIT License - Feel free to use this project for your portfolio or assignments.

## 👨‍💻 Author

Created as part of the Blackcoffer assignment for data visualization dashboard development.

## 🙏 Acknowledgments

- **Blackcoffer** for the assignment and dataset
- **Recharts Team** for the excellent charting library
- **Next.js Team** for the amazing framework
- **Vercel** for hosting and deployment

---

**Built with ❤️ using Next.js, React, and Modern Web Technologies**
