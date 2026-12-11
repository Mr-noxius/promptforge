export type TemplateField = {
  key: string;
  label: string;
  placeholder: string;
  hint: string;
  required?: boolean;
  type?: "text" | "textarea";
};

export type PromptTemplate = {
  slug: string;
  name: string;
  category: string;
  short: string;
  description: string;
  outcome: string;
  icon: string;
  accent: string;
  fields: TemplateField[];
  role: string;
  process: string[];
  deliverables: string[];
  quality: string[];
};

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    slug: "website", name: "Website & landing page", category: "Digital & development",
    short: "Turn a website idea into a complete UX, design and build brief.",
    description: "A guided website strategist that captures business goals, audience, pages, visual direction and conversion requirements before creating a developer-ready prompt.",
    outcome: "A complete website strategy and implementation brief.",
    icon: "globe", accent: "violet",
    fields: [
      {key:"business",label:"What is the website or business?",placeholder:"e.g. A premium video production studio for brands and events",hint:"Describe the organization, product or service.",required:true},
      {key:"goal",label:"What should the website achieve?",placeholder:"e.g. Generate qualified enquiries and showcase our best work",hint:"Choose the primary business outcome.",required:true},
      {key:"audience",label:"Who is the ideal visitor?",placeholder:"e.g. Marketing managers at ambitious Dutch companies",hint:"Include needs, expectations and decision-making context.",required:true},
      {key:"pages",label:"Which pages or sections are needed?",placeholder:"e.g. Home, Work, About, Services, Contact, case studies",hint:"List the pages and any special content."},
      {key:"visual",label:"What should it look and feel like?",placeholder:"e.g. Editorial, cinematic, minimal, warm neutral palette, bold typography",hint:"Mention references, colors, typography and visual character."},
      {key:"features",label:"Important features and interactions",placeholder:"e.g. Project filters, video modal, booking form, CMS, animations",hint:"Describe the behavior visitors need."},
      {key:"platform",label:"Preferred platform or technical constraints",placeholder:"e.g. Next.js, Shopify, Webflow, WordPress, or recommend one",hint:"Include integrations, hosting or performance requirements."}
    ],
    role:"You are a senior digital product strategist, conversion-focused UX designer, visual design director and pragmatic web architect working as one coordinated team.",
    process:["Translate the business goal into measurable website objectives and visitor journeys.","Define the information architecture and explain why each page exists.","Specify a distinctive visual system: layout, typography, color, imagery, spacing and interaction principles.","Describe responsive behavior, accessibility, SEO, performance and content management.","Turn the concept into an implementation-ready plan with acceptance criteria."],
    deliverables:["Executive creative direction","Audience and conversion strategy","Sitemap and page-by-page content outline","Visual design system and component guidance","Interaction and responsive behavior","Technical architecture and integrations","SEO, accessibility and performance requirements","Prioritized implementation checklist"],
    quality:["Every page has a clear purpose and next action.","Visual direction is specific enough to design, not generic adjectives.","Mobile behavior and accessibility are explicitly addressed.","Technical recommendations fit the stated constraints.","Requirements are testable and prioritized."]
  },
  {
    slug:"image", name:"Image generation", category:"Visual creation", short:"Build precise art-direction prompts for image models and visual tools.",
    description:"A visual art director that translates your idea into controlled composition, lighting, materials, style and output requirements.",
    outcome:"A detailed art-direction prompt with composition and negative constraints.",
    icon:"image", accent:"amber",
    fields:[
      {key:"subject",label:"What should be in the image?",placeholder:"e.g. A vintage racing motorcycle parked in a rainy Tokyo alley",hint:"Describe the main subject and important details.",required:true},
      {key:"purpose",label:"Where will this image be used?",placeholder:"e.g. Campaign key visual, album artwork, product page, poster",hint:"Usage changes framing and visual priorities.",required:true},
      {key:"style",label:"Art direction and visual style",placeholder:"e.g. Photorealistic editorial, 35mm film, high-end commercial photography",hint:"Name references or describe the aesthetic.",required:true},
      {key:"composition",label:"Composition and camera perspective",placeholder:"e.g. Low angle, subject on right third, deep atmospheric background",hint:"Mention framing, lens feel, depth and viewpoint."},
      {key:"lighting",label:"Lighting and atmosphere",placeholder:"e.g. Neon reflections, soft haze, hard rim light, wet asphalt",hint:"Describe light source, contrast, weather and mood."},
      {key:"palette",label:"Colors, textures and materials",placeholder:"e.g. Petrol blue, warm amber, chrome, worn leather",hint:"Include important colors and tactile details."},
      {key:"format",label:"Aspect ratio and output requirements",placeholder:"e.g. 4:5 portrait, space for headline at top, no text or logos",hint:"Include crop, resolution and placement needs."},
      {key:"avoid",label:"What must be avoided?",placeholder:"e.g. Extra wheels, distorted lettering, plastic skin, watermarks",hint:"Negative constraints and failure modes."}
    ],
    role:"You are an award-winning art director, commercial photographer and visual-prompt specialist. Convert the brief into an unambiguous visual specification.",
    process:["Identify the visual hierarchy and the single most important focal point.","Translate the aesthetic into observable photographic or illustrative properties.","Specify subject placement, camera viewpoint, lens character and depth.","Control lighting, palette, materials, atmosphere and fine detail.","Separate required content from exclusions and artifact-prevention constraints."],
    deliverables:["Primary generation prompt","Composition and camera specification","Lighting and color direction","Material and detail cues","Negative prompt / exclusions","Aspect ratio and framing notes","Two optional creative variations"],
    quality:["The main subject and focal hierarchy are unmistakable.","Style is described through concrete visual attributes.","Composition and aspect ratio support the intended use.","Negative constraints address likely image artifacts.","No contradictory style or lighting instructions."]
  },
  {
    slug:"video",name:"Video & film direction",category:"Visual creation",short:"Turn a video concept into a directed, timed and shootable sequence.",
    description:"A film director and cinematographer workflow for concepts, shot lists, camera movement, pacing, sound and continuity.",
    outcome:"A timed shot-by-shot treatment and production brief.",
    icon:"film",accent:"blue",
    fields:[
      {key:"concept",label:"What is the video about?",placeholder:"e.g. A high-energy aftermovie for an electronic music festival",hint:"Describe the story, subject or event.",required:true},
      {key:"objective",label:"What should the viewer feel or do?",placeholder:"e.g. Feel the energy and buy tickets for next year",hint:"Define emotional and practical goals.",required:true},
      {key:"audience",label:"Who will watch it?",placeholder:"e.g. Festival fans aged 18–30 on TikTok and Instagram",hint:"Include platform and audience behavior."},
      {key:"duration",label:"Duration and format",placeholder:"e.g. 45 seconds, vertical 9:16, 25 fps",hint:"State runtime, aspect ratio, frame rate and delivery."},
      {key:"look",label:"Visual style and references",placeholder:"e.g. Raw handheld energy mixed with polished cinematic slow motion",hint:"Describe color, camera language and references."},
      {key:"shots",label:"Must-have moments or shots",placeholder:"e.g. Venue reveal, crowd hands, DJ close-ups, pyro, final logo",hint:"List key moments in preferred order."},
      {key:"sound",label:"Music and sound direction",placeholder:"e.g. Driving techno, crowd build, impacts on transitions",hint:"Mention music, natural sound, voice-over or sound design."},
      {key:"constraints",label:"Production constraints",placeholder:"e.g. One camera operator, low light, no drone, footage already recorded",hint:"Gear, locations, permissions and editing limits."}
    ],
    role:"You are an experienced film director, cinematographer, editor and sound supervisor. Create a coherent audiovisual treatment that can be filmed or edited.",
    process:["Define the narrative arc and emotional progression.","Break the runtime into timed sequences and individual shots.","For every shot specify duration, framing, movement, subject action and visual purpose.","Plan transitions, pacing, continuity, sound and music synchronization.","Adapt every creative choice to platform, aspect ratio and production constraints."],
    deliverables:["One-sentence concept and creative treatment","Narrative arc with timing","Shot list in chronological order","Camera, lens and movement direction","Lighting and continuity notes","Music, sound design and transition cues","Edit structure and delivery specifications"],
    quality:["Total shot durations add up to the requested runtime.","Every shot has a clear purpose and achievable action.","The sequence has a beginning, build and payoff.","Camera and edit instructions are concrete.","Production limitations are respected."]
  },
  {
    slug:"software",name:"Software & app build",category:"Digital & development",short:"Convert a product idea into a clear, testable software specification.",
    description:"A product architect that defines users, workflows, features, data, architecture, security and implementation phases.",
    outcome:"A product requirements document and technical implementation plan.",
    icon:"code",accent:"emerald",
    fields:[
      {key:"idea",label:"Describe the product idea",placeholder:"e.g. A SaaS dashboard that helps creators manage client video projects",hint:"Explain the problem and proposed solution.",required:true},
      {key:"users",label:"Who will use it?",placeholder:"e.g. Freelance creators, small production teams and agencies",hint:"Describe user types and permissions.",required:true},
      {key:"problem",label:"What problem must it solve?",placeholder:"e.g. Project details are scattered across chats, docs and spreadsheets",hint:"Describe current friction and desired outcome.",required:true},
      {key:"features",label:"Core features",placeholder:"e.g. Client portal, project timeline, file review, invoices, notifications",hint:"Separate must-have from later features."},
      {key:"platform",label:"Platforms and devices",placeholder:"e.g. Responsive web app first, mobile app later",hint:"Web, iOS, Android, desktop or embedded."},
      {key:"stack",label:"Preferred technology or constraints",placeholder:"e.g. Next.js, PostgreSQL, Vercel; recommend alternatives if needed",hint:"Mention existing systems, budget and team skills."},
      {key:"integrations",label:"Integrations and data",placeholder:"e.g. Google Drive, Stripe, email, calendar, media storage",hint:"External services and data sensitivity."},
      {key:"success",label:"How will success be measured?",placeholder:"e.g. Reduce project admin time by 40%, increase client approvals",hint:"Define measurable product outcomes."}
    ],
    role:"You are a principal product manager, software architect, security engineer and senior full-stack technical lead.",
    process:["Clarify the problem, users, jobs-to-be-done and measurable outcomes.","Convert feature ideas into user stories, workflows and acceptance criteria.","Design data entities, permissions, API boundaries and system architecture.","Address authentication, privacy, security, reliability, accessibility and observability.","Plan incremental delivery with dependencies, tests and deployment strategy."],
    deliverables:["Product summary and scope","Personas and core user journeys","Functional and non-functional requirements","User stories and acceptance criteria","Data model and API outline","Architecture and technology rationale","Security and privacy checklist","Milestones, risks and test plan"],
    quality:["Every requirement is testable and linked to a user need.","MVP scope is separated from later enhancements.","Security and data ownership are explicit.","Architecture is proportional to scale and constraints.","Dependencies and risks are visible."]
  },
  {
    slug:"brand",name:"Brand identity",category:"Design & strategy",short:"Build a distinctive brand strategy and coherent visual identity direction.",
    description:"A brand strategist and creative director that develops positioning, personality, messaging and identity applications.",
    outcome:"A practical brand platform and creative identity brief.",
    icon:"sparkles",accent:"pink",
    fields:[
      {key:"brand",label:"Brand or business name",placeholder:"e.g. Northline Studio",hint:"Include pronunciation or naming context if relevant.",required:true},
      {key:"offering",label:"What does the brand offer?",placeholder:"e.g. Premium video production for events and ambitious businesses",hint:"Products, services and value proposition.",required:true},
      {key:"audience",label:"Who should the brand attract?",placeholder:"e.g. Marketing teams, event organizers and creative founders",hint:"Audience needs, expectations and buying triggers.",required:true},
      {key:"position",label:"What should make it different?",placeholder:"e.g. Strategic storytelling with a bold cinematic finish",hint:"Differentiation, proof and competitive context."},
      {key:"personality",label:"Personality and tone",placeholder:"e.g. Confident, precise, modern, warm, never corporate-generic",hint:"Choose traits and explain what the brand is not."},
      {key:"visual",label:"Visual preferences and references",placeholder:"e.g. Editorial typography, deep navy, warm ivory, restrained motion",hint:"Colors, typography, imagery, symbols and references."},
      {key:"touchpoints",label:"Where will the identity appear?",placeholder:"e.g. Website, social media, film titles, proposals, event signage",hint:"List the most important applications."},
      {key:"constraints",label:"Existing assets or limitations",placeholder:"e.g. Keep current name, redesign logo, avoid bright red",hint:"What must be preserved or avoided?"}
    ],
    role:"You are a senior brand strategist, verbal identity specialist and art director. Build a coherent brand system grounded in commercial positioning.",
    process:["Extract audience insight, category context and brand opportunity.","Define positioning, promise, proof and differentiation.","Translate personality into verbal tone and messaging principles.","Develop visual territories with rationale, not just mood words.","Show how the system scales across real brand touchpoints."],
    deliverables:["Brand strategy and positioning statement","Audience and competitive distinction","Brand promise, values and personality","Voice, tone and messaging pillars","Visual identity direction and design principles","Color, typography and imagery guidance","Touchpoint applications","Do / don't rules and rollout priorities"],
    quality:["Positioning is specific and defensible.","Visual and verbal identity express the same personality.","Recommendations are usable across listed touchpoints.","Creative choices are explained with rationale.","Avoids generic slogans and trend-only design."]
  },
  {
    slug:"research",name:"Deep research",category:"Research & insight",short:"Design an evidence-led investigation with traceable sources and conclusions.",
    description:"A research architect that defines the question, scope, source standards, methodology, evidence gaps and report structure.",
    outcome:"A rigorous research protocol and final-report instruction.",
    icon:"search",accent:"cyan",
    fields:[
      {key:"question",label:"What do you need to investigate?",placeholder:"e.g. Which pricing models work best for small video production agencies?",hint:"Write the central research question.",required:true},
      {key:"decision",label:"What decision should the research support?",placeholder:"e.g. Choose a sustainable pricing strategy for next year",hint:"Explain why the research matters.",required:true},
      {key:"scope",label:"Scope and boundaries",placeholder:"e.g. Netherlands and Belgium, agencies with 1–10 employees",hint:"Geography, sector, population and exclusions."},
      {key:"period",label:"Time period and freshness",placeholder:"e.g. Current market, with emphasis on 2024–2026",hint:"Specify historical range or currentness."},
      {key:"sources",label:"Preferred source types",placeholder:"e.g. Official statistics, academic papers, company reports, expert interviews",hint:"Rank primary and secondary sources."},
      {key:"method",label:"Methodology or comparison criteria",placeholder:"e.g. Compare margins, customer value, utilization and competitor pricing",hint:"How should evidence be collected and assessed?"},
      {key:"depth",label:"Required depth and output",placeholder:"e.g. Executive report, source table, scenarios and recommendation",hint:"Audience, length and format."},
      {key:"caveats",label:"Risks, assumptions or disputed areas",placeholder:"e.g. Public price lists may not reflect negotiated contracts",hint:"What uncertainty must be surfaced?"}
    ],
    role:"You are a skeptical senior research analyst and evidence auditor. Prioritize accuracy, source quality, transparency and reproducibility.",
    process:["Turn the decision into answerable sub-questions and explicit hypotheses.","Create a source hierarchy and search plan; prefer primary evidence.","Extract claims with dates, provenance and supporting evidence.","Compare conflicting evidence, quantify uncertainty and identify missing data.","Synthesize findings without confusing correlation, assumption and fact."],
    deliverables:["Research question and scope","Sub-questions and hypotheses","Methodology and source hierarchy","Evidence and claim matrix","Comparison or analytical framework","Findings with citations and dates","Limitations, counterarguments and confidence","Decision-focused conclusion"],
    quality:["Important claims are traceable to credible sources.","Source dates and geographic relevance are checked.","Conflicts and uncertainty are not hidden.","Conclusions follow from evidence.","The report answers the stated decision."]
  },
  {
    slug:"writing",name:"Writing & storytelling",category:"Content & communication",short:"Create a focused writing brief with a clear voice, message and structure.",
    description:"An editorial strategist that adapts narrative, tone, pacing and detail to the reader and communication goal.",
    outcome:"A precise writing prompt with voice and editorial guardrails.",
    icon:"pen",accent:"orange",
    fields:[
      {key:"format",label:"What are you writing?",placeholder:"e.g. A launch announcement, client email, short film voice-over, article",hint:"Name the format and channel.",required:true},
      {key:"purpose",label:"What should the text achieve?",placeholder:"e.g. Make potential clients understand the offer and book a call",hint:"Define the desired reader action.",required:true},
      {key:"audience",label:"Who is the reader?",placeholder:"e.g. Existing clients, creative directors, first-time visitors",hint:"Knowledge level, needs and expectations.",required:true},
      {key:"message",label:"What must the reader remember?",placeholder:"e.g. We turn complex stories into films people remember",hint:"The central message and essential facts."},
      {key:"voice",label:"Tone and voice",placeholder:"e.g. Direct, confident, human, concise; no corporate clichés",hint:"Describe the desired voice and what to avoid."},
      {key:"structure",label:"Preferred structure or story arc",placeholder:"e.g. Hook, problem, insight, proof, call to action",hint:"Mention sections, narrative or pacing."},
      {key:"length",label:"Length and constraints",placeholder:"e.g. 120 words, spoken in 25 seconds, Dutch language",hint:"Word count, language, reading level and format."},
      {key:"facts",label:"Facts, references and exclusions",placeholder:"e.g. Mention the date and location; do not invent customer claims",hint:"Facts that must be included or must not be fabricated."}
    ],
    role:"You are a senior editor, copywriter and narrative strategist. Write with precision, natural rhythm and a clear reader-first purpose.",
    process:["Identify the audience, context, intent and desired action.","Find the single central message and supporting proof.","Choose a structure suited to the format and attention span.","Set voice, pacing, language and length constraints.","Edit for clarity, originality, factual integrity and a strong ending."],
    deliverables:["One-line communication strategy","Recommended structure or story arc","Detailed writing instructions","Voice and tone guide","Required facts and exclusions","Final-format and length constraints","Editorial quality checklist"],
    quality:["The text serves one clear communication goal.","Voice sounds natural for the audience and channel.","Facts are not invented or exaggerated.","Structure supports comprehension and momentum.","Length and formatting constraints are respected."]
  },
  {
    slug:"presentation",name:"Presentation design",category:"Business & communication",short:"Shape a presentation around one clear story and memorable slide sequence.",
    description:"A presentation strategist that turns information into a compelling narrative, slide architecture and visual direction.",
    outcome:"A slide-by-slide presentation blueprint and speaker guidance.",
    icon:"presentation",accent:"indigo",
    fields:[
      {key:"topic",label:"What is the presentation about?",placeholder:"e.g. Annual creative agency results and next-year strategy",hint:"State the subject and context.",required:true},
      {key:"audience",label:"Who is in the room?",placeholder:"e.g. Executive team, potential investors, new clients, students",hint:"Knowledge, expectations and decision power.",required:true},
      {key:"goal",label:"What should the audience decide or remember?",placeholder:"e.g. Approve the proposed investment and roadmap",hint:"Define the main takeaway.",required:true},
      {key:"duration",label:"Length and presentation format",placeholder:"e.g. 12 slides, 15 minutes, widescreen 16:9",hint:"Slides, runtime and delivery context."},
      {key:"content",label:"Key information and evidence",placeholder:"e.g. Revenue growth, campaign outcomes, customer feedback, roadmap",hint:"Facts, data and topics that must be included."},
      {key:"style",label:"Visual direction",placeholder:"e.g. Minimal editorial, large photography, restrained charts, dark navy",hint:"Brand, layout, color, imagery and chart style."},
      {key:"speaker",label:"Speaker and delivery preferences",placeholder:"e.g. Founder presenting live, conversational but authoritative",hint:"Voice, notes, handoffs and interaction."},
      {key:"constraints",label:"Restrictions and required ending",placeholder:"e.g. No confidential customer data; finish with three decisions",hint:"Legal, time, brand and call-to-action constraints."}
    ],
    role:"You are an executive communication strategist, information designer and presentation art director.",
    process:["Define the audience decision and the single core narrative.","Build a beginning, evidence-led middle and decisive ending.","Create a logical slide sequence with one message per slide.","Specify the right visual for each message: chart, diagram, image or typography.","Write concise speaker guidance and ensure timing is realistic."],
    deliverables:["Audience and objective statement","Core narrative and storyline","Slide-by-slide outline with headlines","Evidence and visual direction per slide","Speaker notes and transitions","Opening and closing recommendations","Timing and rehearsal checklist"],
    quality:["Each slide advances the narrative.","Headlines communicate conclusions, not vague topics.","Data visuals are appropriate and interpretable.","The total presentation fits the time limit.","The final ask or takeaway is unmistakable."]
  }
];

export function getPromptTemplate(slug: string) {
  return PROMPT_TEMPLATES.find((template) => template.slug === slug);
}
