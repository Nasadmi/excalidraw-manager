import { Links } from "./components/Links";
import { Navigation } from "./components/Navigation";
import { Sidebar } from "./components/Sidebar";
import { FilterProvider } from "./providers/Filter.provider";
import { FolderProvider } from "./providers/Folder.provider";

function App() {
  return (
    <main className="flex h-full w-full items-center justify-center">
      <div className="grid h-full w-full gap-1 grid-cols-4 grid-rows-9">
        <FolderProvider>
          <div className="col-span-1 row-span-9">
            <Sidebar />
          </div>
          <FilterProvider>
            <nav className="col-span-3 row-span-1 flex items-center justify-between">
              <Navigation />
            </nav>
            <section className="col-span-3 row-span-8 gap-2 grid grid-cols-3 grid-rows-3">
              <Links />
            </section>
          </FilterProvider>
        </FolderProvider>
      </div>
    </main>
  );
}

export default App;
