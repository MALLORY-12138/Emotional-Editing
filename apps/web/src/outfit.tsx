import {Icon} from "./Icon";
import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./outfit.css";
import {uiName} from "./labels";
import { Timeline, type Clip } from "./OutfitTimeline";

const asset = (name: string) => "./outfit/" + name;
const initial = ["front", "stand", "sweater", "back"].map((n, i) => ({
  src: asset(n + ".png"),
  name: ["shoot1_front.mp4", "stand.mp4", "sweater.mp4", "back2.mp4"][i],
  video: false,
}));
const suggestions = [
  [
    "＋",
    "Clarify Outfit Sequence",
    "Show the full look before moving into outfit details",
    "00:04 – 0:15",
  ],
  [
    "◉",
    "Reduce Visual Distraction",
    "One clip contains noticeable background movement",
    "0:12 – 0:15",
  ],
  [
    "◴",
    "Balance Clip Duration",
    "Two clips hold longer than the others",
    "±0.5 sec per clip",
  ],
];
const time = (n: number) =>
  Math.floor(n / 60)
    .toString()
    .padStart(2, "0") +
  ":" +
  Math.floor(n % 60)
    .toString()
    .padStart(2, "0");
function Editor() {
  const [media, setMedia] = useState(initial),
    [selected, select] = useState(-1),
    [tool, setTool] = useState("Text"),
    [position, seek] = useState(7),
    [playing, play] = useState(false),
    [preview, expand] = useState(false),
    [zoom, setZoom] = useState(68);
  const [opacity, fade] = useState(80),
    [font, setFont] = useState("Segoe UI"),
    [size, setSize] = useState(24),
    [caption, setCaption] = useState("i Style"),
    [align, setAlign] = useState<"left" | "center" | "right">("center"),
    [effect, setEffect] = useState("Shadow"),
    [weight, setWeight] = useState("Regular"),
    [color, setColor] = useState("#ffffff");
  const [history, record] = useState<number[][]>([[]]),
    [cursor, setCursor] = useState(0),
    [prompt, ask] = useState(
      "Is the opening strong enough to stop the scroll?",
    ),
    [response, reply] = useState(""),
    [muted, mute] = useState(false);
  const applied = history[cursor],
    file = useRef<HTMLInputElement>(null),
    video = useRef<HTMLVideoElement>(null),
    urls = useRef<string[]>([]);
  const order = applied.includes(0) ? [1, 0, 2, 3] : [0, 1, 2, 3],
    duration = applied.includes(2) ? 48 : 50;
  const [starts, move] = useState<Record<string, number>>({}),
    [line, setLine] = useState("normal"),
    [spacing, setSpacing] = useState(0),
    [blend, setBlend] = useState<React.CSSProperties["mixBlendMode"]>("normal");
  const [filter, setFilter] = useState("Original"),
    [intensity, setIntensity] = useState(65),
    [fx, setFx] = useState("Push in"),
    [strength, setStrength] = useState(20),
    [volume, setVolume] = useState(70);
  const [sound, setSound] = useState({
      name: "Studio Loop",
      src: asset("studio.wav"),
    }),
    audio = useRef<HTMLAudioElement>(null);
  const [secondText, setSecondText] = useState("Today’s outfit"),
    [textId, setTextId] = useState("title");
  const clips: Clip[] = [
    { id: "fx", track: "Effects", label: fx, start: 0, length: 14 },
    { id: "title", track: "Text", label: caption, start: 1, length: 13 },
    { id: "subtitle", track: "Text", label: secondText, start: 24, length: 14 },
    ...order.map((j, i) => ({
      id: "v" + j,
      track: "Video",
      label: media[j].name,
      start: (i * duration) / 4,
      length: duration / 4,
      image: media[j].src,
    })),
    { id: "audio", track: "Audio", label: sound.name, start: 0, length: 38 },
  ].map((c) => ({
    ...c,
    start: Math.min(duration - c.length, starts[c.id] ?? c.start),
  }));
  function at(track: string) {
    return clips
      .filter(
        (c) =>
          c.track === track &&
          position >= c.start &&
          position < c.start + c.length,
      )
      .sort((a, b) => b.start - a.start)[0];
  }
  const shot = at("Video"),
    title = at("Text"),
    soundClip = at("Audio"),
    fxActive = !!at("Effects");
  const current =
    selected >= 0
      ? media[selected]
      : shot
        ? media[Number(shot.id.slice(1))]
        : undefined;
  const amount = intensity / 100;
  const grade =
    filter === "Mono"
      ? "grayscale(" + amount + ")"
      : filter === "Warm"
        ? "sepia(" + amount * 0.6 + ") saturate(" + (1 + amount * 0.4) + ")"
        : filter === "Cool"
          ? "sepia(" + amount * 0.3 + ") hue-rotate(" + amount * 155 + "deg)"
          : "";
  const pictureStyle = {
    filter:
      [
        grade,
        applied.includes(1) ? "contrast(1.08)" : "",
        fxActive && fx === "Soft focus"
          ? "blur(" + strength * 0.04 + "px)"
          : "",
      ]
        .filter(Boolean)
        .join(" ") || "none",
    transform:
      fxActive && fx === "Push in"
        ? "scale(" + (1 + strength * 0.002) + ")"
        : undefined,
  };
  function selectClip(c: Clip) {
    play(false);
    select(-1);

    if (c.track === "Text") setTextId(c.id);
    if (c.track !== "Video") setTool(c.track);
  }
  useEffect(() => {
    if (video.current) video.current.volume = volume / 100;
    if (audio.current) audio.current.volume = volume / 100;
  }, [volume, current, sound]);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    if (!playing || !soundClip || selected >= 0) {
      a.pause();
      return;
    }
    const local = position - soundClip.start;
    if (
      Number.isFinite(a.duration) &&
      a.duration > 0 &&
      Math.abs(a.currentTime - (local % a.duration)) > 0.45
    )
      a.currentTime = local % a.duration;
    if (a.paused) void a.play().catch(() => {});
  }, [playing, position, soundClip, selected, sound]);
  useEffect(
    () => () => urls.current.forEach((u) => URL.revokeObjectURL(u)),
    [],
  );
  useEffect(() => {
    if (!playing) return;
    let last = performance.now(),
      frame = 0;
    function tick(now: number) {
      const elapsed = (now - last) / 1000;
      last = now;
      seek((n) => Math.min(duration, n + elapsed));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration]);
  useEffect(() => {
    if (position >= duration) {
      play(false);
      if (position > duration) seek(duration);
    }
  }, [position, duration]);
  useEffect(() => {
    const v = video.current;
    if (v) {
      if (playing) void v.play().catch(() => play(false));
      else v.pause();
    }
  }, [playing, selected]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") expand(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  function toggle(i: number) {
    record([
      ...history.slice(0, cursor + 1),
      applied.includes(i) ? applied.filter((n) => n !== i) : [...applied, i],
    ]);
    setCursor(cursor + 1);
  }
  function scrub(n: number) {
    seek(n);
    if (video.current && Number.isFinite(video.current.duration))
      video.current.currentTime = Math.min(n, video.current.duration);
  }
  function exportProject() {
    const u = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            {
              project: "Outfit Check pt.07",
              clips: order.map((i) => media[i].name),
              applied: suggestions
                .filter((_, i) => applied.includes(i))
                .map((s) => s[1]),
              timeline: clips.map(({ image, ...clip }) => clip),
              filter,
              intensity,
              fx,
              strength,
              volume,
              muted,
              soundtrack: sound.name,
              line,
              spacing,
              blend,
              weight,
              caption,
              font,
              size,
              align,
              opacity,
              color,
              effect,
            },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      ),
    );
    const a = document.createElement("a");
    a.href = u;
    a.download = "Outfit Check.edit.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  return (
    <main className="editor">
      <header>
        <div className="brand">
          <img src={asset("logo.svg")} alt="" />
          emotional editing
        </div>

        <strong className="project">Outfit Check pt.07</strong>
        <button
          aria-label="Undo"
          disabled={!cursor}
          onClick={() => setCursor(cursor - 1)}
        >
          <Icon name="undo"/>
        </button>
        <button
          aria-label="Redo"
          disabled={cursor === history.length - 1}
          onClick={() => setCursor(cursor + 1)}
        >
          <Icon name="redo"/>
        </button>
        <button onClick={() => expand(!preview)}><Icon name="play"/> Preview</button>
        <button
          className="export"
          title="Export edit decisions as JSON"
          onClick={exportProject}
        >
          <Icon name="upload"/> Export
        </button>
        <img className="avatar" src={asset("avatar.png")} alt="Profile" />
      </header>
      <nav>
        {["Text", "Audio", "Effects", "Filter"].map((n, i) => (
          <button key={n} aria-pressed={tool === n} onClick={() => setTool(n)}>
            <b><Icon name={["text","music","magic","filter"][i]}/></b>
            {uiName(n)}
          </button>
        ))}
      </nav>
      <aside className="left">
        <section className="settings">
          <h3>{uiName(tool)} Settings</h3>
          {tool === "Text" ? (
            <>
              <select
                aria-label="Typeface"
                value={font}
                onChange={(e) => setFont(e.target.value)}
              >
                {["Segoe UI", "Arial", "Georgia"].map((n) => (
                  <option value={n} key={n}>{uiName(n)}</option>
                ))}
              </select>
              <div className="pair">
                <select
                  aria-label="Weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                >
                  <option value="Regular">Regular</option>
                  <option value="Bold">Bold</option>
                </select>
                <label>
                  Aa{" "}
                  <input
                    aria-label="Size"
                    type="number"
                    min="8"
                    max="90"
                    value={size}
                    onChange={(e) => setSize(+e.target.value)}
                  />
                </label>
              </div>
              <div className="pair">
                <select
                  aria-label="Line height"
                  value={line}
                  onChange={(e) => setLine(e.target.value)}
                >
                  {["normal", "1", "1.25", "1.5", "2"].map((n) => (
                    <option key={n} value={n}>
                      {n === "normal" ? "Auto leading" : n + "× leading"}
                    </option>
                  ))}
                </select>
                <label title="Letter spacing">
                  <Icon name="spacing"/>
                  <input
                    aria-label="Letter spacing"
                    type="number"
                    min="-10"
                    max="50"
                    value={spacing}
                    onChange={(e) =>
                      setSpacing(Math.max(-10, Math.min(50, +e.target.value)))
                    }
                  />
                  %
                </label>
              </div>
              <h4>Alignment</h4>
              <div className="row">
                {(["left", "center", "right"] as const).map((n, i) => (
                  <button
                    aria-label={n + " align"}
                    aria-pressed={align === n}
                    key={n}
                    onClick={() => setAlign(n)}
                  >
                    <Icon name={["left","center","right"][i]}/>
                  </button>
                ))}
              </div>
              <h4>Appearance</h4>
              <div className="pair">
                <label>
                  <input
                    aria-label="Caption color"
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                  />
                  {color.toUpperCase()}
                </label>
                <select
                  aria-label="Blend mode"
                  value={blend}
                  onChange={(e) =>
                    setBlend(
                      e.target.value as React.CSSProperties["mixBlendMode"],
                    )
                  }
                >
                  {["normal", "screen", "multiply", "difference"].map((n) => (
                    <option value={n} key={n}>{uiName(n)}</option>
                  ))}
                </select>
              </div>
              <label className="level">
                <input
                  aria-label="Caption opacity"
                  type="range"
                  value={opacity}
                  onChange={(e) => fade(+e.target.value)}
                />
                {opacity}%
              </label>
              <h4>Text Effects</h4>
              <div className="pair">
                {["Halo", "Shadow"].map((n) => (
                  <button
                    className="effect"
                    key={n}
                    aria-pressed={effect === n}
                    onClick={() => setEffect(n)}
                  >
                    {uiName(n)}
                  </button>
                ))}
              </div>
              <textarea
                className="caption"
                aria-label="Caption text"
                value={textId === "title" ? caption : secondText}
                onChange={(e) =>
                  textId === "title"
                    ? setCaption(e.target.value)
                    : setSecondText(e.target.value)
                }
              />
            </>
          ) : tool === "Audio" ? (
            <>
              <h4>Soundtrack</h4>
              <p>{sound.name}</p>
              <label className="sound-file">
                Replace Audio
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      const src = URL.createObjectURL(f);
                      urls.current.push(src);
                      setSound({ name: f.name, src });
                    }
                  }}
                />
              </label>
              <h4>Mix</h4>
              <label className="level">
                Volume
                <input
                  aria-label="Volume"
                  type="range"
                  value={volume}
                  onChange={(e) => setVolume(+e.target.value)}
                />
                {volume}%
              </label>
              <button
                className="mute-toggle"
                aria-pressed={muted}
                onClick={() => mute(!muted)}
              >
                {muted ? "Unmute" : "Mute"}
              </button>
            </>
          ) : tool === "Effects" ? (
            <>
              <h4>Clip Effect</h4>
              <select
                aria-label="Clip effect"
                value={fx}
                onChange={(e) => setFx(e.target.value)}
              >
                {["Push in", "Soft focus", "None"].map((n) => (
                  <option value={n} key={n}>{uiName(n)}</option>
                ))}
              </select>
              <label className="level">
                Strength
                <input
                  aria-label="Strength"
                  type="range"
                  disabled={fx === "None"}
                  value={strength}
                  onChange={(e) => setStrength(+e.target.value)}
                />
                {strength}%
              </label>
            </>
          ) : (
            <>
              <h4>Color Grade</h4>
              <select
                aria-label="Color grade"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {["Original", "Warm", "Cool", "Mono"].map((n) => (
                  <option value={n} key={n}>{uiName(n)}</option>
                ))}
              </select>
              <label className="level">
                Intensity
                <input
                  aria-label="Intensity"
                  type="range"
                  disabled={filter === "Original"}
                  value={intensity}
                  onChange={(e) => setIntensity(+e.target.value)}
                />
                {intensity}%
              </label>
            </>
          )}
        </section>
        <section className="library">
          <div className="heading">
            <h3>Media Library</h3>
            <button onClick={() => file.current?.click()}><Icon name="plus"/> Import Media</button>
          </div>
          <input
            ref={file}
            hidden
            multiple
            type="file"
            accept="image/*,video/*"
            onChange={(e) => {
              const added = Array.from(e.target.files || []).map((f) => {
                const src = URL.createObjectURL(f);
                urls.current.push(src);
                return {
                  src,
                  name: f.name,
                  video: f.type.startsWith("video/"),
                };
              });
              setMedia([...media, ...added]);
              e.target.value = "";
            }}
          />
          <div className="tiles">
            {media.map((m, i) => (
              <button
                key={m.src}
                aria-pressed={selected === i}
                onClick={() => {
                  select(i);
                  play(false);
                }}
              >
                {m.video ? (
                  <video src={m.src} muted />
                ) : (
                  <img src={m.src} alt="" />
                )}
                <span>{m.name}</span>
              </button>
            ))}
          </div>
        </section>
      </aside>
      <article className="middle">
        <section className={"viewer " + (preview ? "large" : "")}>
          <div className="stage">
            <select
              className="zoom"
              aria-label="Zoom"
              value={zoom}
              onChange={(e) => setZoom(+e.target.value)}
            >
              {[50, 68, 85, 100].map((n) => (
                <option key={n} value={n}>
                  {n}%
                </option>
              ))}
            </select>
            <div
              className="portrait"
              style={{
                transform: "scale(" + zoom / 68 + ")",
                background: "#111",
                isolation: "isolate",
              }}
            >
              {current?.video ? (
                <video
                  style={pictureStyle}
                  ref={video}
                  src={current.src === initial[0].src ? asset("portrait.png") : current.src}
                  muted={muted}
                />
              ) : current ? (
                <img
                  style={pictureStyle}
                  src={current.src === initial[0].src ? asset("portrait.png") : current.src}
                  className={current.src === initial[0].src ? "front-portrait" : undefined}
                  alt="Selected outfit footage"
                />
              ) : null}
              <span
                style={{
                  whiteSpace: "pre-wrap",
                  lineHeight: line,
                  letterSpacing: spacing / 100 + "em",
                  mixBlendMode: blend,
                  fontFamily: font,
                  fontSize: size,
                  color,
                  opacity: opacity / 100,
                  fontWeight: weight === "Bold" ? 700 : 400,
                  textAlign: align,
                  textShadow:
                    effect === "Halo" ? "0 0 8px white" : "0 2px 4px #333",
                }}
              >
                {title?.label}
              </span>
            </div>
            {preview && (
              <button className="close" onClick={() => expand(false)}>
                Close <Icon name="close"/>
              </button>
            )}
          </div>
          <div className="transport">
            <label>
              {time(position)}
              <input
                aria-label="Playhead"
                type="range"
                min="0"
                max={duration}
                step="any"
                value={position}
                onChange={(e) => scrub(+e.target.value)}
              />
              {time(duration)}
            </label>
            <div>
              <button aria-label="Mute" onClick={() => mute(!muted)}>
                <Icon name={muted?"mute":"volume"}/>
              </button>
              <span>
                <button aria-label="Step back one second" onClick={() => scrub(Math.max(0, position - 1))}>
                  <Icon name="previous"/>
                </button>
                <button
                  aria-label="Play or pause"
                  onClick={() => {
                    if (position >= duration) scrub(0);
                    play(!playing);
                  }}
                >
                  <Icon name={playing?"pause":"play"}/>
                </button>
                <button aria-label="Step forward one second" onClick={() => scrub(Math.min(duration, position + 1))}>
                  <Icon name="next"/>
                </button>
              </span>
              <button
                aria-label="Expand preview"
                onClick={() => expand(!preview)}
              >
                <Icon name="expand"/>
              </button>
            </div>
          </div>
        </section>
        <audio src={sound.src} ref={audio} loop muted={muted} />
        <Timeline
          clips={clips}
          duration={duration}
          position={position}
          onSeek={(n) => {
            play(false);
            select(-1);
            scrub(n);
          }}
          onSelect={selectClip}
          onMove={(id, n) => {
            const c = clips.find((c) => c.id === id)!;
            const start =
              Math.round(Math.max(0, Math.min(duration - c.length, n)) * 10) /
              10;
            move((prev) => ({ ...prev, [id]: start }));
          }}
        />
      </article>
      <section className="director">
        <div className="heading">
          <h3><Icon name="magic"/> AI Director</h3>
          <strong><Icon name="coins"/> 432</strong>
        </div>
        <div className="advice">
          <p>
            The opening and closing feel relaxed and confident. Refine the shot
            order and pacing so viewers can read every outfit detail clearly.
          </p>
          {suggestions.map(([icon, title, desc, range], i) => (
            <div className="suggestion" key={title}>
              <b><Icon name={["plus","eye","clock"][i]}/></b>
              <div>
                <h3>{title}</h3>
                <small>{desc}</small>
              </div>
              <label>{range}</label>
              <button onClick={() => toggle(i)}>
                {applied.includes(i) ? "Undo" : "Apply"}
              </button>
            </div>
          ))}
          {response && <p role="status">{response}</p>}
        </div>
        <footer>
          <div className="quick">
            {[
              "Smart Trim",
              "Add Music",
              "Add Effects",
              "Generate Captions",
              "Auto Focus",
            ].map((n, i) => (
              <button key={n} onClick={() => ask(n)}>
                <Icon name={["cut","music","magic","text","focus"][i]}/>　{n}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (prompt.trim())
                reply(
                  "Review the three suggestions above for “" +
                    prompt.trim() +
                    "”.",
                );
            }}
          >
            <textarea
              aria-label="Director prompt"
              value={prompt}
              onChange={(e) => ask(e.target.value)}
            />
            <button aria-label="Send prompt"><Icon name="send"/></button>
          </form>
        </footer>
      </section>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<Editor />);
