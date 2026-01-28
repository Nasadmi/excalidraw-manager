import { useMemo, useState, type ReactNode } from "react";
import { FilterContext } from "../context/filter.context";
import type { ExcalidrawStorage } from "../storage.types";

export const FilterProvider = ({ children }: { children: ReactNode }) => {
  const [linksToFilter, setLinksToFilter] = useState<ExcalidrawStorage['links']>([])
  const [order, setOrder] = useState<'ASC' | 'DESC'>('DESC')
  const [search, setSearch] = useState<string>('')
  const [filtered, setFiltered] = useState<ExcalidrawStorage['links']>(linksToFilter)

  useMemo(() => {
    console.log(order, search)
    const newFiltered = linksToFilter.filter((link) => search !== '' ? link.name.toLowerCase().includes(search.toLowerCase()) : link.name);
    setFiltered(newFiltered.sort((a, b) => {
      const dateA = new Date(a.updated_at).getTime()
      const dateB = new Date(b.updated_at).getTime()
      return order === 'DESC' ? dateB - dateA : dateA - dateB;
    }))
  }, [linksToFilter, order, search])

  return (
    <FilterContext.Provider value={{ linksToFilter, setLinksToFilter, setOrder, setSearch, filtered }}>
      {children}
    </FilterContext.Provider>
  )
}