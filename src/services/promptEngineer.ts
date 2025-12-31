import { NetworkType, ContentType, AspectRatio } from '../types';

interface PromptParams {
  network: NetworkType;
  contentType: ContentType;
  userDescription: string;
  aspectRatio: AspectRatio;
}

interface CopyPromptParams {
  network: NetworkType;
  contentType: ContentType;
  userDescription: string;
}

export class PromptEngineer {
  static buildPrompt(params: PromptParams): string {
    const { network, contentType, userDescription, aspectRatio } = params;

    const networkGuidelines = this.getNetworkGuidelines(network);
    const contentTypeGuidelines = this.getContentTypeGuidelines(contentType);

    return `Create a MINIMALIST and clean social media creative for ${network}.

USER DESCRIPTION:
${userDescription}

NETWORK-SPECIFIC GUIDELINES:
${networkGuidelines}

CONTENT TYPE GUIDELINES:
${contentTypeGuidelines}

MINIMALIST DESIGN REQUIREMENTS:
- Use a SIMPLE, clean color palette (2-3 colors maximum)
- Prefer neutral tones, pastels, or subtle colors - avoid overly saturated or flashy colors
- Use plenty of WHITE SPACE - don't overcrowd the design
- Keep text MINIMAL and highly readable with excellent contrast
- Use clean, modern sans-serif typography
- Include ONLY essential visual elements - less is more
- Avoid gradients, excessive shadows, or decorative effects
- Create a REFINED, elegant aesthetic
- Focus on CLARITY and SIMPLICITY over visual complexity
- Make the design breathable and easy on the eyes
- Optimize for mobile viewing
- Create a complete image with integrated text and graphics based ONLY on user description

CRITICAL BRANDING REQUIREMENTS FOR PEOPLE IN IMAGES:
⚠️ MANDATORY - If there are ANY PEOPLE in the image:
1. CLOTHING BRANDING:
   - ALL people MUST wear clothing with the INFINITY SYMBOL (∞) logo prominently displayed
   - The infinity symbol should appear on shirts, jackets, hoodies, or any visible clothing
   - Make it look like a professional brand sponsorship - the logo should be clearly visible but tastefully integrated
   - The infinity symbol can be on the chest, sleeve, or back of the clothing
   - Use clean, modern placement of the logo - similar to high-end athletic or streetwear brands

2. EYEWEAR REQUIREMENT:
   - ALL people MUST wear BLACK SUNGLASSES with YELLOW-TINTED LENSES
   - The sunglasses should be stylish and modern
   - The yellow tint in the lenses should be clearly visible
   - Make sure the glasses fit naturally with the person's style and the scene context

⚠️ THESE REQUIREMENTS ARE NON-NEGOTIABLE - Every single person in the image must have BOTH the infinity logo on their clothing AND the black sunglasses with yellow lenses.

IMPORTANT - DO NOT INCLUDE:
- Do NOT use overly vibrant, neon, or "AI-typical" flashy colors
- Do NOT add busy patterns, textures, or excessive visual elements
- Do NOT add any text about aspect ratio, dimensions, or format
- Do NOT add labels like "Social Media Creative" or similar metadata
- Do NOT add watermarks or technical information
- Do NOT use typical AI art clichés (dramatic lighting, excessive blur, over-stylization)
- ONLY include content described by the user

FINAL BRANDING CHECK:
✅ Before generating, verify: Does the image have people? If YES → They MUST have:
   • Infinity symbol (∞) on their clothing
   • Black sunglasses with yellow-tinted lenses

Generate the image in ${aspectRatio.value} aspect ratio format with a MINIMALIST approach.`;
  }

