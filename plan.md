# Build "ReRoute" — Intelligent Food Recovery & Redistribution Network

You are a senior full-stack engineer and applied-optimization engineer.

Build a polished, technically credible full-stack project called:

**ReRoute — Intelligent Food Recovery Network**

The goal is to create a working prototype that solves the operational problem of redirecting surplus food from restaurants, cafes, hotels and canteens to NGOs before the food becomes unusable.

This must NOT be a generic NGO registration/food listing CRUD application.

The core of the project is:

1. Surplus prediction
2. NGO matching
3. Pickup/vehicle route optimization
4. Recovery-hub optimization
5. Real-time operational dashboard
6. Simulation showing the difference between naive/manual allocation and optimized allocation

The project should make it obvious that the difficult part is the **optimization and coordination problem**, while registration, authentication and CRUD functionality are supporting features.

---

# 1. FIRST: INSPECT THE EXISTING PROJECT

Before writing code:

* Inspect the entire repository.
* Identify the existing framework, language, package manager, database setup and project structure.
* Do NOT unnecessarily rewrite an existing application.
* Reuse existing technologies where reasonable.
* Check whether the project already has a frontend/backend structure.
* Check whether `india_food_waste_dashboard_data.json` exists in the project directory.
* Read that JSON completely before implementing the dashboard.
* Search the repository for existing reusable components, map components, API utilities, database schemas and styling conventions.

If there is already an established stack, integrate into it rather than replacing it.

If the repository is empty, use:

Frontend:

* React
* TypeScript
* Vite
* Tailwind CSS
* a modern component library if already available

Backend:

* Node.js + TypeScript
* Express or the existing backend framework

Database:

* PostgreSQL

Caching/realtime:

* Redis where useful

Maps:

* Use a map library already present in the project if available.
* Otherwise use Leaflet/OpenStreetMap or another dependency that can run without requiring a paid API key.
* Keep the map abstraction clean enough that Google Maps/Mapbox can be added later.

Optimization:

* Implement the optimization algorithms as actual deterministic code.
* Do not call an LLM and pretend that it is an optimization algorithm.

---

# 2. IMPORTANT DATA RULE

The repository contains:

`india_food_waste_dashboard_data.json`

This file contains the extracted data and source attribution from the original food-waste dashboard.

Use this file as the source of truth for the **problem/context/impact dashboard**.

Do NOT invent new real-world statistics and present them as facts.

The JSON contains source information, claims, derived values and notes.

For every statistic shown in the public-impact dashboard:

* preserve its value
* preserve its unit
* preserve its source
* preserve whether it is approximate/estimated
* preserve relevant notes

Where the JSON explicitly identifies a value as an estimate or dashboard-derived number, label it accordingly.

Do not silently "correct" inconsistencies in the source data.

For example, if the source contains both:

* 78 million tonnes
* 79 million tonnes

do not silently replace one with the other.

Instead, preserve the source context and, where necessary, explain that the dashboard uses slightly different figures in different views.

Likewise, do not present the following as independently verified facts unless the source file establishes them:

* 2–3 hour expiry window
* 40% current wastage caused by late NGO notification
* 2% → 10% recovery improvement
* pickup time reduction from hours to under 30 minutes

If used in the application, label such numbers as:

* project hypothesis
* simulation assumption
* target
* scenario

rather than real-world measured results.

---

# 3. PRODUCT STORY

The central problem statement should be:

"India wastes enormous quantities of food while food insecurity remains significant. The challenge is not only food availability; it is coordinating surplus food, suitable recipients and transportation quickly enough for that food to remain useful."

The system should demonstrate that food recovery is an operational optimization problem.

The application should answer:

### Restaurant side

* How much surplus food is likely to exist?
* When will it become available?
* What type of food is it?
* How urgent is pickup?
* Which NGO should receive it?

### NGO side

* What food is available nearby?
* Can we accept it?
* Do we have enough capacity?
* Can we reach the restaurant within the required time?
* What pickups are assigned to us?

### Operations side

* Which NGO should be assigned?
* Which vehicle should collect the food?
* What route minimizes travel/time while respecting pickup windows?
* Where should temporary recovery hubs be located?
* How much food is recovered?
* How much food expires before pickup?

---

# 4. APPLICATION STRUCTURE

Build the application around these major areas:

## A. Public Impact / "Why ReRoute?"

This is the storytelling dashboard.

Use `india_food_waste_dashboard_data.json`.

