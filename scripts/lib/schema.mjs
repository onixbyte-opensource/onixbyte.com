/**
 * Directus collection definitions for the OnixByte site.
 *
 * Kept declarative so `scripts/setup-directus.mjs` can create collections,
 * relational fields and relations, and so the README can describe the model
 * from the same source.
 *
 * Conventions:
 * - Every entity is language-neutral; every reader-visible field lives on a
 *   sibling `<entity>_translations` collection.
 * - Image fields hold a URL or a site-relative path, not a Directus file id.
 *   That keeps the seed usable offline and avoids a file-serving dependency for
 *   the first version of the migration.
 */

const statusChoices = [
  { text: "Published", value: "published" },
  { text: "Draft", value: "draft" },
  { text: "Archived", value: "archived" },
]

const idField = {
  field: "id",
  type: "integer",
  meta: { hidden: true, interface: "input", readonly: true },
  schema: { is_primary_key: true, has_auto_increment: true },
}

const statusField = {
  field: "status",
  type: "string",
  meta: {
    width: "half",
    interface: "select-dropdown",
    options: { choices: statusChoices },
    display: "labels",
    display_options: { choices: statusChoices },
  },
  schema: { default_value: "draft" },
}

const sortField = {
  field: "sort",
  type: "integer",
  meta: { width: "half", interface: "order" },
  schema: {},
}

function stringField(field, meta = {}) {
  return { field, type: "string", meta: { interface: "input", ...meta }, schema: {} }
}

function textField(field, meta = {}) {
  return { field, type: "text", meta: { interface: "input-multiline", ...meta }, schema: {} }
}

function markdownField(field) {
  return { field, type: "text", meta: { interface: "input-rich-text-md" }, schema: {} }
}

function booleanField(field) {
  return {
    field,
    type: "boolean",
    meta: { interface: "boolean" },
    schema: { default_value: false },
  }
}

function integerField(field, meta = {}) {
  return { field, type: "integer", meta: { interface: "input", ...meta }, schema: {} }
}

function jsonField(field, note) {
  return {
    field,
    type: "json",
    meta: { interface: "input-code", options: { language: "json" }, note },
    schema: {},
  }
}

/** The O2M alias that makes translations editable from the parent record. */
const translationsAlias = {
  field: "translations",
  type: "alias",
  meta: {
    special: ["o2m"],
    interface: "list-o2m",
    options: { template: "{{languages_code}}" },
  },
  schema: null,
}

/**
 * A translations collection: id, parent FK, language FK, then content fields.
 * The parent FK and language FK are declared as M2O fields; the matching
 * relations are created by the setup script.
 */
function translationsCollection(parent, fields) {
  return {
    collection: `${parent}_translations`,
    meta: {
      hidden: true,
      icon: "translate",
      note: `Translations for ${parent}`,
    },
    fields: [
      idField,
      {
        field: `${parent}_id`,
        type: "integer",
        meta: { hidden: true, interface: "select-dropdown-m2o", special: ["m2o"] },
        schema: {},
      },
      {
        field: "languages_code",
        type: "string",
        meta: {
          width: "half",
          interface: "select-dropdown-m2o",
          special: ["m2o"],
          options: { template: "{{name}}" },
          display: "related-values",
          display_options: { template: "{{name}}" },
        },
        schema: {},
      },
      ...fields,
    ],
  }
}

