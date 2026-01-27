import { useContext } from "react";
import { StorageContext } from "../context/storage.context";

export const useStorage = () => {
  const ctx = useContext(StorageContext);
  if (!ctx) throw new Error('Not under StorageProvider');
  return ctx;
}