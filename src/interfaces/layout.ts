export interface Link {
  text: string;
  path: string;
  index: number | null;
}

export interface LinkItemProps {
  link: Link;
}
