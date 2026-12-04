import { useEffect, useRef } from "react";
import PixelIcon from "./PixelIcon";

// A retro, draggable window. On small screens it becomes a full-screen sheet.
function Window({ win, mobile, onFocus, onClose, onMinimize, onToggleMax, onMove, children }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const max = mobile || win.maximized;

  useEffect(() => {
    if (win.focused && ref.current && !ref.current.contains(document.activeElement)) {
      ref.current.focus({ preventScroll: true });
    }
  }, [win.focused]);

  const onPointerDown = (e) => {
    onFocus();
    if (max || e.button !== 0 || e.target.closest("button")) return;
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const x = Math.min(Math.max(e.clientX - drag.current.dx, -win.w + 120), window.innerWidth - 120);
    const y = Math.min(Math.max(e.clientY - drag.current.dy, 0), window.innerHeight - 90);
    onMove(x, y);
  };
  const endDrag = () => {
    drag.current = null;
  };

  const style = max
    ? { zIndex: win.z }
    : { zIndex: win.z, left: win.x, top: win.y, width: win.w, height: win.h };

  return (
    <section
      ref={ref}
      className={`win${win.focused ? " is-focused" : ""}${max ? " is-max" : ""}${
        win.closing ? " is-closing" : ""
      }${win.minimized ? " is-min" : ""}`}
      style={style}
      role="dialog"
      aria-label={win.title}
      aria-modal="false"
      tabIndex={-1}
      onPointerDown={onFocus}
    >
      <header
        className="win__bar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => !mobile && onToggleMax()}
      >
        <span className="win__title">
          <PixelIcon name={win.icon} size={18} />
          {win.title}
        </span>
        <span className="win__btns">
          {!mobile && (
            <>
              <button type="button" onClick={onMinimize} aria-label={`Minimise ${win.title}`}>
                _
              </button>
              <button type="button" onClick={onToggleMax} aria-label={win.maximized ? "Restore size" : "Maximise"}>
                {win.maximized ? "❐" : "□"}
              </button>
            </>
          )}
          <button type="button" className="win__close" onClick={onClose} aria-label={`Close ${win.title}`}>
            ×
          </button>
        </span>
      </header>
      <div className="win__body">{children}</div>
    </section>
  );
}

export default Window;
