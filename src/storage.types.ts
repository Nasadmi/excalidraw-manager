export interface Link {
  name: string;
  url: string;
  created_at: Date;
  updated_at: Date;
  description: string;
}

export type ExcalidrawStorage = {
  name: string;
  links: Link[];
  subfolders?: ExcalidrawStorage[];
};