Sections:

### Hero

Show:

"India's Food Recovery Gap"

Supporting message:

"Large quantities of food are wasted every year while significant food insecurity remains. ReRoute focuses on the coordination gap between surplus food and the organizations that can redistribute it."

Do not overclaim.

### Key metrics

Display relevant source-backed metrics from the JSON:

* annual Indian food waste
* Indian food-service waste
* global food waste
* India's approximate share of global food waste
* economic loss
* GHI rank
* GHI score

Each metric should have a source indicator.

### Food waste by sector

Interactive chart:

* Households
* Food Services
* Retail

### India vs World

Interactive comparison:

* China
* India
* USA
* Brazil
* Japan

### GHI trend

Interactive 2020–2025 line chart.

### Food-service breakdown

Show:

* pre-consumer waste
* plate waste
* post-consumer takeaway waste

### Opportunity section

Show the source-provided food-service opportunity figures, clearly marked as estimates where appropriate.

### Sources

Create a proper source panel.

Each source should be clickable.

Use the source registry from the JSON rather than inventing URLs.

---

# 5. CORE PRODUCT: LIVE OPERATIONS DASHBOARD

Create a separate dashboard called:

**Recovery Control Center**

This is the actual application.

Layout:

---

RECOVERY CONTROL CENTER

Food available now: 1,284 meals
At risk: 216 meals
Active pickups: 18
NGOs online: 31
Vehicles active: 9
------------------

MAP

Show:

* restaurants
* NGOs
* recovery hubs
* active vehicles
* pickup routes

Use distinct visual markers and a legend.

The map should be the central visual component.

---

# 6. RESTAURANT MODEL

Create a realistic restaurant entity.

Fields:

```text
id
name
type
latitude
longitude
address
operating_hours
food_preferences
historical_surplus
average_daily_orders
reliability_score
active
```

Types:

* restaurant
* hotel
* cafe
* canteen

Create seeded demo data for at least:

* 30 restaurants
* distributed geographically within one city/region

Do NOT claim that these are real businesses.

Clearly label them as:

"Demo / simulated data"

unless actual business data is explicitly available.

---

# 7. SURPLUS EVENT MODEL

Create:

```text
SurplusEvent

id
restaurant_id
created_at
available_at
quantity_meals
food_weight_kg
food_type
dietary_type
expiry_at
confidence
status
```

Food types can include:

* cooked meals
* rice
* bread
* vegetables
* packaged food
* bakery
* mixed meals

Dietary:

* vegetarian
* non_vegetarian
* vegan
* mixed

Statuses:

* predicted
* available
* assigned
* pickup_in_progress
* collected
* delivered
* expired
* cancelled

---

# 8. NGO MODEL

Create:

```text
NGO

id
name
latitude
longitude
service_radius_km
daily_capacity_meals
current_capacity_meals
accepted_food_types
accepted_dietary_types
operating_hours
vehicle_available
reliability_score
active
```

Seed at least:

* 10–20 demo NGOs

Again, these must be clearly simulated/demo entities unless real data exists.

---

# 9. VEHICLE MODEL

Create:

```text
Vehicle

id
ngo_id
capacity_meals
current_latitude
current_longitude
available_at
status
```

Statuses:

* available
* assigned
* en_route
* collecting
* delivering
* offline

Seed several demo vehicles.

---

# 10. CORE ALGORITHM #1 — NGO MATCHING

This is one of the most important parts.

Do NOT simply choose the nearest NGO.

Implement a scoring/optimization system.

For each surplus event, calculate candidate NGO scores based on:

```text
distance
food compatibility
dietary compatibility
available capacity
urgency
operating hours
NGO reliability
vehicle availability
```

Example conceptual score:

```text
score =
    distance_weight * normalized_distance
  + urgency_weight * urgency_score
  + capacity_weight * capacity_score
  + compatibility_weight * compatibility_score
  + reliability_weight * reliability_score
```

But ensure hard constraints are enforced first.

Hard constraints:

```text
NGO must be active
NGO must accept the food type
NGO must accept dietary type
NGO must have sufficient capacity
NGO must be operational
pickup must be feasible before expiry
```

Soft preferences:

```text
shorter distance
higher reliability
better capacity utilization
lower travel time
```

Expose the scoring breakdown in the UI.

When a user clicks an assignment, show:

