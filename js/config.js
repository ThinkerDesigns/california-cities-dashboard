let CONFIG = {
  API_KEY: null,
  API_BASE: null,
};

async function loadConfig() {
  try {
    const response = await fetch('.env');
    const text = await response.text();
    
    const lines = text.split('\n');
    for (const line of lines) {
      const [key, value] = line.split('=').map(s => s.trim());
      if (key && value && CONFIG.hasOwnProperty(key)) {
        CONFIG[key] = value;
      }
    }
    
    return true;
  } catch (error) {
    console.warn('Could not load .env file, using fallback configuration');
    CONFIG.API_BASE = 'https://api.api-ninjas.com/v1/city';
    return true;
  }
}
