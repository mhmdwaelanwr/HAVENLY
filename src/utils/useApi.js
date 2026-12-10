import { useEffect, useState } from "react";
import { apiRequest } from "./api";

export function useApi(path, token = localStorage.getItem("token")) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    apiRequest(path, { token, signal: controller.signal }).then(
      value => {
        if (!controller.signal.aborted) setResult({ path, token, version, value });
      },
      error => {
        if (!controller.signal.aborted) setResult({ path, token, version, error });
      },
    );
    return () => controller.abort();
  }, [path, token, version]);

  const current = result && result.path === path && result.token === token && result.version === version;
  return {
    value: current ? result.value : undefined,
    error: current ? result.error : undefined,
    loading: Boolean(path) && !current,
    reload: () => setVersion(value => value + 1),
  };
}
