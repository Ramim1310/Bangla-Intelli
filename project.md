# Bangla Intelligence — Website Project Spec

This is the base reference document for building the Bangla Intelligence
corporate website. It contains the brand identity, design system, full
bilingual (English + বাংলা) content, and technical scope. Hand this file
(plus `prompts.md` and `/assets`) to Claude Code, Cursor, or any AI coding
agent — it has everything needed to build without going back to the source PDF.

---

## 1. Company Snapshot

- **Name:** Bangla Intelligence Software Solutions
- **Industry:** Custom software, SaaS, web development, IT consulting
- **Location:** Banani Corporate Area (Banani C/A), Banani, Dhaka-1213, Bangladesh
- **Website:** https://banglaintelligence.com/
- **Email:** bangla.intelligence@outlook.com
- **Phone:** +880 1878-107443
- **Tagline:** "Together, We Build the Future of Business."
- **Positioning:** A Dhaka-based software company serving Bangladeshi SMEs,
  e-commerce brands, startups, and organizations pursuing digital
  transformation — combining local market understanding with modern
  engineering practice.

**Content honesty note:** this is a newly established company. Do **not**
invent metrics like "500+ clients," "10 years of experience," or fake
testimonials to sound more established — that undermines trust if a visitor
notices, and it's not something we should ship. Lean on the process,
values, and expertise sections to build credibility instead. Testimonials
and client logos can be added honestly once they exist.

---

## 2. Brand Assets

Located in `/assets`:

| File | Use |
|---|---|
| `logo-full-transparent.png` | Full lockup (tiger mark + wordmark). Use in header, footer, light backgrounds. Transparent PNG, 644×202. |
| `logo-icon-transparent.png` | Icon mark only (tiger head). Use for favicon, app icon, mobile nav, loading states, watermark accents. Transparent PNG, 298×222. |

Both were extracted directly from the client's source PDF at full quality
with true alpha transparency (not screenshotted) — safe to use as-is or
re-export to SVG if a vector version is later needed.

---

## 3. Design System

*(Following a distinctive-brand-first approach, not a generic template —
derive every choice below from the tiger/navy identity already established
in the source PDF.)*

### Color — sampled from the actual brand PDF

| Token | Hex | Use |
|---|---|---|
| `navy-900` (Deep Navy) | `#142B6B` | Headings, dark text on light bg, icon mark shadow |
| `blue-600` (Primary Blue) | `#2F6FED` | Primary buttons, links, active states, accent bars |
| `blue-400` (Sky Accent) | `#8FB6F5` | Gradient tails, subtle backgrounds, hover glows |
| `blue-100` (Tint) | `#E4EDFC` | Section backgrounds, card fills, badges |
| `slate-800` (Charcoal) | `#47494C` | Dark section backgrounds (footer, contact band) — matches the PDF's dark info boxes |
| `slate-50` (Base) | `#F8FAFC` | Page background |
| `ink` | `#111827` | Body text |
| `ink-muted` | `#4B5563` | Secondary text, captions |

Logo gradient itself runs navy (`#142B6B`) → primary blue (`#2F6FED`) — use
this exact gradient on the icon mark, section dividers, or a hero accent
shape to visually tie back to the mark.

### Type

The source PDF already pairs a **bold condensed display face** for
headlines ("VISION", "MISSION", "COMPANY PROFILE") with a **serif** for
body copy — a distinctive, slightly editorial combination worth keeping
instead of defaulting to a generic sans-everywhere look:

- **Display / headings:** a bold condensed sans — e.g. `Oswald`, `Bebas
  Neue`, or `Anton` (Google Fonts). Uppercase, tight tracking, heavy weight.
- **Body:** a readable serif — e.g. `Source Serif 4` or `Lora`. Use for
  paragraph copy, About text, and long-form sections.
- **UI / labels / nav:** a clean grotesque sans — e.g. `Inter` or `IBM
  Plex Sans` — for buttons, nav items, form labels, captions. Bengali text
  should use `Noto Sans Bengali` (UI/nav) and `Noto Serif Bengali` (body)
  to keep the same display/body pairing across both languages — do not
  fall back to a generic Bengali web font.

### Layout concept

- Hero: full-bleed, off-white background, large condensed navy headline,
  serif subhead, the diagonal gradient-shard motif from the PDF cover
  (recreate as CSS clip-path or SVG shapes in `blue-400` → transparent)
  bleeding in from one edge, tiger icon mark used small and confidently —
  not centered and huge.
