import test from 'node:test';
import assert from 'node:assert/strict';
import { km, restaurants, ngos, vehicles, events, recommendNgo, optimiseRoutes, optimiseHubs, simulate } from '../src/engine.mjs';
test('distance is symmetric and non-negative',()=>{assert.equal(km(restaurants[0],restaurants[0]),0);assert.ok(Math.abs(km(restaurants[0],ngos[0])-km(ngos[0],restaurants[0]))<.001)});
test('matching rejects incompatible NGOs',()=>{const bad={...ngos[0],accepted_food_types:[]};const out=recommendNgo(events[0],[bad],vehicles);assert.equal(out.recommended,null)});
test('matching is deterministic and capacity constrained',()=>{const a=recommendNgo(events[0]),b=recommendNgo(events[0]);assert.equal(a.recommended?.ngo.id,b.recommended?.ngo.id);assert.ok(a.candidates.filter(x=>x.feasible).every(x=>x.ngo.current_capacity_meals>=events[0].quantity_meals))});
test('routes respect vehicle capacity and expiry failures are at risk',()=>{const o=optimiseRoutes();for(const r of o.routes){const v=vehicles.find(x=>x.id===r.vehicle_id);assert.ok(r.load<=v.capacity_meals)}assert.ok(o.food_at_risk>=0)});
test('hub selection returns requested valid candidate locations',()=>{const o=optimiseHubs(restaurants,3);assert.equal(o.hubs.length,3);assert.ok(o.hubs.every(h=>restaurants.some(r=>r.id===h.location.id)))});
test('simulation is reproducible',()=>assert.deepEqual(simulate(),simulate()));
