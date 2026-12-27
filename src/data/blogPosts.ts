export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  featured?: boolean;
  sections: BlogPostSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "a-quieter-interface",
    category: "Interface",
    title: "A quieter interface can say more.",
    excerpt:
      "Good hierarchy gives every element a clear job. The result feels calmer because people spend less effort deciding where to look.",
    readingTime: "5 min read",
    featured: true,
    sections: [
      {
        heading: "Start with the decision",
        paragraphs: [
          "Before adjusting colour or type, ask what someone needs to understand first. That answer should set the order of the page. A primary action needs more visual weight than a timestamp; a project name needs more room than its metadata.",
          "When everything is emphasized, nothing is. Clear hierarchy lets the important parts stay visible while supporting details remain available without competing for attention.",
        ],
      },
      {
        heading: "Contrast is part of the content",
        paragraphs: [
          "Contrast does more than make text readable. It tells people which information carries weight. A muted caption can still be legible, but it should not look like the main instruction or the action someone needs to take.",
          "A useful pass is to look at the page from a distance. The title, the next step, and the supporting details should separate themselves before you read every word.",
        ],
      },
      {
        heading: "Remove one thing",
        paragraphs: [
          "Once the hierarchy works, remove decoration that repeats what the layout already says. If a border, glow, or label does not help someone find their way, the interface is usually stronger without it.",
        ],
      },
    ],
  },
  {
    slug: "the-small-product-inside-a-contact-form",
    category: "Product engineering",
    title: "The small product inside a contact form.",
    excerpt:
      "A form is more than inputs and a submit button. It needs to explain what happens before, during, and after someone sends a message.",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Make the next step obvious",
        paragraphs: [
          "Labels should stay visible while someone types. Required fields need clear validation, and the message field should give enough space for a real request. These details make the form easier to use before any network call begins.",
        ],
      },
      {
        heading: "Treat each state as part of the experience",
        paragraphs: [
          "A sending state prevents duplicate submissions and confirms that the action registered. Success should say what happened. Failure should explain what someone can do next, such as retrying or using an email link.",
          "That feedback matters as much as the happy path. Without it, a person cannot tell whether the message reached its destination.",
        ],
      },
      {
        heading: "Know where the message goes",
        paragraphs: [
          "A form is only complete when its delivery destination is clear. A hosted form service can forward submissions to an inbox; a server route can send them through an email provider or save them to a database. Choose the destination before adding more fields.",
        ],
      },
    ],
  },
  {
    slug: "one-page-on-the-surface",
    category: "Architecture",
    title: "One page on the surface, clear routes underneath.",
    excerpt:
      "A portfolio can feel like one continuous story and still give projects, writing, and contact their own direct addresses.",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Let the home page tell the short version",
        paragraphs: [
          "A one-page home makes the first visit easy to scan. It can introduce the person, show selected work, and give a direct way to make contact without asking someone to learn a complicated menu.",
        ],
      },
      {
        heading: "Give deeper work a stable address",
        paragraphs: [
          "Projects and articles often need more room than a home page can offer. Separate routes make those pages easy to share, bookmark, and return to. The navigation can still preserve the same visual language across every route.",
          "In the App Router, a folder with a page file defines a route. Shared navigation and visual components can stay in the root layout while each page owns its specific content.",
        ],
      },
      {
        heading: "Reuse the language, not the layout",
        paragraphs: [
          "Shared colour, type, and interaction patterns make the site feel related. Each route can still use the structure that best fits its content: a project case study needs room for images and decisions, while a writing index needs a clear reading order.",
        ],
      },
    ],
  },
];

export const FEATURED_BLOG_POST = BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0];
