import axios from 'axios';

const diseaseTreatments = {
  Tomato_Late_Blight: 'Apply copper-based fungicide, improve airflow, and avoid overhead irrigation.',
  Tomato_Early_Blight: 'Remove infected foliage and apply a protective fungicide at 7-10 day intervals.',
  Potato_Early_Blight: 'Use crop rotation and fungicide protection to reduce spread.',
  Leaf_Blight: 'Reduce leaf wetness, improve drainage, and spray a recommended fungicide.',
  Healthy: 'No major disease signs detected. Continue balanced irrigation and nutrient management.'
};

const cropProfiles = {
  rice: {
    tips: ['Maintain standing water during early growth.', 'Use balanced nitrogen split application.', 'Monitor pest pressure after rainfall.'],
    regions: ['West Bengal', 'Odisha', 'Assam', 'Punjab']
  },
  wheat: {
    tips: ['Prefer cool sowing conditions.', 'Avoid waterlogging during tillering.', 'Watch for rust in humid weather.'],
    regions: ['Punjab', 'Haryana', 'Uttar Pradesh', 'Madhya Pradesh']
  },
  maize: {
    tips: ['Ensure strong basal nutrition.', 'Maintain timely irrigation at tasseling.', 'Scout regularly for fall armyworm.'],
    regions: ['Karnataka', 'Bihar', 'Madhya Pradesh', 'Telangana']
  },
  cotton: {
    tips: ['Avoid excess nitrogen after squaring.', 'Manage sucking pests early.', 'Maintain even soil moisture.'],
    regions: ['Maharashtra', 'Gujarat', 'Telangana']
  },
  sugarcane: {
    tips: ['Use wide row spacing and trash mulching.', 'Support ratoon management with early fertilization.', 'Keep field weed-free in the first 90 days.'],
    regions: ['Uttar Pradesh', 'Maharashtra', 'Karnataka']
  },
  groundnut: {
    tips: ['Prefer well-drained sandy loam soil.', 'Apply gypsum during pegging.', 'Avoid prolonged water stagnation.'],
    regions: ['Gujarat', 'Andhra Pradesh', 'Tamil Nadu']
  }
};

const pickCropRecommendation = ({ N, P, K, pH, temperature, humidity, rainfall, region }) => {
  const crops = [];

  if (rainfall > 180 && humidity > 70 && pH >= 5 && pH <= 7.2) {
    crops.push({ crop: 'rice', confidence: 0.91 });
  }
  if (temperature >= 15 && temperature <= 28 && rainfall < 120 && pH >= 6 && pH <= 7.8) {
    crops.push({ crop: 'wheat', confidence: 0.86 });
  }
  if (temperature >= 20 && temperature <= 34 && rainfall >= 60 && rainfall <= 140) {
    crops.push({ crop: 'maize', confidence: 0.84 });
  }
  if (temperature >= 22 && temperature <= 35 && K >= 60) {
    crops.push({ crop: 'cotton', confidence: 0.8 });
  }
  if (rainfall >= 100 && P >= 40 && K >= 40) {
    crops.push({ crop: 'sugarcane', confidence: 0.78 });
  }
  if (pH >= 5.5 && pH <= 7.5 && rainfall >= 50 && rainfall <= 125) {
    crops.push({ crop: 'groundnut', confidence: 0.76 });
  }

  const selected = crops.sort((a, b) => b.confidence - a.confidence)[0] || { crop: 'maize', confidence: 0.68 };
  const profile = cropProfiles[selected.crop];

  return {
    crop: selected.crop,
    confidence: selected.confidence,
    tips: profile.tips,
    regionFit: profile.regions.includes(region)
      ? `Strong fit for ${region}`
      : `Suitable in regions similar to ${profile.regions.join(', ')}`,
    model: 'heuristic-fallback'
  };
};

