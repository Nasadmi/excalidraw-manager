import { ChevronDownIcon } from "@heroicons/react/24/solid";
import type { ExcalidrawStorage } from "../storage.types";
import { useState } from "react";

export const FolderComponent = ({ folder }: { folder: ExcalidrawStorage }) => {
  const [opened, setOpened] = useState<string[]>([]);

  const handleOpen = (newOpened: string) => {
    setOpened((prev) =>
      prev.includes(newOpened)
        ? prev.filter((name) => name !== newOpened)
        : [newOpened, ...prev],
    );
  };

  return (
    <>
      <li key={folder.name}>
        {folder.subfolders && (
          <>
            <button onClick={() => handleOpen(folder.name)}>
              <ChevronDownIcon className="size-5"/>
            </button>
          </>
        )}
        <span>{folder.name}</span>
        {opened.includes(folder.name) && folder.subfolders && (
          <>
            {folder.subfolders.map((sub) => (
              <ul>
                <FolderComponent folder={sub} />
              </ul>
            ))}
          </>
        )}
      </li>
    </>
  );
};