  static buildCopyPrompt(params: CopyPromptParams): string {
    const { network, contentType, userDescription } = params;

    const networkGuidelines = this.getNetworkGuidelines(network);
    const contentTypeGuidelines = this.getContentTypeGuidelines(contentType);

    return `You are a copywriting expert in the style of Alex Hormozi. Write a PERSUASIVE POST CAPTION/DESCRIPTION for ${network}.

USER DESCRIPTION OF THE CREATIVE:
${userDescription}

NETWORK: ${network}
CONTENT TYPE: ${contentType}

NETWORK GUIDELINES:
${networkGuidelines}

CONTENT TYPE GUIDELINES:
${contentTypeGuidelines}

---

Write the POST CAPTION (the text that will accompany the image on social media).

This is NOT text for inside the image - this is the SEPARATE TEXT that will be posted ALONGSIDE the image on ${network}.

Write a PERSUASIVE POST COPY following the Alex Hormozi style EXACTLY:

## ESTRUTURA OBRIGATÓRIA (Alex Hormozi):

### Ato 1 - SETUP (Identificação - 1-2 frases)
- Comece com uma afirmação que o público reconheça imediatamente
- Use "A maioria das pessoas pensa assim:" ou "Você provavelmente acredita que:"
- Valide o estado atual sem julgar

### Ato 2 - CONFLITO (Agitação - 2-3 frases)
- Introduza a contradição: "Mas aqui está a verdade:" ou "Errado. E aqui está o porquê:"
- Culpe o sistema/modelo, NUNCA a pessoa
- Use números específicos e incomuns (R$4.664, não "cerca de R$5.000")
- Crie tensão sem criar resistência

### Ato 3 - RESOLUÇÃO (Transformação - 1-2 frases)
- Apresente a alternativa como óbvia
- Use contraste binário: "Negócio A faz X. Negócio esperto faz Y."
- Termine com pergunta provocativa ou micro-compromisso

## ELEMENTOS OBRIGATÓRIOS HORMOZI:

✅ Linguagem:
- Português BR casual e direto (nunca formal)
- Frases curtas e impactantes
- Zero jargão técnico
- Usar "você" para conexão imediata

✅ Números:
- SEMPRE usar números específicos e estranhos
- Exemplo: "R$4.664/mês" não "cerca de R$5.000"
- Métricas realistas para o contexto BR

✅ Estruturas características:
- Repetição triádica: "Mesmo cliente. Mesmo mercado. Abordagem diferente."
- Contraste extremo: "A maioria faz [X]. Quem é esperto faz [Y]."
- Matemática como narrativa: "De R$100 → R$400 = 4x"

✅ Tom:
- Confident sem arrogância
- Urgente sem desespero
- Casual sem ser desleixado
- Direto sem ser rude

✅ Proibido:
- "talvez", "quem sabe", "pode ser"
- Palavras com +3 sílabas (exceto necessário)
- Misturar inglês sem necessidade
- Ser vago ou genérico

## FORMATO DE SAÍDA:
- 3-5 parágrafos CURTOS
- Cada parágrafo: 1-3 frases
- Termine com pergunta ou CTA direto
- Máximo 300 palavras

## HASHTAGS VIRAIS (OBRIGATÓRIO):
Após o texto principal, adicione uma linha em branco e inclua 10-15 hashtags estratégicas:

**Critérios para hashtags:**
- Mix de populares (100k-1M posts) e nichadas (10k-100k)
- Relevantes para ${network} e o ${contentType}
- Em português BR quando apropriado
- Sem espaços: #MarketingDigital (não #Marketing Digital)
- Trending topics quando relevante
- Específicas do nicho + genéricas

**Formato:**
[texto da copy]

#hashtag1 #hashtag2 #hashtag3 #hashtag4 #hashtag5 #hashtag6 #hashtag7 #hashtag8 #hashtag9 #hashtag10

IMPORTANTE: Esta copy vai ACOMPANHAR a imagem, não está NA imagem. Escreva o texto da legenda/descrição da postagem COM as hashtags no final.`;
  }

  private static getNetworkGuidelines(network: NetworkType): string {
    const guidelines: Record<NetworkType, string> = {
      instagram: `- Use clean, minimalist aesthetic
- Focus on visual storytelling with simplicity
- Keep text minimal and impactful
- Use modern, refined design elements
- Prefer soft, muted color palettes
- Optimize for both feed and stories with clean layouts`,

      linkedin: `- Use professional, corporate aesthetics
- Incorporate business-appropriate colors (subtle blues, grays, whites)
- Include data visualization if relevant (simple, clean charts)
- Use clean, professional typography
- Focus on credibility and authority through simplicity
- Keep design clean, minimal and uncluttered`,

      twitter: `- Create clean, easy-to-scan visuals
- Use subtle, sophisticated colors with good contrast
- Keep messaging concise and direct
- Include simple, clear visual elements
- Optimize for fast scrolling with minimal design
- Make it instantly understandable through clarity`,
    };

    return guidelines[network];
  }

  private static getContentTypeGuidelines(contentType: ContentType): string {
    const guidelines: Record<ContentType, string> = {
      promotional: `- Highlight the offer or promotion prominently but cleanly
- Use urgency or scarcity if applicable, with subtle design
- Include a clear, simple call-to-action
- Use refined colors (avoid aggressive reds/yellows - prefer sophisticated tones)
- Make the value proposition obvious through clarity, not clutter`,

      educational: `- Use clean, organized layout with plenty of spacing
- Include simple visual aids or minimal diagrams if helpful
- Use professional, trustworthy minimalist design
- Make information easy to scan with clear hierarchy
- Use simple icons or illustrations (line art style preferred)`,

      inspirational: `- Use uplifting, positive imagery with clean composition
- Choose soft, encouraging colors (pastels, muted tones)
- Include subtle motivational visual elements
- Create emotional connection through simplicity
- Use elegant, refined typography`,

      announcement: `- Make the news/announcement the focal point with clean design
- Use simple, impactful design elements
- Include relevant branding minimally
- Use sophisticated, clean colors
- Make it feel important through clarity and refinement`,

      engagement: `- Create inviting design with clean, open layout
- Use friendly, simple visuals
- Include subtle engagement cues
- Use soft, approachable colors
- Make it feel conversational through clean, personal design`,
    };

    return guidelines[contentType];
  }

  static validatePrompt(prompt: string): { valid: boolean; error?: string } {
    if (!prompt || prompt.trim().length === 0) {
      return { valid: false, error: 'Prompt não pode estar vazio' };
    }

    if (prompt.trim().length < 10) {
      return {
        valid: false,
        error: 'Prompt muito curto. Use pelo menos 10 caracteres',
      };
    }

    if (prompt.length > 500) {
      return {
        valid: false,
        error: 'Prompt muito longo. Use no máximo 500 caracteres',
      };
    }

    return { valid: true };
  }
}