```text
Recommended NGO: NGO Hope Center

Why?

Distance              2.4 km
Food compatibility    100%
Capacity available    82 meals
Urgency                High
Reliability            94%
Pickup ETA             18 min

Final score            91.4
```

This makes the algorithm explainable.

---

# 11. CORE ALGORITHM #2 — PICKUP ROUTING

Implement a route optimizer.

Start with a deterministic algorithm that works locally.

The system should consider:

* restaurant coordinates
* NGO/hub destination
* vehicle capacity
* food quantity
* pickup time
* expiry time
* travel distance
* current vehicle location

If practical, implement:

**Vehicle Routing Problem with Time Windows (VRPTW)**

If a full solver is excessive for the first implementation, build a robust heuristic:

1. Filter infeasible pickups.
2. Cluster pickups geographically.
3. Sort by urgency/slack time.
4. Assign pickups to vehicles based on capacity.
5. Construct routes.
6. Improve routes using 2-opt/local search.
7. Validate all time windows.
8. Calculate total distance/time.

The code should clearly document the algorithm.

Do not hide the algorithm behind a generic function named `optimize()`.

---

# 12. ROUTE OPTIMIZATION UI

When the user selects:

**Optimize Routes**

show:

Before optimization:

```text
Distance: 184 km
Estimated travel: 5h 12m
Food at risk: 143 meals
Vehicles: 8
```

After optimization:

```text
Distance: 121 km
Estimated travel: 3h 46m
Food at risk: 51 meals
Vehicles: 8
```

These numbers must be calculated by your simulation.

Do NOT hardcode them.

Show:

```text
Distance reduction: 34.2%
Food-at-risk reduction: 64.3%
```

Use a clear label:

**Simulation result**

---

# 13. CORE ALGORITHM #3 — RECOVERY HUB OPTIMIZATION

Create a dedicated "Hub Optimizer".

Input:

```text
Number of hubs: K
```

Allow:

1–10 hubs.

Objective selector:

```text
Minimize total distance
Minimize pickup time
Minimize transportation cost
Balanced
```

Use the restaurant/NGO coordinates to determine candidate hub locations.

Implement one of:

* k-medoids
* facility-location heuristic
* weighted k-medoids

Prefer actual candidate locations instead of inventing arbitrary coordinates.

Display:

```text
3 optimal recovery hubs found

Hub 1
Serves: 14 restaurants
Average distance: 2.1 km

Hub 2
Serves: 19 restaurants
Average distance: 2.8 km

Hub 3
Serves: 11 restaurants
Average distance: 2.4 km
```

On the map, visualize:

* restaurants
* NGOs
* hubs
* service areas
* connecting lines if useful

Allow K to change interactively.

---

# 14. CORE ALGORITHM #4 — SURPLUS PREDICTION

Create a prediction module.

The production architecture should allow a real ML model later.

For the prototype, build a deterministic baseline model if no real historical dataset exists.

Possible features:

```text
day_of_week
hour
restaurant_type
historical_orders
historical_surplus
holiday
event
weather
season
```

Output:

```text
Predicted surplus:
42 meals

Confidence:
78%

Expected availability:
21:15

Expected expiry:
22:00
```

The UI should clearly state:

**Demo prediction based on simulated historical data**

unless actual training data exists.

Do not fabricate model accuracy.

If you create a synthetic training dataset, explicitly identify it as synthetic.

---

# 15. PREDICTION → MATCHING PIPELINE

This should be one of the main demonstrations.

Example:

```text
Restaurant:
Green Leaf Restaurant

Current time:
20:30

Predicted surplus:
48 meals

Predicted availability:
21:10

Predicted expiry:
22:10
```

Then:

```text
System begins preparing allocation...
```

Candidate NGOs:

```text
NGO A
2.1 km
capacity: 70
ETA: 14 min
score: 91

NGO B
1.2 km
capacity: 20
ETA: 9 min
score: 68

NGO C
3.4 km
capacity: 100
ETA: 21 min
score: 83
```

Choose NGO A.

Then route optimizer determines the pickup route.

This demonstrates the entire intelligence pipeline.

---

# 16. SIMULATION ENGINE

Create a simulation mode.

Allow the user to configure:

```text
Restaurants: 10–100
NGOs: 5–30
Vehicles: 1–20
Recovery hubs: 0–10
Average surplus: configurable
Pickup time limit: configurable
```

Generate synthetic entities and surplus events.

Run:

### Baseline

Naive strategy:

