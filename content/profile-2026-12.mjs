// One-time migration for the December 2026 portfolio. Input and output are CMS
// content objects. Keep the public site editable, with no runtime overrides.
const linkedin = "https://www.linkedin.com/in/ahamed-sharaf-6b0103337/";
const resume = "https://raw.githubusercontent.com/Ahamedsharaf/Sharaf-/main/Ahamed-Sharaf-Resume.pdf";
const aftermagic = "https://aftermagicai.com/";
const section = (heading, ...paragraphs) => ({ heading, paragraphs });
const caseStudy = (slug, title, tag, summary, interest, sections, ctaLabel, ctaHref) => ({
  slug, title, tag, summary, interest, sections, ctaLabel, ctaHref,
  date: "19 December 2026", sortDate: "2026-12-19", readTime: "1 min read", published: true
});

const studies = [
  caseStudy("aftermagic-ai", "Aftermagic AI", "Product",
    "How I bring a creative brief, image references and several AI models into one workspace.", 200, [
      section("Starting with a brief", "When I make a product ad, the script, reference images and shot list all describe the same product. A change to the brief can affect every shot. As co-founder and CTO of Aftermagic AI, I work on keeping those materials together as the creative direction changes."),
      section("From a script to a shot", "I use the workspace to develop an idea in text, choose a model for the image and compare the result with the brief. I also work on the product’s interface and brand identity. My own production work helps me spot where a choice of model or a missing reference gets in the way."),
      section("What I check", "For a product close-up, I look at the shape of the packaging, the label and the way the light falls across it. If the next shot changes any of those details, I revisit the reference before moving on to the edit.")
    ], "Explore Aftermagic AI", aftermagic),
  caseStudy("portfolio-cms", "Building a video portfolio", "Development",
    "A React site and publishing tool for managing video, previews and project notes on Cloudflare.", 160, [
      section("The first frame", "A portfolio of short ads can be surprisingly heavy on a phone. I built this site in React and used Cloudflare Workers, D1 and R2 to keep the page content separate from the video files."),
      section("Playback on mobile", "I use still previews for the video rows and load the video when someone wants to play it. Optimized MP4s make it possible to serve a smaller copy while keeping the original upload. Byte-range requests let the player jump to a different part of a clip."),
      section("Publishing safely", "I built a separate editor for drafts, uploads and publishing. The editor checks for conflicting changes and keeps earlier versions so I can restore a page. I can change the order of the work and post new projects without rebuilding the site.")
    ], "View the portfolio", "#/")
];

const roles = {
  "Aftermagic AI": {
    role: "Co-Founder & CTO", company: "Aftermagic AI",
    period: "July 2024 – Present · Part-time",
    description: "I co-founded [Aftermagic AI](https://aftermagicai.com/) and help build its workspace for text, images, research and project files. As an AI creative producer, I write scripts, storyboard commercials and UGC-style ads, and edit generated footage. I use these projects to test how the product handles prompts, references and revisions."
  },
  "Orsen Labs": {
    role: "AI Automation", company: "Orsen Labs",
    period: "January 2026 – July 2026 · Part-time, remote",
    description: "I developed generative AI workflows for advertising at Orsen Labs, formerly Omni Labs. I turned campaign briefs into prompts, generated visual variations and compared them for product accuracy, composition and brand consistency."
  },
  "Catchup Digital Marketing": {
    role: "Graphic Designer", company: "Catchup Digital Marketing & Technologies",
    period: "February 2025 – August 2025 · Part-time, remote · Kurunegala, Sri Lanka",
    description: "I worked with the marketing team to turn campaign briefs into social posts and promotional graphics. I adapted layouts, typography and imagery to each client’s brand across multiple campaigns."
  },
  "Fiverr": {
    role: "Business Strategist & Brand Consultant", company: "Fiverr",
    period: "March 2023 – January 2025 · Freelance",
    description: "I used SWOT analysis and client briefs to identify how businesses could position their brands. I developed visual identities and built responsive WordPress sites, adapting themes and navigation to each client’s audience."
  },
  "Y5 Hut Group": {
    role: "Creative & Business Strategist", company: "Y5 Hut (Pvt) Ltd",
    period: "May 2023 – December 2024 · Part-time, remote · Dubai, UAE",
    description: "I created social campaigns, product promotions and in-store materials for a mobile phone retailer. I adjusted the layout of each offer so shoppers could read it on a phone screen or a store display."
  }
};

