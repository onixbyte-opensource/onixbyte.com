/**
 * Canonical content seed for the OnixByte site.
 *
 * This file is the single source of truth for two consumers:
 *
 * 1. `scripts/setup-directus.mjs` expands it into Directus collections and items.
 * 2. `scripts/pull-content.mjs` uses it as the offline content snapshot when
 *    Directus is not reachable, so the site always builds.
 *
 * Bodies are Markdown; the pull script renders them to HTML once, at snapshot
 * time, so the front end does not carry a Markdown parser.
 */

export const languages = [
  { code: "en-gb", name: "English (Great Britain)", direction: "ltr", default: true },
  { code: "zh-hans", name: "简体中文", direction: "ltr", default: false },
]

export const site = {
  brandName: "OnixByte",
  contactEmail: "business@onixbyte.com",
  contactPhone: null,
  wechatQr: "/wechat-qr.png",
  socials: [
    {
      platform: "github",
      label: "GitHub",
      url: "https://github.com/onixbyte-opensource",
      international: false,
    },
    {
      platform: "douyin",
      label: "抖音",
      url: "https://v.douyin.com/8PlxMzXors0/",
      international: false,
    },
    {
      platform: "x",
      label: "X",
      url: "https://x.com/onixbyte",
      international: true,
    },
  ],
  translations: {
    "en-gb": {
      tagline: "Designing, building, and sustaining your core business systems for the long term.",
      description:
        "OnixByte builds proprietary SaaS products and delivers custom software engineering services.",
      copyright: "© 2026 Changsha OnixByte Technology Co., Ltd. All rights reserved.",
      address: "Hunan Province, China",
      seoTitle: "OnixByte — Bespoke Software & Proprietary Products",
      seoDescription:
        "OnixByte builds proprietary SaaS products and delivers custom software engineering services.",
    },
    "zh-hans": {
      tagline: "设计、构建并长期维护您的核心业务系统。",
      description: "曜珀科技自主研发 SaaS 产品，并提供定制化软件开发服务。",
      copyright: "© 2026 长沙曜珀科技有限公司 版权所有",
      address: "中国湖南省",
      seoTitle: "曜珀科技 OnixByte — 定制软件与自研产品",
      seoDescription: "曜珀科技自主研发 SaaS 产品，并提供定制化软件开发服务。",
    },
  },
}

export const home = {
  translations: {
    "en-gb": {
      heroName: "OnixByte",
      heroTagline:
        "Designing, building, and sustaining your core business systems for the long term.",
      heroActions: [
        { theme: "brand", text: "Explore Custom Services", link: "/services" },
        { theme: "alt", text: "View Products", link: "/products" },
      ],
      capabilitiesTitle: "What We Do",
      capabilitiesSubtitle:
        "From initial business requirements to dependable deployment, we deliver end-to-end bespoke software engineering.",
      advantagesTitle: "Why OnixByte",
      advantagesSubtitle:
        "Rejecting piecemeal subcontracting and quick fixes — engineering reliable software with rigour.",
      casesTitle: "Selected Work",
      casesSubtitle:
        "Rooted in real-world scenarios, demonstrating how engineering standards deliver consistent results.",
      postsTitle: "Insights & Updates",
      postsSubtitle: "Engineering practice, open-source notes and product changelogs.",
      seoTitle: "OnixByte — Bespoke Software & Proprietary Products",
      seoDescription:
        "OnixByte builds proprietary SaaS products and delivers custom software engineering services.",
    },
    "zh-hans": {
      heroName: "OnixByte",
      heroTagline: "设计、构建并长期维护您的核心业务系统。",
      heroActions: [
        { theme: "brand", text: "了解定制服务", link: "/services" },
        { theme: "alt", text: "查看产品", link: "/products" },
      ],
      capabilitiesTitle: "我们能为您做什么",
      capabilitiesSubtitle: "从业务诉求到稳定投产，提供全周期、定制化的软件研发交付。",
      advantagesTitle: "核心优势",
      advantagesSubtitle: "摒弃外包拼凑与短期交付，用工程化思维构建可靠软件。",
      casesTitle: "典型案例",
      casesSubtitle: "深入真实业务场景，看我们如何用工程标准完成稳定交付。",
      postsTitle: "技术洞察与动态",
      postsSubtitle: "工程实践、开源动态与产品更新日志。",
      seoTitle: "曜珀科技 OnixByte — 定制软件与自研产品",
      seoDescription: "曜珀科技自主研发 SaaS 产品，并提供定制化软件开发服务。",
    },
  },
}

export const capabilities = [
  {
    icon: "🏢",
    order: 1,
    translations: {
      "en-gb": {
        title: "Bespoke Business Systems",
        description:
          "Tailored precisely to your operational workflow, establishing a resilient digital foundation that drives efficiency.",
        bullets: [
          "Custom management systems",
          "Operational automation tools",
          "Legacy system modernisation",
        ],
      },
      "zh-hans": {
        title: "定制化业务系统",
        description: "围绕实际运作流程构建，让系统成为推动效率提升的数字基座。",
        bullets: ["定制业务系统", "自动化运营工具", "现有系统升级改造"],
      },
    },
  },
  {
    icon: "🌐",
    order: 2,
    translations: {
      "en-gb": {
        title: "Official Portals & Marketing Sites",
        description:
          "Crafting modern, high-converting web experiences that elevate your brand and clearly communicate value.",
        bullets: ["Corporate web portals", "Product landing pages", "Multilingual global sites"],
      },
      "zh-hans": {
        title: "官方门户与营销站点",
        description: "打造现代、专业且兼顾转化率的数字门面，全面提升品牌认知。",
        bullets: ["企业门户", "产品落地页 (Landing Page)", "国际化多语言站点"],
      },
    },
  },
  {
    icon: "📱",
    order: 3,
    translations: {
      "en-gb": {
        title: "Mobile & Cross-Platform Solutions",
        description:
          "From lightweight mini-programmes to high-performance native applications, delivering fluid cross-device experiences.",
        bullets: [
          "WeChat mini-programmes",
          "Native Android & HarmonyOS engineering",
          "Cross-platform applications",
        ],
      },
      "zh-hans": {
        title: "移动端应用全案",
        description: "从轻量化的小程序到全平台原生 App，打造顺畅无阻的移动体验。",
        bullets: ["微信小程序", "Android / HarmonyOS 原生开发", "多端跨平台解决方案"],
      },
    },
  },
]

export const advantages = [
  {
    icon: "🧩",
    span: 6,
    order: 1,
    translations: {
      "en-gb": {
        title: "Single-Team Accountability",
        description:
          "Handling interface design, backend architecture, databases, and infrastructure deployment in-house. A single point of ownership eliminates hand-off friction and ensures seamless delivery.",
      },
      "zh-hans": {
        title: "端到端自主研发",
        description:
          "涵盖前端、服务端、数据库与基础设施运维，单一责任主体贯穿全生命周期，沟通无缝隙，交付高效率。",
      },
    },
  },
  {
    icon: "🔧",
    span: 6,
    order: 2,
    translations: {
      "en-gb": {
        title: "Lifecycle Stewardship",
        description:
          "Deployment is merely day one. We provide ongoing maintenance, performance optimisation, and agile iterations so your software remains an appreciating digital asset.",
      },
      "zh-hans": {
        title: "全生命周期守护",
        description:
          "交付上线只是起点。我们提供长期可靠的系统运维与敏捷迭代支持，保障系统平稳演进与持续创造价值。",
      },
    },
  },
]

