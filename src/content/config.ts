import { defineCollection, z } from 'astro:content';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ 
    schema: docsSchema({
      extend: z.object({
        // Add custom frontmatter fields if needed
        difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'research']).optional(),
        estimatedTime: z.string().optional(),
        prerequisites: z.array(z.string()).optional(),
      })
    })
  }),
};