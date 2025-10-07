export interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link?: string;
}

export interface OtherProject {
  title: string;
  tech: string[];
}

export interface AboutQuestion {
  q: string;
  a: string;
}

export interface ThemeProps {
  isDarkMode: boolean;
}