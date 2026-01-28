import { createContext, type Dispatch, type SetStateAction } from "react";
import type { ExcalidrawStorage } from "../storage.types";

type FilterContextProps = {
  linksToFilter: ExcalidrawStorage['links']
  setLinksToFilter: Dispatch<SetStateAction<ExcalidrawStorage['links']>>;
  filtered: ExcalidrawStorage['links'];
  setSearch: Dispatch<SetStateAction<string>>;
  setOrder: Dispatch<SetStateAction<'ASC' | 'DESC'>>
}

export const FilterContext = createContext<FilterContextProps | undefined>(undefined);