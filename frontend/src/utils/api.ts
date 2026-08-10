const API_BASE_URL = '/api'

export interface ApiResponse<T> {
  data?: T
  error?: string
}

export const api = {
  restaurants: {
    getAll: () => fetch(`${API_BASE_URL}/restaurants`).then(r => r.json()),
    create: (data: any) => fetch(`${API_BASE_URL}/restaurants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json())
  },
  
  ngos: {
    getAll: () => fetch(`${API_BASE_URL}/ngos`).then(r => r.json()),
    create: (data: any) => fetch(`${API_BASE_URL}/ngos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json())
  },
  
  surplus: {
    getAll: () => fetch(`${API_BASE_URL}/surplus`).then(r => r.json()),
    create: (data: any) => fetch(`${API_BASE_URL}/surplus`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json())
  },
  
  matching: {
    recommend: (eventId: string) => fetch(`${API_BASE_URL}/matching/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event_id: eventId })
    }).then(r => r.json())
  },
  
  optimization: {
    optimizeRoutes: (ngoId: string, surplusIds: string[]) => fetch(`${API_BASE_URL}/routes/optimize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ngo_id: ngoId, surplus_ids: surplusIds })
    }).then(r => r.json()),
    
    optimizeHubs: () => fetch(`${API_BASE_URL}/hubs/optimize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    }).then(r => r.json()),
    
    runSimulation: () => fetch(`${API_BASE_URL}/simulation/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    }).then(r => r.json())
  }
}
