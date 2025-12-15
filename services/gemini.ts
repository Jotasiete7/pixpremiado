import { GoogleGenAI } from "@google/genai";
import { RaffleConfig, Ticket } from "../types";

export const generateSalesMessage = async (
  config: RaffleConfig, 
  tickets: Ticket[]
): Promise<string> => {
  try {
    // Initialize inside the function to be safe against environment loading timing issues
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const availableTickets = tickets
      .filter(t => t.status === 'available')
      .map(t => t.number);
    
    const availableCount = availableTickets.length;
    const soldCount = tickets.length - availableCount;
    
    // Sample a few numbers if the list is too long
    const displayNumbers = availableTickets.slice(0, 20).join(', ');
    const moreText = availableTickets.length > 20 ? `... e mais ${availableTickets.length - 20} opções!` : '';

    const prompt = `
      Você é um assistente de marketing para vendedores de rifas no Brasil.
      Crie uma mensagem curta, urgente e cheia de emojis para ser enviada no WhatsApp.
      
      Dados da Rifa:
      - Título: ${config.title}
      - Prêmio: ${config.prize}
      - Valor: R$ ${config.price.toFixed(2)}
      - Chave Pix: ${config.pixKey}
      - Números vendidos: ${soldCount}
      - Números restantes: ${availableCount}
      
      Exemplo de números livres: ${displayNumbers} ${moreText}
      
      A mensagem deve incentivar a compra, dizer que está acabando e pedir para chamar no privado ou fazer o pix.
      Use formatação do WhatsApp (*negrito*, etc).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Erro ao gerar mensagem. Tente novamente.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Não foi possível conectar à IA no momento. Verifique sua chave de API ou tente mais tarde.";
  }
};