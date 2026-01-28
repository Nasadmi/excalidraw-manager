import {
  PencilIcon,
  PlusCircleIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import { useStorage } from "../hooks/useStorage";
import { FolderComponent } from "./Folder";
import { alerts, toast } from "../lib/alert";
import { useRef } from "react";
import type { ExcalidrawStorage } from "../storage.types";
import { existsName } from "../lib/exists";

const addFolder = (
  storage: ExcalidrawStorage[],
  parentFolderName: string | null, // null si es en la raíz
  newFolderName: string,
): ExcalidrawStorage[] => {
  const newFolder: ExcalidrawStorage = {
    name: newFolderName,
    links: [],
    subfolders: [],
  };

  if (!parentFolderName) {
    if (existsName(storage, newFolderName)) {
      toast.fire("This folder already exist");
      return storage;
    }
    return [...storage, newFolder];
  }

  return storage.map((folder) => {
    if (folder.name === parentFolderName) {
      if (existsName(storage, newFolderName)) {
        toast.fire({
          title: "This folder already exist",
          icon: 'info'
        });
        return folder;
      }
      return {
        ...folder,
        subfolders: [...(folder.subfolders || []), newFolder],
      };
    }
    if (folder.subfolders) {
      return {
        ...folder,
        subfolders: addFolder(
          folder.subfolders,
          parentFolderName,
          newFolderName,
        ),
      };
    }
    return folder;
  });
};

const deleteFolder = (
  storage: ExcalidrawStorage[],
  folderNameToDelete: string,
): ExcalidrawStorage[] => {
  return storage
    .filter((folder) => folder.name !== folderNameToDelete)
    .map((folder) => ({
      ...folder,
      subfolders: folder.subfolders
        ? deleteFolder(folder.subfolders, folderNameToDelete)
        : undefined,
    }));
};

const renameFolder = (
  storage: ExcalidrawStorage[],
  oldName: string,
  newName: string,
): ExcalidrawStorage[] => {
  return storage.map((folder) => {
    if (folder.name === oldName) {
      return {
        ...folder,
        name: newName,
      };
    }

    if (folder.subfolders) {
      const existChilds = folder.subfolders.some(f => f.name === newName);
      if (existChilds) return folder;
      return {
        ...folder,
        subfolders: renameFolder(folder.subfolders, oldName, newName),
      };
    }

    return folder;
  });
};

export const Sidebar = () => {
  const { storage, setStorage, updateLocal } = useStorage();

  const formAddRef = useRef<HTMLFormElement | null>(null);
  const formEditRef = useRef<HTMLFormElement | null>(null);

  const createFolder = () => {
    alerts
      .fire({
        title: <h1>Add new folder</h1>,
        html: (
          <form ref={formAddRef} className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="name">Folder name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="border-2 border-indigo-500 p-2 rounded-xl"
              />
            </div>
            <div className="flex mt-2 gap-2">
              <label htmlFor="directory">Select directory</label>
              <select
                name="directory"
                id="directory"
                className="text-black"
                defaultValue={"/"}
              >
                {storage &&
                  storage.map((folder) => (
                    <option
                      value={folder.name}
                      className="text-black"
                      key={folder.name}
                    >
                      {folder.name}
                    </option>
                  ))}
                <option value="/">Root</option>
              </select>
            </div>
          </form>
        ),
        showCancelButton: true,
      })
      .then((result) => {
        if (!result.isConfirmed) return;
        if (!formAddRef.current) return;
        const formData = new FormData(formAddRef.current);
        const name = formData.get("name");
        const directory = formData.get("directory");
        if (!name || !directory || !storage || name === "") return;
        setStorage(() => {
          const newStorage = addFolder(
            storage,
            directory === "/" ? null : (directory as string),
            name as string,
          );
          updateLocal(newStorage);
          return newStorage;
        });
      });
  };

  const removeFolder = async () => {
    const { value: name } = await alerts.fire({
      title: "Folder name to delete",
      input: "text",
      showCancelButton: true,
    });

    if (!storage) return;

    if (name) {
      setStorage(() => {
        const newStorage = deleteFolder(storage, name);
        updateLocal(newStorage);
        return newStorage;
      });
    }
  };

  const editFolder = () => {
    alerts
      .fire({
        title: <h1>Edit folder</h1>,
        html: (
          <form ref={formEditRef} className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="name">New folder name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="border-2 border-indigo-500 p-2 rounded-xl"
              />
            </div>
            <div className="flex mt-2 gap-2">
              <label htmlFor="oldname">Select old folder</label>
              <input
                type="text"
                name="oldname"
                id="oldname"
                required
                className="border-2 border-indigo-500 p-2 rounded-xl"
              />
            </div>
          </form>
        ),
        showCancelButton: true,
      })
      .then((result) => {
        if (!result.isConfirmed) return;
        if (!formEditRef.current) return;
        const formData = new FormData(formEditRef.current);
        const name = formData.get("name");
        const oldname = formData.get("oldname");
        console.log(oldname);
        if (!name || !oldname || !storage || name === "") return;
        setStorage(() => {
          const newStorage = renameFolder(
            storage,
            oldname as string,
            name as string,
          );
          updateLocal(newStorage);
          return newStorage;
        });
      });
  };

  return (
    <aside className="flex flex-col p-3 border-r-2 h-full">
      <h1 className="text-indigo-900 text-xl font-bold tracking-wider border-b-2">
        Folders
      </h1>
      {storage && (
        <ul className="mt-2 flex flex-col gap-3">
          {storage.map((folder) => (
            <FolderComponent folder={folder} key={folder.name} />
          ))}
        </ul>
      )}
      <button
        className="flex items-center gap-1 cursor-pointer mt-4"
        onClick={createFolder}
      >
        <PlusCircleIcon className="size-6 bg-blue-600 text-white rounded-2xl p-1" />
        <span className="mt-1">Add new folder</span>
      </button>
      <button
        className="flex items-center gap-1 cursor-pointer mt-4"
        onClick={async () => await removeFolder()}
      >
        <TrashIcon className="size-6 bg-red-600 text-white rounded-2xl p-1" />
        <span className="mt-1">Delete folder</span>
      </button>
      <button
        className="flex items-center gap-1 cursor-pointer mt-4"
        onClick={() => editFolder()}
      >
        <PencilIcon className="size-6 bg-cyan-600 text-white rounded-2xl p-1" />
        <span className="mt-1">Edit folder</span>
      </button>
    </aside>
  );
};
