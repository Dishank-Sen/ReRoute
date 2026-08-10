# ReRoute — Intelligent Food Recovery Network

ReRoute is a full-stack food recovery platform that connects restaurants with surplus food to NGOs serving communities in need. The system features real-time matching, route optimization, and impact tracking across India.

```text
Restaurant surplus → Constraint-based NGO matching → Route optimization → Food delivery
```

## 🚀 Quick Start

### Prerequisites
- **Node.js 20+**
- **Docker & Docker Compose** (for PostgreSQL database)
- **npm** (comes with Node.js)

### Installation & Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd surplus
```

2. **Install dependencies**
```bash
npm install
```

3. **Start PostgreSQL database**
```bash
docker-compose up -d
```

4. **Initialize the database**
```bash
npm run db:init
```

5. **Start the application**
```bash
npm run dev
```

The application will start:
- **Frontend**: http://localhost:5176 (or next available port)
- **Backend API**: http://localhost:5000
- **Database**: PostgreSQL on port 5432

## 📖 How to Use the Application

### 1. **Home Page** (Public Access)
When you first open the application, you'll see:
- **Impact Dashboard**: Real-time statistics showing meals recovered, food wasted, active restaurants, and partner NGOs
- **India Heatmap**: Food wastage and shortage distribution across major states
- **Monthly Trends**: Visual charts tracking recovery vs waste over time
- **Environmental Impact**: CO2 savings, equivalent trees planted, and water saved
- **Call to Action**: Register buttons for restaurants and NGOs

### 2. **Register as a Restaurant**

**Step-by-step:**
1. Click **"Register as Restaurant"** button on the home page (or click "Sign In" → switch mode)
2. Fill in the registration form:
   - **Restaurant Name**: Your establishment name
   - **Email**: Your contact email (used for login)
   - **Type**: Restaurant, Hotel, Cafe, or Canteen
   - **Latitude/Longitude**: Your location coordinates (default: Bengaluru)
   - **Password**: Create a secure password
   - **Confirm Password**: Re-enter your password
3. Click **"Register"**
4. You'll be automatically logged in after successful registration

**What you can do as a Restaurant:**
- **Report Surplus Food**: Go to the Restaurant Dashboard
- Fill in surplus details:
  - **Quantity**: Number of meals available
  - **Food Type**: Mixed Meals, Cooked Meals, Packaged, Produce, or Bakery
  - **Dietary Type**: Vegetarian, Non-Vegetarian, Vegan, or Mixed
- **Track History**: View all your surplus events and their status (available/assigned)
- **View Stats**: See your historical surplus, total events, and success rate

### 3. **Register as an NGO**

**Step-by-step:**
1. Click **"Register as NGO"** button on the home page
2. Fill in the registration form:
   - **NGO Name**: Your organization name
   - **Email**: Your contact email (used for login)
   - **Location**: Your service area (e.g., "Bengaluru, Karnataka")
   - **Latitude/Longitude**: Your location coordinates
   - **Daily Capacity**: Number of meals you can handle per day
   - **Password**: Create a secure password
   - **Confirm Password**: Re-enter your password
3. Click **"Register"**
4. You'll be automatically logged in

**What you can do as an NGO:**
- **View Assigned Food**: See all surplus food matched to your NGO
- **Track Capacity**: Monitor your daily capacity vs current load
- **View Stats**: See meals received, service radius, and utilization rate
- **Accept Assignments**: View details of assigned surplus events

### 4. **Sign In**

**For existing users:**
1. Click **"Sign In"** button in the navbar
2. Select **User Type**: Restaurant or NGO
3. Enter your **Email** and **Password**
4. Click **"Sign In"**

After signing in:
- The navbar shows **your name** and a **Logout** button
- You're automatically redirected to your dashboard
- Your account is auto-selected (no need to pick from dropdown)

### 5. **Operations Control Center** (Admin View)

Access via navbar → **"Operations"**

**Features:**
- **Live Map**: Real-time view of all restaurants and NGOs
- **Priority Queue**: Surplus events sorted by urgency
- **Matching System**: Explainable constraint-based NGO matching
  - Distance constraints
  - Capacity matching
  - Food type compatibility
  - Dietary preferences
- **Route Optimization**: Calculate optimal delivery routes
- **Performance Metrics**: System-wide statistics

### 6. **Impact Dashboard**

Access via navbar → **"Impact"**

**View comprehensive impact data:**
- Total meals recovered across the network
- Environmental savings (CO2, water, equivalent trees)
- State-wise heatmaps
- Monthly trends and projections
- Food type distribution
- Success stories and testimonials

## 🏗️ Project Structure

```text
surplus/
├── frontend/                  # React + TypeScript frontend
│   ├── src/
│   │   ├── components/       # UI components
│   │   │   ├── HomePage.tsx
│   │   │   ├── NavBar.tsx
│   │   │   ├── AuthModal.tsx
│   │   │   ├── RestaurantDashboard.tsx
│   │   │   ├── NGODashboard.tsx
│   │   │   └── ControlCenter.tsx
│   │   ├── styles/           # CSS and theme files
│   │   ├── utils/            # API client
│   │   └── types/            # TypeScript types
│   └── index.html
├── backend/                   # Express.js backend
│   ├── src/
│   │   ├── routes/           # API endpoints
│   │   │   ├── auth.ts       # Authentication
│   │   │   ├── restaurants.ts
│   │   │   ├── ngos.ts
│   │   │   └── surplus.ts
│   │   ├── db/               # Database connection
│   │   └── server.ts
│   └── tsconfig.json
├── docker-compose.yml         # PostgreSQL container
├── schema.sql                 # Database schema
└── package.json
```

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start both frontend & backend in dev mode
npm run server:dev       # Start backend only
npm run client:dev       # Start frontend only

# Build
npm run build            # Build both frontend & backend
npm run server:build     # Compile TypeScript backend
npm run client:build     # Build production frontend

# Database
npm run db:init          # Initialize database with schema
npm run db:seed          # Seed database with sample data

# Production
npm start                # Start production server
```

