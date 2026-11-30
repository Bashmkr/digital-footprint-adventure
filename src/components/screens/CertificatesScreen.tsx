"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { toPng } from "html-to-image";
import { useEffect, useRef, useState } from "react";
import { CyberStar } from "@/components/game/CyberStar";
import { Footprint } from "@/components/game/Footprint";
import { WorldMarker } from "@/components/game/WorldMarker";
import { Button } from "@/components/ui/Button";
import { DIGI } from "@/lib/assets";
import { longDate, readHistory, removePastRoom, renamePastPlayer, type PastPlayer, type PastRoom } from "@/lib/live/history";
import { store } from "@/lib/storage";
import { formatRoomCode } from "@/lib/validation";
import styles from "./CertificatesScreen.module.css";

const PLACE = ["1st", "2nd", "3rd"];
/** What the four worlds teach, shown as badges on every certificate. */
const SKILLS = [
  { kind: "footprint", label: "Digital footprints" },
  { kind: "shield", label: "Privacy" },
  { kind: "lock", label: "Strong passwords" },
  { kind: "star", label: "Kind online" },
] as const;
/** A short trail of footprints for the corners: [left %, top %, rotation]. */
const TRAIL: [number, number, number][] = [
  [0, 0, 120],
  [4.2, 3.2, 150],
  [6, 8.4, 140],
  [10.4, 11, 160],
];
/** Long names get smaller so the whole name fits on the line (measured in the heading font). */
let ruler: CanvasRenderingContext2D | null = null;
const nameSize = (name: string) => {
  const text = name.trim() || "M";
  let em = text.length * 0.6;
  try {
    ruler ??= document.createElement("canvas").getContext("2d");
    if (ruler) {
      ruler.font = `600 100px ${getComputedStyle(document.documentElement).getPropertyValue("--font-heading") || "sans-serif"}`;
      em = ruler.measureText(text).width / 100;
    }
  } catch {
    // keep the estimate
  }
  return `${Math.min(7.4, 56 / em).toFixed(2)}cqw`;
};
const TEACHER_KEY = "dfa.teacherName";
const DEFAULT_TEACHER = "Ms. Bashayer";

/** One printable certificate (one A4 landscape page). */
function Certificate({ p, place, date, teacher, onRename, certRef }: { p: PastPlayer; place: number | null; date: string; teacher: string; onRename: (name: string) => void; certRef: (el: HTMLElement | null) => void }) {
  const [name, setName] = useState(p.nickname);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(p.nickname);
  }, [p.nickname]);
  const podium = place !== null && place < 3;
  return (
    <article ref={certRef} className={[styles.cert, podium ? styles[`cert${place + 1}`] : ""].join(" ")}>
      <div className={styles.certInner}>
        <img className={styles.logo} src="/assets/school/school-logo.png" alt="Riyadh Schools, Al Malqa" />
        <p className={styles.certKicker}>Digital Footprint Adventure</p>
        <h2 className={styles.certTitle}>{podium ? "Certificate of Achievement" : "Cyber Hero Certificate"}</h2>
        <p className={styles.certLine}>This certificate is proudly presented to</p>
        <input
          className={styles.certName}
          style={{ fontSize: nameSize(name) }}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => (name.trim() && name.trim() !== p.nickname ? onRename(name) : setName(p.nickname))}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          maxLength={40}
          aria-label="Student name on the certificate (tap to fix it)"
          spellCheck={false}
        />
        <p className={styles.certFor}>
          {podium ? (
            <>
              for finishing in <strong>{PLACE[place]} place</strong>
            </>
          ) : (
            <>for making safe and smart choices online</>
          )}
        </p>
        <div className={styles.certScore}>
          <span className={styles.certStars} aria-label={`${p.stars} of 4 Cyber Stars`}>
            {[0, 1, 2, 3].map((i) => (
              <CyberStar key={i} size={46} state={i < p.stars ? "found" : "empty"} className={i < p.stars ? undefined : styles.starEmpty} />
            ))}
          </span>
          <span className={styles.certDetail}>{p.time ? `Finished all 4 worlds in ${p.time}` : `Collected ${p.stars} of 4 Cyber Stars`}</span>
        </div>
        <ul className={styles.skills} aria-label="What I learned">
          {SKILLS.map((k) => (
            <li key={k.kind}>
              <WorldMarker kind={k.kind} size={28} />
              {k.label}
            </li>
          ))}
        </ul>
        <div className={styles.certFoot}>
          <span className={styles.sign}>
            <span className={styles.signDate}>{teacher}</span>
            Teacher
          </span>
          <span className={styles.sign}>
            <span className={styles.signDate}>{date}</span>
            Date
          </span>
        </div>
      </div>
      <span className={styles.trailTop} aria-hidden="true">
        {TRAIL.map(([x, y, r], i) => (
          <span key={i} style={{ left: `${x}cqw`, top: `${y}cqw`, transform: `rotate(${r}deg)` }}>
            <Footprint size={24} flip={i % 2 === 1} />
          </span>
        ))}
      </span>
      <span className={styles.trailBottom} aria-hidden="true">
        {TRAIL.map(([x, y, r], i) => (
          <span key={i} style={{ right: `${x}cqw`, bottom: `${y}cqw`, transform: `rotate(${r + 180}deg)` }}>
            <Footprint size={24} flip={i % 2 === 1} />
          </span>
        ))}
      </span>
      {podium && (
        <span className={styles.medal} aria-hidden="true">
          {place + 1}
        </span>
      )}
      <img className={styles.certDigi} src={DIGI.poses.excited.large} alt="" />
    </article>
  );
}

/**
 * Teacher: print certificates for a finished room (top 3, or everyone),
 * and reopen the winners of earlier rooms saved on this device.
 */