function reviseArticles(projects) {
  for (const p of projects) {
    p.tag = p.tag.trim();
    for (const s of p.sections) {
      s.paragraphs = s.paragraphs.map(t => t.replace(/[\u2060\u200b]/g, "").replace(/\n{3,}/g, "\n\n").trim());
    }
    switch (p.slug) {
      case "project-c74fe169":
        p.sortDate = "2025-06-02";
        p.summary = "How I decide what a viewer should remember about a product before I generate the first shot.";
        p.interest = 180;
        break;
      case "project-05557c7d":
        p.sortDate = "2025-05-14";
        p.summary = "A practical example of testing two openings for the same product ad while keeping the offer and edit consistent.";
        p.readTime = "1 min read";
        p.sections = [
          section("One question for the first shot", "Imagine a short ad for a drink. Would someone be more likely to visit the product page after seeing a cold bottle open or after hearing a creator describe the taste? I would start with that question before making either version."),
          section("Two openings, one offer", "I would open the first edit with a close-up of the cap lifting and the fizz hitting the glass. In the second, a creator takes a sip and describes the flavour. Both openings get the same amount of time. The rest of the footage, price, call to action and landing page stay the same."),
          section("What would count as a win?", "For a campaign built to bring people to the product page, I would compare the cost per landing page view across equivalent audiences. Early watch time could help explain which opening held attention. If people watched longer but fewer reached the page, I would look at the transition from the hook to the offer before choosing the next edit.")
        ];
        break;
      case "project-6d1cf04d":
        p.summary = "How I turn a brief into a prompt, review the first image and give specific feedback on the next version.";
        break;
      case "project-d2f38db4":
        p.date = "16 July 2026";
        p.summary = "How a latch click, room tone and a voice can direct attention in a short commercial.";
        for (const s of p.sections) s.heading = s.heading.replace(/^New sectionThinking/, "Thinking");
        break;
      case "project-c169f29a":
        p.title = "Stable Diffusion";
        p.summary = "Notes on how text guidance and repeated denoising shape an image in the original Stable Diffusion pipeline.";
        break;
      case "Visual-Fidelity":
        p.title = "Visual Fidelity";
        p.date = "11 January 2026";
        p.summary = "How I plan camera movement, exposure and lighting for a six-second product shot, then check the result frame by frame.";
        break;
    }
  }
}

export function updateProfile(source) {
  if (source.schemaVersion !== 1 || source.site.name !== "Ahamed Sharaf") throw Error("Unexpected portfolio");
  const next = structuredClone(source);
  const samples = next.categories.filter(c => c.enabled).flatMap(c => c.videos.filter(v => v.status === "published" && v.assetId));
  if (samples.length !== 30 || next.experience.length !== 5) throw Error("Review content changes before applying this migration");
  Object.assign(next.site, {
    identity: "AI Creative Producer · Co-Founder & CTO at Aftermagic AI",
    description: "Ahamed Sharaf is an AI creative producer in Sri Lanka and co-founder and CTO of Aftermagic AI. Explore AI commercials, UGC-style ads, motion design and creative tools.",
    introduction: [
      "I make AI commercials, UGC-style ads and motion graphics. I write the script, plan the shots and edit the generated footage into a finished ad.",
      "At [Aftermagic AI](https://aftermagicai.com/), I build tools that keep scripts, reference images and research together across AI models."
    ],
    contactIntroduction: "**Based in Sri Lanka.** I’m open to creative roles and freelance projects. Send me a brief, a reference or an idea.",
    navigation: [
      {label:"Work",href:"#/work"}, {label:"Projects",href:"#/projects"}, {label:"Résumé",href:resume},
      {label:"LinkedIn",href:linkedin}, {label:"Email",href:"mailto:" + next.site.email}
    ],
    homeWorkHeading: "Experience", workPageTitle: "Experience",
    homeWorkText: "From retail campaigns at Y5 Hut to creative tools at Aftermagic AI. [Download my résumé](" + resume + ")",
    homeWorkLink: "View work history →", homeProjectsHeading: "Selected projects and writing",
    homeProjectsLink: "All projects and writing →", featuredProjectCount: 3,
    projectsPageTitle: "Projects and writing",
    projectsPageIntro: "Products I’ve built and notes on directing, testing and editing AI video.",
    profileLinkLabel: "View LinkedIn profile", profileLink: linkedin,
    footer: "Ahamed Sharaf · [LinkedIn](" + linkedin + ") · [Aftermagic AI](" + aftermagic + ")",
    sortInterestLabel: "Featured first", copyLabel: "Copy", copiedLabel: "Copied"
  });
  Object.assign(next.portfolio, {heading:"Video portfolio", showMotionToggle:true, pauseMotionOnPlay:true});
  for (const c of next.categories) {
    c.title = ({"Short Flim":"Short Film","AI UGC":"AI UGC Ads"})[c.title.trim()] || c.title.trim();
    for (const v of c.videos) v.title = v.title.trim();
  }
  for (const job of next.experience) {
    const changes = roles[job.company] || Object.values(roles).find(r => r.company === job.company);
    if (!changes) throw Error("Unexpected role " + job.company);
    Object.assign(job, changes);
  }
  reviseArticles(next.projects);
  next.projects = [...structuredClone(studies), ...next.projects.filter(p => !studies.some(a => a.slug === p.slug))];
  return next;
}
