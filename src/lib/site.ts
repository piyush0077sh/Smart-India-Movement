const trimUrl = (value: string | undefined) => value?.trim() || undefined;

const defaultSiteUrl = "https://smart-india-movement.vercel.app";
const resolvedSiteUrl = (trimUrl(import.meta.env.VITE_SITE_URL) ?? defaultSiteUrl).replace(
  /\/$/,
  "",
);

export const site = {
  name: "Smart India Movement",
  shortName: "SIM",
  tagline: "Civic initiatives for an informed India.",
  description:
    "SIM is an umbrella of independent civic-tech initiatives focused on awareness, governance, education, and informed citizenship in India.",
  ogDescription:
    "An umbrella of civic-tech initiatives building tools for awareness, governance, and informed citizenship in India.",
  url: resolvedSiteUrl,
  ogImage: `${resolvedSiteUrl}/og-image.png`,
  author: "Piyush Singh",
  email: "singhpiyush0077@gmail.com",
  githubUrl: "https://github.com/piyush0077sh",
} as const;

export const siteMeta = {
  title: `${site.name} — ${site.tagline}`,
  ogTitle: `${site.name} (${site.shortName})`,
  ogImageAlt: `${site.name} — Independent civic-tech umbrella`,
} as const;

export type ProjectKey =
  | "leaders"
  | "constitution"
  | "rights"
  | "budget"
  | "policies"
  | "classroom";

export type Project = {
  id: string;
  key: ProjectKey;
  shortLabel: string;
  name: string;
  description: string;
  status: "soon";
};

export const projects: Project[] = [
  {
    id: "project-leaders",
    key: "leaders",
    shortLabel: "Leaders",
    name: "Know Your Leaders",
    description:
      "A planned searchable database of elected representatives, their work, and public records.",
    status: "soon",
  },
  {
    id: "project-constitution",
    key: "constitution",
    shortLabel: "Constitution",
    name: "Know Your Constitution",
    description:
      "A planned plain-language guide to the Constitution of India — articles, schedules, and amendments.",
    status: "soon",
  },
  {
    id: "project-rights",
    key: "rights",
    shortLabel: "Rights",
    name: "Know Your Rights",
    description:
      "A planned practical guide to fundamental rights and the legal protections available to every citizen.",
    status: "soon",
  },
  {
    id: "project-budget",
    key: "budget",
    shortLabel: "Budget",
    name: "Know Your Budget",
    description:
      "A planned guide to where public money comes from and where it goes — Union and State budgets, visualised.",
    status: "soon",
  },
  {
    id: "project-policies",
    key: "policies",
    shortLabel: "Policies",
    name: "Know Your Policies",
    description:
      "Planned plain-language briefings on flagship policies, schemes, and the ministries that run them.",
    status: "soon",
  },
  {
    id: "project-classroom",
    key: "classroom",
    shortLabel: "Classroom",
    name: "Civic Classroom",
    description:
      "Planned short, structured lessons on how India is governed — for students, teachers, and curious citizens.",
    status: "soon",
  },
];
