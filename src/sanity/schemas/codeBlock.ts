import { defineField, defineType } from "sanity";
export default defineType({
  name: "codeBlock", title: "Code block", type: "object",
  fields: [
    defineField({ name: "language", title: "Language", type: "string", initialValue: "text", options: { list: ["javascript","typescript","python","cpp","java","bash","html","css","json","groq","sql","text"].map((v) => ({ title: v, value: v })) } }),
    defineField({ name: "filename", type: "string" }),
    defineField({ name: "code", type: "text" }),
  ],
});
