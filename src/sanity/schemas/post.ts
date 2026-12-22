import { defineField, defineType } from "sanity";
export default defineType({
  name: "post", title: "Post", type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3 }),
    defineField({ name: "category", title: "Category", type: "reference", to: [{ type: "category" }], validation: (r) => r.required() }),
    defineField({ name: "tags", title: "Tags", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "author", title: "Author", type: "reference", to: [{ type: "author" }] }),
    defineField({ name: "mainImage", title: "Main image", type: "image", options: { hotspot: true }, fields: [
      { name: "alt", title: "Alt text", type: "string" } ] }),
    defineField({ name: "publishedAt", title: "Published at", type: "datetime" }),
    defineField({ name: "readingTime", title: "Reading time (minutes)", type: "number" }),
    defineField({ name: "seoTitle", title: "SEO title (optional override)", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO description (optional override)", type: "text", rows: 2 }),
    defineField({ name: "ogImage", title: "Social share image (optional, defaults to main image)", type: "image", options: { hotspot: true } }),
    defineField({ name: "featured", title: "Featured on home", type: "boolean", initialValue: false }),
    defineField({ name: "body", title: "Body", type: "array", of: [
      { type: "block" },
      { type: "image", options: { hotspot: true }, fields: [
        { name: "alt", title: "Alt text", type: "string" },
        { name: "caption", title: "Caption", type: "string" },
        { name: "preview", title: "Enlargeable preview (charts, graphs, readable images)", type: "boolean", initialValue: false, description: "ON for charts/graphs/images with text to read: readers can tap to enlarge, zoom and download. OFF for normal context images." } ] },
      { type: "codeBlock" },
      { type: "youtube" },
      { type: "pullQuote" },
    ]}),
  ],
  preview: { select: { title: "title", subtitle: "category.title", media: "mainImage" } },
});
