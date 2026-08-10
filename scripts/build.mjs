import { mkdir, cp } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
await cp('index.html', 'dist/index.html');
await cp('src', 'dist/src', { recursive: true });
await cp('india_food_waste_dashboard_data.json', 'dist/india_food_waste_dashboard_data.json');
console.log('Static prototype built to dist/.');
