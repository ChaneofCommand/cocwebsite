import React, { useState } from "react";
import { MdArrowForwardIos, MdArrowBackIos, MdClose } from "react-icons/md";
import { Imagebox, Image, Forward, Back, Close, Ratio } from "../Case_Study_Template";
import styles from "../Case_Studies/CaseStudyTemplate.module.css";
import useFirebaseUrls from "./useFirebaseUrls";
import useFirebaseFolder from "./useFirebaseFolder";

/**
 * Photo grid with a full-screen lightbox (click a photo to open it).
 * photoFolder: Firebase Storage folder, e.g. "KITH". Shows every image in it.
 * photos: optional list of paths, e.g. ["KITH/KITH2.jpg", "KITH/KITH1.jpg"].
 *   Used instead of photoFolder when a specific order or selection is needed.
 */
const PhotoGallery = ({ photoFolder, photos = [], title = "Case study" }) => {
  const hasPhotoList = photos.length > 0;
  const listedImages = useFirebaseUrls(photos);
  const folderImages = useFirebaseFolder(hasPhotoList ? null : photoFolder);
  const images = hasPhotoList ? listedImages : folderImages;
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);

  const next = () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));
  const prev = () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));

  return (
    <>
      <Imagebox>
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`${title} ${index + 1}`}
            onClick={() => {
              setCurrent(index);
              setOpen(true);
            }}
          />
        ))}
      </Imagebox>

      <div className={open ? styles.lightbox : styles.hidden}>
        <Back onClick={prev}>
          <MdArrowBackIos />
        </Back>
        <Forward onClick={next}>
          <MdArrowForwardIos />
        </Forward>
        <Close onClick={() => setOpen(false)}>
          <MdClose />
        </Close>
        <Ratio>
          {current + 1}/{images.length}
        </Ratio>
        <img
          className={open ? styles.zoomimg : styles.hidden}
          src={images[current]}
          alt={`${title} ${current + 1}`}
        />
      </div>
    </>
  );
};

export default PhotoGallery;
