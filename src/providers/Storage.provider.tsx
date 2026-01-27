import { useEffect, useState, type ReactNode } from "react";
import { StorageContext } from "../context/storage.context";
import type { ExcalidrawStorage } from "../storage.types";

export const StorageProvider = ({ children }: { children: ReactNode }) => {
  const [storage, setStorage] = useState<ExcalidrawStorage[] | null>(null);
  
  useEffect(() => {
    const local = localStorage.getItem("storage");

    if (local) {
      setStorage(JSON.parse(local));
    }
  }, []);

  return (
    <StorageContext.Provider value={{ storage, setStorage }}>
      {children}
    </StorageContext.Provider>
  );
};
