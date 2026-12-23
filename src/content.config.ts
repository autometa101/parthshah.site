import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/posts" }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        description: z.string(),
        datePublished: z.date(),
        dateModified: z.date().optional(),
        previewImage: z
          .object({
            image: image(),
            alt: z.string(),
          })
          .optional(),
        category: z.enum([
          "Case Study",
          "Reflections",
          "Tutorial",
          "Research",
          "Development",
        ]),
        tags: z.array(z.string()).default([]),
        projectInfo: z
          .object({
            timeline: z
              .object({
                start: z.string(),
                end: z.string(),
              })
              .optional(),
            roles: z.array(z.string()).optional(),
            tech: z.array(z.string()).optional(),
            website: z.url().optional(),
            repo: z.string().optional(),
            collaborators: z
              .array(
                z.object({
                  name: z.string(),
                  img: image(),
                  url: z.url(),
                }),
              )
              .optional(),
          })
          .optional(),
      }),
  }),

  pages: defineCollection({
    loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        description: z.string(),
        datePublished: z.date(),
        dateModified: z.date().optional(),
        headerImage: z
          .object({
            image: image().array(),
            alt: z.string(),
          })
          .optional(),
        previewImage: z
          .object({
            image: image(),
            alt: z.string(),
          })
          .optional(),
      }),
  }),

};
