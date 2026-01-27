import { useEffect, useState } from "react";
import type { ExcalidrawStorage } from "./storage.types";
import { Sidebar } from "./components/Sidebar";

function App() {
  const [storage, setStorage] = useState<ExcalidrawStorage[] | null>(null);

  useEffect(() => {
    const local = window.localStorage.getItem("storage");

    if (local) {
      setStorage(JSON.parse(local));
    }
  }, []);

  return (
    <main>
      <Sidebar folders={storage} />
    </main>
  );
}

export default App;
