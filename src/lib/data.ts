import type { SanityImageSource } from "./sanityImage";

export type Category = { title: string; slug: string; description: string };
export type Block =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "code"; language: string; filename?: string; code: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "image"; src: string; alt?: string; caption?: string; preview?: boolean }
  | { type: "youtube"; url: string; caption?: string };
export type Post = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readingTime: number;
  image: string;
  imageCaption?: string;
  imageAlt?: string;
  featured?: boolean;
  body: Block[];
  imageSource?: SanityImageSource;
  imageLqip?: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
};

export const categories: Category[] = [
  {
    title: "AI Tools",
    slug: "ai-tools",
    description:
      "Tools tested on a student budget, free plans compared honestly.",
  },
  {
    title: "Tech Explained",
    slug: "tech-explained",
    description:
      "How the internet and your devices actually work, in simple words.",
  },
  {
    title: "Trending",
    slug: "trending",
    description:
      "What everyone is searching and talking about this week, explained.",
  },
  {
    title: "How-To Guides",
    slug: "how-to-guides",
    description:
      "Step-by-step guides to set things up and get them working, without the confusion.",
  },
];

const img = (id: string) =>
  `https://images.unsplash.com/${id}?w=1400&q=80&auto=format&fit=crop`;

export const posts: Post[] = [
  {
    title: "I Tested 5 Free AI Tools Students Actually Need",
    slug: "free-ai-tools-students",
    excerpt:
      "I spent a week using the most talked-about AI tools on a student budget — here's what's actually useful for notes, study, and assignments.",
    category: "ai-tools",
    tags: ["free ai tools", "chatgpt", "gemini", "study"],
    publishedAt: "2026-12-19",
    readingTime: 6,
    featured: true,
    image: img("photo-1499750310107-5fef28a66643"),
    imageCaption:
      "A week of notes, assignments and late-night revisions — tested on a student budget.",
    body: [
      {
        type: "paragraph",
        text: "I spent a week using the most talked-about AI tools on a student budget — not to see which one is the smartest, but which ones actually save time when you have notes to clean up, readings to summarise and assignments to get right.",
      },
      {
        type: "paragraph",
        text: "I tested each tool for real coursework: lecture notes from two subjects, a 40-page PDF, and a draft essay that needed structure. The rule was simple — if it needs a paid plan to be useful, or takes longer to prompt than to do myself, it didn't make the list.",
      },
      { type: "heading", text: "What actually helped" },
      {
        type: "paragraph",
        text: "Two things separated the keepers from the rest: how fast they handled messy, real student material, and how little setup they asked for. The winners were not the flashiest. They were the ones that stayed out of the way, gave answers I could check, and worked well on the free tier.",
      },
      {
        type: "paragraph",
        text: "From summarising long readings to turning rough notes into a study plan, these five tools covered most of what I actually do in a week — without locking the useful parts behind a paywall. My daily workflow ended up looking like this:",
      },
      {
        type: "code",
        language: "text",
        filename: "prompt.txt",
        code: "summarise = notes.txt -> key points\nmake_plan = summary + exam_date\nexport = plan -> checklist.md",
      },
      {
        type: "paragraph",
        text: "That small workflow — summarise, plan, export — is what I ended up using every day. I kept the prompts short, pasted my own notes in, and checked every claim against the source before submitting anything.",
      },
      {
        type: "quote",
        text: "The best free tool isn't the one with the most features. It's the one you actually open every day.",
        attribution: "My notebook, 18 Dec 2026",
      },
      {
        type: "paragraph",
        text: "If you are starting from zero, try one tool for one task this week — summarising a single chapter or planning a single assignment — and see if it fits your routine. That is how you know it is worth keeping.",
      },
    ],
  },
  {
    title: "How DNS Works, Explained With One Simple Example",
    slug: "how-dns-works",
    excerpt:
      "Think of DNS as the phonebook for the internet — here's how it finds the right address.",
    category: "tech-explained",
    tags: ["dns", "internet", "networking"],
    publishedAt: "2026-12-18",
    readingTime: 5,
    image: img("photo-1454165804606-c3d57bc86b40"),
    body: [
      {
        type: "paragraph",
        text: "Every website you visit has two names: the one you type, like a domain, and the one computers use, an IP address. DNS is the system that translates between them, billions of times a day, usually in a few milliseconds.",
      },
      { type: "heading", text: "One simple example" },
      {
        type: "paragraph",
        text: "Imagine you want to call a friend but only know their name. You check a phonebook, find the number, and dial. Your browser does the same: it asks a DNS resolver for the address behind the domain, gets an IP back, and only then connects to the server.",
      },
      {
        type: "code",
        language: "bash",
        filename: "terminal",
        code: "$ dig +short example.com\n93.184.216.34",
      },
      {
        type: "paragraph",
        text: "If that lookup fails, the site looks 'down' even when the server is perfectly fine — which is why so many internet outages are really DNS outages. Next time a page will not load, you will know which phonebook to blame.",
      },
    ],
  },
  {
    title: "Why Everyone Is Talking About AI Agents This Week",
    slug: "ai-agents-trending",
    excerpt:
      "Agents that can plan, browse and act are moving from demos to daily tools — here's the shift.",
    category: "trending",
    tags: ["ai agents", "trending", "automation"],
    publishedAt: "2026-12-17",
    readingTime: 4,
    image: img("photo-1677442136019-21780ecad995"),
    body: [
      {
        type: "paragraph",
        text: "A chatbot answers. An agent acts. That one difference is why AI agents are suddenly everywhere: instead of replying to one prompt, an agent breaks a goal into steps, uses tools, checks its own work and keeps going until the task is done.",
      },
      {
        type: "paragraph",
        text: "This week the conversation shifted because agents stopped being conference demos. They are booking, researching, writing code and filing reports inside tools people already use — and the results are good enough that companies are reorganising work around them.",
      },
      { type: "heading", text: "What it means for students" },
      {
        type: "paragraph",
        text: "For students, the useful version is smaller and closer to home: an agent that gathers sources for an assignment, compares prices before you buy, or turns a week of lecture notes into a revision plan. The skill that matters is not prompting harder — it is checking the agent's work like an editor.",
      },
    ],
  },
  {
    title: "ChatGPT vs Gemini: Which Free Plan Is Better for Students?",
    slug: "chatgpt-vs-gemini-free",
    excerpt:
      "Same price, different strengths — I compared both free plans for study, writing and coding.",
    category: "ai-tools",
    tags: ["chatgpt", "gemini", "free ai tools", "comparison"],
    publishedAt: "2026-12-16",
    readingTime: 7,
    image: img("photo-1620712943543-bcc4688e7485"),
    body: [
      {
        type: "paragraph",
        text: "Both free plans cost exactly zero rupees, but they are not the same product. I ran the same week of student tasks through ChatGPT and Gemini — summarising notes, explaining a tricky concept, debugging code and drafting an email — and kept score.",
      },
      { type: "heading", text: "Where each one wins" },
      {
        type: "paragraph",
        text: "Gemini felt stronger when the task touched Google's world: long documents, recent information and anything already living in Drive or Gmail. ChatGPT felt stronger at structured writing and step-by-step reasoning, and its answers needed less editing before I could use them.",
      },
      {
        type: "quote",
        text: "The honest answer: use both. They are free, and each one is better at a different half of student life.",
      },
      {
        type: "paragraph",
        text: "If you can only keep one tab open, pick based on your week: heavy reading and research, choose Gemini; heavy writing and coding help, choose ChatGPT. Either way, verify facts before they reach your assignment.",
      },
    ],
  },
  {
    title: "The 3 Note-Taking Apps I Actually Use for Lectures",
    slug: "note-taking-apps-lectures",
    excerpt:
      "Notion, Obsidian and OneNote tested for speed, search and free limits.",
    category: "ai-tools",
    tags: ["notes", "apps", "study"],
    publishedAt: "2026-12-14",
    readingTime: 5,
    image: img("photo-1517842645767-c639042777db"),
    body: [
      {
        type: "paragraph",
        text: "A note app fails in the first ten seconds of a lecture. If capturing a thought takes longer than the professor's next sentence, you stop using it — no matter how beautiful the templates are. So I tested the three apps students actually mention, in real lectures, for speed first.",
      },
      {
        type: "paragraph",
        text: "Obsidian was fastest to capture and best for linking ideas across subjects. Notion won for organising a whole semester in one place. OneNote surprised me for handwritten maths on a tablet. All three are genuinely usable on their free plans.",
      },
      { type: "heading", text: "My setup" },
      {
        type: "paragraph",
        text: "Quick capture in Obsidian during class, weekly tidy-up into Notion on Sunday. It sounds like two systems, but it matches how lectures actually happen: messy first, organised later.",
      },
    ],
  },
  {
    title: "7 Free AI Tools for Making Study Notes",
    slug: "free-ai-tools-study-notes",
    excerpt:
      "Turn lectures and PDFs into clear notes in minutes — the best free tools I actually recommend.",
    category: "ai-tools",
    tags: ["free ai tools", "study notes", "pdf"],
    publishedAt: "2026-12-12",
    readingTime: 5,
    image: img("photo-1457369804613-52c61a468e7d"),
    body: [
      {
        type: "paragraph",
        text: "Good study notes are not a transcript. They are the five ideas the exam will actually ask about, in words you understand. These seven free tools help you get from a 40-page PDF or a recorded lecture to that short, clear version — fast.",
      },
      {
        type: "paragraph",
        text: "The pattern that worked for me: let the tool summarise, then rewrite the summary in my own words without looking. If I could not rewrite it, I had not learned it yet. The tool saves the typing; the learning is still yours.",
      },
      { type: "heading", text: "Start with one" },
      {
        type: "paragraph",
        text: "Pick the tool that matches your material — PDF-heavy subjects want a document chat tool, lecture-heavy subjects want transcription. One tool used daily beats seven tools bookmarked forever.",
      },
    ],
  },
  {
    title: "How AI Chatbots Actually Answer Your Questions",
    slug: "how-ai-chatbots-answer",
    excerpt:
      "A clear, jargon-free look at how chatbots understand, predict and generate answers — step by step.",
    category: "tech-explained",
    tags: ["ai", "llm", "explained"],
    publishedAt: "2026-12-09",
    readingTime: 6,
    image: img("photo-1555066931-4365d14bab8c"),
    body: [
      {
        type: "paragraph",
        text: "A chatbot does not look up answers in a database. It predicts, one small piece of text at a time, what should come next — trained on enormous amounts of writing until those predictions became startlingly good.",
      },
      { type: "heading", text: "Tokens, not words" },
      {
        type: "paragraph",
        text: "Your question is first split into tokens, chunks smaller than words. The model turns them into numbers, runs them through layers of attention that weigh which earlier tokens matter, and produces a probability for every possible next token. It picks one, appends it, and repeats.",
      },
      {
        type: "code",
        language: "python",
        filename: "idea.py",
        code: "while not done:\n    next_token = model.predict(tokens_so_far)\n    tokens_so_far.append(next_token)",
      },
      {
        type: "paragraph",
        text: "That loop is the whole trick. It also explains the failures: the model is optimised to sound right, not to be right — which is why checking facts is your job, not the chatbot's.",
      },
    ],
  },
  {
    title: "What Is an API? Explained Like You're Ordering Food",
    slug: "what-is-an-api",
    excerpt:
      "Menus, waiters and kitchens — the clearest way to understand how apps talk to each other.",
    category: "tech-explained",
    tags: ["api", "explained", "backend"],
    publishedAt: "2026-12-07",
    readingTime: 4,
    image: img("photo-1519389950473-47ba0277781c"),
    body: [
      {
        type: "paragraph",
        text: "You never walk into a restaurant kitchen. You read a menu, tell the waiter what you want, and food arrives. An API is that waiter for software: a fixed menu of requests one program can make of another, without knowing how the kitchen works inside.",
      },
      {
        type: "paragraph",
        text: "When a weather app shows tomorrow's forecast, it did not measure the sky. It asked a weather service's API, received structured data back, and drew it nicely. Almost every app on your phone is a friendly face on a stack of APIs.",
      },
      { type: "heading", text: "Why developers love them" },
      {
        type: "paragraph",
        text: "Because nobody has to rebuild payments, maps or login from scratch. You ask the API, it answers, and your app feels complete. Learning to read API documentation is quietly one of the most useful skills a student developer can build.",
      },
    ],
  },
  {
    title:
      "The Internet Is Obsessed With 'Vibe Coding' — Should Students Care?",
    slug: "vibe-coding-trending",
    excerpt:
      "Describing an app and letting AI write it sounds like magic. Here's what actually happens.",
    category: "trending",
    tags: ["vibe coding", "trending", "ai"],
    publishedAt: "2026-12-05",
    readingTime: 5,
    image: img("photo-1498050108023-c5249f4df085"),
    body: [
      {
        type: "paragraph",
        text: "Vibe coding is the trend of building software by describing what you want and letting an AI write the code. Demos make it look instant: one prompt, one working app. The reality is more interesting — and more useful for students than the hype suggests.",
      },
      {
        type: "paragraph",
        text: "What actually happens: the AI writes a first draft fast, then you spend your time reading, testing and fixing. People who understand the code ship real things. People who cannot read it get stuck at the first strange error.",
      },
      {
        type: "quote",
        text: "Vibe coding does not remove the need to learn programming. It changes what you learn first: reading and judging code.",
      },
      {
        type: "paragraph",
        text: "My take for students: use it to build more, sooner — then study every file it writes. The students who win are the ones who treat AI output as a textbook, not a shortcut.",
      },
    ],
  },
  {
    title: "Why Everyone's Feed Looks the Same Now",
    slug: "algorithm-feeds-trending",
    excerpt:
      "Recommendation algorithms learned what keeps you scrolling. Here's how that changed what we all see.",
    category: "trending",
    tags: ["algorithms", "social media", "trending"],
    publishedAt: "2026-12-03",
    readingTime: 4,
    image: img("photo-1522202176988-66273c2fd55f"),
    body: [
      {
        type: "paragraph",
        text: "Open any app and the feed feels personal, yet strangely identical to everyone else's. That is not a coincidence. Recommendation systems optimise for one thing — keeping you watching — and they have learned the same tricks on every platform.",
      },
      {
        type: "paragraph",
        text: "The result is a strange sameness: the same sounds, formats and opinions, tuned to be impossible to scroll past. Understanding this does not ruin the feed, but it does return a little control: search for what you actually want, follow smaller creators, and let the algorithm learn from deliberate choices.",
      },
    ],
  },
];

export const author = {
  name: "Gaurav Kumar Patel",
  shortName: "Gaurav",
  location: "Chennai",
  bio: "I'm a computer science student from Nepal, studying in Chennai, India. I build web apps, learn DevOps, and test AI tools on a student budget.",
};
