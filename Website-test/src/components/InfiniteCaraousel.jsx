import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";

const vw = (px) => `${(px / 1920) * 100}vw`;

const Track = styled.div`
    position: relative;
    display: block;
    width: ${({ $width }) => vw($width)};
    height: ${({ $height }) => vw($height)};
    overflow: hidden;
    user-select: none;
`;

const MaskLayer = styled.div`
    position: absolute;
    inset: 0;
    pointer-events: none;

    -webkit-mask-image: linear-gradient(
        to right,
        transparent 0%,
        #000 ${({ $fade }) => $fade}%,
        #000 calc(100% - ${({ $fade }) => $fade}%),
        transparent 100%
    );
    mask-image: linear-gradient(
        to right,
        transparent 0%,
        #000 ${({ $fade }) => $fade}%,
        #000 calc(100% - ${({ $fade }) => $fade}%),
        transparent 100%
    );
`;

const OverlayLayer = styled.div`
    position: absolute;
    inset: 0;
    pointer-events: none;
`;

const Item = styled.div`
    position: absolute;
    top: 0;
    border-radius: ${({ $radius }) => vw($radius)};
    width: ${({ $itemWidth }) => vw($itemWidth)};
    height: ${({ $itemHeight }) => vw($itemHeight)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${({ $fontSize }) => vw($fontSize)};
    will-change: left;
    box-sizing: border-box;
    cursor: ${({ $selected }) => ($selected ? "default" : "pointer")};
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    pointer-events: auto;

    background: ${({ $selected }) =>
        $selected
            ? "linear-gradient(90deg, #93C5FD 0%, #2563EB 100%)"
            : "#FBFCFF"};
    color: ${({ $selected }) => ($selected ? "#F7FBFF" : "#2563EB")};
    border: ${({ $selected }) =>
        $selected ? "0" : "1px solid #93C5FD"};
`;

const DRAG_THRESHOLD = 5;

const InfiniteCarousel = ({
    items,
    itemWidth = 91,
    itemHeight = 31,
    gap = 10,
    trackWidth = 398,
    trackHeight = 36,
    borderRadius = 15,
    fontSize = 15,
    selectedKey,
    onSelect,
    fade = 6,
}) => {
    const [offset, setOffset] = useState(0);
    const [dragging, setDragging] = useState(false);
    const dragRef = useRef({ startX: 0, startOffset: 0, moved: false });
    const trackRef = useRef(null);
    const offsetRef = useRef(0);
    const animRafRef = useRef(null);
    const [viewportPx, setViewportPx] = useState(
        typeof window !== "undefined" ? window.innerWidth : 1920
    );

    useEffect(() => {
        const onResize = () => setViewportPx(window.innerWidth);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const toPx = (designPx) => (designPx / 1920) * viewportPx;

    const stepPx = toPx(itemWidth + gap);
    const itemPx = toPx(itemWidth);
    // Ring circumference includes one trailing gap so the last→first seam
    // is exactly `gap` wide, matching every other inter-item gap.
    const totalPx = stepPx * items.length;

    const wrap = (v) => ((v % totalPx) + totalPx) % totalPx;

    useEffect(() => {
        offsetRef.current = offset;
    }, [offset]);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;

        const onWheel = (e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            e.preventDefault();
            if (animRafRef.current) {
                cancelAnimationFrame(animRafRef.current);
                animRafRef.current = null;
            }
            setOffset((o) => o + e.deltaY);
        };

        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, []);

    useEffect(() => {
        const onMove = (e) => {
            if (!dragging) return;
            const dx = e.clientX - dragRef.current.startX;
            if (Math.abs(dx) > DRAG_THRESHOLD) {
                dragRef.current.moved = true;
            }
            if (animRafRef.current) {
                cancelAnimationFrame(animRafRef.current);
                animRafRef.current = null;
            }
            setOffset(dragRef.current.startOffset + dx);
        };
        const onUp = () => setDragging(false);

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
    }, [dragging]);

    const onMouseDown = (e) => {
        e.preventDefault();
        setDragging(true);
        dragRef.current = { startX: e.clientX, startOffset: offsetRef.current, moved: false };
    };

    useEffect(() => {
        if (selectedKey == null) return;
        const idx = items.findIndex((it) => it.key === selectedKey);
        if (idx < 0) return;

        if (animRafRef.current) {
            cancelAnimationFrame(animRafRef.current);
            animRafRef.current = null;
        }

        const start = offsetRef.current;
        const targetMod = wrap(-idx * stepPx);

        let delta = targetMod - wrap(start);
        if (delta > totalPx / 2) delta -= totalPx;
        if (delta < -totalPx / 2) delta += totalPx;

        const duration = 450;
        const t0 = performance.now();

        const animate = (now) => {
            const t = Math.min((now - t0) / duration, 1);
            const eased = t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;
            setOffset(start + delta * eased);
            if (t < 1) {
                animRafRef.current = requestAnimationFrame(animate);
            } else {
                animRafRef.current = null;
            }
        };
        animRafRef.current = requestAnimationFrame(animate);

        return () => {
            if (animRafRef.current) {
                cancelAnimationFrame(animRafRef.current);
                animRafRef.current = null;
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedKey, viewportPx]);

    const shifted = items.map((item, i) => {
        const base = wrap(i * stepPx + offset) - totalPx;
        return { item, base };
    });

    const handleClick = (itemKey) => {
        if (dragRef.current.moved) return;
        if (itemKey === selectedKey) return;
        onSelect?.(itemKey);
    };

    const maskedChildren = [];
    const overlayChildren = [];

    shifted.forEach(({ item, base }) => {
        [0, totalPx, -totalPx].forEach((shift) => {
            const x = base + shift;
            const isSelected = item.key === selectedKey;

            maskedChildren.push(
                <Item
                    key={`m-${item.key}-${shift}`}
                    style={{
                        left: `${x}px`,
                        visibility: isSelected ? "hidden" : "visible",
                    }}
                    $itemWidth={itemWidth}
                    $itemHeight={itemHeight}
                    $radius={borderRadius}
                    $fontSize={fontSize}
                    $selected={isSelected}
                    onClick={() => handleClick(item.key)}
                >
                    {item.label}
                </Item>
            );

            if (isSelected) {
                overlayChildren.push(
                    <Item
                        key={`o-${item.key}-${shift}`}
                        style={{ left: `${x}px` }}
                        $itemWidth={itemWidth}
                        $itemHeight={itemHeight}
                        $radius={borderRadius}
                        $fontSize={fontSize}
                        $selected={isSelected}
                        onClick={() => handleClick(item.key)}
                    >
                        {item.label}
                    </Item>
                );
            }
        });
    });

    return (
        <Track
            ref={trackRef}
            $width={trackWidth}
            $height={trackHeight}
            onMouseDown={onMouseDown}
        >
            <MaskLayer $fade={fade}>{maskedChildren}</MaskLayer>
            <OverlayLayer>{overlayChildren}</OverlayLayer>
        </Track>
    );
};

export default InfiniteCarousel;