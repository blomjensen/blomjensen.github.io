import { Maximize2, Minimize2, Minus, Plus, RotateCcw, RotateCw, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { content } from '../content';
import type { Language } from '../contexts/LanguageContext';
import type { PointCloudView } from '../lib/pointCloudView';

type LabPointCloudProps = {
  src: string;
  title: string;
  copy: (typeof content)[Language]['lab']['viewer'];
  /** Shown on the open button, so nobody starts a large download unaware. */
  size: string;
  /** Replaces the image caption while the points are shown. */
  openCaption: string;
  /** The data licence requires this, so it shows with the still image too. */
  credit: { label: string; url: string; license: string; licenseUrl: string };
  /** The still image. It stays in place until the first frame is ready. */
  children: ReactNode;
  caption: string;
  isPageActive: boolean;
};

type ViewerState = 'closed' | 'loading' | 'ready' | 'failed';

const TURN = Math.PI / 12;
const ZOOM = 1.25;

export function LabPointCloud({
  src,
  title,
  copy,
  size,
  openCaption,
  credit,
  children,
  caption,
  isPageActive,
}: LabPointCloudProps) {
  const [state, setState] = useState<ViewerState>('closed');
  const [isExpanded, setIsExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<PointCloudView | null>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = state === 'loading' || state === 'ready';

  useEffect(() => {
    const host = hostRef.current;
    if (!isOpen || !host) return;

    const abort = new AbortController();
    const fail = () => {
      if (!abort.signal.aborted) setState('failed');
    };

    // three.js and the point file are requested only after the visitor asks.
    import('../lib/pointCloudView')
      .then(({ mountPointCloud }) => {
        abort.signal.throwIfAborted();
        return mountPointCloud(host, { src, signal: abort.signal, onLost: fail });
      })
      .then((view) => {
        if (abort.signal.aborted) {
          view.dispose();
          return;
        }
        viewRef.current = view;
        setState('ready');
      })
      .catch(fail);

    return () => {
      abort.abort();
      viewRef.current?.dispose();
      viewRef.current = null;
    };
  }, [isOpen, src]);

  // The same dialog sits over the still image or, as a modal, fills the window.
  // It never moves in the document, so the terrain keeps its place and angle.
  useEffect(() => {
    if (!isOpen) {
      setIsExpanded(false);
      return;
    }
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focused = document.activeElement;
    if (dialog.open) dialog.close();
    if (isExpanded) dialog.showModal();
    else dialog.show();
    if (focused instanceof HTMLElement && dialog.contains(focused)) focused.focus({ preventScroll: true });
    viewRef.current?.setExpanded(isExpanded);
  }, [isOpen, isExpanded]);

  useEffect(() => {
    if (!isPageActive) setState('closed');
  }, [isPageActive]);

  // The open and close buttons replace each other, so carry keyboard focus over.
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (wasOpenRef.current === isOpen) return;
    wasOpenRef.current = isOpen;
    if (!isPageActive) return;
    (isOpen ? closeButtonRef : openButtonRef).current?.focus({ preventScroll: true });
  }, [isOpen, isPageActive]);

  const creditLine = (
    <span className="lab-viewer-credit">
      <a href={credit.url} target="_blank" rel="noreferrer">{credit.label}</a>
      {' · '}
      <a href={credit.licenseUrl} target="_blank" rel="noreferrer license">{credit.license}</a>
    </span>
  );

  return (
    <>
      <div className={`lab-viewer is-${state}`}>
        {children}
        {isOpen ? (
          <dialog
            ref={dialogRef}
            className={`lab-viewer-live${isExpanded ? ' is-expanded' : ''}`}
            aria-label={title}
            onCancel={(event) => {
              event.preventDefault();
              setIsExpanded(false);
            }}
            onClose={(event) => {
              // Some browsers close on a second Escape without asking first.
              if (!event.currentTarget.open) setIsExpanded(false);
            }}
          >
            <div
              ref={hostRef}
              className="lab-viewer-stage"
              role="img"
              aria-label={`${title}. ${openCaption}`}
            />
            {isExpanded && (
              <div className="lab-viewer-note">
                <p>{openCaption}</p>
                <p>{creditLine}</p>
                <p>{copy.expandedHint}</p>
              </div>
            )}
            <div className="lab-viewer-corner">
              {state === 'ready' && (
                <button
                  type="button"
                  className="lab-viewer-button"
                  aria-label={isExpanded ? copy.shrink : copy.expand}
                  title={isExpanded ? copy.shrink : copy.expand}
                  onClick={() => setIsExpanded((current) => !current)}
                >
                  {isExpanded ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}
                </button>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                className="lab-viewer-button"
                aria-label={copy.close}
                title={copy.close}
                onClick={() => setState('closed')}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            {state === 'ready' && (
              <div className="lab-viewer-controls" role="group" aria-label={copy.controls}>
                <button type="button" className="lab-viewer-button" aria-label={copy.turnLeft} title={copy.turnLeft} onClick={() => viewRef.current?.rotate(-TURN)}>
                  <RotateCcw aria-hidden="true" />
                </button>
                <button type="button" className="lab-viewer-button" aria-label={copy.turnRight} title={copy.turnRight} onClick={() => viewRef.current?.rotate(TURN)}>
                  <RotateCw aria-hidden="true" />
                </button>
                <button type="button" className="lab-viewer-button" aria-label={copy.zoomOut} title={copy.zoomOut} onClick={() => viewRef.current?.zoom(1 / ZOOM)}>
                  <Minus aria-hidden="true" />
                </button>
                <button type="button" className="lab-viewer-button" aria-label={copy.zoomIn} title={copy.zoomIn} onClick={() => viewRef.current?.zoom(ZOOM)}>
                  <Plus aria-hidden="true" />
                </button>
                <button type="button" className="lab-viewer-button lab-viewer-reset" onClick={() => viewRef.current?.reset()}>
                  {copy.reset}
                </button>
              </div>
            )}
          </dialog>
        ) : (
          <div className="lab-viewer-start">
            <button
              ref={openButtonRef}
              type="button"
              className="lab-viewer-open"
              onClick={() => setState('loading')}
            >
              {state === 'failed' ? copy.retry : copy.open}
            </button>
            <span>{size}</span>
          </div>
        )}
      </div>
      <figcaption>
        {isOpen ? openCaption : caption}
        {creditLine}
      </figcaption>
      <p className="lab-viewer-message" role="status">
        {state === 'loading' && copy.loading}
        {state === 'ready' && copy.hint}
        {state === 'failed' && copy.failed}
      </p>
    </>
  );
}
