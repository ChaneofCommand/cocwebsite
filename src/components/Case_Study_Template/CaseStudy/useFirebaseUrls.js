import { useEffect, useState } from "react";
import { ref, getDownloadURL } from "firebase/storage";
import { storage } from "../../Firebase/firebase";

/**
 * Turns Firebase Storage paths (e.g. "KITH/KITH1.jpg") into download URLs.
 * Returns URLs in the same order as `paths`. A file that fails to load is
 * logged and skipped instead of breaking the rest.
 */
const useFirebaseUrls = (paths = []) => {
  const [urls, setUrls] = useState([]);
  // Join into a string so a new-but-identical array doesn't refetch.
  const key = paths.join("|");

  useEffect(() => {
    const list = key ? key.split("|") : [];
    let cancelled = false;

    Promise.all(
      list.map((path) =>
        getDownloadURL(ref(storage, path)).catch((error) => {
          console.error(`Could not load "${path}" from Firebase:`, error);
          return null;
        })
      )
    ).then((results) => {
      if (!cancelled) setUrls(results.filter(Boolean));
    });

    return () => {
      cancelled = true;
    };
  }, [key]);

  return urls;
};

export default useFirebaseUrls;
