import { Links } from "./components/Links";
import { Sidebar } from "./components/Sidebar";
import { useStorage } from "./hooks/useStorage";
import { FolderProvider } from "./providers/Folder.provider";

function App() {
  return (
    <main className="flex h-full w-full items-center justify-center">
      <div className="grid h-full w-full gap-1 grid-cols-4 grid-rows-9">
        <FolderProvider>
          <div className="col-span-1 row-span-9">
            <Sidebar />
          </div>
          <nav className="col-span-3 row-span-1">
            <h1>Nav</h1>
          </nav>
          <section className="col-span-3 row-span-8">
            <Links />
          </section>
        </FolderProvider>
      </div>
    </main>
  );
}

export default App;