export const services = [
  {
    slug: "custom-software",
    icon: "🏢",
    featured: true,
    order: 1,
    translations: {
      "en-gb": {
        name: "Custom Software & Industry Systems",
        tagline: "Bespoke systems shaped around how your organisation actually works.",
        summary:
          "We design and build dedicated business systems, internal tooling and integrations around your real workflows — then keep improving them long after go-live.",
        body: `## Systems that fit the business, not the other way round

Off-the-shelf software forces your team to compromise. We start from how work actually moves through your organisation — approvals, exceptions, hand-offs, the spreadsheet nobody wants to admit is load-bearing — and build the system around it.

Typical engagements include:

- internal management and operations platforms
- workflow automation and approval tooling
- data collection, reporting and dashboards
- modernisation of legacy systems that are still running the business`,
        deliverables: [
          "Bespoke business systems",
          "Workflow automation",
          "Data & reporting dashboards",
          "Legacy system modernisation",
        ],
        highlights: [
          {
            title: "Process-first discovery",
            description: "We map the real workflow before a line of code is written.",
          },
          {
            title: "Full-stack ownership",
            description: "Interface, API, database and infrastructure from one team.",
          },
          {
            title: "Built to evolve",
            description:
              "Long-term maintenance and iteration are part of the engagement, not an afterthought.",
          },
        ],
        seoTitle: "Custom Software & Industry Systems — OnixByte",
        seoDescription:
          "Dedicated business systems, workflow automation and legacy modernisation built around your real operations.",
      },
      "zh-hans": {
        name: "定制软件与行业系统开发",
        tagline: "围绕真实业务流程构建的专属系统。",
        summary:
          "我们围绕您组织的实际运作方式，设计并交付专属业务系统、内部效能工具与系统集成方案，并在上线后持续维护与改进。",
        body: `## 让系统适配业务，而不是让业务迁就系统

通用软件往往要求团队改变既有流程。我们从工作真实的流转方式出发 —— 审批、例外、交接，以及那张"没人愿意承认但离不开"的表格 —— 再围绕它构建系统。

常见的合作内容包括：

- 内部管理与运营平台
- 工作流自动化与审批工具
- 数据采集、报表与经营看板
- 仍在支撑业务的存量系统现代化改造`,
        deliverables: ["定制业务系统", "工作流自动化", "数据与经营看板", "存量系统现代化"],
        highlights: [
          {
            title: "流程优先",
            description: "在写下第一行代码之前，先把真实工作流梳理清楚。",
          },
          {
            title: "全栈负责",
            description: "界面、接口、数据库与基础设施由同一支团队完成。",
          },
          {
            title: "面向演进",
            description: "长期维护与迭代是合作的一部分，而不是事后追加。",
          },
        ],
        seoTitle: "定制软件与行业系统开发 — 曜珀科技",
        seoDescription: "围绕真实业务流程的定制业务系统、工作流自动化与存量系统现代化。",
      },
    },
  },
  {
    slug: "web-miniprogram",
    icon: "🌐",
    featured: true,
    order: 2,
    translations: {
      "en-gb": {
        name: "Corporate Portals & WeChat Ecosystem",
        tagline: "Modern web presence and WeChat touchpoints that carry your brand.",
        summary:
          "Corporate portals, landing pages, multilingual sites and WeChat mini-programmes — fast, accessible and built to convert.",
        body: `## Build trust from the first screen

A portal is the first layer of the brand a customer meets. We treat information architecture, content, and front-end performance as one problem, so the site explains the business clearly and opens quickly on real networks.

Typical deliveries include:

- corporate portals and brand sites
- product landing pages and campaign pages
- multilingual and multi-region sites
- WeChat mini-programmes and companion pages`,
        deliverables: [
          "Corporate portals",
          "Product landing pages",
          "Multilingual websites",
          "WeChat mini-programmes",
        ],
        highlights: [
          {
            title: "Structure before visuals",
            description:
              "Information architecture and conversion paths are settled before design and implementation.",
          },
          {
            title: "A performance budget",
            description:
              "Load time, images and fonts are checked continuously, not patched the week before launch.",
          },
          {
            title: "Maintainable by design",
            description:
              "Componentised implementation and a content model that lets the team publish without a developer.",
          },
        ],
        seoTitle: "Corporate Portals & WeChat Ecosystem — OnixByte",
        seoDescription:
          "Corporate portals, landing pages, multilingual sites and WeChat mini-programmes, engineered for speed and conversion.",
      },
      "zh-hans": {
        name: "企业门户与微信生态 / 小程序",
        tagline: "承载品牌形象的现代门户与微信触点。",
        summary:
          "企业门户、产品落地页、国际化多语言站点与微信小程序 —— 快速、可访问，并为转化而设计。",
        body: `## 从第一屏开始建立信任

门户与营销站点是客户接触品牌的第一层界面。我们把信息架构、内容表达与前端性能放在一起考虑，让站点既能清楚说明业务，也能在真实网络环境下快速打开。

常见的交付包括：

- 企业门户与品牌站点
- 产品落地页与活动页
- 多语言与多地区站点
- 微信小程序与公众号配套页面`,
        deliverables: ["企业门户", "产品落地页", "多语言站点", "微信小程序"],
        highlights: [
          {
            title: "内容与结构先行",
            description: "先梳理信息架构与转化路径，再进入视觉与实现。",
          },
          {
            title: "性能预算",
            description: "把首屏加载、图片与字体纳入持续检查，而不是上线前补救。",
          },
          {
            title: "可持续维护",
            description: "组件化实现与内容管理接入，让日常更新不必依赖开发。",
          },
        ],
        seoTitle: "企业门户与微信生态 / 小程序 — 曜珀科技",
        seoDescription: "企业门户、产品落地页、多语言站点与微信小程序，兼顾速度与转化。",
      },
    },
  },
  {
    slug: "dev-consulting",
    icon: "🧭",
    featured: true,
    order: 3,
    translations: {
      "en-gb": {
        name: "Architecture Evolution & Private Deployment",
        tagline: "Steady architectural evolution, private deployment and long-term operations.",
        summary:
          "Architecture reviews, migration planning, private deployment and ongoing operations for systems that cannot afford surprises.",
        body: `## Keep critical systems moving

Core systems rarely get the luxury of a stop-the-world rewrite. We evolve them incrementally: establish observability and rollback first, then replace high-risk modules piece by piece, so every step can be verified and reversed.

Typical scope includes:

- architecture reviews and technical debt mapping
- private and on-premise deployment
- monitoring, alerting and operations runbooks
- incremental migration and release engineering`,
        deliverables: [
          "Architecture review & roadmap",
          "Private / on-premise deployment",
          "Monitoring & operations runbooks",
          "Incremental migration",
        ],
        highlights: [
          {
            title: "Observability first",
            description: "No refactor reaches production without monitoring and a way back.",
          },
          {
            title: "Small, verifiable steps",
            description: "Releases you can check beat a big-bang cutover.",
          },
          {
            title: "Knowledge stays",
            description: "Runbooks and decision records ship with the system.",
          },
        ],
        seoTitle: "Architecture Evolution & Private Deployment — OnixByte",
        seoDescription:
          "Architecture reviews, incremental migration, private deployment and long-term operations for critical systems.",
      },
      "zh-hans": {
        name: "架构演进与私有化部署运维",
        tagline: "稳健的架构演进、私有化部署与长期运维。",
        summary: "为不能出错的系统提供架构评审、迁移规划、私有化部署与持续运维支持。",
        body: `## 让关键系统平稳演进

核心系统往往不能停机重构。我们以增量方式推进架构演进：先建立可观测性与回滚能力，再逐步替换高风险模块，确保每一步都可验证、可回退。

常见的工作范围包括：

- 架构评审与技术债梳理
- 私有化 / 本地化部署方案
- 监控、告警与运维手册
- 渐进式迁移与发布流程建设`,
        deliverables: ["架构评审与路线图", "私有化 / 本地化部署", "监控与运维手册", "渐进式迁移"],
        highlights: [
          {
            title: "先可观测，再变更",
            description: "没有监控与回滚能力的重构，不进入生产环境。",
          },
          {
            title: "小步验证",
            description: "用可验证的小版本替代大爆炸式上线。",
          },
          {
            title: "知识留下",
            description: "运维手册与决策记录随系统一起交付。",
          },
        ],
        seoTitle: "架构演进与私有化部署运维 — 曜珀科技",
        seoDescription: "面向关键系统的架构评审、渐进式迁移、私有化部署与长期运维支持。",
      },
    },
  },
]

