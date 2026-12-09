"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

type DragHandlers = Readonly<{
  onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onLostPointerCapture: (event: ReactPointerEvent<HTMLDivElement>) => void;
}>;

type RtlScrollType = "negative" | "reverse" | "default";
let cachedRtlScrollType: RtlScrollType | undefined;

function getRtlScrollType(): RtlScrollType {
  if (cachedRtlScrollType) return cachedRtlScrollType;

  const outer = document.createElement("div");
  const inner = document.createElement("div");
  outer.dir = "rtl";
  outer.style.cssText = "position:absolute;inset:-9999px auto auto -9999px;width:4px;height:1px;overflow:scroll;";
  inner.style.width = "8px";
  inner.style.height = "1px";
  outer.append(inner);
  document.body.append(outer);

  if (outer.scrollLeft > 0) {
    cachedRtlScrollType = "default";
  } else {
    outer.scrollLeft = 1;
    cachedRtlScrollType = outer.scrollLeft === 0 ? "negative" : "reverse";
  }
  outer.remove();
  return cachedRtlScrollType;
}

function getInlineScrollPosition(element: HTMLDivElement, isRtl: boolean) {
  if (!isRtl) return element.scrollLeft;
  const maxScroll = element.scrollWidth - element.clientWidth;
  switch (getRtlScrollType()) {
    case "negative": return -element.scrollLeft;
    case "default": return maxScroll - element.scrollLeft;
    case "reverse": return element.scrollLeft;
  }
}

function setInlineScrollPosition(
  element: HTMLDivElement,
  position: number,
  isRtl: boolean,
  behavior: ScrollBehavior = "auto",
) {
  const maxScroll = element.scrollWidth - element.clientWidth;
  const clamped = Math.max(0, Math.min(maxScroll, position));
  let rawScrollLeft = clamped;
  if (!isRtl) {
    rawScrollLeft = clamped;
  } else {
    switch (getRtlScrollType()) {
      case "negative": rawScrollLeft = -clamped; break;
      case "default": rawScrollLeft = maxScroll - clamped; break;
      case "reverse": rawScrollLeft = clamped; break;
    }
  }

  if (behavior === "smooth") element.scrollTo({ left: rawScrollLeft, behavior });
  else element.scrollLeft = rawScrollLeft;
}

export function scrollToInlineStart(
  viewport: HTMLDivElement,
  target: HTMLElement,
  isRtl: boolean,
  behavior: ScrollBehavior = "auto",
) {
  const viewportRect = viewport.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const padding = Number.parseFloat(getComputedStyle(viewport).scrollPaddingInlineStart) || 0;
  const offset = isRtl
    ? viewportRect.right - targetRect.right - padding
    : targetRect.left - viewportRect.left - padding;

  setInlineScrollPosition(
    viewport,
    getInlineScrollPosition(viewport, isRtl) + offset,
    isRtl,
    behavior,
  );
}

export function useHorizontalDrag(isRtl: boolean) {
  const activePointer = useRef<{ id: number; clientX: number; inlineScroll: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const stopDragging = useCallback((pointerId?: number) => {
    if (pointerId !== undefined && activePointer.current?.id !== pointerId) return;
    if (!activePointer.current) return;
    activePointer.current = null;
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const stopOnWindowBlur = () => stopDragging();
    window.addEventListener("blur", stopOnWindowBlur);
    return () => window.removeEventListener("blur", stopOnWindowBlur);
  }, [stopDragging]);

  const dragHandlers: DragHandlers = {
    onPointerDown(event) {
      if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
      if (event.target instanceof Element && event.target.closest("button, a, input, textarea, select, [data-no-drag]")) return;

      activePointer.current = {
        id: event.pointerId,
        clientX: event.clientX,
        inlineScroll: getInlineScrollPosition(event.currentTarget, isRtl),
      };
      if (event.pointerType === "mouse") event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    },
    onPointerMove(event) {
      const pointer = activePointer.current;
      if (!pointer || pointer.id !== event.pointerId) return;

      const deltaX = event.clientX - pointer.clientX;
      pointer.clientX = event.clientX;
      pointer.inlineScroll += isRtl ? deltaX : -deltaX;
      event.preventDefault();

      // RTL follows the requested gesture: moving the pointer right reveals the next inline-start sequence.
      // The browser-specific scrollLeft model is normalized only at this boundary.
      setInlineScrollPosition(event.currentTarget, pointer.inlineScroll, isRtl);
    },
    onPointerUp(event) {
      stopDragging(event.pointerId);
    },
    onPointerCancel(event) {
      stopDragging(event.pointerId);
    },
    onLostPointerCapture(event) {
      stopDragging(event.pointerId);
    },
  };

  return { dragHandlers, isDragging } as const;
}
