import { useState, type ReactNode } from "react";
import { FolderContext } from "../context/folder.context";

export const FolderProvider = ({ children }: { children: ReactNode }) => {
  const [selectedFolder, selectFolder] = useState<string | undefined>(undefined)
  
  return (
    <FolderContext.Provider value={{ selectedFolder, selectFolder }}>
      {children}
    </FolderContext.Provider>
  )
} 