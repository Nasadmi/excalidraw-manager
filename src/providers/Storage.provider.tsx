import { useEffect, useState, type ReactNode } from "react";
import { StorageContext } from "../context/storage.context";
import type { ExcalidrawStorage } from "../storage.types";

export const StorageProvider = ({ children }: { children: ReactNode }) => {
  const [storage, setStorage] = useState<ExcalidrawStorage[]>([]);
  
  useEffect(() => {
    const local = localStorage.getItem("storage");
    if (local) {
      setStorage(JSON.parse(local));
    } else {
      localStorage.setItem('storage', '[]')
    }
  }, []);

  const updateLocal = (newStorage: ExcalidrawStorage[]) => localStorage.setItem('storage', JSON.stringify(newStorage))

  return (
    <StorageContext.Provider value={{ storage, setStorage, updateLocal }}>
      {children}
    </StorageContext.Provider>
  );
};
