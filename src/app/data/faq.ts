/**
 * The studio's FAQ. Lives here rather than inside the page component so the
 * route can also emit FAQPage structured data from the same source — the
 * answers can never drift from the markup.
 */

export interface FAQItem {
  q: string;
  a: string;
}

export interface FAQCategory {
  title: string;
  items: FAQItem[];
}

export const faqData: FAQCategory[] = [
  {
    title: "About Black Rabbit Creative",
    items: [
      {
        q: "What does Black Rabbit Creative do?",
        a: "Black Rabbit Creative is a brand identity, logo and packaging design studio in Portsmouth, New Hampshire, run by designer and illustrator Danya Pugliese. Every project is researched first, drawn by hand and built as a system, so the brand holds up everywhere it shows up.",
      },
      {
        q: "What services does Black Rabbit Creative offer?",
        a: "Brand identity design, logo design, brand strategy, rebranding, packaging design, illustration, brand guidelines and graphic design support. UX design and search basics (SEO) can be added to a brand project.",
      },
      {
        q: "Who does Black Rabbit Creative work with?",
        a: "Small and mid-sized businesses in all kinds of industries: breweries, farms, food and drink, wellness, retail, insurance, service businesses and mission-driven organizations. What they share is that they're ready to invest in standing apart.",
      },
      {
        q: "Where is Black Rabbit Creative located?",
        a: "The studio is in Portsmouth, New Hampshire. I work with clients across New Hampshire, Vermont, Massachusetts, Maine and Rhode Island, and remotely beyond New England.",
      },
      {
        q: "What makes Black Rabbit Creative different from other branding studios?",
        a: "Three things. I research before I draw, and I show you what I found. I draw the work by hand. And I've owned the business on the other side of the table, so I know what a brand costs and what it has to earn.",
      },
    ],
  },
  {
    title: "Branding Services",
    items: [
      {
        q: "Do you offer logo design?",
        a: "Yes. The logo package takes 5 weeks. You choose from three directions, then get a mark in three variations, a usage sheet, and font pairings and colors with their codes. Every mark is tested at 16 pixels, at 1 inch, in one color and reversed.",
      },
      {
        q: "Do you offer brand identity design?",
        a: "Yes, it's the core of the studio. An identity includes the strategy, a logo system, color, type, illustration or pattern, and a guide with the rules for using them. Streamlined Branding takes 6 weeks and Comprehensive Branding takes 12.",
      },
      {
        q: "Do you help with branding strategy?",
        a: "Yes. Every project starts there. I look at your competitors, your customers and what you can claim that nobody else can, then build three directions from what I find.",
      },
      {
        q: "Can you help with rebranding?",
        a: "Yes. If your brand mostly works, I keep what people already recognize, fix what fails and write down the rules. If your business has outgrown it, I start with the positioning and plan a rollout, so you don't lose the people who got you here.",
      },
    ],
  },
  {
    title: "Packaging Design Services",
    items: [
      {
        q: "Do you offer packaging design?",
        a: "Yes. I design labels, cans, boxes and full product lines, drawn for the brand and set up for your printer. The Granite Roots Brewing label won a 2025 GDUSA Package Design Award.",
      },
      {
        q: "What types of packaging do you design?",
        a: "Beer cans and labels, food packaging, product boxes, cosmetic and wellness packaging, inserts, and label systems that can grow as you add products.",
      },
      {
        q: "Can you design packaging for product-based businesses?",
        a: "Yes, that's most of what I do. I ran a product business myself, so I think about the shelf, the print run and the next flavor, not only the front of the box.",
      },
    ],
  },
  {
    title: "Website Design and SEO",
    items: [
      {
        q: "Do you offer website design?",
        a: "I design how a site should look and work as part of a brand project: the layout, the page order and how your brand behaves on screen. I don't build websites. I hand the design to your developer with the rules they need.",
      },
      {
        q: "Do you offer UX/UI design?",
        a: "I offer UX design as an add-on to a brand project: how a page is organized, what a customer sees first and what they do next. I don't take on stand-alone UI design.",
      },
      {
        q: "Do you offer SEO services?",
        a: "I offer search basics as an add-on to a brand project: page structure, titles and descriptions, and the words your customers search for. I don't run ads or monthly SEO campaigns.",
      },
      {
        q: "Can you improve an existing website?",
        a: "Yes, if the work is brand and UX. I can review your site, bring it in line with your brand, and give your developer a clear list of what to change and why.",
      },
    ],
  },
  {
    title: "Graphic Design Support",
    items: [
      {
        q: "Do you offer graphic design services?",
        a: "Yes. I design print and digital pieces for businesses that need everything to look like it came from the same place.",
      },
      {
        q: "What kind of graphic design work do you do?",
        a: "Menus, posters, flyers, stickers, product inserts, signs, presentations, social posts and event pieces.",
      },
      {
        q: "Do you offer ongoing design support?",
        a: "Yes. Once your brand is in place, I can keep designing for it as you need new pieces, so you don't have to explain it to someone new each time.",
      },
    ],
  },
  {
    title: "Illustration Services",
    items: [
      {
        q: "Do you offer custom illustration?",
        a: "Yes. I draw the illustrations myself, for brands, packaging and print. Nobody else has them, so nobody else looks like you.",
      },
      {
        q: "What types of illustration do you create?",
        a: "Characters, botanicals, icons, patterns, label art and posters. The GDUSA-winning Fortified Motherhood brand has eight hand-drawn botanicals, each chosen for what the plant does.",
      },
    ],
  },
  {
    title: "Process and Timeline",
    items: [
      {
        q: "What is your design process?",
        a: "Research first, then three directions with the reasons behind each one. You choose one. I draw and test it, present it in use, then hand over the files and a guide with the rules.",
      },
      {
        q: "Can you help me trademark my name?",
        a: "I'm not a lawyer, so I can't do the legal part. Before design starts, we'll look at your name together. If you want a trademark attorney, I can introduce you to one, or you can choose your own.",
      },
      {
        q: "How long does a branding project take?",
        a: "A logo takes 5 weeks. Streamlined Branding takes 6 weeks. Comprehensive Branding takes 12 weeks. Those dates hold when feedback comes back on time.",
      },
      {
        q: "How long does a website design project take?",
        a: "UX design is added to a brand project, so it's scheduled with the rest of the work. You'll have the dates in writing before we start.",
      },
      {
        q: "How many revisions are included?",
        a: "Two rounds at each stage. That's 2 for a logo, 6 for Streamlined Branding and 8 for Comprehensive Branding. If you need more, I quote the cost before I start.",
      },
    ],
  },
  {
    title: "Pricing and Investment",
    items: [
      {
        q: "How much does branding cost?",
        a: "It depends on how much your brand has to do and who has to use it. After we talk, you get the whole price in writing, split into payments by stage, before you sign anything.",
      },
      {
        q: "How much does packaging design cost?",
        a: "It depends on the product, how many versions you need and how much is drawn from scratch. You get the whole price up front.",
      },
      {
        q: "How much does website design cost?",
        a: "UX design and search basics are priced as add-ons to a brand project, based on how many pages you have. I don't quote website builds, because I don't build them.",
      },
      {
        q: "Do you offer custom quotes?",
        a: "Yes. Every project gets its own proposal, with what's included, when it happens and what it costs.",
      },
    ],
  },
  {
    title: "Working With Black Rabbit Creative",
    items: [
      {
        q: "Who is Black Rabbit Creative for?",
        a: "Owners who are ready to invest in standing apart. If you're starting from zero, have grown past what you made yourself, or have outgrown your old brand, we should talk. If the lowest price matters most, a good template will serve you better.",
      },
      {
        q: "Do you work with small businesses?",
        a: "Yes, most of my clients are small businesses and founders. I owned two businesses in Keene, New Hampshire, before this, so I know the position you're in.",
      },
      {
        q: "Do you work with businesses outside New England?",
        a: "Yes. Most of the work happens in files and video calls, so distance doesn't change much.",
      },
      {
        q: "Can you work with my existing team?",
        a: "Yes. I can work with your staff, printer, sign shop, developer or marketing person. The guide is written so someone who wasn't in the room can use the brand correctly.",
      },
      {
        q: "What if I do not have a clear vision yet?",
        a: "That's fine, and it's common. The research and the three directions are there to help you decide. You don't need to know what you want it to look like before we talk.",
      },
    ],
  },
  {
    title: "Deliverables and Files",
    items: [
      {
        q: "What files do you provide?",
        a: "AI, PDF and PNG files for print and screen, with transparent backgrounds. EPS and SVG are free if you ask.",
      },
      {
        q: "Do I get the source files?",
        a: "Yes. You get the working AI files along with everything else.",
      },
      {
        q: "Can you use assets I already have?",
        a: "Yes. If it still works, we keep it. I'll tell you what I'd carry forward, what I'd fix and why.",
      },
    ],
  },
  {
    title: "Getting Started",
    items: [
      {
        q: "How do I get started with Black Rabbit Creative?",
        a: "Fill out the form on the contact page, or email me. We'll set up a call, and then you'll get a proposal with the work, the dates and the whole price.",
      },
      {
        q: "What should I include when I inquire?",
        a: "Tell me what your business makes or does, why you're doing this now, who else signs off, your budget and any date you have to hit. A link to your current site or packaging helps.",
      },
      {
        q: "Do you require a deposit?",
        a: "Yes. A signed agreement and the first payment hold your start date.",
      },
      {
        q: "Do you offer discovery calls?",
        a: "Yes. It's how we both find out if this is a good fit. I'll ask about your business first and your logo second.",
      },
    ],
  },
];

export const faqItems = faqData.flatMap((c) => c.items)
