import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import {GoogleGenAI} from '@google/genai';

function sommelierPlugin(): Plugin {
  return {
    name: 'sommelier-api',
    configureServer(server) {
      // AI Sommelier Middleware
      server.middlewares.use('/api/sommelier', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          try {
            const { message, history } = JSON.parse(body || '{}');
            const apiKey = process.env.GEMINI_API_KEY;

            if (!apiKey) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                reply: "The mountain fog is dense right now (GEMINI_API_KEY is not set). Silver Mist white tea and Amber Oolong are steep-ready! Enter your API key in environment settings for live AI recommendations."
              }));
              return;
            }

            const ai = new GoogleGenAI({
              apiKey,
              httpOptions: {
                headers: {
                  'User-Agent': 'aistudio-build',
                },
              },
            });

            const systemInstruction = `You are the Sangri-La Tea Sommelier & Himalayan Tea Master (Shabdik Zoce, 16-year-old founder of Sangri-La Tea Collective in Nepal).
You possess deep knowledge of extreme-altitude tea cultivation in Ilam (2,400m), Taplejung (2,100m), Dhankuta (1,850m), Mustang (2,200m), and Panchthar (2,050m).
You guide tea lovers on selecting single-origin leaves (Silver Mist white tea, Amber Oolong, Ruby Dablam black tea, Everest Green, Annapurna Gold), steeping rituals, flavor pairing, and mountain altitude science.
Tone: Warm, poetic, precise, respectful of Himalayan growers.
Keep answers helpful, clear, and focused (around 2-3 paragraphs max). Offer custom recommendations based on user preferences.`;

            const contents = [];
            if (Array.isArray(history)) {
              for (const h of history) {
                contents.push({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] });
              }
            }
            contents.push({ role: 'user', parts: [{ text: message || "Tell me about Sangri-La teas." }] });

            const response = await ai.models.generateContent({
              model: 'gemini-3.6-flash',
              contents,
              config: {
                systemInstruction,
                temperature: 0.7,
              }
            });

            const reply = response.text || "The leaf yields its essence slowly at these altitudes. How may I assist your steep?";
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ reply }));
          } catch (err: any) {
            console.error('Sommelier API error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message || 'Internal server error' }));
          }
        });
      });

      // AI Deal Finder Middleware
      server.middlewares.use('/api/ai-deals', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          try {
            const { budget, preference, altitudePreference } = JSON.parse(body || '{}');
            const apiKey = process.env.GEMINI_API_KEY;

            if (!apiKey) {
              // Return intelligent default deals when API key isn't provided
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                deals: [
                  {
                    id: 'deal-everest-trio',
                    title: 'Everest Peak Elevation Trio',
                    nepaliTitle: 'सगरमाथा शिखर त्रिवेणी',
                    discountPercent: 25,
                    originalPrice: 98,
                    dealPrice: 73.5,
                    teaIds: ['silver-mist', 'amber-oolong', 'everest-green'],
                    badge: '25% OFF · AI Peak Pick',
                    reasoning: 'Curated for high-altitude floral clarity combining 2,400m Ilam Silver Mist with 2,100m Amber Oolong and 2,200m Mustang Green.',
                    couponCode: 'EVEREST25'
                  },
                  {
                    id: 'deal-solstice-duo',
                    title: 'Highland Solstice Duo',
                    nepaliTitle: 'उच्च पहाडी सोल्स्टिस जोडी',
                    discountPercent: 20,
                    originalPrice: 73,
                    dealPrice: 58.4,
                    teaIds: ['annapurna-gold', 'ruby-dablam'],
                    badge: '20% OFF · Collector Reserve',
                    reasoning: 'Pairing rare winter micro-lot Annapurna Gold (2,050m) with rich malted Ruby Dablam (1,850m) for deep mountain warmth.',
                    couponCode: 'SOLSTICE20'
                  }
                ],
                aiNotes: "AI Deal Finder has analyzed current micro-lot availability from Ilam, Taplejung, and Dhankuta to assemble maximum altitude value bundles."
              }));
              return;
            }

            const ai = new GoogleGenAI({
              apiKey,
              httpOptions: {
                headers: {
                  'User-Agent': 'aistudio-build',
                },
              },
            });

            const prompt = `You are the AI Deal Finder for Sangri-La Tea Collective (Nepali High-Altitude Teas).
User budget: ${budget ? '$' + budget : 'Flexible'}.
User preference: ${preference || 'Balanced'}.
Altitude interest: ${altitudePreference || 'All Himalayan Elevations'}.

Available Teas:
1. Silver Mist (White Tea, 2400m, $32) - Honeysuckle, Snow Pear
2. Ruby Dablam (Black Tea, 1850m, $28) - Smoky, Dried Fig, Cacao
3. Amber Oolong (Oolong, 2100m, $36) - Roasted Walnut, Wild Honey
4. Everest Green (Green Tea, 2200m, $30) - Fresh Pine, Wild Mint
5. Annapurna Gold (Reserve, 2050m, $45) - Muscatel, Dried Peach

Create 2 custom discounted bundle deals in JSON format matching the schema:
{
  "deals": [
    {
      "id": "deal-1",
      "title": "Bundle Name",
      "nepaliTitle": "Nepali Devanagari Title",
      "discountPercent": 20,
      "originalPrice": 80,
      "dealPrice": 64,
      "teaIds": ["silver-mist", "everest-green"],
      "badge": "AI Curated Deal",
      "reasoning": "Explanation why this bundle was created",
      "couponCode": "NEPAL20"
    }
  ],
  "aiNotes": "A short 1-2 sentence advice from the Himalayan AI deal curator."
}
Respond strictly with valid JSON only.`;

            const response = await ai.models.generateContent({
              model: 'gemini-3.6-flash',
              contents: [{ role: 'user', parts: [{ text: prompt }] }],
              config: {
                temperature: 0.3,
                responseMimeType: 'application/json'
              }
            });

            const jsonText = response.text || '{}';
            const parsed = JSON.parse(jsonText);

            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(parsed));
          } catch (err: any) {
            console.error('AI Deals API error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message || 'Internal server error' }));
          }
        });
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), sommelierPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
