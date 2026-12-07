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
    <figure className="mx-auto flex w-full min-w-0 max-w-md flex-col">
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
        className="relative h-52 w-full cursor-ew-resize touch-none overflow-hidden border border-line bg-obsidian select-none sm:h-60"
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
            <Image src={image} alt={alt} fill sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 90vw" className="pointer-events-none object-cover object-[center_30%]" onError={() => setFailed(true)} />
            <div
              className="absolute inset-0 [filter:sepia(0.45)_saturate(0.35)_contrast(0.92)_brightness(0.88)]"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image src={image} alt="" fill sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 90vw" className="pointer-events-none object-cover object-[center_30%]" />
            </div>
          </>
        )}
        <span className="num pointer-events-none absolute top-3 left-3 bg-obsidian/85 px-2 py-1 text-[10px] tracking-[0.16em] text-white uppercase">
          Before
        </span>
        <span className="num pointer-events-none absolute top-3 right-3 bg-white/95 px-2 py-1 text-[10px] tracking-[0.16em] text-obsidian uppercase">
          After
        </span>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${position}%` }} />
        <div
          className="pointer-events-none absolute top-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center border border-white bg-white text-obsidian"
          style={{ left: `${position}%` }}
        >
          <ChevronsLeftRight className="h-5 w-5" aria-hidden />
        </div>
      </div>
      <figcaption className="border border-t-0 border-line px-4 py-4">
        <p className="font-serif text-xl leading-snug sm:text-2xl sm:leading-[1.05]">{title}</p>
        <p className="mt-2 text-sm leading-6 break-words text-teal-deep">
          {doctor} · {city}
        </p>
        <p className="mt-3 text-sm leading-6 text-mist">{note}</p>
      </figcaption>
    </figure>
  );
}