export const collections = [
  {
    collection: "languages",
    meta: {
      icon: "translate",
      note: "Languages published on the site",
      display_template: "{{name}}",
    },
    fields: [
      {
        field: "code",
        type: "string",
        meta: { interface: "input", readonly: true, note: "BCP 47, e.g. en-gb" },
        schema: { is_primary_key: true },
      },
      stringField("name", { note: "Label shown in the language switcher" }),
      {
        field: "direction",
        type: "string",
        meta: {
          interface: "select-dropdown",
          options: {
            choices: [
              { text: "Left to right", value: "ltr" },
              { text: "Right to left", value: "rtl" },
            ],
          },
        },
        schema: { default_value: "ltr" },
      },
      booleanField("default"),
    ],
  },
  {
    collection: "site_settings",
    meta: {
      singleton: true,
      icon: "settings",
      note: "Brand, contact details and global social links",
      display_template: "{{brand_name}}",
    },
    fields: [
      idField,
      stringField("brand_name"),
      stringField("contact_email"),
      stringField("contact_phone"),
      stringField("wechat_qr", { note: "URL or site-relative path" }),
      jsonField(
        "socials",
        "Array of { platform, label, url, international }. International links are hidden on the .cn build."
      ),
      translationsAlias,
    ],
  },
  translationsCollection("site_settings", [
    textField("tagline"),
    textField("description"),
    stringField("copyright"),
    stringField("address"),
    stringField("seo_title"),
    textField("seo_description"),
  ]),

  {
    collection: "home_page",
    meta: {
      singleton: true,
      icon: "home",
      note: "Hero and section headings for the home page",
      display_template: "Home page",
    },
    fields: [idField, translationsAlias],
  },
  translationsCollection("home_page", [
    stringField("hero_name"),
    textField("hero_tagline"),
    jsonField("hero_actions", "Array of { theme, text, link }"),
    stringField("capabilities_title"),
    textField("capabilities_subtitle"),
    stringField("advantages_title"),
    textField("advantages_subtitle"),
    stringField("cases_title"),
    textField("cases_subtitle"),
    stringField("posts_title"),
    textField("posts_subtitle"),
    stringField("seo_title"),
    textField("seo_description"),
  ]),

  {
    collection: "capabilities",
    meta: {
      icon: "category",
      note: "Home page capability cards",
      display_template: "{{translations.languages_code}}",
      sort_field: "sort",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "draft",
    },
    fields: [idField, statusField, sortField, stringField("icon"), translationsAlias],
  },
  translationsCollection("capabilities", [
    stringField("title"),
    textField("description"),
    jsonField("bullets", "Array of strings"),
  ]),

  {
    collection: "advantages",
    meta: {
      icon: "star",
      note: "Home page advantage cards",
      display_template: "{{translations.languages_code}}",
      sort_field: "sort",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "draft",
    },
    fields: [
      idField,
      statusField,
      sortField,
      stringField("icon"),
      integerField("span", { note: "Grid columns out of 12" }),
      translationsAlias,
    ],
  },
  translationsCollection("advantages", [stringField("title"), textField("description")]),

  {
    collection: "services",
    meta: {
      icon: "design_services",
      note: "Service offering pages",
      display_template: "{{slug}}",
      sort_field: "sort",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "draft",
    },
    fields: [
      idField,
      statusField,
      sortField,
      stringField("slug", { note: "URL segment, language-neutral" }),
      stringField("icon"),
      stringField("cover_image", { note: "URL or site-relative path" }),
      booleanField("featured"),
      translationsAlias,
    ],
  },
  translationsCollection("services", [
    stringField("name"),
    textField("tagline"),
    textField("summary"),
    markdownField("body"),
    jsonField("deliverables", "Array of strings"),
    jsonField("highlights", "Array of { title, description }"),
    stringField("seo_title"),
    textField("seo_description"),
  ]),

  {
    collection: "products",
    meta: {
      icon: "inventory_2",
      note: "Own products and tools",
      display_template: "{{slug}}",
      sort_field: "sort",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "draft",
    },
    fields: [
      idField,
      statusField,
      sortField,
      stringField("slug"),
      stringField("icon"),
      stringField("url", { note: "External product URL, optional" }),
      stringField("logo_image"),
      stringField("cover_image"),
      booleanField("featured"),
      translationsAlias,
    ],
  },
  translationsCollection("products", [
    stringField("name"),
    textField("tagline"),
    textField("summary"),
    markdownField("body"),
    jsonField("highlights", "Array of { title, description }"),
    stringField("badge", { note: 'Status pill, e.g. "Coming soon"' }),
    stringField("seo_title"),
    textField("seo_description"),
  ]),

  {
    collection: "case_studies",
    meta: {
      icon: "cases",
      note: "Client case studies",
      display_template: "{{slug}}",
      sort_field: "sort",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "draft",
    },
    fields: [
      idField,
      statusField,
      sortField,
      stringField("slug"),
      stringField("year"),
      stringField("cover_image"),
      stringField("logo_image"),
      stringField("link"),
      booleanField("featured"),
      translationsAlias,
    ],
  },
  translationsCollection("case_studies", [
    stringField("client"),
    stringField("industry"),
    stringField("title"),
    textField("summary"),
    markdownField("challenge"),
    markdownField("approach"),
    markdownField("outcome"),
    textField("testimonial_quote"),
    stringField("testimonial_author"),
    stringField("testimonial_role"),
    jsonField("tags", "Array of strings"),
    stringField("seo_title"),
    textField("seo_description"),
  ]),

  {
    collection: "posts",
    meta: {
      icon: "article",
      note: "Blog posts and changelog entries",
      display_template: "{{slug}}",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "draft",
    },
    fields: [
      idField,
      statusField,
      {
        field: "published_at",
        type: "timestamp",
        meta: { width: "half", interface: "datetime" },
        schema: {},
      },
      stringField("slug"),
      stringField("category", { note: "engineering | opensource | changelog" }),
      jsonField("tags", "Array of strings"),
      stringField("cover_image"),
      stringField("author_name"),
      stringField("author_avatar"),
      booleanField("featured"),
      translationsAlias,
    ],
  },
  translationsCollection("posts", [
    stringField("title"),
    textField("excerpt"),
    markdownField("body"),
    stringField("seo_title"),
    textField("seo_description"),
  ]),

  {
    collection: "pages",
    meta: {
      icon: "description",
      note: "Index, about, contact and legal page copy",
      display_template: "{{slug}}",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "draft",
    },
    fields: [idField, statusField, stringField("slug"), translationsAlias],
  },
  translationsCollection("pages", [
    stringField("title"),
    textField("description"),
    markdownField("body"),
    stringField("seo_title"),
    textField("seo_description"),
  ]),

  {
    collection: "cta_blocks",
    meta: {
      icon: "ads_click",
      note: "Reusable call-to-action bands",
      display_template: "{{key}}",
    },
    fields: [idField, stringField("key"), stringField("qr_image"), translationsAlias],
  },
  translationsCollection("cta_blocks", [
    stringField("title"),
    textField("subtitle"),
    jsonField("actions", "Array of { theme, text, link }"),
    stringField("caption"),
  ]),

  {
    collection: "contact_requests",
    meta: {
      icon: "inbox",
      note: "Contact form submissions. Public create-only; never publicly readable.",
      display_template: "{{name}} — {{email}}",
      archive_field: "status",
      archive_value: "archived",
      unarchive_value: "new",
    },
    fields: [
      idField,
      {
        field: "status",
        type: "string",
        meta: {
          width: "half",
          interface: "select-dropdown",
          options: {
            choices: [
              { text: "New", value: "new" },
              { text: "Read", value: "read" },
              { text: "Archived", value: "archived" },
            ],
          },
          display: "labels",
          display_options: {
            choices: [
              { text: "New", value: "new" },
              { text: "Read", value: "read" },
              { text: "Archived", value: "archived" },
            ],
          },
        },
        schema: { default_value: "new" },
      },
      stringField("name", { width: "half" }),
      stringField("email", { width: "half" }),
      stringField("company"),
      stringField("phone", { note: "Phone or WeChat, optional" }),
      stringField("project_type"),
      textField("message"),
      stringField("locale", { width: "half" }),
      stringField("source", { note: "Origin or page that submitted the form" }),
      integerField("elapsed_ms", {
        note: "Milliseconds between form load and submit, used by anti-spam validation",
      }),
      stringField("website", { note: "Honeypot; must be empty" }),
      {
        field: "date_created",
        type: "timestamp",
        meta: {
          width: "half",
          interface: "datetime",
          readonly: true,
          special: ["date-created"],
        },
        schema: {},
      },
    ],
  },
]

/** Parent collections that expose a `translations` O2M alias. */
export const translatedCollections = [
  "site_settings",
  "home_page",
  "capabilities",
  "advantages",
  "services",
  "products",
  "case_studies",
  "posts",
  "pages",
  "cta_blocks",
]

/** Relations to create after every collection and alias field exists. */
export const relationDefinitions = translatedCollections.flatMap((parent) => [
  {
    collection: `${parent}_translations`,
    field: `${parent}_id`,
    related_collection: parent,
    meta: {
      many_collection: `${parent}_translations`,
      many_field: `${parent}_id`,
      one_collection: parent,
      one_field: "translations",
      one_deselect_action: "delete",
    },
    schema: { on_delete: "CASCADE" },
  },
  {
    collection: `${parent}_translations`,
    field: "languages_code",
    related_collection: "languages",
    meta: {
      many_collection: `${parent}_translations`,
      many_field: "languages_code",
      one_collection: "languages",
      one_field: null,
    },
    schema: { on_delete: "RESTRICT" },
  },
])

/** Collections the public role may read. */
export const publicReadCollections = [
  "languages",
  ...translatedCollections,
  ...translatedCollections.map((parent) => `${parent}_translations`),
]