- Alternating light (`slate-50`) and dark (`slate-800`) section bands,
  echoing the PDF's light-page / dark-footer-box contrast.
- Generous whitespace, 12-column grid, max content width ~1280px.

### Signature element

The **diagonal gradient shard** from the PDF cover (navy → blue → white,
angular cut shapes) is the one true brand-specific visual asset here —
use it deliberately as a recurring motif (hero background, section
dividers, card corner accents) rather than reaching for a generic
gradient blob or dot-grid background. Keep it restrained: one strong
placement per view, not scattered on every card.

### Motion

- Scroll-reveal on section entry (fade + slight rise), staggered for
  card grids (Services, Core Values, Target Clients).
- The Development Approach section is a genuine sequence — numbered
  steps with a connecting line/progress indicator that animates as the
  user scrolls is appropriate here (unlike decorative numbering elsewhere).
- Respect `prefers-reduced-motion`.

---

## 4. Site Map

1. Header / Navigation (sticky, with language switcher)
2. Hero
3. About Us
4. Services
5. Why Choose Us
6. Our Development Approach (process)
7. Core Values
8. Goals & Objectives
9. Who We Serve (Target Clients)
10. Vision & Mission
11. Our Commitment (closing CTA band)
12. Contact
13. Footer

---

## 5. Bilingual Content (English + বাংলা)

Use this as the source of truth for `en.json` / `bn.json` (or equivalent
i18n structure). Content is written for the *web* (tightened from the
source PDF, not copied verbatim) and translated with natural, professional
Bangla — not literal word-for-word conversion. Brand name "Bangla
Intelligence" is kept in Latin script in both languages, which is standard
practice for Bangladeshi tech-company branding.

