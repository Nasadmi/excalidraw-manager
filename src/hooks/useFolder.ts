import { useContext } from "react"
import { FolderContext } from "../context/folder.context"

export const useFolder = () => {
  const ctx = useContext(FolderContext);
  if (!ctx) throw new Error('Not under Folder Provider');
  return ctx;
}