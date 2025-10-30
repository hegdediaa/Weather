// ---------- STATIC 15-CITY DATA ----------
const WEATHER = [
  { city: "Mysore", temp: 32 },
  { city: "Bangalore", temp: 24 },
  { city: "Chennai", temp: 35 },
  { city: "Delhi", temp: 28 },
  { city: "Mumbai", temp: 30 },
  { city: "Hyderabad", temp: 29 },
  { city: "Pune", temp: 25 },
  { city: "Jaipur", temp: 33 },
  { city: "Kolkata", temp: 31 },
  { city: "Lucknow", temp: 26 },
  { city: "Surat", temp: 28 },
  { city: "Patna", temp: 30 },
  { city: "Shimla", temp: 12 },
  { city: "Mangalore", temp: 29 },
  { city: "Coimbatore", temp: 27 }
];

// ---------- DOM REFERENCES ----------
const body = document.body;
const dashboard = document.getElementById('dashboard');
const fullview = document.getElementById('fullview');

const cardSearch = document.getElementById('card-search');
const cardRandom = document.getElementById('card-random');
const cardAll = document.getElementById('card-all');
const cardForecast = document.getElementById('card-forecast');

const cityInput = document.getElementById('city-input');
const citySearchBtn = document.getElementById('city-search-btn');
const cityResult = document.getElementById('city-result');

const randomBtn = document.getElementById('random-btn');
const randomCityEl = document.getElementById('random-city');
const randomTempEl = document.getElementById('random-temp');

const openAllBtn = document.getElementById('open-all-btn');
const openForecastBtn = document.getElementById('open-forecast-btn');

const backBtn = document.getElementById('back-btn');
const fullTitle = document.getElementById('full-title');
const fullContent = document.getElementById('full-content');

// ---------- color pairing config ----------
// each card has initial inside color, active inside color, and outside (page) color
const colorPairs = {
  'card-search': { inside: '#ff4d4d', active: '#cc0000', outside: '#fff799' },      // red -> yellow outside
  'card-random': { inside: '#4caf50', active: '#2e7d32', outside: '#b3f0ff' },      // green -> light blue outside
  'card-all': { inside: '#5dade2', active: '#2e86c1', outside: '#ffb3b3' },         // sky blue -> light coral
  'card-forecast': { inside: '#ff80ab', active: '#c2185b', outside: '#e6e6e6' }     // pink -> light gray
};

let activeCardId = null;

// activate a card: change only this card's inner (to active) and set body background to outside color
function activateCard(cardEl) {
  // reset all inner backgrounds to their initial inside color and remove active class
  document.querySelectorAll('.square-inner').forEach(inner => {
    const parentId = inner.closest('.square').id;
    inner.style.background = colorPairs[parentId].inside;
    inner.classList.remove('active');
  });

  // Set clicked card inner to its active color and apply active class
  const id = cardEl.id;
  const inner = cardEl.querySelector('.square-inner');
  inner.style.background = colorPairs[id].active;
  inner.classList.add('active');

  // change outside background
  body.style.background = colorPairs[id].outside;

  // log
  logAction(`${id} activated`);
  activeCardId = id;
}

// Save action to localStorage
function logAction(text) {
  const logs = JSON.parse(localStorage.getItem('weatherActions') || '[]');
  logs.push({ text, time: new Date().toLocaleString() });
  localStorage.setItem('weatherActions', JSON.stringify(logs));
}

// ---------- SEARCH logic ----------
citySearchBtn.addEventListener('click', () => {
  const q = cityInput.value.trim();
  if (!q) {
    cityResult.textContent = 'Please enter a city name';
    return;
  }
  const found = WEATHER.find(w => w.city.toLowerCase() === q.toLowerCase());
  if (found) {
    cityResult.textContent = `${found.city