```json
{
  "nav": {
    "home": { "en": "Home", "bn": "হোম" },
    "about": { "en": "About", "bn": "আমাদের সম্পর্কে" },
    "services": { "en": "Services", "bn": "সার্ভিস" },
    "whyUs": { "en": "Why Us", "bn": "কেন আমরা" },
    "process": { "en": "Process", "bn": "কর্মপদ্ধতি" },
    "contact": { "en": "Contact", "bn": "যোগাযোগ" },
    "cta": { "en": "Get in Touch", "bn": "যোগাযোগ করুন" }
  },

  "hero": {
    "eyebrow": { "en": "Software Solutions, Built for Bangladesh", "bn": "সফটওয়্যার সমাধান, বাংলাদেশের জন্য তৈরি" },
    "headline": { "en": "Empowering Businesses with Intelligent Digital Solutions", "bn": "বুদ্ধিদীপ্ত ডিজিটাল সমাধানে ব্যবসাকে এগিয়ে নিয়ে যাচ্ছি" },
    "subheadline": {
      "en": "We design and build custom software, SaaS platforms, and digital products that help businesses streamline operations, scale with confidence, and compete in a digital-first economy.",
      "bn": "আমরা কাস্টম সফটওয়্যার, SaaS প্ল্যাটফর্ম এবং ডিজিটাল প্রোডাক্ট তৈরি করি, যা ব্যবসাগুলোকে কার্যক্রম সহজ করতে, আত্মবিশ্বাসের সাথে বৃদ্ধি পেতে এবং ডিজিটাল অর্থনীতিতে প্রতিযোগিতা করতে সাহায্য করে।"
    },
    "ctaPrimary": { "en": "Start Your Project", "bn": "প্রজেক্ট শুরু করুন" },
    "ctaSecondary": { "en": "Explore Our Services", "bn": "সার্ভিসসমূহ দেখুন" }
  },

  "about": {
    "title": { "en": "About Bangla Intelligence", "bn": "Bangla Intelligence সম্পর্কে" },
    "body": {
      "en": "Bangla Intelligence Software Solutions is a forward-thinking software company committed to empowering businesses through innovative, scalable, and intelligent digital solutions. We specialize in custom software development, SaaS products, web and mobile application development, and business automation systems that help organizations streamline operations, improve productivity, and accelerate growth. Based in Dhaka, we combine local market understanding with modern engineering practices to deliver software that genuinely fits the way our clients work.",
      "bn": "Bangla Intelligence Software Solutions একটি আধুনিক চিন্তাধারার সফটওয়্যার প্রতিষ্ঠান, যা উদ্ভাবনী, স্কেলযোগ্য ও বুদ্ধিদীপ্ত ডিজিটাল সমাধানের মাধ্যমে ব্যবসাকে শক্তিশালী করতে প্রতিশ্রুতিবদ্ধ। আমরা কাস্টম সফটওয়্যার ডেভেলপমেন্ট, SaaS প্রোডাক্ট, ওয়েব ও মোবাইল অ্যাপ্লিকেশন এবং বিজনেস অটোমেশন সিস্টেম নিয়ে কাজ করি, যা প্রতিষ্ঠানগুলোর কার্যক্রম সহজ করে, উৎপাদনশীলতা বাড়ায় এবং প্রবৃদ্ধি ত্বরান্বিত করে। ঢাকায় অবস্থিত হয়ে আমরা স্থানীয় বাজারের গভীর বোঝাপড়াকে আধুনিক ইঞ্জিনিয়ারিং চর্চার সাথে একত্র করি, যাতে আমাদের তৈরি সফটওয়্যার ক্লায়েন্টদের প্রকৃত কর্মপ্রক্রিয়ার সাথে মানানসই হয়।"
    }
  },

  "services": {
    "title": { "en": "Our Services", "bn": "আমাদের সার্ভিসসমূহ" },
    "subtitle": {
      "en": "Trusted technology partnership, built on collaboration and long-term thinking.",
      "bn": "সহযোগিতা ও দীর্ঘমেয়াদী চিন্তাভাবনার ভিত্তিতে গড়ে ওঠা একটি নির্ভরযোগ্য প্রযুক্তি অংশীদারত্ব।"
    },
    "items": [
      {
        "title": { "en": "Custom Software Development", "bn": "কাস্টম সফটওয়্যার ডেভেলপমেন্ট" },
        "body": {
          "en": "We design and develop tailor-made software solutions that address unique business challenges, streamline operations, and improve overall organizational efficiency.",
          "bn": "আমরা এমন কাস্টম সফটওয়্যার সমাধান ডিজাইন ও ডেভেলপ করি, যা প্রতিষ্ঠানের নির্দিষ্ট চ্যালেঞ্জ মোকাবিলা করে, কার্যক্রম সহজ করে এবং সামগ্রিক দক্ষতা বাড়ায়।"
        }
      },
      {
        "title": { "en": "SaaS Product Development", "bn": "SaaS প্রোডাক্ট ডেভেলপমেন্ট" },
        "body": {
          "en": "We build secure, scalable, and cloud-based SaaS platforms that give businesses access to powerful software anytime, anywhere, with maximum reliability and flexibility.",
          "bn": "আমরা নিরাপদ, স্কেলযোগ্য ও ক্লাউড-ভিত্তিক SaaS প্ল্যাটফর্ম তৈরি করি, যার মাধ্যমে ব্যবসাগুলো যেকোনো সময়, যেকোনো স্থান থেকে সর্বোচ্চ নির্ভরযোগ্যতা ও নমনীয়তার সাথে শক্তিশালী সফটওয়্যার সুবিধা ব্যবহার করতে পারে।"
        }
      },
      {
        "title": { "en": "Website Development", "bn": "ওয়েবসাইট ডেভেলপমেন্ট" },
        "body": {
          "en": "From corporate websites and business portals to e-commerce platforms and landing pages, we create modern, responsive, high-performing websites that strengthen your digital presence.",
          "bn": "কর্পোরেট ওয়েবসাইট ও বিজনেস পোর্টাল থেকে শুরু করে ই-কমার্স প্ল্যাটফর্ম ও ল্যান্ডিং পেজ পর্যন্ত, আমরা আধুনিক, রেসপন্সিভ ও উচ্চ-কার্যক্ষম ওয়েবসাইট তৈরি করি, যা আপনার ডিজিটাল উপস্থিতিকে আরও শক্তিশালী করে।"
        }
      },
      {
        "title": { "en": "IT Consulting", "bn": "IT পরামর্শ সেবা" },
        "body": {
          "en": "Our technology experts provide strategic IT consulting, software planning, business process analysis, and digital transformation services to help you make informed technology decisions.",
          "bn": "আমাদের প্রযুক্তি বিশেষজ্ঞরা কৌশলগত IT পরামর্শ, সফটওয়্যার পরিকল্পনা, বিজনেস প্রসেস বিশ্লেষণ এবং ডিজিটাল ট্রান্সফরমেশন সেবা প্রদান করেন, যাতে আপনি সঠিক প্রযুক্তিগত সিদ্ধান্ত নিতে পারেন।"
        }
      }
    ]
  },

  "whyUs": {
    "title": { "en": "Why Choose Bangla Intelligence", "bn": "কেন Bangla Intelligence বেছে নেবেন" },
    "items": [
      {
        "title": { "en": "Innovation & Technology", "bn": "ইনোভেশন ও প্রযুক্তি" },
        "body": { "en": "We leverage modern technologies and industry best practices to build secure, scalable, future-ready software.", "bn": "আমরা আধুনিক প্রযুক্তি ও ইন্ডাস্ট্রি সেরা চর্চা ব্যবহার করে নিরাপদ, স্কেলযোগ্য ও ভবিষ্যৎ-উপযোগী সফটওয়্যার তৈরি করি।" }
      },
      {
        "title": { "en": "User-Centered Experience", "bn": "ইউজার-কেন্দ্রিক অভিজ্ঞতা" },
        "body": { "en": "Intuitive interfaces and seamless workflows, designed so users of any technical background can work confidently.", "bn": "সহজবোধ্য ইন্টারফেস ও স্বাভাবিক ওয়ার্কফ্লো, যেন যেকোনো প্রযুক্তিগত দক্ষতার ব্যবহারকারীও সাবলীলভাবে কাজ করতে পারেন।" }
      },
      {
        "title": { "en": "Dedicated Support & Maintenance", "bn": "নিবেদিত সাপোর্ট ও রক্ষণাবেক্ষণ" },
        "body": { "en": "Continuous technical support, regular updates, and proactive maintenance for uninterrupted operations.", "bn": "নিরবচ্ছিন্ন কার্যক্রম নিশ্চিত করতে ক্রমাগত টেকনিক্যাল সাপোর্ট, নিয়মিত আপডেট ও সক্রিয় রক্ষণাবেক্ষণ।" }
      },
      {
        "title": { "en": "Transparent Collaboration", "bn": "স্বচ্ছ সহযোগিতা" },
        "body": { "en": "Clear timelines, honest communication, and no hidden surprises at any stage of development.", "bn": "ডেভেলপমেন্টের প্রতিটি ধাপে স্পষ্ট টাইমলাইন, সৎ যোগাযোগ এবং কোনো লুকানো জটিলতা নেই।" }
      },
      {
        "title": { "en": "Local Insight, Global Standards", "bn": "স্থানীয় দক্ষতা, বৈশ্বিক মান" },
        "body": { "en": "Deep understanding of the Bangladeshi market, combined with engineering practices used by leading software teams worldwide.", "bn": "বাংলাদেশের বাজার সম্পর্কে গভীর ধারণা, বিশ্বমানের সফটওয়্যার টিমের ইঞ্জিনিয়ারিং চর্চার সাথে মিলিয়ে।" }
      }
    ]
  },

  "process": {
    "title": { "en": "Our Development Approach", "bn": "আমাদের কর্মপদ্ধতি" },
    "subtitle": { "en": "A clear, proven path from idea to a live, supported product.", "bn": "ধারণা থেকে লাইভ ও সাপোর্টেড প্রোডাক্ট পর্যন্ত একটি স্পষ্ট ও প্রমাণিত পথ।" },
    "steps": [
      { "title": { "en": "Discovery & Consultation", "bn": "ডিসকভারি ও পরামর্শ" }, "body": { "en": "We start by understanding your business, goals, and challenges through in-depth consultation.", "bn": "গভীর পরামর্শের মাধ্যমে আমরা প্রথমে আপনার ব্যবসা, লক্ষ্য ও চ্যালেঞ্জগুলো বুঝে নিই।" } },
      { "title": { "en": "Planning & Architecture", "bn": "পরিকল্পনা ও আর্কিটেকচার" }, "body": { "en": "We define scope, technical architecture, and a realistic roadmap before writing a single line of code.", "bn": "কোনো কোড লেখার আগেই আমরা কাজের পরিধি, টেকনিক্যাল আর্কিটেকচার ও বাস্তবসম্মত রোডম্যাপ নির্ধারণ করি।" } },
      { "title": { "en": "Design & Prototyping", "bn": "ডিজাইন ও প্রোটোটাইপিং" }, "body": { "en": "We design intuitive interfaces and validate the user experience with prototypes before development begins.", "bn": "ডেভেলপমেন্ট শুরুর আগে সহজবোধ্য ইন্টারফেস ডিজাইন করি এবং প্রোটোটাইপের মাধ্যমে অভিজ্ঞতা যাচাই করি।" } },
      { "title": { "en": "Agile Development", "bn": "অ্যাজাইল ডেভেলপমেন্ট" }, "body": { "en": "Our engineers build in iterative sprints, so you see real progress and can give feedback early and often.", "bn": "আমাদের ইঞ্জিনিয়াররা ধাপে ধাপে (agile sprint) কাজ করেন, যাতে আপনি প্রকৃত অগ্রগতি দেখেন ও শুরু থেকেই মতামত দিতে পারেন।" } },
      { "title": { "en": "Testing & Quality Assurance", "bn": "টেস্টিং ও কোয়ালিটি অ্যাসিউরেন্স" }, "body": { "en": "Every feature is rigorously tested for performance, security, and reliability before release.", "bn": "প্রতিটি ফিচার রিলিজের আগে পারফরম্যান্স, নিরাপত্তা ও নির্ভরযোগ্যতার জন্য কঠোরভাবে পরীক্ষা করা হয়।" } },
      { "title": { "en": "Deployment & Launch", "bn": "ডিপ্লয়মেন্ট ও লঞ্চ" }, "body": { "en": "We handle deployment carefully, minimizing risk and downtime as your solution goes live.", "bn": "আপনার সমাধান লাইভ হওয়ার সময় আমরা সতর্কতার সাথে ডিপ্লয়মেন্ট পরিচালনা করি, যাতে ঝুঁকি ও ডাউনটাইম ন্যূনতম থাকে।" } },
      { "title": { "en": "Ongoing Support & Maintenance", "bn": "চলমান সাপোর্ট ও রক্ষণাবেক্ষণ" }, "body": { "en": "After launch, we stay engaged with proactive maintenance, updates, and responsive support.", "bn": "লঞ্চের পরও আমরা সক্রিয় রক্ষণাবেক্ষণ, নিয়মিত আপডেট ও দ্রুত সাপোর্টের মাধ্যমে আপনার পাশে থাকি।" } }
    ]
  },

  "coreValues": {
    "title": { "en": "Our Core Values", "bn": "আমাদের মূল্যবোধ" },
    "items": [
      { "title": { "en": "Innovation", "bn": "উদ্ভাবন" }, "body": { "en": "We continuously explore new technologies and ideas to deliver smarter, more effective solutions.", "bn": "আমরা ক্রমাগত নতুন প্রযুক্তি ও ধারণা নিয়ে গবেষণা করি, যাতে আরও বুদ্ধিদীপ্ত ও কার্যকর সমাধান দিতে পারি।" } },
      { "title": { "en": "Integrity", "bn": "সততা" }, "body": { "en": "We build every relationship on honesty, transparency, and doing what we say we'll do.", "bn": "আমরা সততা, স্বচ্ছতা এবং প্রতিশ্রুতি রক্ষার ভিত্তিতে প্রতিটি সম্পর্ক গড়ে তুলি।" } },
      { "title": { "en": "Excellence", "bn": "উৎকর্ষতা" }, "body": { "en": "We hold our code, design, and service to a standard we'd be proud to put our name on.", "bn": "আমাদের কোড, ডিজাইন ও সেবার মান এমন পর্যায়ে বজায় রাখি, যা নিয়ে আমরা গর্বের সাথে নিজেদের নাম জড়াতে পারি।" } },
      { "title": { "en": "Collaboration", "bn": "সহযোগিতা" }, "body": { "en": "We treat every project as a partnership, working closely with clients rather than simply for them.", "bn": "প্রতিটি প্রজেক্টকে আমরা একটি অংশীদারত্ব হিসেবে দেখি এবং শুধু ক্লায়েন্টের জন্য নয়, তাদের সাথে মিলে কাজ করি।" } },
      { "title": { "en": "Client-Centricity", "bn": "ক্লায়েন্ট-কেন্দ্রিকতা" }, "body": { "en": "Every decision starts with a simple question: does this genuinely help our client's business?", "bn": "আমাদের প্রতিটি সিদ্ধান্তের শুরু একটি প্রশ্ন দিয়ে — এটি কি সত্যিই আমাদের ক্লায়েন্টের ব্যবসার জন্য উপকারী?" } },
      { "title": { "en": "Accountability", "bn": "জবাবদিহিতা" }, "body": { "en": "We take ownership of our work, timelines, and outcomes — before, during, and after every project.", "bn": "আমরা আমাদের কাজ, সময়সীমা ও ফলাফলের সম্পূর্ণ দায়িত্ব নিই — প্রজেক্ট শুরুর আগে, চলাকালীন এবং শেষ হওয়ার পরেও।" } }
    ]
  },

  "goals": {
    "title": { "en": "Our Goals & Objectives", "bn": "আমাদের লক্ষ্য ও উদ্দেশ্য" },
    "intro": { "en": "As we grow, we're focused on:", "bn": "প্রবৃদ্ধির পথে আমাদের মূল অগ্রাধিকার:" },
    "items": [
      { "en": "Delivering dependable, secure, and scalable software to SMEs, startups, and growing enterprises.", "bn": "SME, স্টার্টআপ ও ক্রমবর্ধমান প্রতিষ্ঠানগুলোর জন্য নির্ভরযোগ্য, নিরাপদ ও স্কেলযোগ্য সফটওয়্যার প্রদান করা।" },
      { "en": "Expanding our SaaS product line to address common operational challenges faced by local businesses.", "bn": "স্থানীয় ব্যবসাগুলোর সাধারণ কার্যক্রম-সংক্রান্ত চ্যালেঞ্জ সমাধানে আমাদের SaaS প্রোডাক্ট লাইন সম্প্রসারণ করা।" },
      { "en": "Helping organizations modernize legacy systems and adopt business automation with minimal disruption.", "bn": "প্রতিষ্ঠানগুলোকে ন্যূনতম বিঘ্নে লিগ্যাসি সিস্টেম আধুনিকায়ন ও বিজনেস অটোমেশন গ্রহণে সহায়তা করা।" },
      { "en": "Building long-term technology partnerships rooted in trust, communication, and measurable results.", "bn": "বিশ্বাস, যোগাযোগ ও পরিমাপযোগ্য ফলাফলের ভিত্তিতে দীর্ঘমেয়াদী প্রযুক্তি অংশীদারত্ব গড়ে তোলা।" },
      { "en": "Raising the bar for software quality and client experience in Bangladesh's growing digital economy.", "bn": "বাংলাদেশের ক্রমবর্ধমান ডিজিটাল অর্থনীতিতে সফটওয়্যার মান ও ক্লায়েন্ট অভিজ্ঞতার মানদণ্ড আরও উন্নত করা।" }
    ]
  },

  "targetClients": {
    "title": { "en": "Who We Serve", "bn": "আমরা যাদের সেবা দিই" },
    "categories": [
      {
        "title": { "en": "Small & Medium Enterprises", "bn": "ক্ষুদ্র ও মাঝারি প্রতিষ্ঠান (SME)" },
        "items": {
          "en": ["Local Business Organizations", "Growing Startups", "Restaurants & Hospitality", "Healthcare Organizations", "Educational Institutions"],
          "bn": ["স্থানীয় ব্যবসা প্রতিষ্ঠান", "ক্রমবর্ধমান স্টার্টআপ", "রেস্টুরেন্ট ও হসপিটালিটি", "হেলথকেয়ার প্রতিষ্ঠান", "শিক্ষা প্রতিষ্ঠান"]
        }
      },
      {
        "title": { "en": "E-Commerce & Retail", "bn": "ই-কমার্স ও রিটেইল" },
        "items": {
          "en": ["Online Retailers", "Marketplace Sellers", "Direct-to-Consumer (D2C) Brands", "Super Shops", "Fashion & Lifestyle Brands", "Chain Stores"],
          "bn": ["অনলাইন রিটেইলার", "মার্কেটপ্লেস সেলার", "ডিরেক্ট-টু-কনজিউমার (D2C) ব্র্যান্ড", "সুপার শপ", "ফ্যাশন ও লাইফস্টাইল ব্র্যান্ড", "চেইন স্টোর"]
        }
      },
      {
        "title": { "en": "Entrepreneurs & Startups", "bn": "উদ্যোক্তা ও স্টার্টআপ" },
        "items": {
          "en": ["New Business Ventures", "Startup Founders", "Digital Entrepreneurs", "Businesses Seeking Digital Transformation", "Business Incubators"],
          "bn": ["নতুন ব্যবসা উদ্যোগ", "স্টার্টআপ প্রতিষ্ঠাতা", "ডিজিটাল উদ্যোক্তা", "ডিজিটাল রূপান্তরপ্রত্যাশী ব্যবসা", "বিজনেস ইনকিউবেটর"]
        }
      },
      {
        "title": { "en": "Organizations Seeking Digital Transformation", "bn": "ডিজিটাল রূপান্তরপ্রত্যাশী প্রতিষ্ঠান" },
        "items": {
          "en": ["Companies Adopting Business Automation", "Organizations Modernizing Legacy Systems", "Enterprises Building Custom Digital Solutions"],
          "bn": ["বিজনেস অটোমেশন গ্রহণকারী প্রতিষ্ঠান", "লিগ্যাসি সিস্টেম আধুনিকায়নকারী প্রতিষ্ঠান", "কাস্টম ডিজিটাল সমাধান নির্মাণকারী প্রতিষ্ঠান"]
        }
      }
    ]
  },

  "vision": {
    "title": { "en": "Vision", "bn": "ভিশন" },
    "body": {
      "en": "To become a leading software solutions company recognized for delivering innovative, intelligent, and scalable digital products that empower businesses of all sizes to thrive in the digital era. We envision a future where organizations can streamline their operations, accelerate growth, and embrace digital transformation through reliable technology, modern SaaS platforms, and customer-centric software solutions developed by Bangla Intelligence.",
      "bn": "আমাদের লক্ষ্য এমন একটি শীর্ষস্থানীয় সফটওয়্যার প্রতিষ্ঠান হয়ে ওঠা, যা উদ্ভাবনী, বুদ্ধিদীপ্ত ও স্কেলযোগ্য ডিজিটাল প্রোডাক্টের মাধ্যমে সকল আকারের ব্যবসাকে ডিজিটাল যুগে এগিয়ে যেতে সহায়তা করার জন্য পরিচিত হবে। আমরা এমন একটি ভবিষ্যতের স্বপ্ন দেখি, যেখানে প্রতিষ্ঠানগুলো নির্ভরযোগ্য প্রযুক্তি, আধুনিক SaaS প্ল্যাটফর্ম ও গ্রাহক-কেন্দ্রিক সফটওয়্যার সমাধানের মাধ্যমে তাদের কার্যক্রম সহজ করতে, প্রবৃদ্ধি ত্বরান্বিত করতে এবং ডিজিটাল রূপান্তরকে আপন করে নিতে পারবে।"
    }
  },

  "mission": {
    "title": { "en": "Mission", "bn": "মিশন" },
    "points": [
      { "en": "Our mission is to transform business ideas into reliable digital solutions through innovation, technical excellence, and a customer-first approach.", "bn": "আমাদের লক্ষ্য উদ্ভাবন, কারিগরি দক্ষতা এবং গ্রাহক-প্রথম দৃষ্টিভঙ্গির মাধ্যমে ব্যবসায়িক ধারণাকে নির্ভরযোগ্য ডিজিটাল সমাধানে রূপান্তরিত করা।" },
      { "en": "We strive to develop secure, scalable, and future-ready software products that enhance operational efficiency, simplify complex business processes, and enable organizations to embrace digital transformation with confidence.", "bn": "আমরা এমন নিরাপদ, স্কেলযোগ্য ও ভবিষ্যৎ-উপযোগী সফটওয়্যার প্রোডাক্ট তৈরি করতে চাই, যা কার্যক্রমের দক্ষতা বাড়ায়, জটিল ব্যবসায়িক প্রক্রিয়া সহজ করে এবং প্রতিষ্ঠানগুলোকে আত্মবিশ্বাসের সাথে ডিজিটাল রূপান্তরে সক্ষম করে।" }
    ]
  },

  "commitment": {
    "title": { "en": "Our Commitment", "bn": "আমাদের প্রতিশ্রুতি" },
    "body": {
      "en": "Our commitment extends beyond software development. We're dedicated to helping businesses embrace digital transformation with confidence — delivering intelligent, future-ready solutions that adapt as your needs grow. Through innovation, collaboration, and a customer-first mindset, we aim to be more than a vendor: a long-term technology partner in your success.",
      "bn": "আমাদের প্রতিশ্রুতি শুধু সফটওয়্যার ডেভেলপমেন্টেই সীমাবদ্ধ নয়। আমরা চাই ব্যবসাগুলো আত্মবিশ্বাসের সাথে ডিজিটাল রূপান্তরকে আপন করে নিক — এমন বুদ্ধিদীপ্ত ও ভবিষ্যৎ-উপযোগী সমাধানের মাধ্যমে, যা আপনার প্রয়োজনের সাথে সাথে পরিবর্তিত হয়। উদ্ভাবন, সহযোগিতা ও গ্রাহক-প্রথম দৃষ্টিভঙ্গির মাধ্যমে আমরা শুধু একটি সেবাদাতা নয়, বরং আপনার সাফল্যের দীর্ঘমেয়াদী প্রযুক্তি সঙ্গী হতে চাই।"
    }
  },

  "contact": {
    "title": { "en": "Let's Build Something Great Together", "bn": "চলুন একসাথে কিছু দারুণ তৈরি করি" },
    "subtitle": { "en": "Have a project in mind? Tell us about it — we'd love to hear from you.", "bn": "আপনার প্রজেক্ট সম্পর্কে জানাতে চান? আমরা শুনতে আগ্রহী।" },
    "phoneLabel": { "en": "Phone", "bn": "ফোন" },
    "emailLabel": { "en": "Email", "bn": "ইমেইল" },
    "addressLabel": { "en": "Address", "bn": "ঠিকানা" },
    "phone": "+880 1878-107443",
    "email": "bangla.intelligence@outlook.com",
    "address": { "en": "Banani Corporate Area (Banani C/A), Banani, Dhaka-1213, Bangladesh", "bn": "বনানী কর্পোরেট এরিয়া (বনানী সি/এ), বনানী, ঢাকা-১২১৩, বাংলাদেশ" },
    "formName": { "en": "Your Name", "bn": "আপনার নাম" },
    "formEmail": { "en": "Your Email", "bn": "আপনার ইমেইল" },
    "formMessage": { "en": "Tell us about your project", "bn": "আপনার প্রজেক্ট সম্পর্কে লিখুন" },
    "formSubmit": { "en": "Send Message", "bn": "মেসেজ পাঠান" }
  },

  "footer": {
    "tagline": { "en": "Together, We Build the Future of Business.", "bn": "একসাথে, আমরা গড়ি ব্যবসার ভবিষ্যৎ।" },
    "rights": { "en": "All rights reserved.", "bn": "সর্বস্বত্ব সংরক্ষিত।" }
  }
}
```

