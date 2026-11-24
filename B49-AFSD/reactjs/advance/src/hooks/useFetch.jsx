import { use } from "react";

const cache = new Map();

export default function useFetch(url) {
  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url).then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      }),
    );
  }
  return use(cache.get(url));
}
