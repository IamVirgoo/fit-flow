export const ws = (endpoint: string) => new WebSocket(`${import.meta.env.VITE_WS_URL}/${endpoint}`)
