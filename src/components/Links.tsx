import { useEffect, useRef } from "react";
import { useFolder } from "../hooks/useFolder";
import { useStorage } from "../hooks/useStorage";
import type { ExcalidrawStorage, Link } from "../storage.types";
import {
  ArrowPathIcon,
  CalendarIcon,
  EyeIcon,
  PencilIcon,
  PlusCircleIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import { alerts, toast } from "../lib/alert";
import { existsName } from "../lib/exists";
import { useFilter } from "../hooks/useFilter";

const findLinks = (
  storage: ExcalidrawStorage[],
  selectedFolder: string,
): Link[] | undefined => {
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

const deleteLink = (
  storage: ExcalidrawStorage[],
  linkNameToDelete: string,
): ExcalidrawStorage[] => {
  return storage.map((folder) => {
    const newLinks = folder.links.filter(
      (link) => link.name !== linkNameToDelete,
    );

    const newSubfolders = folder.subfolders
      ? deleteLink(folder.subfolders, linkNameToDelete)
      : undefined;

    return {
      ...folder,
      links: newLinks,
      subfolders: newSubfolders,
    };
  });
};

const updateLink = (
  storage: ExcalidrawStorage[],
  linkName: string,
  updatedData: Partial<Link>,
): ExcalidrawStorage[] => {
  return storage.map((folder) => ({
    ...folder,
    links: folder.links.map((link) =>
      link.name === linkName
        ? { ...link, ...updatedData, updated_at: new Date().toISOString() }
        : link,
    ),
    subfolders: folder.subfolders
      ? updateLink(folder.subfolders, linkName, updatedData)
      : undefined,
  }));
};

const createLink = (
  storage: ExcalidrawStorage[],
  targetFolderName: string,
  newLink: Link,
): ExcalidrawStorage[] => {
  return storage.map((folder) => {
    if (folder.name === targetFolderName) {
      if (existsName(folder.links, newLink.name)) {
        toast.fire({
          title: "This link already exists on this folder",
          icon: 'error'
        });
        return folder;
      }
      return {
        ...folder,
        links: [...folder.links, newLink],
      };
    }

    if (folder.subfolders) {
      return {
        ...folder,
        subfolders: createLink(folder.subfolders, targetFolderName, newLink),
      };
    }
    return folder;
  });
};

export const Links = () => {
  const { selectedFolder } = useFolder();
  const { storage, setStorage, updateLocal } = useStorage();
  const formEditRef = useRef<HTMLFormElement | null>(null);
  const formAddRef = useRef<HTMLFormElement | null>(null);
  const { linksToFilter, setLinksToFilter, filtered } = useFilter()

  useEffect(() => {
    if (!storage || !selectedFolder) return;
    setLinksToFilter(findLinks(storage, selectedFolder) || []);
  }, [selectedFolder, storage]);

  const handleRemove = (name: string) => {
    setStorage((prev) => {
      if (!prev) return prev;
      const newStorage = deleteLink(prev, name);
      updateLocal(newStorage);
      return [...newStorage];
    });
  };

  const editLink = (oldLink: Omit<Link, "created_at" | "updated_at">) => {
    alerts
      .fire({
        title: "Edit link",
        html: (
          <form ref={formEditRef} className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                defaultValue={oldLink.name}
                className="border-2 border-indigo-500 p-2 rounded-xl"
              />
            </div>
            <div className="flex items-center  mt-2 gap-2">
              <label htmlFor="url">Url</label>
              <input
                type="text"
                name="url"
                id="url"
                defaultValue={oldLink.url}
                required
                className="border-2 border-indigo-500 p-2 rounded-xl w-[90%]"
              />
            </div>
            <div className="flex flex-col mt-2 gap-2">
              <label htmlFor="description">Description</label>
              <textarea
                name="description"
                id="description"
                required
                defaultValue={oldLink.description}
                className="border-2 border-indigo-500 p-2 rounded-xl resize-none"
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
        const description = formData.get("description");
        const url = formData.get("url");
        if (!name || typeof description !== 'string' || !url || !storage || name === "") return;
        const newLink: Partial<Link> = {
          name: name as string,
          description: description as string,
          url: url as string,
        };
        setStorage(() => {
          const newStorage = updateLink(storage, oldLink.name, newLink);
          updateLocal(newStorage);
          return newStorage;
        });
      });
  };

  const addLink = () => {
    alerts
      .fire({
        title: "Add new link",
        html: (
          <form ref={formAddRef} className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="border-2 border-indigo-500 p-2 rounded-xl"
              />
            </div>
            <div className="flex items-center  mt-2 gap-2">
              <label htmlFor="url">Url</label>
              <input
                type="text"
                name="url"
                id="url"
                required
                className="border-2 border-indigo-500 p-2 rounded-xl w-[90%]"
              />
            </div>
            <div className="flex flex-col mt-2 gap-2">
              <label htmlFor="description">Description</label>
              <textarea
                name="description"
                id="description"
                required
                className="border-2 border-indigo-500 p-2 rounded-xl resize-none"
              />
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
        const description = formData.get("description");
        const url = formData.get("url");
        if (!name || typeof description !== 'string' || !url || !selectedFolder || !storage || name === "") return;
        const newLink: Link = {
          name: name as string,
          description: description as string,
          url: url as string,
          updated_at: new Date().toISOString(),
          created_at: new Date().toISOString()
        };
        setStorage(() => {
          const newStorage = createLink(storage, selectedFolder, newLink);
          updateLocal(newStorage);
          return newStorage;
        });
      });
  };

  return (
    <>
      { selectedFolder ? (
        <>
          {linksToFilter.length > 0 && (
        <>
          {filtered.map((link, i) => (
            <article
              key={i}
              className="bg-indigo-200 p-2 rounded-xl flex flex-col justify-center items-center"
            >
              <h1 className="text-center text-2xl text-blue-900">
                {link.name}
              </h1>
              <p className="my-2 text-center">{link.description}</p>
              <ul className="flex justify-between w-5/6 mt-2 text-blue-800">
                <li className="flex gap-1">
                  <CalendarIcon className="size-5" />
                  <span>{link.created_at.split("T")[0]}</span>
                </li>
                <li className="flex gap-1">
                  <ArrowPathIcon className="size-5" />
                  <span>{link.updated_at.split("T")[0]}</span>
                </li>
              </ul>
              <ul
                className="flex mt-3 gap-9 [&>li>button]:cursor-pointer"
              >
                <li>
                  <button className="p-1.5 rounded-full bg-cyan-500" onClick={() => editLink(link)}>
                    <PencilIcon className="size-5 text-white" />
                  </button>
                </li>
                <li>
                  <button
                    className="p-1.5 rounded-full bg-red-500"
                    onClick={() => handleRemove(link.name)}
                  >
                    <TrashIcon className="size-5 text-white" />
                  </button>
                </li>
                <li>
                  <a
                    href={link.url + "&readOnly=true"}
                    target="_blank"
                    className="p-1.5 rounded-full bg-indigo-500 flex"
                  >
                    <EyeIcon className="size-5 text-white" />
                  </a>
                </li>
              </ul>
            </article>
          ))}
        </>
      )}{" "}
      <article>
        <button className="flex flex-col justify-center items-center border-2 w-full h-full rounded-2xl border-dashed bg-indigo-200 cursor-pointer" onClick={() => addLink()}>
          <span className="text-indigo-900 text-lg">
            Add new Excalidraw link
          </span>
          <PlusCircleIcon className="size-24 text-indigo-900" />
        </button>
      </article>
        </>
      ) : (
        <h1>Create or select a folder</h1>
      ) }
    </>
  );
};
