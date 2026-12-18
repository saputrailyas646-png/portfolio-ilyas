import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import "../css/docsviewer.css";

function DocsButton({
  docs,
  label = "Dokumentasi",
  className = "stack-btn",
  title = "Dokumentasi",
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [touchX, setTouchX] = useState(null);

  // bikin daftar alamat gambar: slide-01.webp sampai slide-15.webp
  const slides = Array.from(
    { length: docs.pages },
    (_, i) => `${docs.folder}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  );

  const close = useCallback(() => setOpen(false), []);
  const next = useCallback(
    () => setIndex((i) => Math.min(i + 1, docs.pages - 1)),
    [docs.pages],
  );
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  // keyboard: panah kiri/kanan untuk geser, Esc untuk tutup
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // halaman di belakang tidak ikut scroll
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, next, prev]);

  // muat slide berikutnya lebih awal supaya geser terasa cepat
  useEffect(() => {
    if (open && slides[index + 1]) new Image().src = slides[index + 1];
  }, [open, index, slides]);

  const openViewer = () => {
    setIndex(0);
    setOpen(true);
  };

  // swipe di HP
  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const diff = e.changedTouches[0].clientX - touchX;
    if (diff < -50) next();
    if (diff > 50) prev();
    setTouchX(null);
  };

  return (
    <>
      <button type="button" className={className} onClick={openViewer}>
        {label}
      </button>

      {open &&
        createPortal(
          <div className="docs-overlay" onClick={close}>
            <div
              className={`docs-modal ${docs.portrait ? "docs-portrait" : ""}`}
              onClick={(e) => e.stopPropagation()}
            >
              {" "}
              <div className="docs-top">
                <span className="docs-title">
                  {title} · {index + 1} / {docs.pages}
                </span>
                <div className="docs-actions">
                  {docs.pdf && (
                    <a className="docs-link" href={docs.pdf} download>
                      Unduh PDF
                    </a>
                  )}
                  <button type="button" className="docs-close" onClick={close}>
                    ✕
                  </button>
                </div>
              </div>
              <div
                className="docs-stage"
                onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
                onTouchEnd={onTouchEnd}
              >
                <button
                  type="button"
                  className="docs-nav"
                  onClick={prev}
                  disabled={index === 0}
                  aria-label="Sebelumnya"
                >
                  ←
                </button>
                <img
                  className="docs-img"
                  src={slides[index]}
                  alt={`Slide ${index + 1}`}
                />
                <button
                  type="button"
                  className="docs-nav"
                  onClick={next}
                  disabled={index === docs.pages - 1}
                  aria-label="Berikutnya"
                >
                  →
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export default DocsButton;
