import React, { useState, useRef, useLayoutEffect } from "react";
import { flushSync } from "react-dom";

const carouselConfig = {
    Slide: { Student: 'w-23 h-7.75', Teacher: 'w-55 h-7.75' },
    Caro: { Student: `gap-2.5 h-9`, Teacher: `gap-2.5 h-9`}
}

const DRAG_THRESHOLD = 5;
const COPIES = 3;
const TRANSITION = "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)";
const SAFE_MIN = 0.5;
const SAFE_MAX = 2.5;

const mod = (x, n) => ((x % n) + n) % n;

const Carousel = ({ slides = [], SlideType, CaroType, initialIndex = 0, onChange }) => {
    const n = slides.length;
    const trackRef = useRef(null);
    const viewportRef = useRef(null);

    const [step, setStep] = useState(0);
    const [pos, setPos] = useState(initialIndex + n);
    const [animate, setAnimate] = useState(false);

    const posRef = useRef(pos);
    const setPosSafe = (p) => { posRef.current = p; setPos(p); };

    const drag = useRef({ active: false, startX: 0, startPos: 0, moved: false });

    useLayoutEffect(() => {
        const track = trackRef.current;
        if (!track || track.children.length < 2) return;
        const s = track.children[1].offsetLeft - track.children[0].offsetLeft;
        if (s > 0) setStep(prev => (prev === s ? prev : s));
    }, [slides]);

    // where the track *visually* is right now (handles mid-animation)
    const getCurrentPos = () => {
        const track = trackRef.current;
        if (!track || !step) return posRef.current;
        const t = getComputedStyle(track).transform;
        if (!t || t === "none") return posRef.current;
        try {
            const m = new DOMMatrixReadOnly(t);
            return -m.m41 / step;
        } catch {
            return posRef.current;
        }
    };

    // Stop any running animation right now and recenter into the middle copy.
    // The recenter is invisible (copies are identical) and — crucially — it
    // happens via flushSync, so it is NOT delayed by the 800ms animation.
    const freeze = () => {
        const p = getCurrentPos();
        const r = (p >= n && p < 2 * n) ? p : n + mod(p, n);
        flushSync(() => {
            setAnimate(false);
            setPosSafe(r);
        });
        return r;
    };

    const animateFrom = (base, virtualIndex) => {
        const index = mod(virtualIndex, n);
        const b = Math.round(base);
        let delta = mod(index - mod(b, n), n);
        if (delta > n / 2) delta -= n;
        let target = b + delta;

        while (target >= SAFE_MAX * n) target -= n;
        while (target < SAFE_MIN * n) target += n;

        setAnimate(true);
        setPosSafe(target);
        onChange?.(index);
    };

    const select = (virtualIndex) => {
        if (!n) return;
        const p = getCurrentPos();
        if (p < n || p >= 2 * n) {
            const r = n + mod(p, n);
            flushSync(() => {
                setAnimate(false);
                setPosSafe(r);
            });
            requestAnimationFrame(() => animateFrom(r, virtualIndex));
        } else {
            animateFrom(p, virtualIndex);
        }
    };

    const onPointerDown = (e) => {
        if (!step) return;
        const cur = freeze();
        drag.current = { active: true, startX: e.clientX, startPos: cur, moved: false };
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
        const d = drag.current;
        if (!d.active) return;

        const dx = e.clientX - d.startX;
        if (Math.abs(dx) > DRAG_THRESHOLD) d.moved = true;

        let next = d.startPos - dx / step;
        while (next < SAFE_MIN * n) { next += n; d.startPos += n; }
        while (next >= SAFE_MAX * n) { next -= n; d.startPos -= n; }

        setPosSafe(next);
    };

    const endDrag = (e, cancelled) => {
        const d = drag.current;
        if (!d.active) return;
        d.active = false;
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
        }

        if (!cancelled && !d.moved && step && viewportRef.current) {
            const rect = viewportRef.current.getBoundingClientRect();
            const visual = getCurrentPos();
            const virtual = Math.floor(visual + (e.clientX - rect.left) / step);
            select(virtual);
            return;
        }

        setAnimate(true);
        setPosSafe(Math.round(posRef.current));
    };

    const onTransitionEnd = (e) => {
        if (e.target !== trackRef.current) return;
        if (e.propertyName !== "transform") return;
        if (drag.current.active) return;

        const p = posRef.current;
        if (p >= n && p < 2 * n) return;

        setAnimate(false);
        setPosSafe(n + mod(p, n));
    };

    const CarouselItems = [];
    for (let c = 0; c < COPIES; c++) {
        slides.forEach((d, i) => {
            CarouselItems.push(
                <div
                    key={`${c}-${d.key ?? i}`}
                    className={`shrink-0 ${carouselConfig.Slide[SlideType]}`}
                >
                    {d}
                </div>
            );
        });
    }

    return (
        <div
            ref={viewportRef}
            className="overflow-hidden select-none"
            style={{ touchAction: "none" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={(e) => endDrag(e, false)}
            onPointerCancel={(e) => endDrag(e, true)}
        >
            <div
                ref={trackRef}
                className={`flex items-center will-change-transform ${carouselConfig.Caro[CaroType]}`}
                style={{
                    transform: `translateX(${-pos * step}px)`,
                    transition: animate ? TRANSITION : "none",
                }}
                onTransitionEnd={onTransitionEnd}
            >
                {CarouselItems}
            </div>
        </div>
    );
};

export default Carousel;