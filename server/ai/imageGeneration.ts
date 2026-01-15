import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { generateImage } from "../_core/imageGeneration";

export const aiRouter = router({
  // Generate concept preview for artwork
  generateArtworkPreview: protectedProcedure
    .input(z.object({
      concept: z.string().min(10).max(500),
      style: z.string().optional(),
      medium: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const stylePrompt = input.style ? `, ${input.style} style` : "";
      const mediumPrompt = input.medium ? `, ${input.medium}` : "";
      
      const prompt = `Create an artistic concept visualization: ${input.concept}${stylePrompt}${mediumPrompt}. 
        The image should be elegant, gallery-worthy, and suitable for a Japanese art exhibition. 
        High quality, professional art photography style.`;

      try {
        const result = await generateImage({ prompt });
        return { 
          success: true, 
          imageUrl: result.url,
          message: "コンセプトプレビューを生成しました",
        };
      } catch (error) {
        console.error("[AI] Image generation failed:", error);
        throw new Error("画像生成に失敗しました。しばらく経ってからお試しください。");
      }
    }),

  // Generate exhibition poster concept
  generateExhibitionPoster: protectedProcedure
    .input(z.object({
      title: z.string(),
      theme: z.string(),
      artistName: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const artistPrompt = input.artistName ? ` by ${input.artistName}` : "";
      
      const prompt = `Design a minimalist Japanese art exhibition poster for "${input.title}"${artistPrompt}. 
        Theme: ${input.theme}. 
        Style: Modern, elegant, with Japanese aesthetic sensibility (wabi-sabi). 
        Clean typography space, sophisticated color palette, gallery-quality design.`;

      try {
        const result = await generateImage({ prompt });
        return { 
          success: true, 
          imageUrl: result.url,
          message: "展覧会ポスターのコンセプトを生成しました",
        };
      } catch (error) {
        console.error("[AI] Poster generation failed:", error);
        throw new Error("ポスター生成に失敗しました。しばらく経ってからお試しください。");
      }
    }),
});
