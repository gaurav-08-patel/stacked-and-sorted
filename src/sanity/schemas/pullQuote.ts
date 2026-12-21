import { defineField, defineType } from "sanity";
export default defineType({
  name: "pullQuote", title: "Pull quote", type: "object",
  fields: [
    defineField({ name: "text", type: "text" }),
    defineField({ name: "attribution", type: "string" }),
  ],
});
