# Getting Started with ReRoute

## 🚀 5-Minute Setup

### Step 1: Prerequisites Check
```bash
node --version    # Should be 20.x or higher
docker --version  # Should be installed
npm --version     # Should be 9.x or higher
```

### Step 2: Installation
```bash
# Clone and navigate to project
cd /mnt/data/surplus

# Install all dependencies
npm install
```

### Step 3: Start Database
```bash
# Start PostgreSQL in Docker
docker-compose up -d

# Verify it's running
docker ps | grep reroute-postgres
```

### Step 4: Initialize Database
```bash
# Run schema and seed data
npm run db:init
```

### Step 5: Start Application
```bash
# Start both frontend and backend
npm run dev
```

✅ **Done!** Open http://localhost:5176 in your browser.

---

## 📋 What You'll See

### First Launch

1. **Home Page** opens automatically
2. You'll see:
   - Impact statistics (meals recovered, restaurants, NGOs)
   - India food wastage heatmap
   - Monthly trends charts
   - Registration buttons

### Test the Authentication

#### Option 1: Use Test Accounts

**Restaurant:**
```
Email: test@restaurant.com
Password: test123
```

**NGO:**
```
Email: test@ngo.org
Password: test123
```

#### Option 2: Register New Account

1. Click "Register as Restaurant" or "Register as NGO"
2. Fill in the form
3. Click "Register"
4. You're automatically logged in!

---

## 🎯 Quick Tour

### For Restaurants (5 minutes)

1. **Sign in** as restaurant (use test@restaurant.com)
2. **Click "Restaurant"** in navbar
3. **Click "+ Report Surplus"**
4. Fill in:
   - Quantity: 50
   - Food Type: Mixed Meals
   - Dietary: Vegetarian
5. **Click "Submit Surplus"**
6. ✅ See your event in "Surplus History"

### For NGOs (3 minutes)

1. **Sign in** as NGO (use test@ngo.org)
2. **Click "NGO"** in navbar
3. **View assigned surplus** in the dashboard
4. See capacity, service radius, and active assignments

### Operations Center (2 minutes)

1. **Click "Operations"** in navbar
2. Explore:
   - Live map with markers
   - Priority queue
   - Matching recommendations
   - Route optimization

---

## 🛠️ Development Workflow

### File Structure You'll Work With

```
frontend/src/components/
├── HomePage.tsx              # Landing page
├── NavBar.tsx                # Navigation bar
├── AuthModal.tsx             # Sign in/Register modal
├── RestaurantDashboard.tsx   # Restaurant view
├── NGODashboard.tsx          # NGO view
└── ControlCenter.tsx         # Operations center

backend/src/routes/
├── auth.ts                   # Authentication endpoints
├── restaurants.ts            # Restaurant CRUD
├── ngos.ts                   # NGO CRUD
└── surplus.ts                # Surplus events CRUD
```

### Making Changes

**Frontend changes** (hot reload enabled):
1. Edit files in `frontend/src/`
2. Save
3. Browser auto-refreshes

**Backend changes**:
1. Edit files in `backend/src/`
2. Save
3. TypeScript recompiles
4. Nodemon auto-restarts

**Database schema changes**:
1. Edit `schema.sql`
2. Restart database: `docker-compose restart`
3. Reinitialize: `npm run db:init`

### Common Development Tasks

**Add a new API endpoint:**
```typescript
// backend/src/routes/myroute.ts
import { Router } from 'express'
const router = Router()

router.get('/my-endpoint', async (req, res) => {
  res.json({ message: 'Hello!' })
})

export default router

// Then add to backend/src/server.ts:
import myRoutes from './routes/myroute.js'
app.use('/api/my', myRoutes)
```

**Add a new frontend component:**
```tsx
// frontend/src/components/MyComponent.tsx
import React from 'react'

export const MyComponent: React.FC = () => {
  return <div>My Component</div>
}

// Import in App.tsx or parent component
import { MyComponent } from './components/MyComponent'
```

---

## 🔍 Verifying Everything Works

### Backend Health Check
```bash
curl http://localhost:5000/health
# Expected: {"status":"ok","timestamp":"..."}
```

### Database Connection
```bash
docker exec -it reroute-postgres psql -U postgres -d reroute_db -c "SELECT COUNT(*) FROM restaurants;"
# Expected: count
#          -------
#           32
```

### API Endpoints Test
```bash
# Get all restaurants
curl http://localhost:5000/api/restaurants

# Get all NGOs
curl http://localhost:5000/api/ngos

# Get all surplus events
curl http://localhost:5000/api/surplus
```

