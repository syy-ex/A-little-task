export type SocialLink = {
  label: string;
  href: string;
};

export type About = {
  intro: string;
  tags: string[];
};

export type Skill = {
  name: string;
  level: number;
  note?: string;
};

export type Experience = {
  title: string;
  org: string;
  time: string;
  highlights: string[];
};

export type Project = {
  name: string;
  desc: string;
  tech: string[];
  href?: string;
  repo?: string;
  cover?: string;
};

export type Profile = {
  name: string;
  tagline: string;
  location: string;
  email: string;
  socials: SocialLink[];
  about: About;
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
};
