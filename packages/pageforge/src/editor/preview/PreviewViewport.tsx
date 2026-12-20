"use client";

import {
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import type { PreviewDevice, PreviewZoom } from "@mydevstudio/ui/preview-toolbar";

type Props = {
  children: ReactNode;
  device: PreviewDevice;
  zoom: PreviewZoom;
  onClickCapture?: MouseEventHandler<HTMLDivElement>;
};

/** Size the scroll surface in page pixels. Zoom changes only how it fits in Studio. */
export function PreviewViewport({ children, device, zoom, onClickCapture }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ height: 0, width: 0 });
  useLayoutEffect(() => {
    if (!stage.current || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ height: entry.contentRect.height, width: entry.contentRect.width });
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  const phone = device === "phone";
  const width = phone ? 375 : Math.min(1440, Math.max(1040, size.width));
  const fit = Math.min(1, size.width / width || 1, phone ? size.height / 812 || 1 : 1);
  const scale = zoom === "fit" ? fit : Number(zoom) / 100;
  const style: CSSProperties & { "--canvas-tool-zoom": number } = {
    "--canvas-tool-zoom": 1 / scale,
    containerType: "size",
    height: phone ? 812 : size.height / scale || 660,
    width,
    zoom: scale,
  };
  return (
    <div className="flex min-h-0 min-w-0 overflow-auto" ref={stage}>
      <div
        className="isolate m-auto flex-none overflow-auto rounded-lg border border-border bg-background shadow-lg"
        data-device={device}
        data-preview-viewport=""
        data-zoom={zoom}
        onClickCapture={onClickCapture}
        style={style}
      >
        {children}
      </div>
    </div>
  );
}
