import {Icon} from "./Icon";
import {uiName} from "./labels";
import React, { useRef, useState } from "react";
export type Clip = {
  id: string;
  track: string;
  label: string;
  start: number;
  length: number;
  image?: string;
};
type Props = {
  clips: Clip[];
  duration: number;
  position: number;
  onMove: (id: string, start: number) => void;
  onSelect: (c: Clip) => void;
  onSeek: (time: number) => void;
};
export function Timeline({
  clips,
  duration,
  position,
  onMove,
  onSelect,
  onSeek,
}: Props) {
  const [zoom, setZoom] = useState(1),
    [active, setActive] = useState("");
  const drag = useRef<{
    id: string;
    x: number;
    start: number;
    pixels: number;
  } | null>(null);
  const scrubPointer = useRef<number | null>(null);
  function seekAt(e: React.PointerEvent<HTMLDivElement>) {
    const bounds = e.currentTarget.getBoundingClientRect();
    onSeek(
      Math.max(
        0,
        Math.min(
          duration,
          (duration * (e.clientX - bounds.left)) / bounds.width,
        ),
      ),
    );
  }
  return (
    <section className="cut-timeline">
      <div className="cut-tools">
        <strong>
          Timeline{" "}
          <span className="cut-clock">
            {Math.floor(position / 60)
              .toString()
              .padStart(2, "0")}
            :{(position % 60).toFixed(2).padStart(5, "0")}
          </span>
        </strong>
        <label>
          Zoom{" "}
          <input
            type="range"
            aria-label="Timeline zoom"
            min="1"
            max="5"
            step=".25"
            value={zoom}
            onChange={(e) => setZoom(+e.target.value)}
          />
          <output>{zoom * 100}%</output>
        </label>
      </div>
      <div className="cut-scroll">
        <div className="cut-inner" style={{ width: zoom * 100 + "%" }}>
          <div
            className="cut-ruler"
            role="slider"
            tabIndex={0}
            aria-label="Timeline playhead"
            aria-valuemin={0}
            aria-valuemax={duration}
            aria-valuenow={Number(position.toFixed(2))}
            aria-valuetext={position.toFixed(2) + " seconds"}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              e.currentTarget.focus({ preventScroll: true });
              e.currentTarget.setPointerCapture(e.pointerId);
              scrubPointer.current = e.pointerId;
              seekAt(e);
            }}
            onPointerMove={(e) => {
              if (scrubPointer.current === e.pointerId) seekAt(e);
            }}
            onPointerUp={(e) => {
              if (scrubPointer.current === e.pointerId) {
                seekAt(e);
                scrubPointer.current = null;
              }
            }}
            onLostPointerCapture={() => {
              scrubPointer.current = null;
            }}
            onKeyDown={(e) => {
              const step = e.shiftKey ? 1 : 0.1;
              const target: Record<string, number> = {
                Home: 0,
                End: duration,
                ArrowLeft: position - step,
                ArrowRight: position + step,
              };
              if (e.key in target) {
                e.preventDefault();
                onSeek(Math.max(0, Math.min(duration, target[e.key])));
              }
            }}
          >
            {Array.from({ length: Math.ceil(duration / 5) }, (_, i) => (
              <small key={i} style={{ left: (i * 500) / duration + "%" }}>
                00:{String(i * 5).padStart(2, "0")}
              </small>
            ))}
          </div>
          {["Effects", "Text", "Video", "Audio"].map((track) => (
            <div className="cut-row" key={track}>
              <small>{uiName(track)}</small>
              <div className="cut-lane">
                {clips
                  .filter((c) => c.track === track)
                  .map((c) => (
                    <button
                      key={c.id}
                      className={"cut-clip " + track.toLowerCase()}
                      aria-label={track + ": " + c.label}
                      aria-pressed={active === c.id}
                      title={c.label + " · " + c.start.toFixed(1) + " s"}
                      style={{
                        left: (c.start / duration) * 100 + "%",
                        width: (c.length / duration) * 100 + "%",
                        backgroundImage: c.image
                          ? "url(" + c.image + ")"
                          : undefined,
                      }}
                      onPointerDown={(e) => {
                        if (e.button !== 0) return;
                        const el = e.currentTarget;
                        el.setPointerCapture(e.pointerId);
                        drag.current = {
                          id: c.id,
                          x: e.clientX,
                          start: c.start,
                          pixels: el.parentElement!.clientWidth,
                        };
                        setActive(c.id);
                        onSelect(c);
                      }}
                      onPointerMove={(e) => {
                        const d = drag.current;
                        if (d?.id === c.id)
                          onMove(
                            c.id,
                            d.start + ((e.clientX - d.x) / d.pixels) * duration,
                          );
                      }}
                      onPointerUp={() => (drag.current = null)}
                      onPointerCancel={() => (drag.current = null)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                          e.preventDefault();
                          onMove(
                            c.id,
                            c.start +
                              (e.key === "ArrowRight" ? 1 : -1) *
                                (e.shiftKey ? 1 : 0.1),
                          );
                        } else if (e.key === "Enter") {
                          setActive(c.id);
                          onSelect(c);
                        }
                      }}
                    >
                      {track === "Text"
                        ? <Icon name="text"/>
                        : track === "Effects"
                          ? <Icon name="magic"/>
                          : ""}
                      {track === "Video" || track === "Audio" ? "" : uiName(c.label)}
                    </button>
                  ))}
              </div>
            </div>
          ))}
          <div className="cut-marker">
            <i
              aria-hidden="true"
              style={{ left: (position / duration) * 100 + "%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