const buildChatFallback = (message) => {
  const lower = message.toLowerCase();

  if (lower.includes('pest') || lower.includes('insect')) {
    return 'Start with field scouting in the morning, identify the pest stage, and use targeted control instead of broad spraying. If you share the crop and symptoms, I can narrow it down.';
  }
  if (lower.includes('water') || lower.includes('irrigation')) {
    return 'Irrigate based on crop stage, soil moisture, and weather. For most crops, early morning irrigation reduces evaporation and disease pressure compared with late evening watering.';
  }
  if (lower.includes('fertilizer') || lower.includes('npk') || lower.includes('nutrient')) {
    return 'Split nutrient application is usually safer than one heavy dose. Base the schedule on soil condition, crop stage, and recent rainfall to avoid runoff or burn.';
  }
  if (lower.includes('market') || lower.includes('price')) {
    return 'Compare current mandi price, transport cost, and expected holding loss before selling. If prices are rising and storage is safe, a short hold can improve margins.';
  }

  return 'Share the crop, location, and the exact issue you are seeing. I can help with practical next steps on soil, irrigation, pests, disease, or market timing.';
};

export const predictCrop = async (req, res) => {
  try {
    const { N, P, K, pH, temperature, humidity, rainfall, region } = req.body;

    if ([N, P, K, pH, temperature, humidity, rainfall].some((value) => value === undefined || value === '')) {
      return res.status(400).json({
        message: 'Please provide N, P, K, pH, temperature, humidity, and rainfall values.'
      });
    }

    const mlServiceUrl = process.env.ML_SERVICE_URL;

    if (mlServiceUrl) {
      try {
        const response = await axios.post(
          `${mlServiceUrl.replace(/\/$/, '')}/predict/crop`,
          { N, P, K, pH, temperature, humidity, rainfall, region },
          { timeout: 15000 }
        );

        return res.json({
          crop: response.data.crop,
          confidence: response.data.confidence,
          tips: cropProfiles[response.data.crop]?.tips || ['Follow local agronomy guidance for this crop.'],
          regionFit: region ? `Recommendation generated for ${region}` : 'Recommendation generated from your farm inputs',
          model: 'ml-service'
        });
      } catch (error) {
        console.warn('ML crop service unavailable, using fallback:', error.message);
      }
    }

    res.json(
      pickCropRecommendation({
        N: Number(N),
        P: Number(P),
        K: Number(K),
        pH: Number(pH),
        temperature: Number(temperature),
        humidity: Number(humidity),
        rainfall: Number(rainfall),
        region: region || ''
      })
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const detectDisease = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image file.' });
    }

    const mlServiceUrl = process.env.ML_SERVICE_URL;

    if (mlServiceUrl) {
      try {
        const formData = new FormData();
        const fileBlob = new Blob([req.file.buffer], { type: req.file.mimetype });
        formData.append('image', fileBlob, req.file.originalname);

        const response = await axios.post(
          `${mlServiceUrl.replace(/\/$/, '')}/predict/disease`,
          formData,
          {
            timeout: 20000,
            headers: formData.getHeaders ? formData.getHeaders() : undefined
          }
        );

        const diseaseName = response.data.disease || 'Unknown';
        return res.json({
          disease: diseaseName,
          confidence: response.data.confidence,
          treatment: diseaseTreatments[diseaseName] || diseaseTreatments.Healthy,
          source: 'ml-service'
        });
      } catch (error) {
        console.warn('ML disease service unavailable, using fallback:', error.message);
      }
    }

    const fallbackDisease = req.file.originalname.toLowerCase().includes('tomato')
      ? 'Tomato_Late_Blight'
      : 'Leaf_Blight';

    res.json({
      disease: fallbackDisease,
      confidence: 0.74,
      treatment: diseaseTreatments[fallbackDisease],
      source: 'fallback'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const chatWithAssistant = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({ message: 'Please enter a farming question.' });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (apiKey) {
      try {
        const response = await axios.post(
          'https://api.openai.com/v1/chat/completions',
          {
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content:
                  'You are AgriSense, an expert agricultural assistant for Indian farmers. Answer only farming-related questions about crops, soil, weather, pests, disease, and market prices. Be concise and practical.'
              },
              {
                role: 'user',
                content: message
              }
            ],
            temperature: 0.4
          },
          {
            timeout: 20000,
            headers: {
              Authorization: `Bearer ${apiKey}`,
              'Content-Type': 'application/json'
            }
          }
        );

        return res.json({
          reply: response.data.choices?.[0]?.message?.content || buildChatFallback(message),
          source: 'openai'
        });
      } catch (error) {
        console.warn('OpenAI request failed, using fallback:', error.message);
      }
    }

    res.json({
      reply: buildChatFallback(message),
      source: 'fallback'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

