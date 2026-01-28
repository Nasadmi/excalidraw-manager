import { createContext, type Dispatch, type SetStateAction } from "react";
import type { ExcalidrawStorage } from "../storage.types";

type StorageContextProps = {
  storage: ExcalidrawStorage[] | null;
  setStorage: Dispatch<SetStateAction<ExcalidrawStorage[] | null>>
  updateLocal: (newStorage: ExcalidrawStorage[]) => void
}

export const StorageContext = createContext<StorageContextProps | undefined>(undefined)