### Frontend Check
- Open http://localhost:5176
- Should see home page with statistics
- Click around - no console errors

---

## 🐛 Common Issues & Fixes

### Issue: Port 5000 already in use
```bash
# Fix: Kill the process
lsof -ti:5000 | xargs kill -9
npm run dev
```

### Issue: Port 5176 already in use
```bash
# Fix: Kill the process
lsof -ti:5176 | xargs kill -9
npm run dev
```

### Issue: Database connection failed
```bash
# Fix: Restart Docker container
docker-compose down
docker-compose up -d
npm run db:init
npm run dev
```

### Issue: TypeScript compilation errors
```bash
# Fix: Rebuild
npm run build
npm run dev
```

### Issue: Frontend not loading
```bash
# Fix: Clear cache and rebuild
rm -rf node_modules/.vite
npm run dev
```

### Issue: "Cannot find module" errors
```bash
# Fix: Clean reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
npm run dev
```

---

## 📚 Next Steps

### Learn the Codebase

1. **Read README.md** - Complete project overview
2. **Read USER_GUIDE.md** - Understand user workflows
3. **Explore `schema.sql`** - Database structure
4. **Browse components** - UI implementation
5. **Review API routes** - Backend logic

### Development Checklist

- [ ] Install all prerequisites
- [ ] Clone repository
- [ ] Install dependencies
- [ ] Start database
- [ ] Initialize schema
- [ ] Start dev servers
- [ ] Test registration
- [ ] Test surplus reporting
- [ ] Test NGO view
- [ ] Explore operations center
- [ ] Review code structure
- [ ] Make a small change
- [ ] Test the change
- [ ] Commit your work

### Useful Commands Reference

```bash
# Development
npm run dev              # Start everything
npm run server:dev       # Backend only
npm run client:dev       # Frontend only

# Build
npm run build            # Build everything
npm run server:build     # Backend only
npm run client:build     # Frontend only

# Database
npm run db:init          # Initialize schema
docker-compose up -d     # Start database
docker-compose down      # Stop database
docker-compose restart   # Restart database

# Debugging
docker logs reroute-postgres           # Database logs
docker exec -it reroute-postgres psql  # Access PostgreSQL CLI

# Cleanup
rm -rf node_modules       # Remove dependencies
rm -rf dist               # Remove build output
docker-compose down -v    # Stop and remove volumes
```

---

## 🎓 Learning Resources

### Technologies Used

- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/
- **Express.js**: https://expressjs.com/
- **PostgreSQL**: https://www.postgresql.org/docs/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vite**: https://vitejs.dev/

### Project-Specific Patterns

1. **API Client Pattern**: `frontend/src/utils/api.ts`
2. **Component Structure**: `frontend/src/components/`
3. **Route Handlers**: `backend/src/routes/`
4. **Database Queries**: `backend/src/db/connection.ts`

---

## 💡 Pro Tips

1. **Use the dev tools**: Open browser DevTools (F12) to see console logs
2. **Watch the terminal**: Backend logs show API requests
3. **Hot reload**: Save files and see changes instantly
4. **Test accounts**: Use provided test accounts for quick testing
5. **Database GUI**: Use pgAdmin or DBeaver to visualize database
6. **API testing**: Use Postman or curl for endpoint testing
7. **Git branches**: Create feature branches for new work
8. **Console logs**: Add `console.log()` for debugging
9. **TypeScript errors**: Check terminal for compilation errors
10. **Network tab**: Use browser DevTools Network tab to debug API calls

---

## ✅ Success Checklist

You're ready when you can:

- [ ] Start the application without errors
- [ ] See the home page with statistics
- [ ] Register a new restaurant account
- [ ] Log in as a restaurant
- [ ] Report surplus food
- [ ] See surplus in history
- [ ] Log out
- [ ] Log in as an NGO
- [ ] View assigned surplus
- [ ] Navigate all pages without errors
- [ ] Make a code change and see it reflected

---

## 🤝 Need Help?

1. Check **README.md** for detailed documentation
2. Check **USER_GUIDE.md** for user workflows
3. Check **FAQ section** in USER_GUIDE.md
4. Review **GitHub issues** (if applicable)
5. Ask in team chat/forum
6. Contact project maintainer

---

**Happy Coding! 🚀**

Your first PR could be:
- Add a new feature
- Fix a bug
- Improve documentation
- Add tests
- Enhance UI/UX
