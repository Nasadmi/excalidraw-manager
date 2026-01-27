import { useStorage } from "../hooks/useStorage";
import { FolderComponent } from './Folder'

export const Sidebar = () => {
  const { storage } = useStorage()
  return (
    <aside className="p-3 border-r-2 h-full">
      <h1 className="text-indigo-900 text-xl font-bold tracking-wider border-b-2">Folders</h1>
      {storage && (
        <ul className="mt-2">
          {storage.map((folder) => (
            <FolderComponent folder={folder} key={folder.name} />
          ))}
        </ul>
      )}
    </aside>
  );
};
