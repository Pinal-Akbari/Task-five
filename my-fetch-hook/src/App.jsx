import { useEffect, useMemo, useState } from "react";
import useFetch from "./hooks/useFetch";
import LoadingPage from "./components/LoadingPage";
import "./index.css";

const MIN_LOADER_MS = 1200; // keep loader visible at least this long

export default function App() {
  const [endpoint] = useState("https://api.escuelajs.co/api/v1/products");
  const url = useMemo(() => endpoint?.trim(), [endpoint]);
  const { data, loading, error } = useFetch(url);

  // Hold the loader for a minimum time so the text is visible
  const [hold, setHold] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setHold(false), MIN_LOADER_MS);
    return () => clearTimeout(id);
  }, []);
  const showLoading = loading || hold;

  if (showLoading) return <LoadingPage text="Loading.." />;

  // Full-screen white error page (exact formatting)
  if (error) {
    return (
      <div className="full white">
        <p className="errorText">Error : Failed to fetch</p>
      </div>
    );
  }

  return (
    <div className="page whiteTheme">
      {Array.isArray(data) && data.length > 0 && (
        <div className="grid">
          {data.slice(0, 24).map((p) => (
            <article key={p.id} className="card light">
              <div className="thumbWrap light">
                <img
                  className="thumb"
                  src={p?.images?.[0] || "https://via.placeholder.com/600x600?text=No+Image"}
                  alt={p.title}
                  loading="lazy"
                />
              </div>
              <div className="meta">
                <h3 className="title darkText" title={p.title}>{p.title}</h3>
                <p className="price blueText">${Number(p.price).toFixed(2)}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {data && !Array.isArray(data) && (
        <pre className="code lightBox">{JSON.stringify(data, null, 2)}</pre>
      )}
    </div>
  );
}
