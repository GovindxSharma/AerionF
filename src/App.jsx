import { useEffect } from "react";
import './App.css';
import Homepage from './pages/Homepage';

function App() {
  useEffect(() => {
    const backendUrl = import.meta.env.VITE_API_BASE_URL;
    if (!backendUrl) return;

    const controller = new AbortController();

    // Wake up backend on app load (mitigates Render/cloud cold-start latency)
    const wakeServer = async () => {
      try {
        const res = await fetch(backendUrl, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        console.log("✅ Backend wake-up response:", text);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("❌ Failed to wake backend:", err);
        }
      }
    };

    wakeServer();
    return () => controller.abort();
  }, []);

  return (
    <>
      <Homepage />
    </>
  );
}

export default App;
