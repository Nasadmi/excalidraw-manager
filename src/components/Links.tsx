import { useEffect, useState } from "react";
import { useFolder } from "../hooks/useFolder";
import { useStorage } from "../hooks/useStorage";
import type { ExcalidrawStorage, Link } from "../storage.types";

const findLinks = (storage: ExcalidrawStorage[], selectedFolder: string): Link[] | undefined => {
  for (const folder of storage) {
    if (folder.name === selectedFolder) {
      return folder.links;
    }
    if (folder.subfolders) {
      const foundInSubfolder = findLinks(folder.subfolders, selectedFolder);
      if (foundInSubfolder) {
        return foundInSubfolder;
      }
    }
  }
  return undefined;
};

export const Links = () => {
  const { selectedFolder } = useFolder();
  const { storage } = useStorage();
  const [links, setLinks] = useState<Link[] | undefined>(undefined);

  useEffect(() => {
    if (!storage || !selectedFolder) return;
    setLinks(findLinks(storage, selectedFolder));
  }, [selectedFolder]);

  return <>{links && <h1>{links[0].name}</h1>}</>;
};
