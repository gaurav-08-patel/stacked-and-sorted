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
        { name: "caption", title: "Caption", type: "string" } ] },
      { type: "object", name: "codeBlock", title: "Code block", fields: [
        { name: "language", title: "Language", type: "string", initialValue: "text", options: { list: ["javascript","typescript","python","cpp","java","bash","html","css","json","groq","sql","text"].map((v) => ({ title: v, value: v })) } }, { name: "filename", type: "string" }, { name: "code", type: "text" } ] },
      { type: "object", name: "youtube", title: "YouTube video", fields: [
        { name: "url", title: "YouTube URL", type: "url" },
        { name: "caption", title: "Caption", type: "string" } ] },
      { type: "object", name: "pullQuote", title: "Pull quote", fields: [
        { name: "text", type: "text" }, { name: "attribution", type: "string" } ] },
    ]}),
  ],
  preview: { select: { title: "title", subtitle: "category.title", media: "mainImage" } },
});
