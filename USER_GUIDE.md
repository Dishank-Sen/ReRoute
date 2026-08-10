# ReRoute User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [For Restaurants](#for-restaurants)
3. [For NGOs](#for-ngos)
4. [Navigation Guide](#navigation-guide)
5. [FAQ](#faq)

---

## Getting Started

### Accessing the Application

1. Open your web browser and navigate to: **http://localhost:5176**
2. You'll land on the **Home Page** showing the public impact dashboard

### First Time Users

**Choose your account type:**
- **Restaurant/Hotel/Cafe?** → Register as Restaurant
- **NGO/Charity/Food Bank?** → Register as NGO

---

## For Restaurants

### Registration

1. **Click "Register as Restaurant"** (on home page or via Sign In modal)
2. **Fill in your details:**
   - **Restaurant Name**: e.g., "Spice Garden Restaurant"
   - **Email**: your-email@restaurant.com (used for login)
   - **Type**: Select Restaurant, Hotel, Cafe, or Canteen
   - **Latitude/Longitude**: Your location (default is Bengaluru - you can update)
   - **Password**: Create a secure password (minimum 6 characters recommended)
   - **Confirm Password**: Re-enter the same password
3. **Click "Register"**
4. ✅ You're now logged in and redirected to your dashboard!

### Reporting Surplus Food

**Step-by-step process:**

1. **Go to Restaurant Dashboard** (click "Restaurant" in navbar)
2. You'll see your restaurant name highlighted in yellow
3. **Click "+ Report Surplus"** button
4. **Fill in the form:**
   - **Quantity**: How many meals? (e.g., 50, 100, 200)
   - **Food Type**: 
     - Mixed Meals (most common)
     - Cooked Meals
     - Packaged Food
     - Fresh Produce
     - Bakery Items
   - **Dietary Type**:
     - Vegetarian
     - Non-Vegetarian
     - Vegan
     - Mixed
5. **Click "Submit Surplus"**
6. ✅ Your surplus is now in the system and will be matched to NGOs!

### Understanding Your Dashboard

**Top Stats:**
- **Historical Surplus**: Your average weekly surplus
- **Total Events**: Number of times you've reported surplus
- **Success Rate**: Percentage of your surplus that got matched to NGOs

**Surplus History:**
Each event shows:
- **Status**: 
  - 🟡 **Available**: Waiting to be matched
  - 🟢 **Assigned**: Matched to an NGO
  - 🔵 **Collected**: NGO has picked it up
- **Food Type**: What kind of food
- **Quantity**: Number of meals
- **Dietary Type**: Vegetarian/Non-vegetarian/etc
- **Confidence**: System confidence in the match

### Best Practices

✅ **DO:**
- Report surplus as soon as you know it's available
- Be accurate with quantities
- Specify dietary types clearly
- Report regularly to build reliability score

❌ **DON'T:**
- Over-report quantities (creates waste)
- Mix food types without marking as "Mixed"
- Report expired food
- Cancel after an NGO is assigned

---

## For NGOs

### Registration

1. **Click "Register as NGO"** (on home page or via Sign In modal)
2. **Fill in your details:**
   - **NGO Name**: e.g., "Hope Foundation"
   - **Email**: your-email@ngo.org (used for login)
   - **Location**: Service area, e.g., "Indiranagar, Bengaluru"
   - **Latitude/Longitude**: Your base location
   - **Daily Capacity**: How many meals can you handle per day? (e.g., 150)
   - **Password**: Create a secure password
   - **Confirm Password**: Re-enter the same password
3. **Click "Register"**
4. ✅ You're now logged in!

### Viewing Assigned Surplus

**What you'll see:**

1. **Go to NGO Dashboard** (click "NGO" in navbar)
2. Your NGO name is highlighted in yellow
3. **Dashboard shows:**
   - **Daily Capacity**: Your maximum capacity
   - **Service Radius**: How far you can travel (default 10km)
   - **Active Assignments**: Current surplus assigned to you
   - **Meals Received**: Total meals you've collected

**Assigned Events Section:**
- Shows all surplus food matched to your NGO
- Each event displays:
  - Restaurant name and ID
  - Quantity of meals
  - Food type and dietary type
  - Distance from your location
  - Status (assigned/collected)

### How Matching Works

The system automatically matches surplus to your NGO based on:
- **Distance**: Within your service radius
- **Capacity**: You have room for the meals
- **Food Type**: Matches what you accept
- **Dietary Preferences**: Matches your accepted types
- **Priority**: Closest available NGO gets first priority

### Best Practices

✅ **DO:**
- Keep your daily capacity updated
- Pick up assigned surplus promptly
- Build reliability by consistent collection
- Update status when collected

❌ **DON'T:**
- Accept more than your capacity
- Miss pickups (reduces your reliability score)
- Let food expire after assignment

---

## Navigation Guide

### Navbar Structure

**Left Side - Navigation:**
- 🏠 **Home**: Public impact dashboard
- 📊 **Operations**: Control center (admin view)
- 🍴 **Restaurant**: Restaurant dashboard
- 👥 **NGO**: NGO dashboard
- 📄 **Impact**: Detailed impact reports

**Right Side - User:**
- **When logged out**: "Sign In" button
- **When logged in**: Your name + "Logout" button

### Page Descriptions

#### 1. **Home Page** (Public)
- Real-time statistics (meals recovered, restaurants, NGOs)
- India food wastage heatmap
- Monthly recovery trends
- Environmental impact metrics
- Registration buttons

#### 2. **Operations Control Center**
- Live map of all restaurants and NGOs
- Priority queue of surplus events
- Explainable matching system
- Route optimization tools
- System-wide performance metrics

#### 3. **Restaurant Dashboard** (Requires restaurant login)
- Report new surplus
- View surplus history
- Track success rate
- Monitor statistics

#### 4. **NGO Dashboard** (Requires NGO login)
- View assigned surplus
- Track capacity utilization
- Monitor service radius
- See meals received

#### 5. **Impact Dashboard**
- Comprehensive impact data
- Environmental savings calculations
- State-wise analysis
- Monthly trends
- Success stories

---

## FAQ

### General Questions

**Q: Do I need to pay to use ReRoute?**
A: No, ReRoute is completely free for both restaurants and NGOs.

**Q: What areas does ReRoute cover?**
A: Currently operational in major Indian cities. The system uses location-based matching within configurable service radii.

**Q: Is my data secure?**
A: Your login credentials are stored securely. Note: This is a prototype - for production use, additional security measures would be implemented.

### For Restaurants

**Q: How quickly will my surplus be matched?**
A: The system matches in real-time. Once you report surplus, it's immediately available to nearby NGOs.

**Q: What if no NGO picks up my surplus?**
A: The event stays "available" until matched or you can cancel it. The system continuously looks for matches.

**Q: Can I see which NGO is assigned to my surplus?**
A: Yes, once assigned, you'll see the NGO details in your surplus history.

**Q: What if I need to cancel a surplus report?**
A: Contact support or use the cancel feature (if implemented). Avoid canceling after an NGO is assigned.

**Q: How is my "reliability score" calculated?**
A: Based on successful pickups, accuracy of reports, and consistency over time.

### For NGOs

**Q: How do I increase my daily capacity?**
A: Currently set during registration. Contact support to update your capacity settings.

**Q: Can I choose which restaurants to pick up from?**
A: The system auto-matches based on compatibility. You can view assigned events and plan accordingly.

**Q: What if I can't pick up an assigned surplus?**
A: Contact the restaurant or support immediately. Missed pickups affect your reliability score.

**Q: How far can I service?**
A: Default service radius is 10km. This can be adjusted based on your vehicle and capacity.

**Q: Can I see upcoming/future surplus?**
A: Currently shows real-time available surplus. Forecasting features may be added in future updates.

### Technical Questions

**Q: What browsers are supported?**
A: Modern browsers - Chrome, Firefox, Safari, Edge (latest versions).

**Q: Can I access this on mobile?**
A: Yes, the interface is responsive and works on mobile devices.

**Q: What if I forget my password?**
A: Password reset feature is planned. Currently, contact support with your registered email.

**Q: Can I have multiple restaurants under one account?**
A: Not currently. Each restaurant needs a separate account with unique email.

**Q: Is there an API for integration?**
A: Yes! API endpoints are available. See README.md for documentation.

### Troubleshooting

**Q: I can't sign in - says "Invalid credentials"**
A: Double-check your email and password. Make sure you're selecting the correct user type (Restaurant vs NGO).

**Q: My surplus form won't submit**
A: Ensure all required fields are filled. Check that quantity is a positive number.

**Q: The page is loading slowly**
A: Check your internet connection. Refresh the page. Clear browser cache if issues persist.

**Q: I don't see my surplus in the history**
A: Refresh the page. If still not visible, it may not have been submitted - try again.

**Q: Logout button doesn't work**
A: Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R). Clear localStorage if needed.

---

## Contact & Support

**Need help?**
- Check this guide first
- Review the README.md for technical details
- Report issues on GitHub (if applicable)
- Contact system administrator

**Want to contribute?**
- Submit feature requests
- Report bugs
- Contribute code via pull requests

---

## Quick Reference Card

### Restaurant Quick Start
```
1. Register → Login
2. Go to Restaurant Dashboard
3. Click "+ Report Surplus"
4. Fill: Quantity, Food Type, Dietary Type
5. Submit → Done!
```

### NGO Quick Start
```
1. Register → Login
2. Go to NGO Dashboard
3. View Assigned Surplus
4. Plan pickup routes
5. Update status after collection
```

### Keyboard Shortcuts
- No specific keyboard shortcuts currently implemented

---

**Last Updated**: August 2026  
**Version**: 1.0  
**Platform**: ReRoute Food Recovery Network
