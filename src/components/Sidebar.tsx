import type { ExcalidrawStorage } from "../storage.types";
import { FolderComponent } from './Folder'

export const Sidebar = ({ folders }: { folders: ExcalidrawStorage[] | null }) => {
  return (
    <aside>
      {folders && (
        <ul>
          {folders.map((folder) => (
            <FolderComponent folder={folder} key={folder.name} />
          ))}
        </ul>
      )}
    </aside>
  );
};