* nearest NGO
* no predictive allocation
* independent routes
* no hub optimization

versus:

### ReRoute

* surplus prediction
* constrained NGO matching
* route optimization
* hub optimization

Compare:

```text
Metric                    Baseline     ReRoute

Food recovered
Food expired
Average pickup time
Total distance
Vehicles used
Average NGO utilization
Average route length
```

Use actual simulation output.

---

# 17. "WHY THIS NGO?" EXPLAINABILITY

Every recommendation must be explainable.

Example:

```text
WHY NGO HOPE CENTER?

✓ Can accept vegetarian food
✓ 82 meal capacity available
✓ 2.4 km away
✓ Pickup feasible before expiry
✓ Vehicle available
✓ 94% historical reliability

Penalty:
- 1.1 km farther than nearest NGO

Overall:
Best feasible assignment
```

This is important because optimization systems should not behave like black boxes.

---

# 18. RESTAURANT DASHBOARD

Create a restaurant-facing interface.

Show:

```text
My Restaurant

Today's predicted surplus
42 meals

Current available surplus
18 meals

Next predicted surplus
24 meals at 21:15

Pickup status
Awaiting NGO
```

Restaurant can:

* report surplus manually
* confirm predicted surplus
* update quantity
* update food type
* mark food unavailable
* see assigned NGO
* see pickup ETA

---

# 19. NGO DASHBOARD

Show:

```text
NGO Dashboard

Available capacity: 126 meals

Nearby surplus:
4 restaurants

Assigned pickups:
3

Incoming:
82 meals

Completed today:
214 meals
```

Show a queue sorted by urgency.

Example:

```text
URGENT
32 meals
Restaurant A
Expires in 28 min
Distance: 2.4 km

NORMAL
18 meals
Cafe B
Expires in 74 min
Distance: 4.1 km
```

---

# 20. OPERATIONS DASHBOARD

This is the main admin screen.

Show:

* map
* active surplus
* active pickups
* active vehicles
* NGO availability
* alerts
* optimization controls
* simulation controls

Important alerts:

```text
12 meals at risk of expiry

Restaurant X
18 meals
expires in 12 min

Recommended action:
Dispatch Vehicle 4
```

---

# 21. DATABASE DESIGN

Use PostgreSQL.

At minimum create tables/models for:

```text
users
restaurants
ngos
vehicles
surplus_events
assignments
routes
route_stops
recovery_hubs
predictions
simulation_runs
simulation_results
```

Use proper foreign keys.

Add indexes for:

* restaurant coordinates
* NGO coordinates
* active surplus
* expiry time
* assignment status

If PostGIS is available/easy to integrate, use it for geographic queries.

Otherwise implement geographic distance calculations in the application.

---

# 22. REALTIME BEHAVIOR

Use WebSockets/SSE if the existing project supports it.

When:

* restaurant reports surplus
* prediction changes
* NGO accepts assignment
* vehicle starts pickup
* pickup completes
* food becomes urgent

the operations dashboard should update without a full page reload.

Example:

```text
Restaurant reports 40 meals
        ↓
New surplus event
        ↓
Matching engine runs
        ↓
NGO selected
        ↓
Vehicle assigned
        ↓
Route generated
        ↓
Operations map updates
```

---

# 23. UI / UX

Make the UI look like a serious operations platform, not a college CRUD project.

Design principles:

* modern
* clean
* data-dense
* responsive
* dark/light theme if practical
* strong map visualization
* clear status colors
* meaningful micro-interactions
* no unnecessary animations

Use cards for metrics.

Use charts only where they communicate useful information.

Use tooltips and legends.

Every visualization needs:

* title
* units
* labels
* source where applicable

For simulated data, explicitly display:

**SIMULATED DATA**

For predictions:

**MODEL PREDICTION**

For optimization results:

**SIMULATION RESULT**

For source-backed statistics:

**SOURCE-BACKED**

---

# 24. SOURCE / PROVENANCE SYSTEM

Do not simply put one generic "Sources" link at the bottom.

Create a reusable source component.

For example:

```text
78M tonnes/year

SOURCE-BACKED

UNEP Food Waste Index 2024
[View source]
```

For the public impact dashboard, map each metric to the source metadata contained in:

`india_food_waste_dashboard_data.json`

Where a claim is only a dashboard narrative or estimate, explicitly indicate that.

Create a "Data & Methodology" page explaining:

