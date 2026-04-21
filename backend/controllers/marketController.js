const cropPrices = [
  { crop: 'Rice', price: 2100, unit: '₹/quintal', trend: 'stable' },
  { crop: 'Wheat', price: 2275, unit: '₹/quintal', trend: 'up' },
  { crop: 'Tomato', price: 1800, unit: '₹/quintal', trend: 'up' },
  { crop: 'Onion', price: 1200, unit: '₹/quintal', trend: 'down' },
  { crop: 'Cotton', price: 6500, unit: '₹/quintal', trend: 'stable' },
  { crop: 'Maize', price: 1950, unit: '₹/quintal', trend: 'up' },
  { crop: 'Soybean', price: 4680, unit: '₹/quintal', trend: 'stable' },
  { crop: 'Groundnut', price: 5850, unit: '₹/quintal', trend: 'up' },
  { crop: 'Sugarcane', price: 340, unit: '₹/quintal', trend: 'stable' },
  { crop: 'Potato', price: 1450, unit: '₹/quintal', trend: 'down' }
];

const trendSeries = {
  Rice: [
    { month: 'Jan', price: 1980 },
    { month: 'Feb', price: 2020 },
    { month: 'Mar', price: 2050 },
    { month: 'Apr', price: 2100 }
  ],
  Wheat: [
    { month: 'Jan', price: 2140 },
    { month: 'Feb', price: 2185 },
    { month: 'Mar', price: 2230 },
    { month: 'Apr', price: 2275 }
  ],
  Tomato: [
    { month: 'Jan', price: 1320 },
    { month: 'Feb', price: 1480 },
    { month: 'Mar', price: 1620 },
    { month: 'Apr', price: 1800 }
  ],
  Onion: [
    { month: 'Jan', price: 1480 },
    { month: 'Feb', price: 1400 },
    { month: 'Mar', price: 1320 },
    { month: 'Apr', price: 1200 }
  ],
  Cotton: [
    { month: 'Jan', price: 6320 },
    { month: 'Feb', price: 6400 },
    { month: 'Mar', price: 6480 },
    { month: 'Apr', price: 6500 }
  ]
};

const marketAlerts = {
  Tomato: 'Tomato prices are rising - good time to sell if quality is stable.',
  Onion: 'Onion prices are easing - stagger selling or consider short storage if feasible.',
  Wheat: 'Wheat remains firm - compare mandi offers before bulk sale.',
  Rice: 'Rice prices are stable - focus on moisture and grain quality for better realization.',
  Cotton: 'Cotton demand is steady - grade quality before negotiating.'
};

export const getMarketPrices = async (_req, res) => {
  res.json({
    prices: cropPrices,
    trendSeries,
    alerts: marketAlerts
  });
};
