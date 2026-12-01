import React, { useState, useRef, useEffect, useLayoutEffect } from "react";

const carouselConfig = {
  Slide: { Student: "w-[87.5px] h-7.75" },
  Caro: { Student: `gap-2.5 h-9` },
};

const DRAG_THRESHOLD = 5;
const SNAP_DURATION = 320; // ms

const Carousel = ({
  slides = [],
  SlideType,
  CaroType,
  initialIndex = 0,
  onChange,
}) => {
  const n = slides.length;
  const trackRef = useRef(null);
  const [step, setStep] = useState(0); // distance per slide (px)
  const [offset, setOffset] = useState(-initialIndex); // in slide units (float during drag)
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState(initialIndex);
  const [animating, setAnimating] = useState(false);

  const drag = useRef({ active: false, startX: 0, startOffset: 0, moved: false });
  const animRef = useRef(null);

  // Measure slide pitch (width + gap) on mount and on resize
  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track || !track.firstElementChild) return;
      const first = track.firstElementChild;
      const second = track.children[1] || first;
      const gap = second.getBoundingClientRect().left - first.getBoundingClientRect().right;
      setStep(first.getBoundingClientRect().width + gap);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [n]);

  // Normalize offset into [-n, 0) for infinite feel
  const normalize = (o) => {
    if (n === 0) return 0;
    let r = o % n;
    if (r > 0) r -= n;
    return r;
  };

  // animate offset to a target (in slide units)
  const animateTo = (target) => {
    cancelAnimationFrame(animRef.current);
    const start = offset;
    // Choose shortest wrapped path
    let delta = target - start;
    if (n > 0) {
      delta = ((delta % n) + n) % n;
      if (delta > n / 2) delta -= n;
    }
    const end = start + delta;
    const t0 = performance.now();
    setAnimating(true);
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / SNAP_DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = start + delta * eased;
      setOffset(val);
      if (p < 1) animRef.current = requestAnimationFrame(tick);
      else {
        setOffset(normalize(val));
        setAnimating(false);
      }
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const commitSelection = (index) => {
    if (index === selected) return;
    setSelected(index);
    onChange?.(slides[index], index);
  };

  // ---- Pointer handlers ----
  const onPointerDown = (e) => {
    if (n === 0) return;
    cancelAnimationFrame(animRef.current);
    setAnimating(false);
    drag.current = {
      active: true,
      startX: e.clientX,
      startOffset: offset,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e) => {
    if (!drag.current.active || step === 0) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > DRAG_THRESHOLD) drag.current.moved = true;
    const next = drag.current.startOffset + dx / step;
    setOffset(next);
  };

  const endDrag = (e) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);

    if (!drag.current.moved) {
      // Treat as tap — figure out which slide was clicked
      // (fall through to onClick handler)
      return;
    }
    // Snap to nearest slide position (in wrapped space)
    const snapped = Math.round(offset);
    animateTo(snapped);
    // Update selection to whatever slide is now at slot 0
    const newIndex = ((Math.round(-snapped) % n) + n) % n;
    commitSelection(newIndex);
  };

  // Click on a slide => move it to leftmost using shortest path
  const handleSlideClick = (clickedIndex) => {
    if (drag.current.moved) {
      drag.current.moved = false;
      return; // ignore click after drag
    }
    // Find the current visual index of clicked slide relative to offset
    // We want clicked slide to land at slot 0 => target offset = -clickedIndex (mod n)
    // animateTo already picks shortest wrapped path
    animateTo(-clickedIndex);
    commitSelection(clickedIndex);
  };

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  // Build a 3x window of slides for seamless visuals
  const renderSlides = () => {
    if (n === 0) return null;
    const window3 = [];
    for (let rep = -1; rep <= 1; rep++) {
      for (let i = 0; i < n; i++) {
        window3.push({ rep, i });
      }
    }
    return window3.map(({ rep, i }) => {
      const d = slides[i];
      const isSelected = i === selected;
      return (
        <div
          key={`${rep}-${d.key ?? i}`}
          onClick={() => handleSlideClick(i)}
          className={`shrink-0 hover:cursor-pointer select-none
            ${carouselConfig.Slide[SlideType]}
            ${isSelected ? "scale-110 opacity-100" : "opacity-60"}
            transition-transform`}
        >
          {d}
        </div>
      );
    });
  };

  // translateX: offset is in slide units; shift by one window (-n slides) so 0 sits in middle copy
  const translate = (offset + n) * step;

  return (
    <div
      className={`relative flex items-center overflow-hidden touch-pan-y
        ${carouselConfig.Caro[CaroType]}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div
        ref={trackRef}
        className="flex items-center will-change-transform"
        style={{
          transform: `translateX(${-translate}px)`,
          transition: dragging || animating ? "none" : "transform 0s",
        }}
      >
        {renderSlides()}
      </div>
    </div>
  );
};

export default Carousel;