export const products = [
  {
    slug: "dev-lab",
    icon: "🧪",
    featured: true,
    order: 1,
    url: "https://github.com/onixbyte-opensource/dev-lab",
    translations: {
      "en-gb": {
        name: "Dev Lab",
        tagline: "A browser-local toolbox for developers.",
        summary:
          "A focused set of developer utilities, led by a structured JSON viewer with deep JSONPath support. Everything runs locally in your browser, so sensitive data never leaves your machine.",
        body: `## Developer utilities that stay on your machine

Dev Lab is a small suite of tools for the data plumbing that shows up in every project: inspecting JSON, querying it with JSONPath, and checking values without sending them anywhere.

Every calculation runs in the browser sandbox. There is no upload step and no server-side processing, so configuration files, API responses and credentials remain on your own machine.

The source is available on GitHub. New utilities are added as they prove useful, with the same local-first constraint.`,
        highlights: [
          {
            title: "Local by design",
            description: "No uploads; data is processed entirely in the browser.",
          },
          {
            title: "JSONPath-first",
            description: "Query structured payloads without writing throwaway scripts.",
          },
          {
            title: "Open source",
            description: "The code is public on GitHub.",
          },
        ],
        badge: null,
        seoTitle: "Dev Lab — OnixByte",
        seoDescription:
          "A browser-local developer toolbox with a JSONPath-powered JSON viewer and no data uploads.",
      },
      "zh-hans": {
        name: "Dev Lab",
        tagline: "面向开发者的浏览器本地工具箱。",
        summary:
          "为开发者准备的实用工具集，核心是支持 JSONPath 查询的结构化数据查看器。所有计算都在浏览器本地完成，敏感数据不会离开你的机器。",
        body: `## 在本地完成的开发工具

Dev Lab 关注日常开发中反复出现的数据处理：查看 JSON、用 JSONPath 查询结构，以及在不把数据发往任何地方的前提下检查取值。

所有计算都在浏览器沙箱内完成，没有上传步骤，也没有服务端处理；配置文件、接口返回与凭据始终留在你自己的机器上。

源码托管在 GitHub。新的工具会在确认真实有用后加入，并继续遵守本地优先的约束。`,
        highlights: [
          {
            title: "本地优先",
            description: "无需上传，所有数据都在浏览器内处理。",
          },
          {
            title: "JSONPath 查询",
            description: "无需临时脚本即可查询结构化数据。",
          },
          {
            title: "开源",
            description: "代码公开在 GitHub 上。",
          },
        ],
        badge: null,
        seoTitle: "Dev Lab — 曜珀科技",
        seoDescription: "支持 JSONPath 查询的浏览器本地开发者工具箱，数据无需上传。",
      },
    },
  },
  {
    slug: "ahsarah-guide",
    icon: "🧭",
    featured: true,
    order: 2,
    url: null,
    translations: {
      "en-gb": {
        name: "Ahsarah Guide",
        tagline: "Game data and community for Delta Force players.",
        summary:
          "An unofficial hub for Delta Force: real-time dispatches, weapon and equipment databases, and practical tactical guides.",
        body: `## Reference material for Delta Force players

Ahsarah Guide brings dispatches, weapon and equipment data, and practical tactical notes into one clear browsing path. The site is built on a stable, lightweight architecture so players can find the answer they need without fighting the interface.`,
        highlights: [
          {
            title: "Data worth keeping",
            description: "Weapon and equipment values organised for quick comparison.",
          },
          {
            title: "Readable anywhere",
            description: "A layout designed for both a second monitor and a phone.",
          },
        ],
        badge: "Coming soon",
        seoTitle: "Ahsarah Guide — OnixByte",
        seoDescription:
          "An unofficial Delta Force data and community hub with dispatches, equipment databases and tactical guides.",
      },
      "zh-hans": {
        name: "阿萨拉向导",
        tagline: "《三角洲行动》游戏数据与玩家社区。",
        summary:
          "专注于《三角洲行动》的非官方玩家资讯与数据社区。提供即时游戏资讯、武器装备数据库与实用战术指南。",
        body: `## 为《三角洲行动》玩家准备的资料站

阿萨拉向导把即时资讯、武器装备数据与战术指南整理在同一条清晰的浏览路径上。站点以稳定的架构与轻量的页面为基础，让玩家在需要的时候快速找到答案。`,
        highlights: [
          {
            title: "可检索的数据",
            description: "把武器与装备数值整理成便于横向比较的结构。",
          },
          {
            title: "随时可读",
            description: "兼顾副屏与手机阅读的版式设计。",
          },
        ],
        badge: "敬请期待",
        seoTitle: "阿萨拉向导 — 曜珀科技",
        seoDescription:
          "专注于《三角洲行动》的非官方数据与玩家社区，提供资讯、装备数据库与战术指南。",
      },
    },
  },
  {
    slug: "prototype-manager",
    icon: "🧰",
    featured: true,
    order: 3,
    url: null,
    translations: {
      "en-gb": {
        name: "Prototype Manager",
        tagline: "Drop-in prototype hosting for your local network.",
        summary:
          "Share HTML prototypes and static builds across the office LAN without deploying anywhere. Point it at a folder, get a URL, hand it to the team.",
        body: `## Prototypes should be one link away

Prototype Manager serves a folder of static builds over your local network. Start it against a directory, get a URL, and share the latest prototype with the team — no cloud account, no deployment pipeline, no surprises.

It is made for design reviews, internal demos and the awkward middle stage where a prototype is too real for a screenshot but not ready for production.`,
        highlights: [
          {
            title: "Zero configuration",
            description: "One command, one folder, one address to share.",
          },
          {
            title: "Stays on the LAN",
            description: "Nothing leaves your network, which makes it safe for unreleased work.",
          },
        ],
        badge: null,
        seoTitle: "Prototype Manager — OnixByte",
        seoDescription:
          "A zero-configuration tool for hosting HTML prototypes and static builds on your local network.",
      },
      "zh-hans": {
        name: "Prototype Manager",
        tagline: "面向局域网的原型托管工具。",
        summary:
          "在办公局域网内快速托管 HTML 原型与静态构建，无需部署上线：选一个目录，拿到地址，直接分享给团队。",
        body: `## 原型应该只差一个链接

Prototype Manager 通过局域网托管一个静态构建目录。指向目录、启动服务、拿到地址，就能把最新的原型发给团队 —— 不需要云端账号，不需要部署流水线，也不会出现意外。

它适用于设计评审、内部演示，以及原型"截图不够、上线太早"的中间阶段。`,
        highlights: [
          {
            title: "零配置",
            description: "一条命令、一个目录、一个可以分享的地址。",
          },
          {
            title: "不离开局域网",
            description: "内容不出内网，未发布的工作也能安全分享。",
          },
        ],
        badge: null,
        seoTitle: "Prototype Manager — 曜珀科技",
        seoDescription: "零配置的局域网 HTML 原型与静态构建托管工具。",
      },
    },
  },
  {
    slug: "dnsmasq-admin",
    icon: "📡",
    featured: true,
    order: 4,
    url: "https://github.com/onixbyte-opensource/dnsmasq-admin",
    translations: {
      "en-gb": {
        name: "dnsmasq-admin",
        tagline: "A web admin interface for dnsmasq.",
        summary:
          "A focused web interface for reviewing and updating dnsmasq DNS and DHCP settings, without hand-editing configuration files.",
        body: `## dnsmasq configuration without the config file

dnsmasq-admin wraps the DNS and DHCP settings teams touch most often in a small web interface. It is aimed at networks where dnsmasq is already the right tool, but hand-editing configuration files is still the default workflow.

The project is open source and distributed through our GitHub organisation.`,
        highlights: [
          {
            title: "One place for DNS and DHCP",
            description: "Review the settings that change most often.",
          },
          {
            title: "Fewer manual edits",
            description: "Make routine changes through the UI instead of editing files.",
          },
          {
            title: "Open source",
            description: "Source and releases live in the GitHub organisation.",
          },
        ],
        badge: null,
        seoTitle: "dnsmasq-admin — OnixByte",
        seoDescription:
          "A web admin interface for reviewing and updating dnsmasq DNS and DHCP settings.",
      },
      "zh-hans": {
        name: "dnsmasq-admin",
        tagline: "dnsmasq 的 Web 管理界面。",
        summary:
          "用于查看和调整 dnsmasq DNS 与 DHCP 配置的轻量 Web 界面，减少直接编辑配置文件的需要。",
        body: `## 不必直接修改配置文件的 dnsmasq 管理

dnsmasq-admin 把日常最常调整的 DNS 与 DHCP 设置集中到一个轻量 Web 界面中，面向那些已经使用 dnsmasq、但仍在手工编辑配置文件的网络环境。

项目已开源，源码与发布版本位于我们的 GitHub 组织。`,
        highlights: [
          {
            title: "集中查看",
            description: "常用的 DNS 与 DHCP 设置在一处管理。",
          },
          {
            title: "减少手工编辑",
            description: "日常调整通过界面完成，而不是直接改文件。",
          },
          {
            title: "开源",
            description: "源码与版本发布在 GitHub 组织下。",
          },
        ],
        badge: null,
        seoTitle: "dnsmasq-admin — 曜珀科技",
        seoDescription: "用于查看和调整 dnsmasq DNS 与 DHCP 配置的轻量 Web 管理界面。",
      },
    },
  },
]

