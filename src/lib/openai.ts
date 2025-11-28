// OpenAI client configuration
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

export interface VoxelAnalysis {
  description: string;
  suggestedDepth: number;
  blockMapping: Array<{
    colorRange: string;
    blockType: string;
    depth: number;
  }>;
}

export async function analyzeImageWithAI(base64Image: string): Promise<VoxelAnalysis> {
  if (!OPENAI_API_KEY) {
    // Return default analysis if no API key
    return getDefaultAnalysis();
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert at analyzing images for conversion to Minecraft-style voxel models. 
            Analyze the image and provide JSON with:
            1. A brief description
            2. Suggested depth (1-20 blocks based on image complexity)
            3. Color to block type mappings with depth values
            
            Available block types: grass, dirt, stone, wood, leaves, glass, water, sand, brick, wool
            
            Respond ONLY with valid JSON in this exact format:
            {
              "description": "brief description",
              "suggestedDepth": number,
              "blockMapping": [
                {"colorRange": "dark greens", "blockType": "leaves", "depth": 2},
                {"colorRange": "browns", "blockType": "wood", "depth": 3}
              ]
            }`
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analyze this image for voxel conversion. Identify main colors and suggest block types.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: base64Image,
                  detail: 'low'
                }
              }
            ]
          }
        ],
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status);
      return getDefaultAnalysis();
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    
    // Parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as VoxelAnalysis;
    }
    
    return getDefaultAnalysis();
  } catch (error) {
    console.error('Error analyzing image with AI:', error);
    return getDefaultAnalysis();
  }
}

function getDefaultAnalysis(): VoxelAnalysis {
  return {
    description: 'Image analysis (default mode)',
    suggestedDepth: 5,
    blockMapping: [
      { colorRange: 'greens', blockType: 'grass', depth: 2 },
      { colorRange: 'browns', blockType: 'dirt', depth: 3 },
      { colorRange: 'grays', blockType: 'stone', depth: 4 },
      { colorRange: 'blues', blockType: 'water', depth: 1 },
      { colorRange: 'yellows', blockType: 'sand', depth: 2 },
    ],
  };
}

export const isOpenAIConfigured = () => OPENAI_API_KEY !== '';