## 🗄️ Database Schema

**Tables:**
- **restaurants**: Provider information (name, type, location, capacity)
- **ngos**: Partner NGO details (name, location, capacity, accepted food types)
- **surplus_events**: Food surplus records (quantity, type, status, assignments)
- **vehicles**: Delivery fleet management
- **assignments**: Matches between surplus and NGOs
- **routes**: Optimized delivery routes

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register/restaurant` - Register new restaurant
- `POST /api/auth/register/ngo` - Register new NGO
- `POST /api/auth/signin` - Sign in (restaurant or NGO)

### Data Access
- `GET /api/restaurants` - List all restaurants
- `GET /api/ngos` - List all NGOs
- `GET /api/surplus` - List all surplus events
- `POST /api/surplus` - Create new surplus event

### Operations
- `POST /api/matching/recommend` - Get NGO recommendations for surplus
- `POST /api/routes/optimize` - Calculate optimal routes
- `POST /api/hubs/optimize` - Optimize collection hubs
- `POST /api/simulation/run` - Run matching simulation

## 🎨 Technology Stack

**Frontend:**
- React 18 with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- shadcn/ui (UI components)
- Recharts (data visualization)
- Lucide React (icons)

**Backend:**
- Node.js + Express.js
- TypeScript
- PostgreSQL (database)
- Docker (containerization)

## 📊 Data Provenance

| Category | Used for | UI Label |
| --- | --- | --- |
| Source-backed | Public India food-waste / GHI context | `SOURCE-BACKED` |
| Real-time | Database-driven metrics | Live statistics |
| Synthetic | Demo restaurants, NGOs, events | `SIMULATED DATA` |
| Model output | Matching, routing, and hubs | `MODEL OUTPUT` |

## 🔒 Security Notes

**Current Implementation:**
- Basic authentication (email/password)
- Passwords stored in plain text (⚠️ **NOT production-ready**)
- No session management or JWT tokens
- Email stored in existing database fields temporarily

**For Production:**
- Implement bcrypt password hashing
- Add JWT-based authentication
- Create dedicated users table
- Add role-based access control (RBAC)
- Implement rate limiting
- Add HTTPS/SSL encryption

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill processes on specific ports
lsof -ti:5000 | xargs kill -9   # Backend
lsof -ti:5176 | xargs kill -9   # Frontend
```

### Database connection issues
```bash
# Restart PostgreSQL container
docker-compose restart

# Check if container is running
docker ps | grep reroute-postgres
```

### Build errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📝 Test Accounts

**Restaurant:**
- Email: `test@restaurant.com`
- Password: `test123`

**NGO:**
- Email: `test@ngo.org`
- Password: `test123`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- India food waste data from public sources
- Global Hunger Index (GHI) context
- Open-source libraries and frameworks