export const caseStudies = [
  {
    slug: "haoyue-apparel-portal",
    year: "2026",
    featured: true,
    order: 1,
    link: null,
    translations: {
      "en-gb": {
        client: "Haoyue Garment",
        industry: "Traditional manufacturing / Global export",
        title: "Corporate portal and digital product showroom",
        summary:
          "A responsive brand portal and product showroom rebuilt on a modern front end with automated static builds.",
        challenge: `The existing site was slow overseas, difficult to update, and did not present the product range the way the sales team needed it to.`,
        approach: `We rebuilt the portal on a component-driven front end, moved content into a structured model, and generated the site statically at build time. Product photography was served at sizes that matched the layout instead of one oversized original.`,
        outcome: `Initial load times dropped substantially across international routes, the team could publish product updates without a developer, and the site became a stable reference for the sales team.`,
        testimonialQuote: null,
        testimonialAuthor: null,
        testimonialRole: null,
        tags: ["Corporate portal", "Static site generation", "Responsive design"],
        seoTitle: "Haoyue Garment — Corporate Portal Case Study — OnixByte",
        seoDescription:
          "How OnixByte rebuilt a manufacturer's corporate portal and product showroom with a modern front end and static builds.",
      },
      "zh-hans": {
        client: "浩月服饰",
        industry: "传统制造 / 外贸出海",
        title: "企业门户与产品数字展厅",
        summary:
          "为其重塑多端适配的品牌门户与产品数字展厅，采用现代前端架构与自动化静态构建，大幅缩短首屏加载时间并提升海外访问稳定性。",
        challenge:
          "原有站点在海外访问缓慢、更新困难，产品矩阵的呈现方式也无法满足销售团队的展示需求。",
        approach:
          "以组件化前端重建门户，把内容迁移到结构化模型，并在构建期生成静态站点；产品图按版式需要输出多档尺寸，而不是统一下发原图。",
        outcome:
          "海外路由的首屏加载时间显著下降，团队无需开发介入即可发布产品更新，站点也成为了销售团队稳定的资料入口。",
        testimonialQuote: null,
        testimonialAuthor: null,
        testimonialRole: null,
        tags: ["品牌官网", "静态化构建 (SSG)", "响应式设计"],
        seoTitle: "浩月服饰企业门户 — 案例 — 曜珀科技",
        seoDescription: "曜珀科技以现代前端与静态构建重建制造企业的品牌门户与产品数字展厅。",
      },
    },
  },
  {
    slug: "power-operations-analytics",
    year: "2024",
    featured: true,
    order: 2,
    link: null,
    translations: {
      "en-gb": {
        client: "A provincial power utility",
        industry: "Energy / Data analytics",
        title: "Power sector operations analytics",
        summary:
          "An internal analytics platform turning scattered operational data into a single daily view for planning and dispatch teams.",
        challenge: `Planning and dispatch teams worked from exports produced by several systems, with definitions that did not always agree. Answering a routine question could take a day.`,
        approach: `We built an ingestion layer with explicit metric definitions, then a daily operational view that let teams trace every figure back to its source. Access followed existing internal roles rather than a new account system.`,
        outcome: `The daily view replaced a recurring spreadsheet exercise, definitions became auditable, and the platform became the starting point for operational reviews.`,
        testimonialQuote: null,
        testimonialAuthor: null,
        testimonialRole: null,
        tags: ["Data platform", "Operational reporting", "Private deployment"],
        seoTitle: "Power Sector Operations Analytics — Case Study — OnixByte",
        seoDescription:
          "An internal analytics platform for a provincial power utility, built on auditable metric definitions and private deployment.",
      },
      "zh-hans": {
        client: "某省级电力企业",
        industry: "能源 / 数据分析",
        title: "电力行业经营分析系统",
        summary: "把分散的经营与运行数据汇入统一的日视图，为计划与调度团队提供可追溯的分析依据。",
        challenge:
          "计划与调度团队依赖多个系统导出的表格工作，指标口径并不总是一致；一个常规问题往往需要一天才能得到答案。",
        approach:
          "先建立带明确指标口径的数据接入层，再构建可下钻到来源的日视图；权限沿用企业内部既有角色，而不是另建账号体系。",
        outcome:
          "日视图替代了每周重复的表格汇总，指标口径变得可审计，系统也成为经营分析例会的起点。",
        testimonialQuote: null,
        testimonialAuthor: null,
        testimonialRole: null,
        tags: ["数据平台", "经营分析", "私有化部署"],
        seoTitle: "电力行业经营分析系统 — 案例 — 曜珀科技",
        seoDescription: "面向省级电力企业的经营分析平台，以可审计的指标口径与私有化部署为基础。",
      },
    },
  },
]