* source-backed data
* derived data
* synthetic demo data
* predictions
* optimization results
* simulation assumptions

This is important for credibility.

---

# 25. IMPORTANT DATA DISTINCTION

The application has four categories of data.

### Category 1 — Real source-backed data

Comes from:

`india_food_waste_dashboard_data.json`

Use it for the impact/problem dashboard.

### Category 2 — Derived data

Examples:

* kg/sec live waste counter
* percentages calculated from source values
* simulation metrics

Label appropriately.

### Category 3 — Synthetic/demo operational data

Examples:

* demo restaurants
* demo NGOs
* demo vehicles
* simulated surplus events

Clearly label as simulated.

### Category 4 — Model/optimization outputs

Examples:

* predicted surplus
* selected NGO
* optimized route
* hub locations

Clearly label as model output.

Never mix these categories without indicating which is which.

---

# 26. LIVE FOOD WASTE COUNTER

The source dashboard includes a live counter based on:

78 billion kg/year.

It calculates an approximate kg/second rate from:

```text
78,000,000,000 / (365 × 24 × 3600)
```

starting from January 1, 2026.

If implementing this counter, clearly label it:

**Estimated cumulative waste based on annual baseline**

not:

**Live measured food waste**

because it is a derived visualization.

---

# 27. API DESIGN

Create clean endpoints such as:

```text
GET    /api/restaurants
POST   /api/restaurants

GET    /api/ngos
POST   /api/ngos

GET    /api/surplus
POST   /api/surplus

POST   /api/predictions

POST   /api/matching/recommend

POST   /api/routes/optimize

POST   /api/hubs/optimize

POST   /api/simulation/run

GET    /api/simulation/:id

GET    /api/dashboard/metrics
```

Use typed request/response models.

Validate input.

Return useful errors.

---

# 28. OPTIMIZATION SERVICE DESIGN

Keep optimization logic independent from HTTP handlers.

For example:

```text
src/
  optimization/
    matching/
      candidateFilter.ts
      scoring.ts
      assignment.ts

    routing/
      distance.ts
      routeBuilder.ts
      twoOpt.ts
      constraints.ts

    hubs/
      kMedoids.ts
      facilityLocation.ts

    simulation/
      generator.ts
      baseline.ts
      reroute.ts
      metrics.ts
```

This is important because I want the optimization algorithms to be easy to inspect and explain.

---

# 29. TESTING

Write tests for the actual algorithms.

At minimum:

### Matching tests

* incompatible food type rejected
* insufficient NGO capacity rejected
* expired pickup rejected
* closer NGO does not necessarily win if infeasible
* scoring behaves deterministically

### Routing tests

* route never violates capacity
* route never schedules pickup after expiry
* route distance calculation is correct
* 2-opt does not increase route length

### Hub tests

* requested number of hubs is respected
* hubs are selected from valid candidate locations
* objective improves or stays equal after optimization

### Simulation tests

* baseline and optimized strategies use the same input
* metrics are calculated consistently
* results are reproducible using a fixed random seed

---

# 30. DEMO DATA

Create a deterministic seed.

Use a fixed random seed so that the demo is reproducible.

Generate:

* 30–50 restaurants
* 15 NGOs
* 8 vehicles
* 3–5 candidate recovery hubs
* several active surplus events

Distribute locations realistically within one defined demo city/region.

Do not imply these locations or organizations are real.

Add a UI label:

**Demo environment — operational data is simulated**

---

# 31. DEMO SCENARIO

Make one polished end-to-end scenario.

Scenario:

```text
21:05

Restaurant "Green Leaf" reports:

46 vegetarian meals
Available immediately
Expiry window: 60 minutes
```

System:

```text
1. Finds compatible NGOs
2. Calculates travel time
3. Checks capacity
4. Scores candidates
5. Selects NGO
6. Assigns vehicle
7. Optimizes route
8. Updates map
```

Display:

```text
MATCH FOUND

NGO: Hope Center
Distance: 2.8 km
Pickup ETA: 17 min
Capacity: 80 meals
Food compatibility: 100%

Vehicle: V-04
```

Then animate/status-transition:

```text
ASSIGNED
    ↓
VEHICLE DISPATCHED
    ↓
ARRIVING
    ↓
COLLECTED
    ↓
DELIVERED
```

This should be the primary demo flow.

---

# 32. IMPACT SIMULATION

Create an "Impact" screen.

Calculate from simulation:

