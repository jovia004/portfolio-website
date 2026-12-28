/*
  ALL SITE CONTENT LIVES HERE.
  Edit the text, links and lists below. You never need to touch index.html.

  - Anything in [square brackets] is a placeholder still to be filled in.
  - Code panels: each line is a string. Colour a part with {k|text} (keyword),
    {s|text} (string), {c|text} (comment) or {a|text} (highlight).
  - To add or remove a project, job, skill group or testimonial, copy or delete
    one whole { ... } block inside its list.
  - Recommendations scroll right to left in one row and pause while the mouse is over a card
    (a tap pauses them on phones). Their order here is the order they scroll in.
  - Recommendations: summary is the short text shown on the card (in quotes); quote keeps
    the original LinkedIn text.
  - Projects: workflow: "assets/workflows/<name>.svg" adds the diagram card stacked behind
    the project card (click the card or "View workflow" to bring it forward). The diagrams
    are drawn by scripts/make-workflows.py.
  - Projects: text is shown as Scope, bullets as Testing, impact as Impact; stack is the
    row of technology chips. Jobs can have a stack too.
  - To hide a single project link (e.g. Repository), add  hidden: true  inside that link.
  - To hide a project without deleting it, add  hidden: true,  at the top of its
    block. Set it to false, or remove the line, to show it again.
*/
window.SITE = {

  meta: {
    // Run "node scripts/build-meta.js" after changing anything in this block (see README).
    url: "",                    // your site address once deployed, e.g. "https://yourname.netlify.app"
    image: "og-image.png",      // 1200x630 picture shown in link previews
    title: "John Vianny | AI-Powered QA Engineer · QA Lead",
    description: "John Vianny, AI-Powered QA Engineer and QA Lead. Playwright and API automation, quality leadership and agentic QA workflows for reliable, faster releases."
  },

  person: {
    name: "John Vianny",
    role: "QA Lead",
    email: "jovia004@gmail.com",
    linkedin: "https://www.linkedin.com/in/johnvianny4",
    github: "https://github.com/jovia004",
    location: "Chennai, Tamil Nadu, India",
    // The Resume buttons serve this file from the site itself (replace the PDF in resume/ to update it).
    // netlify.toml tells browsers to check for a newer copy each time, so no version tag is needed.
    resume: "resume/John_Vianny_Resume.pdf"
  },

  // icon names: person, projects, approach, experience, skills, thumbsup, send (also: home, reviews, contact, star)
  nav: [
    { label: "Intro",           href: "#top",          icon: "person" },
    { label: "Experience",      href: "#experience",   icon: "experience" },
    { label: "AI in QA",        href: "#approach",     icon: "approach" },
    { label: "Projects",        href: "#projects",     icon: "projects" },
    { label: "Certifications",  href: "#certifications", icon: "badge" },
    { label: "Skills",          href: "#skills",       icon: "skills" },
    { label: "Recommendations", href: "#testimonials", icon: "thumbsup" },
    { label: "Contact",         href: "#contact",      icon: "send" }
  ],

  hero: {
    availability: "Open to QA Lead / SDET roles",   // green pill above the name; the location comes from person.location
    eyebrow: "John Vianny",
    titleStart: "AI-Powered ",
    titleHighlight: "QA Engineer",
    subtitle: "QA Lead · QA Automation Engineer",
    lead: "I lead quality for product and microservices teams. I build the automation, performance and CI/CD safety nets that let teams ship faster, with fewer surprises in production.",
    primaryButton:   { label: "View projects", href: "#projects" },
    secondaryButton: { label: "Get in touch",  href: "#contact" },
    // Stats strip under the buttons. count: "certifications" or "recommendations" fills the number in automatically;
    // value: a fixed figure you change by hand (recommendations is fixed at "8+" and only updated when you choose).
    stats: [
      { value: "10+", label: "years in QA" },
      { value: "5+",  label: "years leading a QA team" },
      { count: "certifications",  label: "certifications" },
      { value: "8+", label: "recommendations" }
    ],
    code: [
      "{c|// every release, automatically}",
      "{k|const} pipeline = {",
      "  api:    {s|\"contract + regression\"},",
      "  ui:     {s|\"Playwright on every push\"},",
      "  perf:   {s|\"load thresholds gated\"},",
      "  agents: {s|\"AI drafts & triages tests\"},",
      "  human:  {a|\"I review and decide\"},",
      "};"
    ]
  },

  projects: {
    title: "Selected work",
    sub: "Each project covers what I built, the decisions behind it, and what I would change next.",
    items: [
      {
        hidden: true,
        tag: "AI · Test design",
        title: "AI test-case assistant for sprint QA",
        text: "I built a dashboard that checks ticket readiness with an LLM, drafts test cases from acceptance criteria, and keeps a human approving every case before a structured plan is posted back to the tracker.",
        bullets: [
          "Cut test-design time by 50%",
          "AC coverage shown per plan; exports to a test-management CSV"
        ],
        workflow: "assets/workflows/ai-test-case-assistant.svg",
        links: [
          { pending: "Case study and clean public repo: [coming soon]" }
        ],
        code: [
          "{c|// ticket -> reviewed test plan}",
          "readiness = {k|await} llm.check(ticket)",
          "cases     = {k|await} llm.generate(acs)",
          "{k|for} (c {k|of} cases) human.review(c)",
          "{a|coverage: 6/6 ACs}"
        ]
      },
      {
        tag: "AI agents · QA pipeline",
        title: "Jarvis: AI assistant for ticket testing",
        text: "A Python assistant on the Claude Agent SDK that takes a ticket through a fixed pipeline: read the ticket and the code of its merge requests, write and review test cases, automate API specs in a separate Playwright project, run them and draft the result comment. Code computes the facts, agents judge, code validates.",
        bullets: [
          "14 agents across 8 workflows; each agent writes only its own stage's files",
          "Every claim about the code must quote text that code can find again, or it is dropped",
          "Nothing is posted to the tracker or Slack without my approval"
        ],
        impact: "Takes a ticket from requirements to a drafted QA result, with every code claim verified and a human approving anything that is posted.",
        stack: ["Python", "Claude Agent SDK", "Playwright", "pytest"],
        workflow: "assets/workflows/jarvis-qa-assistant.svg",
        links: [
          { label: "Repository", href: "https://github.com/jovia004/jarvis-by-john", hidden: true }
        ],
        code: [
          "{c|# ticket -> reviewed, automated, proven}",
          "facts = scan(ticket.merge_requests)",
          "cases = {k|await} agent.write_tests(facts)",
          "{k|await} agent.review(cases)",
          "run_playwright(specs, env={s|\"test\"})",
          "draft_comment(results)  {c|# I approve}"
        ]
      },
      {
        tag: "Data · Migration",
        title: "Cross-database data validation",
        text: "I automated record-by-record comparison between two databases during a service migration, sampling recent data daily and producing HTML and PDF diff reports so mismatches were caught early.",
        bullets: [
          "Replaced manual spot-checks with a repeatable daily run",
          "Configurable column mapping and skip rules"
        ],
        impact: "Mismatches between the two databases surfaced early in the migration, without manual spot-checks.",
        stack: ["Python", "SQL", "HTML + PDF reports"],
        workflow: "assets/workflows/cross-db-data-validation.svg",
        links: [
          { label: "Repository", href: "https://github.com/jovia004/cross-db-data-validation", hidden: true }
        ],
        code: [
          "{c|# primary vs. shadow store}",
          "sample = pick_recent(n={a|10})",
          "{k|for} inv {k|in} sample:",
          "    diff = compare(primary, shadow)",
          "report(diff, fmt=[{s|\"html\"}, {s|\"pdf\"}])"
        ]
      },
      {
        tag: "UI automation · CI",
        title: "Playwright UI suite",
        text: "A TypeScript suite for a public demo store, built with page objects and custom fixtures. It runs in GitHub Actions on every push and keeps the HTML report, with traces and videos on failure.",
        bullets: [
          "32 tests covering happy paths and error states",
          "Known-defect tests assert correct behaviour and go red if a bug is ever fixed"
        ],
        impact: "A reference suite where every CI failure comes with its trace and video, ready to debug.",
        stack: ["TypeScript", "Playwright", "GitHub Actions", "Page objects"],
        workflow: "assets/workflows/playwright-ui-suite.svg",
        links: [
          { label: "Repository", href: "https://github.com/jovia004/playwright-ui-suite", hidden: true }
        ],
        code: [
          "{c|// log in once, seed cart, test checkout}",
          "test.use({ user: {s|'standard'} })",
          "test({s|'no postal code'}, {k|async} () => {",
          "  {k|await} seedCart(page, [{s|'bolt-t-shirt'}])",
          "  {k|await} checkout.submit(noPostalCode)",
          "  {k|await} expect(error).toBeVisible()",
          "})"
        ]
      },
      {
        tag: "API automation · CI",
        title: "Playwright API suite with contract checks",
        text: "API tests against four public services, with every response validated against a schema so contract drift fails with the exact field. Each test gets its own request context and cleans up the data it creates.",
        bullets: [
          "39 tests in 9 files; a smoke subset runs on every pull request",
          "Root-caused a flaky test to a shared cookie jar, then made the CI summary report flakes instead of hiding them"
        ],
        impact: "Contract drift fails with the exact field, and flaky tests are reported instead of hidden.",
        stack: ["TypeScript", "Playwright", "Zod schemas", "GitHub Actions"],
        workflow: "assets/workflows/playwright-api-suite.svg",
        links: [
          { label: "Repository", href: "https://github.com/jovia004/playwright-api-suite", hidden: true }
        ],
        code: [
          "{c|// every body checked against a schema}",
          "{k|const} res = {k|await} api.create(booking)",
          "expectStatus(res, {a|200})",
          "BookingSchema.parse({k|await} res.json())",
          "{c|// teardown deletes what the test made}"
        ]
      },
      {
        tag: "AI · Evaluation",
        title: "LLM evaluation harness",
        text: "A pytest harness that scores an LLM feature on 40 written cases across instruction following, hallucination, tone and refusal behaviour, then reports pass rates and a release-gate verdict for CI.",
        bullets: [
          "Catches both under-refusal and over-refusal",
          "Runs offline on recorded demo responses, or live against the model API"
        ],
        impact: "A pass-rate gate CI can use to stop a release when the LLM feature regresses.",
        stack: ["Python", "pytest", "LLM evaluation"],
        workflow: "assets/workflows/llm-eval-harness.svg",
        links: [
          { label: "Repository", href: "https://github.com/jovia004/llm-eval-harness", hidden: true }
        ],
        code: [
          "cases: {a|40}",
          " - instruction following",
          " - hallucination checks",
          " - tone consistency",
          " - refusal behaviour",
          "{a|gate: pass-rate >= 90%}"
        ]
      }
    ]
  },

  approach: {
    title: "How I use AI in QA",
    sub: "AI takes the repetitive work. I keep the judgement, the risk calls and the sign-off.",
    steps: [
      { title: "Understand", text: "Agents read requirements and flag gaps before testing starts." },
      { title: "Design",     text: "Draft test cases from acceptance criteria; I review every one." },
      { title: "Automate",   text: "Generate and maintain API and UI tests wired into CI." },
      { title: "Triage",     text: "Summarise failures and logs so root causes surface faster." }
    ]
  },

  // Core expertise: tiles right under the intro. icon names: monitor, plug, approach, gauge, db, ci, logs, team
  expertise: {
    title: "Core expertise",
    sub: "Where I add the most to a QA team.",
    items: [
      { icon: "monitor",  title: "UI automation",       tools: "Playwright · Selenium · TypeScript",       text: "Stable suites with traces and videos on failure." },
      { icon: "plug",     title: "API & microservices", tools: "API automation\nSchema checks · Postman", text: "Contract drift fails with the exact field." },
      { icon: "approach", title: "AI & agents",         tools: "Claude Agent SDK\nMCP agents · LLM evals", text: "Agents draft, code verifies, I approve." },
      { icon: "gauge",    title: "Performance",         tools: "JMeter · k6",                              text: "Bottlenecks found before production." },
      { icon: "db",       title: "Data validation",     tools: "Python · SQL",                             text: "API and report output checked against the database." },
      { icon: "ci",       title: "CI/CD",               tools: "GitLab · Jenkins · GitHub Actions",        text: "Tests gate every push and release." },
      { icon: "logs",     title: "Observability",       tools: "GCP Logs",                                 text: "Production issues investigated from the logs." },
      { icon: "team",     title: "QA leadership",       tools: "Mentoring · Agile / Scrum · Jira",         text: "Strategy, triage and release sign-off." }
    ]
  },

  experience: {
    title: "Experience",
    sub: "10+ years across web, API and microservices platforms.",
    jobs: [
      {
        role: "Quality Assurance Lead",
        company: "Nomni (previously Liven)",
        period: "2024 – Present",
        text: "Own end-to-end quality for a microservices team and lead QA process improvement. I built API automation frameworks, performance testing with JMeter, CI/CD quality gates, and custom AI agents that remove repetitive QA work.",
        stack: ["Playwright", "Python", "API automation", "JMeter", "GitLab", "Jenkins", "GCP Logs", "Claude Agent SDK"]
      },
      {
        role: "Senior QA Engineer",
        company: "Vaken Technologies",
        period: "2020 – 2024",
        text: "Led a four-person team across the full testing lifecycle. I built Selenium automation that reduced manual regression effort by 30% and added automated suites to the CI/CD pipeline.",
        stack: ["Selenium", "Java", "Jenkins", "GitLab", "Jira"]
      },
      {
        role: "Junior Engineer, QA",
        company: "Infoview Technologies",
        period: "2018 – 2020",
        text: "Test planning, execution and process improvement on enterprise and mobile device-management projects.",
        stack: ["Test planning", "Android device management", "Redmine"]
      },
      {
        role: "Engineering Trainee, QA",
        company: "Infoview Technologies",
        period: "2016 – 2018",
        text: "Functional, regression and cross-browser testing while a desktop product moved to the web.",
        stack: ["Functional testing", "Regression", "Cross-browser"]
      }
    ],
    education: { degree: "B.E., Electrical & Electronics Engineering", school: "K. Ramakrishnan College of Technology", period: "2012 – 2016" }
  },

  // Badge wall. Each item shows a badge: use "image" for the official badge picture, otherwise
  // "logo" (the issuer's logo, in assets/logos/). "href" (optional) links to the verification page.
  // "shaped: true" for a badge picture that isn't round (e.g. a shield): shown whole, with a shadow that follows its shape.
  certifications: {
    showIssued: false,   // true shows the "Issued <date>" line on every card; the dates stay in the list below
    title: "Certifications",
    sub: "Courses and certificates I have completed.",
    items: [
      { title: "Claude 101", issuer: "Anthropic", image: "assets/badges/claude-101.webp",
        issued: "Dec 2026", href: "https://academy.claude.com/verify/6ab4ff0234d9c812ab5fb970bc0410a4" },
      { title: "Claude Code 101", issuer: "Anthropic", image: "assets/badges/claude-code-101.webp",
        issued: "Dec 2026", href: "https://academy.claude.com/verify/cd4e4cef0740d797f1c5f720d748b285" },
      { title: "Claude Code in Action", issuer: "Anthropic", image: "assets/badges/claude-code-in-action.webp",
        issued: "Dec 2026", href: "https://academy.claude.com/verify/1fcb6379052a16acb2104fbbf7aed330" },
      { title: "AI Fluency: Framework and Foundations", issuer: "Anthropic", image: "assets/badges/ai-fluency-framework-foundations.webp",
        issued: "Dec 2026", href: "https://academy.claude.com/verify/260be1fb2f580a57d8c3dd865ae6830e" },
      { title: "Introduction to Model Context Protocol", issuer: "Anthropic", image: "assets/badges/introduction-to-mcp.webp",
        issued: "Dec 2026", href: "https://academy.claude.com/verify/c595fa039cd1e2235cb866eb1aca46d9" },
      { title: "AI Capabilities and Limitations", issuer: "Anthropic", image: "assets/badges/ai-capabilities-and-limitations.webp",
        issued: "Dec 2026", href: "https://academy.claude.com/verify/77b7acb03e175bca15ee364c034b30fb" },
      { title: "Generative AI Fundamentals", issuer: "Databricks Academy", image: "assets/badges/databricks-generative-ai-fundamentals.webp", shaped: true,
        issued: "Dec 2026", href: "https://www.credential.net/6eb6a96c-65f9-4ce7-9d1d-70b4d407d7f2" },
      { title: "AI Agent Fundamentals", issuer: "Databricks Academy", image: "assets/badges/databricks-ai-agent-fundamentals.webp", shaped: true,
        issued: "Dec 2026", href: "https://www.credential.net/c21c4211-ed05-4bb5-8549-dda50863a343" },
      { title: "AI Foundations", issuer: "OpenAI Academy", image: "assets/badges/openai-ai-foundations.webp",
        issued: "Dec 2026", href: "https://www.credential.net/e03585fc-56ce-4f51-881c-9371435f9670" },
      { title: "Atlassian Agile Project Management Professional Certificate", issuer: "Atlassian", logo: "assets/logos/atlassian.svg", color: "#0052CC" },
      { title: "Software Testing Foundations: Integrating AI into the Quality Process", issuer: "LinkedIn Learning", logo: "assets/logos/linkedin.svg", color: "#0A66C2" },
      { title: "Programming in Java", issuer: "Oracle", logo: "assets/logos/oracle.svg", color: "#C74634" }
    ]
  },

  // Skills: one panel, a row per group. An item is plain text, or { name, logo } where logo is a file
  // name in assets/logos/skills/ (official logos, coloured in their brand colour).
  skills: {
    title: "Skills",
    sub: "Tools and disciplines I work with.",
    groups: [
      { title: "Automation & AI", items: [
        { name: "Playwright", logo: "playwright" }, { name: "Selenium", logo: "selenium" }, "API automation",
        { name: "Claude Agent SDK", logo: "claude" }, { name: "MCP agents", logo: "mcp" }, "LLM test design", "Eval harnesses"] },
      { title: "API & performance", items: [
        { name: "Postman", logo: "postman" }, "Schema / contract checks",
        { name: "JMeter", logo: "apachejmeter" }, { name: "k6", logo: "k6" }] },
      { title: "CI/CD & tooling", items: [
        { name: "GitLab", logo: "gitlab" }, { name: "Jenkins", logo: "jenkins" }, { name: "GitHub Actions", logo: "githubactions" },
        { name: "GCP Logs", logo: "googlecloud" }, { name: "Jira", logo: "jira" }] },
      { title: "Languages & data", items: [
        { name: "TypeScript", logo: "typescript" }, { name: "JavaScript", logo: "javascript" }, { name: "Python", logo: "python" },
        { name: "Java", logo: "openjdk" }, { name: "pytest", logo: "pytest" }, "SQL"] },
      { title: "Leadership & process", items: [
        "Test strategy", "Mentoring", "Release validation", "Defect triage", "Agile / Scrum", "Reporting & metrics"] }
    ]
  },

  // Recommendations show in this order, newest first: add a new one at the top of the list.
  testimonials: {
    title: "What colleagues say",
    sub: "Recommendations from my LinkedIn profile",
    items: [
      {
        quote: "John is one of the most dependable and thorough QA professionals I have worked with. In fast-paced product environments dealing with complex POS integrations and ordering services, John consistently delivers rigorous testing, catches subtle edge cases early, and communicates issues clearly with engineering and product leads. His attention to detail, reliability during critical releases, and collaborative spirit make him an indispensable asset to any software team.",
        name: "Vivek Sharma",
        jobTitle: "Director of Product, Nomni"
      },
      {
        quote: "I had the pleasure of working closely with John on the Ordering Services project. He consistently demonstrated exceptional attention to detail, identifying edge cases early and communicating findings clearly to the development team. His thoroughness and commitment to quality directly contributed to smoother, more reliable releases, and he comes highly recommended for any engineering organization.",
        name: "Sushil Shrestha",
        jobTitle: "Senior Software Engineer, Nomni"
      },
      {
        quote: "I had the pleasure of working with John on multiple Ordering Services projects, tickets, and releases. He is a collaborative and dependable team player who communicates effectively with developers and consistently demonstrates a strong commitment to delivering quality work. I highly recommend John for his professionalism, teamwork, and dedication.",
        name: "Amit Karmacharya",
        jobTitle: "Senior Full-Stack Engineer, Nomni"
      },
      {
        quote: "John was a good QA to work with at Liven. He is detail-oriented, dependable, and consistently supportive of the team, making collaboration seamless and keeping quality standards high. I highly recommend John to any team looking for a dedicated QA.",
        name: "Yudha Maulana Ahmad",
        jobTitle: "SDET, Nomni"
      },
      {
        quote: "I had the pleasure of working with John in QA, and he is someone you can truly rely on. He has a sharp eye for detail, brings strong testing and automation skills, and stays calm when issues come up. He is always ready to help his teammates, and I would happily recommend him to any team that cares about quality.",
        name: "Shwetha RM",
        jobTitle: "Senior QA Engineer, Nomni"
      },
      {
        quote: "John was a key part of our Loyalty team at Liven. He owned quality across our services and stepped up as Incident Commander during critical incidents, handling them with calm, clear coordination. He's a reliable, proactive QA and automation engineer, and any team would be lucky to have him.",
        summary: "John was a key part of the Loyalty team at Liven, owning quality across our services. During critical incidents he stepped up as Incident Commander, coordinating the response calmly and clearly. He is a reliable, proactive QA and automation engineer. Any team would be lucky to have him.",
        name: "Harish Nikhil",
        jobTitle: "Senior Product Manager, Nomni"
      },
      {
        quote: "John's dedication and proactive approach make him a valuable team member. He consistently goes above and beyond to deliver high-quality results.",
        summary: "John is a dedicated and proactive member of any team he joins. He doesn't wait to be asked; he takes the initiative and owns the work in front of him. He consistently goes above and beyond what the task demands. The result is high-quality work, delivered every time.",
        name: "Santhoshkumar K",
        jobTitle: "Senior Solution Architect, KaarTech"
      },
      {
        quote: "I've had the pleasure of working alongside John for last 2 years and I can confidently say that he is an exceptional QA Engineer with a deep understanding of testing methodologies and also consistently delivers high quality result.",
        summary: "Having worked alongside John for two years, I can say he is an exceptional QA engineer. He has a deep understanding of testing methodologies and applies it in his everyday work. His results are consistently high quality, release after release. He is someone a team can rely on.",
        name: "Pravinraj A",
        jobTitle: "Project Development Manager, Vaken"
      },
      {
        quote: "John has a deep understanding of QA processes, and his commitment to excellence always stood out. His analytical skills and technical expertise in testing allowed him to quickly take on key responsibilities within the team.",
        summary: "John has a deep understanding of QA processes and a commitment to excellence that always stands out. He pairs sharp analytical skills with strong technical expertise in testing. That combination let him take on key responsibilities within the team quickly. He grows into responsibility fast.",
        name: "DakshnaPrasanth N",
        jobTitle: "QA Lead, Vaken"
      },
      {
        quote: "I am writing to wholeheartedly recommend John Vianny for the position of Senior QA Engineer. I had the pleasure of working closely with John Vianny as a Senior QA Engineer. John Vianny consistently demonstrated exceptional skills in Testing. Their bug finding and completion of the task on time made them a valuable asset to our team. I am confident that John Vianny will be a valuable asset to testing team.",
        summary: "John is an exceptionally skilled tester and a valuable asset to any QA team. He is sharp at finding bugs and completes his tasks on time, every time. Having worked closely with him, I wholeheartedly recommend him for a Senior QA Engineer role. I'm confident he will strengthen any testing team he joins.",
        name: "Selvakumar Ramasamy",
        jobTitle: "Technical Project Manager, Vaken"
      }
    ]
  },

  contact: {
    title: "Let's build quality in",
    sub: "Interested in test automation, AI-assisted QA, performance testing, quality leadership, or just want to chat about building reliable software? Feel free to reach out."
  }
};
