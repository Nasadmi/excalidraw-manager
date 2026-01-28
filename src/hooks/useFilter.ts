import { useContext } from "react"
import { FilterContext } from "../context/filter.context"

export const useFilter = () => {
  const ctx = useContext(FilterContext)
  if (!ctx) throw new Error('Not under filter context');
  return ctx;
}