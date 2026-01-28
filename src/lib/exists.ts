import type { ExcalidrawStorage, Link } from "../storage.types";

export const existsName = (items: Array<ExcalidrawStorage | Link>, name: string) => {
  return items.some(item => item.name.toLowerCase() === name.toLowerCase());
}