export const posts = [
  {
    slug: "static-first-marketing-sites",
    category: "engineering",
    publishedAt: "2026-10-12T09:00:00Z",
    featured: true,
    tags: ["Static site generation", "Performance", "SEO"],
    authorName: "OnixByte Engineering",
    authorAvatar: null,
    coverImage: null,
    translations: {
      "en-gb": {
        title: "Why we build marketing sites static-first",
        excerpt:
          "Static generation is not nostalgia. For a marketing site it removes an entire class of runtime failures and makes every publish a reviewable artefact.",
        body: `## The build is the deployment

A marketing site has one job before anything else: load quickly and say something true. Static generation makes that job easier, because the expensive work — fetching content, rendering pages — happens once, at build time, not on every visitor's request.

What ships is a set of files. There is no application server to keep warm, no database connection pool to tune, and no runtime that can turn the homepage into an error page.

## Where static stops being enough

Static-first does not mean static-only. A contact form needs a backend, and a content team needs to publish without waiting for a developer. Those are explicit, isolated additions — not reasons to render every page dynamically.

Keeping that line clear is the useful discipline: if a feature can be resolved at build time, it should be.

## What this costs

Content changes require a rebuild. For a site that publishes a few times a week, that is a feature rather than a bug: every change gets a reviewable diff and an atomic deploy. When real-time updates matter, the same content model can back a runtime API without rewriting the front end.`,
        seoTitle: "Why we build marketing sites static-first — OnixByte",
        seoDescription:
          "Static generation removes runtime failure modes and turns every publish into a reviewable artefact.",
      },
      "zh-hans": {
        title: "为什么我们的企业站点坚持静态优先",
        excerpt:
          "静态生成不是怀旧。对企业站点而言，它消除了一整类运行时故障，并让每次发布都成为可审阅的产物。",
        body: `## 构建即部署

营销站点首先只需要做好一件事：快速打开，并把话说清楚。静态生成让这件事更容易，因为最重的工作 —— 拉取内容、渲染页面 —— 只在构建时发生一次，而不是每个访客的每次请求。

最终上线的是一组文件。没有需要保温的应用服务器，没有要调优的数据库连接池，也没有能把首页变成错误页的运行时。

## 静态不够用的时候

静态优先不等于只有静态。联系表单需要后端，内容团队也需要不依赖开发的发布方式。这些是明确、隔离的增补，而不是把每个页面都改成动态渲染的理由。

把这条界线守住才是有用的纪律：能在构建期解决的问题，就应该在构建期解决。

## 代价是什么

内容更新需要重新构建。对于一个每周发布数次的站点，这更像优点：每次变更都有可审阅的差异与原子化部署。当确实需要实时更新时，同一套内容模型也可以支撑运行时 API，而不必重写前端。`,
        seoTitle: "为什么我们的企业站点坚持静态优先 — 曜珀科技",
        seoDescription: "静态生成消除运行时故障，并让每次发布都成为可审阅的产物。",
      },
    },
  },
  {
    slug: "bilingual-content-model-in-directus",
    category: "engineering",
    publishedAt: "2026-11-05T09:00:00Z",
    featured: true,
    tags: ["Directus", "Content modelling", "i18n"],
    authorName: "OnixByte Engineering",
    authorAvatar: null,
    coverImage: null,
    translations: {
      "en-gb": {
        title: "Modelling a bilingual marketing site in Directus",
        excerpt:
          "One entity, one translations collection, one fallback rule. How the content model keeps English and Chinese in step.",
        body: `## One model, two languages

A bilingual site is not two sites. The routes differ, the navigation labels differ, and the copy differs — but the entities behind them should not. A service is a service whether it is read in English or Chinese; only its translations change.

In Directus this means a language-neutral record with a one-to-many translations collection. The slug, icon, ordering and publication status live on the record. Everything a reader sees lives on the translation.

## Why not duplicate fields

\`title_en\` and \`title_zh\` are tempting for two languages, and become unmanageable at three. A translations collection keeps the editor honest: each language is a complete document, missing translations are visible, and adding a locale is data rather than a schema migration.

## Rendering the fallback

The site pulls published content at build time and normalises it into a single content snapshot. Each page picks the active language and falls back to the default when a translation is missing. Because the fallback happens in one place, no page has to remember it.`,
        seoTitle: "Modelling a bilingual marketing site in Directus — OnixByte",
        seoDescription:
          "A language-neutral content model with per-language translations, and a single fallback rule at render time.",
      },
      "zh-hans": {
        title: "用 Directus 建模双语企业站点",
        excerpt: "一个实体、一个翻译集合、一条回退规则。内容模型如何让中英文保持一致。",
        body: `## 一套模型，两种语言

双语站点不是两个站点。路由不同、导航文案不同、正文也不同 —— 但背后的实体应该相同。一项服务无论用英文还是中文阅读，都是同一项服务，变化的只是它的翻译。

在 Directus 中，这意味着一个与语言无关的记录，加上一个一对多的翻译集合。slug、图标、排序与发布状态留在记录上，读者看到的一切留在翻译里。

## 为什么不复制字段

\`title_en\` 与 \`title_zh\` 在两门语言时很诱人，到第三门就难以维护。翻译集合让编辑保持诚实：每种语言都是一份完整的文档，缺失的翻译一眼可见，新增语言是数据而不是 schema 变更。

## 回退在哪里发生

站点在构建期拉取已发布内容，并归一化为一份内容快照。每个页面选择当前语言，并在翻译缺失时回退到默认语言。因为回退只发生在一个地方，页面本身不需要记住这条规则。`,
        seoTitle: "用 Directus 建模双语企业站点 — 曜珀科技",
        seoDescription: "与语言无关的内容模型、按语言的翻译集合，以及渲染期的统一回退规则。",
      },
    },
  },
]

