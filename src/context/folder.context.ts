import { createContext, type Dispatch, type SetStateAction } from "react";

export interface FolderContextProps {
  selectedFolder: string | undefined;
  selectFolder: Dispatch<SetStateAction<string | undefined>>
}

export const FolderContext = createContext<FolderContextProps | undefined>(undefined);