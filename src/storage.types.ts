export interface Link {
  name: string;
  url: string;
  created_at: string;
  updated_at: string;
  description: string;
}

export type ExcalidrawStorage = {
  name: string;
  links: Link[];
  subfolders?: ExcalidrawStorage[];
};