export const pages = [
  {
    slug: "services-index",
    translations: {
      "en-gb": {
        title: "Bespoke Services",
        description:
          "Custom web applications, system integration, and dedicated long-term maintenance — engineered around your operational workflow.",
        body: `We engineer bespoke business systems, internal productivity utilities, and robust system integrations shaped precisely around your organisation's current workflows — continuing to support and refine them long after go-live.

## Who we are best suited for

- **Complex business logic is the primary challenge**: you need a dedicated system tailored around distinct, non-standard workflows, rather than generic templates.
- **You need dependable full-stack capacity**: you have not yet built an in-house engineering team, or existing technical resources are fully committed.
- **You value long-term stability**: deployment is day one, and you want a team that understands your systems deeply and stays available for sustained maintenance and iteration.`,
        seoTitle: "Bespoke Software Services — OnixByte",
        seoDescription:
          "Custom software, portals, WeChat mini-programmes and long-term operations, engineered around your business.",
      },
      "zh-hans": {
        title: "定制服务",
        description:
          "面向实际业务流程的定制 Web 应用、系统集成与长期技术支持。贴合您的组织运作，而非让您去迁就软件。",
        body: `我们围绕您组织的实际运作方式，构建专属业务系统、内部效能工具与系统集成方案，并在上线后持续提供维护与改进支持。我们的合作大多会发展为长期的技术伙伴关系，而非一次性的交付了事。

## 什么样的需求最适合找我们

- **业务逻辑本身才是核心难点**：您面对的是非标、特殊的业务流，需要一套量身定制的专属系统，而不是套用市面上的通用模板。
- **需要一支能打硬仗的外部技术力量**：您尚未组建内部研发团队，或现有团队精力已饱和，需要一支能闭环推进落地的工程师团队。
- **重视系统投产后的长期稳健与持续演进**：交付上线不是终点；您希望拥有一支熟悉业务架构的技术力量，随时为系统提供长期保障与敏捷迭代。`,
        seoTitle: "定制化软件服务 — 曜珀科技",
        seoDescription: "围绕业务流程的定制软件、企业门户、微信小程序与长期运维服务。",
      },
    },
  },
  {
    slug: "products-index",
    translations: {
      "en-gb": {
        title: "Product Portfolio",
        description:
          "Explore OnixByte's suite of proprietary products and SaaS platforms, delivering highly reliable digital services underpinned by solid engineering.",
        body: `Alongside bespoke client engineering, we continuously incubate proprietary products. Each one starts from a genuine need and benefits from sustained technical stewardship.`,
        seoTitle: "Products & Tools — OnixByte",
        seoDescription:
          "Dev Lab, dnsmasq-admin, Ahsarah Guide and Prototype Manager — products built and maintained by OnixByte.",
      },
      "zh-hans": {
        title: "产品矩阵",
        description:
          "探索曜珀科技（OnixByte）的自研产品与 SaaS 服务矩阵，以扎实工程提供高可用数字化服务。",
        body: `除了为客户提供定制研发，我们也持续孵化自研产品。每一款都始于真实刚需，并坚持长期的工程投入与精细打磨。`,
        seoTitle: "自研产品与工具 — 曜珀科技",
        seoDescription:
          "Dev Lab、dnsmasq-admin、阿萨拉向导与 Prototype Manager —— 曜珀科技自研并长期维护的产品。",
      },
    },
  },
  {
    slug: "work-index",
    translations: {
      "en-gb": {
        title: "Selected Work",
        description:
          "Client engagements across manufacturing, energy and internal tooling — built to keep working after launch.",
        body: `We publish client names only where permission has been given. The pattern across these engagements is the same: understand the real workflow, build the smallest dependable system that supports it, then stay for the long term.`,
        seoTitle: "Case Studies — OnixByte",
        seoDescription:
          "Case studies from OnixByte engagements in manufacturing, energy and internal tooling.",
      },
      "zh-hans": {
        title: "精选案例",
        description: "覆盖制造、能源与内部工具的客户合作，关注上线之后仍能稳定运行的系统。",
        body: `客户名称仅在获得授权后公开。这些合作的共同点是一致的：理解真实工作流，构建能够支撑它的最小可靠系统，然后长期陪伴。`,
        seoTitle: "精选案例 — 曜珀科技",
        seoDescription: "曜珀科技在制造、能源与内部工具领域的客户案例。",
      },
    },
  },
  {
    slug: "blog-index",
    translations: {
      "en-gb": {
        title: "Insights & Updates",
        description:
          "Notes from the team on engineering practice, open-source work and product changes.",
        body: `Short, practical notes on how we build and operate software — plus changelogs for the products we ship.`,
        seoTitle: "Blog & Changelog — OnixByte",
        seoDescription:
          "Engineering notes, open-source updates and product changelogs from OnixByte.",
      },
      "zh-hans": {
        title: "技术洞察与动态",
        description: "来自团队的工程实践、开源动态与产品更新日志。",
        body: `关于我们如何构建与运维软件的简短实践记录，以及自研产品的更新日志。`,
        seoTitle: "技术洞察与动态 — 曜珀科技",
        seoDescription: "曜珀科技的工程实践、开源动态与产品更新日志。",
      },
    },
  },
  {
    slug: "about",
    translations: {
      "en-gb": {
        title: "About OnixByte",
        description:
          "A compact engineering team building bespoke systems and incubating its own products.",
        body: `OnixByte is a compact engineering team building software we would want to use ourselves. We take on bespoke systems for clients and incubate our own products, with the same standard applied to both: it has to keep working after launch.

## A small team, deliberately

We stay small on purpose. Every engagement is handled by the engineers who will actually build and maintain the system — no layers of account management, no hand-offs to a team you have never met. That is what makes end-to-end ownership possible.

## Engineering culture

- **Plain language over jargon.** You should understand what we are building and why.
- **Boring where it matters.** Proven databases, predictable deployment pipelines and explicit error handling beat cleverness nobody can maintain.
- **Ownership after launch.** Monitoring, maintenance and iteration are part of the job, not an upsell.
- **Write it down.** Decisions, runbooks and trade-offs live in the repository, not in someone's head.

## Full-stack capability

- **Front end**: React, TypeScript, Vite, Tailwind CSS, React Router
- **Back end**: Node.js, Java, Kotlin, REST and GraphQL APIs
- **Data**: PostgreSQL, MySQL, Redis, Directus
- **Mobile & WeChat**: WeChat mini-programmes, Android and HarmonyOS
- **Infrastructure**: Linux, Docker, Nginx, private and on-premise deployment, CI/CD`,
        seoTitle: "About OnixByte",
        seoDescription:
          "OnixByte is a compact, full-stack engineering team building bespoke systems and its own products.",
      },
      "zh-hans": {
        title: "关于曜珀",
        description: "一支精干的工程团队，为客户构建专属系统，也孵化自己的产品。",
        body: `曜珀科技是一支精干的工程团队，我们构建自己愿意使用的软件。无论是客户的专属系统，还是自研产品，标准都一样：上线之后必须持续稳定运行。

## 刻意保持小团队

我们刻意保持小规模。每个项目都由真正负责构建与维护系统的工程师直接完成 —— 没有层层客户管理，也不会交接给一支你从未见过的团队。这是端到端负责能够成立的前提。

## 工程文化

- **说人话，不堆术语。** 您应该清楚我们在构建什么，以及为什么这样做。
- **关键处选择"无聊"的技术。** 成熟的数据库、可预测的发布流程与明确的错误处理，胜过没人能维护的聪明设计。
- **上线后仍然负责。** 监控、维护与迭代是工作的一部分，而不是额外收费项。
- **把事写下来。** 决策、运维手册与取舍记录留在仓库里，而不是某个人的脑中。

## 全栈能力

- **前端**：React、TypeScript、Vite、Tailwind CSS、React Router
- **后端**：Node.js、Java、Kotlin、REST 与 GraphQL API
- **数据**：PostgreSQL、MySQL、Redis、Directus
- **移动端与微信**：微信小程序、Android 与 HarmonyOS
- **基础设施**：Linux、Docker、Nginx、私有化 / 本地化部署、CI/CD`,
        seoTitle: "关于曜珀科技",
        seoDescription: "曜珀科技是一支精干的全栈工程团队，构建专属系统与自研产品。",
      },
    },
  },
  {
    slug: "contact",
    translations: {
      "en-gb": {
        title: "Contact",
        description: "Project enquiries and partnerships — tell us what you are trying to build.",
        body: `Tell us what you are trying to build, what is getting in the way, or where your current system hurts. A short description is enough to start — we will come back with questions and a realistic view of scope.

If you already have a specification, send it. If you do not, that is normal; most useful conversations start before one exists.`,
        seoTitle: "Contact OnixByte",
        seoDescription:
          "Talk to OnixByte about custom software, portals, products or long-term maintenance.",
      },
      "zh-hans": {
        title: "联系我们",
        description: "项目咨询与合作入口 —— 告诉我们您想构建什么。",
        body: `告诉我们您想做什么、遇到了什么阻碍，或者现有系统在哪些地方让您难受。一段简短的描述就足够开始，我们会带着问题回来，并给出对范围的实际判断。

如果您已有需求文档，直接发来；如果没有，也很正常 —— 大多数有价值的对话都发生在文档出现之前。`,
        seoTitle: "联系曜珀科技",
        seoDescription: "与曜珀科技沟通定制软件、企业门户、自研产品或长期运维合作。",
      },
    },
  },
  {
    slug: "privacy",
    translations: {
      "en-gb": {
        title: "Privacy Policy",
        description:
          "How Changsha Onix Byte Technology Co., Ltd handles personal information on this website.",
        body: `**Last updated: 28 November 2026.**

This policy covers this website. It is issued by Changsha Onix Byte Technology Co., Ltd ("we", "us"), the operator of onixbyte.com and onixbyte.cn.

## What we collect

Only what you choose to send us.

There is no account to create and no newsletter to sign up for. We do not run analytics, advertising or tracking scripts of any kind, and we do not build profiles of visitors.

The only place on this site where you can give us personal information is the contact form.

## Contact form

When you submit the contact form, we collect the name, email address, optional company and phone/WeChat details, optional project type and message you provide. We use them only to respond to your enquiry.

The submission is stored in our content management system and delivered to our internal collaboration channels (WeCom or Microsoft Teams) so the team can follow up. We do not use it for marketing, and we do not sell or share it with third parties. We keep it only for as long as needed to handle the enquiry and any resulting correspondence.

## Tools that run in your browser

Tools we publish run entirely in your browser. Data you paste into them — configuration files, API responses, anything else — is processed on your own machine and is never transmitted to us or to anyone else. There is no upload step, and no code in those tools that could perform one.

## No cookies, no local storage

We do not set cookies, and this site does not store data in your browser's local storage. The colour scheme follows your operating system preference and is not recorded by us.

## Server logs

Like any web server, the hosts that serve this site may record standard access logs — IP address, browser user agent, and the page requested — for security and troubleshooting. These are not used to identify or profile individuals, and we do not combine them with any other information.

## Your rights

If you have submitted the contact form, you can ask us to access, correct or delete the details you provided. Otherwise we do not hold personal information about you, so there is generally nothing else for us to show or delete. Write to legal@onixbyte.com and we will look into it.

If you are in a jurisdiction that grants you rights over your personal data, those rights are not affected by anything in this policy.

## Contact

Questions about this policy, or about how we handle data:

**legal@onixbyte.com**

Changsha Onix Byte Technology Co., Ltd
Hunan Province, China

## Changes to this policy

If we start collecting something, this page will say so before we do it. The date at the top shows when it was last changed.`,
        seoTitle: "Privacy Policy — OnixByte",
        seoDescription: "How OnixByte handles personal information on its website.",
      },
      "zh-hans": {
        title: "隐私政策",
        description: "长沙曜珀科技有限公司在本网站中如何处理个人信息。",
        body: `**最后更新：2026 年 11 月 28 日。**

本政策适用于本网站。发布方为长沙曜珀科技有限公司（下称"我们"），即 onixbyte.com 与 onixbyte.cn 的运营方。

## 我们收集什么

只收集您主动提交的信息。

本网站没有账号注册，也没有邮件订阅。我们不使用统计分析、广告或任何形式的追踪脚本，也不会为访客建立画像。

本网站唯一可以留下个人信息的地方，是联系表单。

## 联系表单

当您提交联系表单时，我们会收集您填写的姓名、邮箱、可选的公司和电话/微信、可选的项目类型以及需求描述。这些信息仅用于回复您的咨询。

提交内容会存入我们的内容管理系统，并通知内部协作渠道（企业微信或 Microsoft Teams），以便团队跟进。我们不会将其用于营销，也不会出售或分享给第三方；仅在处理咨询及后续沟通所需期间保留。

## 在您浏览器本地运行的工具

我们发布的工具完全在您的浏览器中运行。您粘贴进去的内容 —— 配置文件、接口返回或其他任何数据 —— 都在您自己的机器上处理，不会传输给我们或任何第三方。这些工具没有上传步骤，也不存在能执行上传的代码。

## 不使用 cookie 或本地存储

我们不使用 cookie，本网站也不会在您的浏览器本地存储中保存数据。站点配色跟随操作系统的外观偏好，我们不会记录该偏好。

## 服务器日志

与所有网站一样，为本站提供服务的主机可能会记录标准访问日志 —— IP 地址、浏览器 User-Agent、所请求的页面 —— 用于安全防护与故障排查。这些日志不用于识别或分析个人，我们也不会将其与其他信息关联。

## 您的权利

如果您提交过联系表单，可以要求我们查询、更正或删除您提供的信息。除此之外，我们不持有您的个人信息，通常没有其他可供查询或删除的内容。请来信 legal@onixbyte.com，我们会核实处理。

如果您所在司法辖区赋予您对个人数据的相关权利，这些权利不受本政策任何内容的影响。

## 联系方式

关于本政策，或关于我们如何处理数据：

**legal@onixbyte.com**

长沙曜珀科技有限公司
中国湖南省

## 政策变更

如果我们开始收集任何信息，会在收集之前先在本页说明。页面顶部的日期为最近一次修改时间。`,
        seoTitle: "隐私政策 — 曜珀科技",
        seoDescription: "曜珀科技在本网站中如何处理个人信息。",
      },
    },
  },
  {
    slug: "terms",
    translations: {
      "en-gb": {
        title: "Terms of Service",
        description:
          "The terms governing use of the OnixByte website and the free tools we publish.",
        body: `**Last updated: 28 November 2026.**

These terms govern your use of this website and of the free tools we publish. They are issued by Changsha Onix Byte Technology Co., Ltd ("we", "us"), the operator of onixbyte.com and onixbyte.cn. By using the site or the tools, you agree to them.

## What these terms cover

They cover this website and the tools we host and offer free of charge.

They do **not** cover our open-source projects — see "Open-source projects" below — and they do not govern any commercial engagement you have with us. Work we do for a client is governed by the contract for that engagement.

## Use of the site and tools

You may use the site and the tools for any lawful purpose. You may not:

- attempt to disrupt or overload the service, or access it by automated means in a way that degrades it for others;
- attempt to gain access to systems or data you are not authorised to access;
- use the tools to process material that is unlawful, or that you do not have the right to process.

## Your data stays yours

Anything you paste into our browser-based tools remains yours and remains on your machine. We claim no rights over it, and we never receive it. See the [Privacy Policy](/legal/privacy) for the detail.

## Tools are provided as they are

The tools are offered free of charge and without warranty of any kind. They are utilities, not professional advice. Verify anything you intend to rely on against the source data.

## Open-source projects

Our open-source projects are released under the licence stated in each repository. That licence governs your use of that code, and it takes precedence over these terms in respect of it. If there is any conflict between these terms and an open-source licence, the open-source licence wins.

## Intellectual property

The OnixByte name, logo and the design of this website belong to us. The open-source code we publish is licensed to you under the terms described above.

## Limitation of liability

The site and the free tools are provided "as is" and "as available". To the fullest extent permitted by law, we are not liable for any indirect or consequential loss arising from your use of them, or from their being unavailable.

Nothing in these terms excludes liability that cannot lawfully be excluded.

## Changes to these terms

We may update these terms as the site and tools change. The date at the top shows when they were last revised. If you keep using the site after a change, that means you accept the revised terms.

## Contact

**legal@onixbyte.com**

Changsha Onix Byte Technology Co., Ltd
Hunan Province, China`,
        seoTitle: "Terms of Service — OnixByte",
        seoDescription: "Terms governing use of the OnixByte website and free tools.",
      },
      "zh-hans": {
        title: "服务条款",
        description: "使用曜珀科技网站及所发布免费工具所适用的条款。",
        body: `**最后更新：2026 年 11 月 28 日。**

本条款适用于您对本网站及我们所发布的免费工具的使用。发布方为长沙曜珀科技有限公司（下称"我们"），即 onixbyte.com 与 onixbyte.cn 的运营方。使用本网站或上述工具，即表示您同意本条款。

## 本条款的适用范围

本条款适用于本网站，以及我们托管并免费提供的工具。

本条款**不**适用于我们的开源项目 —— 详见下文"开源项目"一节 —— 也不适用于您与我们之间的任何商业合作。我们为客户所做的工作，以该项目合同为准。

## 网站与工具的使用

您可以出于任何合法目的使用本网站与上述工具。但您不得：

- 干扰或过载服务，或以影响他人使用的方式通过自动化手段访问；
- 试图访问您未获授权的系统或数据；
- 使用上述工具处理违法内容，或处理您无权处理的内容。

## 您的数据始终属于您

您粘贴进浏览器本地工具的任何内容都归您所有，并且始终留在您的机器上。我们不主张任何权利，也从未接收到这些内容。详见[隐私政策](/legal/privacy)。

## 工具按现状提供

上述工具免费提供，不附带任何形式的保证。它们是实用工具，而非专业意见。任何您打算据以决策的结果，请与原始数据核对。

## 开源项目

我们的开源项目均按各自仓库中声明的许可证发布。您的使用受该许可证约束，且就该项目而言，许可证的效力优先于本条款。若本条款与开源许可证存在冲突，以开源许可证为准。

## 知识产权

OnixByte 名称、标识及本网站的设计归我们所有。我们发布的开源代码按上述条款授权给您使用。

## 责任限制

本网站与免费工具按"现状"及"现有"提供。在法律允许的最大范围内，对于因使用或无法使用它们而产生的任何间接或后果性损失，我们不承担责任。

本条款不排除依法不得排除的责任。

## 条款变更

随着网站与工具的调整，我们可能会更新本条款。页面顶部的日期为最近一次修订时间。若变更后您继续使用本网站，即视为接受修订后的条款。

## 联系方式

**legal@onixbyte.com**

长沙曜珀科技有限公司
中国湖南省`,
        seoTitle: "服务条款 — 曜珀科技",
        seoDescription: "使用曜珀科技网站与免费工具所适用的条款。",
      },
    },
  },
]

export const ctas = [
  {
    key: "default",
    qrImage: "/wechat-qr.png",
    translations: {
      "en-gb": {
        title: "Let's discuss your next initiative",
        subtitle: "Tell us about your project or concept — we are always ready to collaborate.",
        actions: [
          { theme: "brand", text: "business@onixbyte.com", link: "mailto:business@onixbyte.com" },
        ],
        caption: "Or scan to connect via WeCom",
      },
      "zh-hans": {
        title: "聊聊您要做的事",
        subtitle: "聊聊您的项目或想法，我们随时在线。",
        actions: [
          { theme: "brand", text: "business@onixbyte.com", link: "mailto:business@onixbyte.com" },
        ],
        caption: "或者扫码加企业微信",
      },
    },
  },
]
