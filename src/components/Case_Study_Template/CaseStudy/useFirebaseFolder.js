import { useEffect, useState } from "react";
import { ref, listAll, getDownloadURL } from "firebase/storage";
import { storage } from "../../Firebase/firebase";

const IMAGE_FILE = /\.(jpe?g|png|webp|gif|avif|svg)$/i;

/**
 * Returns download URLs for every image in a Firebase Storage folder
 * (e.g. "KITH"), sorted by filename with numbers in order (KITH2 before
 * KITH10). A file that fails to load is logged and skipped.
 */
const useFirebaseFolder = (folder) => {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    if (!folder) return undefined;
    let cancelled = false;

    listAll(ref(storage, folder))
      .then(({ items }) => {
        const images = items
          .filter((item) => IMAGE_FILE.test(item.name))
          .sort((a, b) =>
            a.name.localeCompare(b.name, undefined, { numeric: true })
          );
        return Promise.all(
          images.map((item) =>
            getDownloadURL(item).catch((error) => {
              console.error(`Could not load "${item.fullPath}" from Firebase:`, error);
              return null;
            })
          )
        );
      })
      .then((results) => {
        if (!cancelled) setUrls(results.filter(Boolean));
      })
      .catch((error) => {
        console.error(`Could not list folder "${folder}" in Firebase:`, error);
      });

    return () => {
      cancelled = true;
    };
  }, [folder]);

  return urls;
};

export default useFirebaseFolder;
