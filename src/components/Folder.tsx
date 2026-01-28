import { FolderOpenIcon, FolderIcon } from "@heroicons/react/24/solid";
import type { ExcalidrawStorage } from "../storage.types";
import { useState } from "react";
import { useFolder } from "../hooks/useFolder";

export const FolderComponent = ({ folder }: { folder: ExcalidrawStorage }) => {
  const { selectFolder } = useFolder() 
  const [opened, setOpened] = useState<string[]>([]);

  const handleOpen = (newOpened: string) => {
    setOpened((prev) =>
      prev.includes(newOpened)
        ? prev.filter((name) => name !== newOpened)
        : [newOpened, ...prev],
    );
  };

  const handleSelect = (name: string) => {
    selectFolder(name);
  }

  return (
    <>
      <li key={folder.name} className="cursor-pointer" onClick={(e) => {
        e.stopPropagation()
        handleSelect(folder.name)
        if (folder.subfolders) handleOpen(folder.name);
      }}>
        <div className="flex gap-1 items-center">
          {(folder.subfolders && (
            <>
              <button
                className="flex flex-col justify-center items-center bg-indigo-600 rounded-xl p-1"
              >
                {opened.includes(folder.name) ? (
                  <FolderOpenIcon className="size-5 text-white stroke-2" />
                ) : (
                  <FolderIcon className="size-5 text-white stroke-2" />
                )}
              </button>
            </>
          )) || <FolderIcon className="size-5 text-indigo-800" />}
          <span className="mt-1">{folder.name}</span>
        </div>
        {opened.includes(folder.name) && folder.subfolders && folder.subfolders.length > 0 && (
          <ul className="ml-7 mt-2">
            {folder.subfolders.map((sub) => (
              <FolderComponent folder={sub} key={sub.name} />
            ))}
          </ul>
        )}
      </li>
    </>
  );
};
