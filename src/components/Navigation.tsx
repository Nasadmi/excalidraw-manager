import { useFilter } from "../hooks/useFilter";
import { useFolder } from "../hooks/useFolder";

export const Navigation = () => {
  const { selectedFolder } = useFolder();
  const { setSearch, setOrder } = useFilter();

  return (
    <>
      <h1 className="text-2xl text-indigo-700">{selectedFolder}</h1>
      <div>
        <input
          type="text"
          name="search"
          id="search"
          onChange={(e) => setSearch(e.target.value)}
          className="w-75 border rounded-2xl p-2 mr-5"
          placeholder="Search by title..."
        />
        <select
          name="order"
          id="order"
          onChange={(e) => setOrder(e.target.value as "ASC" | "DESC")}
        >
          <option value="DESC">Newer</option>
          <option value="ASC">Older</option>
        </select>
      </div>
    </>
  );
};
