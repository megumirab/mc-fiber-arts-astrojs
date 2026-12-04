import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const products = defineCollection({
  loader: file("src/content/products/products.yaml"),
  schema: ({image}) => 
    z.object({
      coverImage: image(),
      displayName: z.string(),
      description: z.string().optional(),
      orderUrl: z.string().url().optional(),
      gallery: z.array(z.object({
        name: z.string(),
        image: image(),
        alt: z.string().optional(),
        description: z.string().optional()
      })).optional()
    })
});

export const collections = {
  products
};