export function CertificatesScreen() {
  const router = useRouter();
  const params = useSearchParams();
  const [rooms, setRooms] = useState<PastRoom[] | null>(null);
  const [who, setWho] = useState<"top" | "all">("top");
  const [teacher, setTeacher] = useState(DEFAULT_TEACHER);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTeacher(store.get(TEACHER_KEY) ?? DEFAULT_TEACHER);
  }, []);
  // Save certificates as PNG pictures (A4 landscape at print quality).
  const certs = useRef<(HTMLElement | null)[]>([]);
  const [saving, setSaving] = useState<number | "all" | null>(null);
  const [saveError, setSaveError] = useState(false);
  const savePng = async (i: number, p: PastPlayer) => {
    const el = certs.current[i];
    if (!el) return;
    await document.fonts.ready;
    const url = await toPng(el, {
      pixelRatio: 3508 / el.offsetWidth,
      backgroundColor: "#ffffff",
      style: { borderRadius: "0", boxShadow: "none", margin: "0" },
    });
    const a = document.createElement("a");
    const who = p.nickname.replace(/[^\p{L}\p{N} _-]+/gu, "").trim().replace(/\s+/g, "-") || "student";
    a.href = url;
    a.download = `certificate-${i < 3 ? `${i + 1}-` : ""}${who}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  const download = async (which: number | "all", list: PastPlayer[]) => {
    setSaving(which);
    setSaveError(false);
    try {
      if (which === "all") {
        for (let i = 0; i < list.length; i++) {
          await savePng(i, list[i]);
          await new Promise((r) => setTimeout(r, 400));
        }
      } else {
        await savePng(which, list[which]);
      }
    } catch {
      setSaveError(true);
    } finally {
      setSaving(null);
    }
  };
  const changeTeacher = (v: string) => {
    setTeacher(v);
    store.set(TEACHER_KEY, v);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRooms(readHistory());
  }, []);

  if (rooms === null) return null;
  const room = rooms.find((r) => r.id === params.get("room")) ?? rooms[0] ?? null;
  const people = room ? (who === "top" ? room.players.slice(0, 3) : room.players) : [];
  const select = (id: string) => router.replace(`/teacher/certificates?room=${encodeURIComponent(id)}`);
  const forget = (id: string) => {
    removePastRoom(id);
    setRooms(readHistory());
    if (room?.id === id) router.replace("/teacher/certificates");
  };

  return (
    <main className={styles.page}>
      <div className={styles.toolbar}>
        <Button variant="secondary" icon="back" href="/teacher" sound="back">
          Teacher
        </Button>
        <h1 className={styles.title}>Winners and certificates</h1>
        {room && (
          <>
            <div className={styles.toggle} role="group" aria-label="Who gets a certificate">
              <button type="button" aria-pressed={who === "top"} onClick={() => setWho("top")}>
                Top 3
              </button>
              <button type="button" aria-pressed={who === "all"} onClick={() => setWho("all")}>
                Everyone ({room.players.length})
              </button>
            </div>
            <Button icon="photo" onClick={() => download("all", people)} disabled={people.length === 0 || saving !== null}>
              {saving === "all" ? "Saving..." : people.length > 1 ? `Download all (${people.length})` : "Download"}
            </Button>
          </>
        )}
      </div>

      {room && (
        <label className={styles.teacherField}>
          Teacher name on the certificates
          <input value={teacher} onChange={(e) => changeTeacher(e.target.value)} maxLength={40} spellCheck={false} />
        </label>
      )}
      {saveError && (
        <p className={styles.hint} role="alert">
          The picture could not be saved. Please try again.
        </p>
      )}
      {room && <p className={styles.hint}>Is a name spelled wrong? Tap the name on the certificate and type it again. It is saved on this device.</p>}

      {rooms.length === 0 ? (
        <section className={styles.empty}>
          <p>No finished rooms yet. When you press End game, the winners are saved here on this device.</p>
        </section>
      ) : (
        <div className={styles.layout}>
          <nav className={styles.rooms} aria-label="Past rooms">
            <h2 className={styles.roomsTitle}>Past rooms</h2>
            <ul>
              {rooms.map((r) => (
                <li key={r.id} className={r.id === room?.id ? styles.roomOn : undefined}>
                  <button type="button" className={styles.roomBtn} onClick={() => select(r.id)} aria-current={r.id === room?.id ? "true" : undefined}>
                    <span className={styles.roomDate}>{longDate(r.date)}</span>
                    <span className={styles.roomMeta}>
                      Room {formatRoomCode(r.code)} · {r.players.length} students
                    </span>
                    <span className={styles.roomTop}>{r.players.slice(0, 3).map((p, i) => `${i + 1}. ${p.nickname}`).join("   ")}</span>
                  </button>
                  <button type="button" className={styles.forget} onClick={() => forget(r.id)} aria-label={`Remove room ${r.code} from this list`}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <section className={styles.preview} aria-label="Certificates">
            {people.length === 0 ? (
              <p className={styles.empty}>No students in this room.</p>
            ) : (
              people.map((p, i) => (
                <div key={`${room?.id}-${i}`} className={styles.certWrap}>
                  <Certificate
                    p={p}
                    place={i < 3 ? i : null}
                    date={room ? longDate(room.date) : ""}
                    teacher={teacher}
                    onRename={(name) => room && setRooms(renamePastPlayer(room.id, i, name))}
                    certRef={(el) => {
                      certs.current[i] = el;
                    }}
                  />
                  <Button variant="secondary" icon="photo" onClick={() => download(i, people)} disabled={saving !== null} className={styles.printOne}>
                    {saving === i ? "Saving..." : "Download PNG"}
                  </Button>
                </div>
              ))
            )}
          </section>
        </div>
      )}
    </main>
  );
}
