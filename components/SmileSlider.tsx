"use client";

import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type SmileSliderProps = {
  image: string;
  alt: string;
  title: string;
  doctor: string;
  city: string;
  note: string;
};

export function SmileSlider({ image, alt, title, doctor, city, note }: SmileSliderProps) {
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [position, setPosition] = useState(52);
  const [failed, setFailed] = useState(false);

  const moveTo = useCallback((clientX: number) => {
    const node = frame.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Moves still track while the pointer is down.
    }
    moveTo(event.clientX);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    let captured = false;
    try {
      captured = event.currentTarget.hasPointerCapture(event.pointerId);
    } catch {
      captured = false;
    }
    if (dragging.current || captured || event.buttons === 1) moveTo(event.clientX);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((value) => Math.max(0, value - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((value) => Math.min(100, value + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  }

  return (
    <figure className="min-w-0">
      <div
        ref={frame}
        data-testid="smile-slider"
        role="slider"
        tabIndex={0}
        aria-label={`${title} before and after comparison`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(100 - position)} percent after`}
        className="relative aspect-[4/5] cursor-ew-resize touch-none overflow-hidden rounded-[1.75rem] border border-line bg-obsidian select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
        onKeyDown={onKeyDown}
      >
        {failed ? (
          <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-white/80">Portrait unavailable</div>
        ) : (
          <>
            <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 360px, 80vw" className="pointer-events-none object-cover" onError={() => setFailed(true)} />
            <div
              className="absolute inset-0 [filter:sepia(0.45)_saturate(0.35)_contrast(0.92)_brightness(0.88)]"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image src={image} alt="" fill sizes="(min-width: 1024px) 360px, 80vw" className="pointer-events-none object-cover" />
            </div>
          </>
        )}
        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-obsidian/80 px-3 py-1 text-[11px] tracking-[0.16em] text-white uppercase">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-[11px] tracking-[0.16em] text-obsidian uppercase">
          After
        </span>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${position}%` }} />
        <div
          className="pointer-events-none absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white text-obsidian shadow-lg"
          style={{ left: `${position}%` }}
        >
          <ChevronsLeftRight className="h-5 w-5" aria-hidden />
        </div>
      </div>
      <figcaption className="px-1 pt-4">
        <p className="text-base font-medium tracking-tight">{title}</p>
        <p className="mt-1 text-sm text-teal-deep">
          {doctor} · {city}
        </p>
        <p className="mt-2 text-sm leading-6 text-mist">{note}</p>
      </figcaption>
    </figure>
  );
}
