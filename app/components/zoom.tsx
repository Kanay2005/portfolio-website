"use client";

import { useRef } from "react";

import AssetImage from "./asset-image";

/**
 * Covers the picture it sits on with a button that opens it in a bigger view.
 * The parent needs to be positioned. Escape, the close button and a click
 * outside the picture all close it, and focus goes back to the button.
 */
export default function Zoom({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Enlarge the figure"
        onClick={() => dialog.current?.showModal()}
        className="zoom-button"
      >
        <span className="zoom-hint">Enlarge</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Enlarged figure"
        className="zoom"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="zoom-scroll" tabIndex={0} role="group" aria-label="Figure">
          <AssetImage src={src} alt={alt} width={width} height={height} className="zoom-image" />
        </div>
        <button type="button" onClick={() => dialog.current?.close()} className="zoom-hint zoom-close">
          Close
        </button>
      </dialog>
    </>
  );
}
