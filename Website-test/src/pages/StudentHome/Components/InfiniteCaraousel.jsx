import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";

const vw = (px) => `${(px / 1920) * 100}vw`;

// ---------------------------------------------------------------------------
// Geometry (design px, converted to viewport px at runtime)
// ---------------------------------------------------------------------------
const designToPx = (designPx) => (designPx / 1920) * window.innerWidth;

// ---------------------------------------------------------------------------
// Styled components (internal to the carousel)
// ---------------------------------------------------------------------------
const Track = styled.div`
    position: relative;
    display: block;
    width: ${({ $width }) => vw($width)};
    height: ${({ $height }) => vw($height)};
    overflow: hidden;
    user-select: none;
`;

const Item = styled.div`
    position: absolute;
    top: 0;
    border-radius: ${({ $radius }) => vw($radius)};
    width: ${({ $itemWidth }) => vw($itemWidth)};
    height: ${({ $itemHeight }) => vw($itemHeight)};
    background: linear-gradient(90deg, #93C5FD 0%, #2563EB 100%);
    color: #F7FBFF;
    border: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${({ $fontSize }) => vw($fontSize)};
    will-change: left;
`;

// ---------------------------------------------------------------------------
// InfiniteCarousel
//
// Props:
//   items        — array of { key, label }
//   itemWidth    — design px (e.g. 91)
//   itemHeight   — design px (e.g. 31)
//   gap          — design px (e.g. 10)
//   trackWidth   — design px (e.g. 398)
//   trackHeight  — design px (e.g. 36)
//   borderRadius — design px (e.g. 15)
//   fontSize     — design px (e.g. 15)
// ---------------------------------------------------------------------------
const InfiniteCarousel = ({
    items,
    itemWidth = 91,
    itemHeight = 31,
    gap = 10,
    trackWidth = 398,
    trackHeight = 36,
    borderRadius = 15,
    fontSize = 15,
}) => {
    const [offset, setOffset] = useState(0);        // viewport px
    const [dragging, setDragging] = useState(false);
    const dragRef = useRef({ startX: 0, startOffset: 0 });
    const trackRef = useRef(null);

    const stepPx  = designToPx(itemWidth + gap);
    const totalPx = stepPx * items.length;

    const wrap = (v) => ((v % totalPx) + totalPx) % totalPx;

    // wheel: vertical wheel -> horizontal offset
    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;

        const onWheel = (e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            e.preventDefault();
            setOffset((o) => o + e.deltaY);
        };

        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, []);

    // drag
    useEffect(() => {
        const onMove = (e) => {
            if (!dragging) return;
            const dx = e.clientX - dragRef.current.startX;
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
        dragRef.current = { startX: e.clientX, startOffset: offset };
    };

    return (
        <Track
            ref={trackRef}
            $width={trackWidth}
            $height={trackHeight}
            onMouseDown={onMouseDown}
            style={{ cursor: dragging ? "grabbing" : "grab" }}
        >
            {items.map((item, i) => {
                let x = (i * stepPx + wrap(offset)) % totalPx;

                // fold into visible range [-stepPx, totalPx - stepPx)
                if (x < -stepPx) x += totalPx;
                if (x >= totalPx - stepPx) x -= totalPx;

                return (
                    <Item
                        key={item.key}
                        style={{ left: `${x}px` }}
                        $itemWidth={itemWidth}
                        $itemHeight={itemHeight}
                        $radius={borderRadius}
                        $fontSize={fontSize}
                    >
                        {item.label}
                    </Item>
                );
            })}
        </Track>
    );
};

export default InfiniteCarousel;