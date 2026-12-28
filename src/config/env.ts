const configuredUrl = import.meta.env.VITE_API_URL

export const apiUrl =
  configuredUrl && configuredUrl.length > 0
    ? configuredUrl
    : "http://127.0.0.1:5000"