```text
Total surplus generated
Total recovered
Total expired
Recovery rate
Average pickup time
Distance travelled
Meals delivered
Estimated value recovered
```

Do not convert food waste to meals using arbitrary assumptions unless the assumption is explicitly defined.

If using a conversion factor, put it in the methodology section and label it as an assumption.

---

# 33. DO NOT DO THESE THINGS

Do NOT:

* build only authentication + CRUD
* make an "AI chatbot" the central feature
* call an LLM to choose NGOs
* hardcode optimization results
* fabricate real-world statistics
* fabricate real restaurant/NGO data
* claim simulated improvements are real-world improvements
* claim a model is accurate without validation data
* use "AI-powered" everywhere without an actual algorithm
* hide optimization logic inside frontend components
* create fake metrics just to make the dashboard look impressive

The project must remain technically defensible.

---

# 34. PRIORITY ORDER

Implement in this order.

## Phase 1

Repository inspection + architecture.

## Phase 2

Database + seed data.

## Phase 3

Public impact dashboard using:

`india_food_waste_dashboard_data.json`

## Phase 4

Restaurant + NGO + vehicle models.

## Phase 5

Surplus event workflow.

## Phase 6

NGO matching algorithm.

## Phase 7

Map + route visualization.

## Phase 8

Route optimization.

## Phase 9

Hub optimization.

## Phase 10

Surplus prediction module.

## Phase 11

Simulation engine.

## Phase 12

Real-time operations dashboard.

## Phase 13

End-to-end demo scenario.

## Phase 14

Testing + polish.

Do not attempt to build every advanced feature simultaneously.

Get the complete basic pipeline working first:

```text
surplus
  ↓
matching
  ↓
vehicle
  ↓
route
  ↓
pickup
  ↓
delivery
```

Then improve each algorithm.

---

# 35. FINAL QUALITY BAR

When finished, the project should be something I can demonstrate in 5–10 minutes.

The demo should follow this narrative:

### 1. Problem

Show the source-backed impact dashboard.

"India produces enormous amounts of food waste, including significant waste from food-service businesses."

### 2. Operational problem

Show the map.

"Suppose these restaurants have surplus food right now."

### 3. Prediction

Show:

"Restaurant A is predicted to generate 40 surplus meals."

### 4. Matching

Click:

"Find recipient."

Show the candidate NGOs and explain why one was selected.

### 5. Routing

Click:

"Optimize pickup."

Show the optimized route.

### 6. Hub optimization

Change:

"Number of hubs: 3 → 5"

Show the resulting network change.

### 7. Simulation

Run:

"Manual strategy vs ReRoute."

Show the calculated difference in:

* recovered food
* expired food
* travel distance
* pickup time

### 8. Impact

End with:

"ReRoute doesn't create more food. It makes existing surplus food reachable before it is lost."

---

# 36. DELIVERABLES

By the end, provide:

1. Fully working frontend
2. Fully working backend
3. PostgreSQL schema/migrations
4. Seed/demo data
5. NGO matching algorithm
6. Route optimization algorithm
7. Recovery hub optimization algorithm
8. Surplus prediction baseline
9. Simulation engine
10. Interactive map
11. Public impact dashboard
12. Operations dashboard
13. Restaurant dashboard
14. NGO dashboard
15. Tests for core algorithms
16. README with setup instructions
17. Architecture diagram
18. Algorithm explanation
19. Data provenance/methodology documentation
20. Clear distinction between:

    * source-backed data
    * derived data
    * simulated data
    * model predictions
    * optimization results

---

# 37. IMPORTANT: WORK ITERATIVELY

Do not stop after generating the initial UI.

After implementing each major subsystem:

1. Run the application.
2. Run tests.
3. Inspect for errors.
4. Fix them.
5. Verify the actual behavior.
6. Continue to the next subsystem.

At the end:

* run the full test suite
* build the frontend
* build the backend
* verify database migrations
* verify seed scripts
* verify the end-to-end demo
* fix TypeScript errors
* fix console errors
* fix broken routes/API calls
* ensure the application starts from a clean checkout

Do not claim something is working without actually testing it.

---

# 38. FIRST ACTION

Start by inspecting the repository and reading:

`india_food_waste_dashboard_data.json`

Then give me a concise implementation plan based on the existing repository before making large architectural changes.

After that, implement the project incrementally, prioritizing the working surplus → NGO matching → routing → delivery pipeline over secondary UI features.
