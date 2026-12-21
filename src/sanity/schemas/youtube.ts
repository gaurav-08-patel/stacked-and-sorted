import { defineField, defineType } from "sanity";
export default defineType({
  name: "youtube", title: "YouTube video", type: "object",
  fields: [
    defineField({ name: "url", title: "YouTube URL", type: "url" }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
  ],
  preview: { select: { title: "caption", subtitle: "url" } },
});