**Note on phone numbers in Bangla mode:** keep the phone number in
standard Latin digits (`+880 1878-107443`) even on the Bangla version —
it's still a `tel:` link and Bangladeshi users dial with standard digits.
Don't convert to Bengali numerals.

---

## 6. Technical Scope

- **Framework:** Next.js (App Router), TypeScript
- **UI:** Tailwind CSS + shadcn/ui components
- **Animation:** Framer Motion for scroll reveals and micro-interactions
- **i18n:** `next-intl` with locale routing (`/en`, `/bn`) so both
  languages are indexable and shareable by URL, with a header language
  switcher (`Eng ⇄ বাংলা`). Bengali route content pulls from `bn.json`
  above.
- **Fonts:** self-hosted or `next/font/google` — condensed display face +
  serif body for English, Noto Sans/Serif Bengali for Bangla (see §3).
- **Forms:** contact form can post to an API route (e.g. email via
  Resend/Nodemailer) — stub it with a working UI + validation even before
  email delivery is wired up.
- **Deployment target:** Vercel (Next.js-native, zero-config).
- **SEO:** per-locale metadata, Open Graph tags, sitemap.xml, robots.txt,
  favicon generated from `logo-icon-transparent.png`.

---

## 7. Out of Scope / Open Questions

- No client testimonials or case studies yet (company is newly launched)
   — leave a structure for them but don't fabricate content.
- No live chat / booking system requested — can be added later.
- Blog/insights section not requested — mentioned here only as a
  possible future addition, not part of this build.
