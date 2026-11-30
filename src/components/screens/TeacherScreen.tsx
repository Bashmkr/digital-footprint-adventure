"use client";

import QRCode from "qrcode";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AvatarHeadshot } from "@/components/characters/AvatarHeadshot";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { TappableDigi } from "@/components/characters/DigiReactions";
import { CyberStar } from "@/components/game/CyberStar";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { WORLDS, getAvatar } from "@/lib/assets";
import { LIVE_ENABLED, live, rankPlayers, type HostRoom, type LivePlayer } from "@/lib/live";
import { readHistory, saveEndedRoom } from "@/lib/live/history";
import { useLiveRoom } from "@/lib/live/useLiveRoom";
import { MAP_ART } from "@/lib/mapArt";
import { useSound } from "@/lib/sound";
import { readJson, store } from "@/lib/storage";
import { formatRoomCode } from "@/lib/validation";
import { worldNumber } from "@/lib/worldContent";
import styles from "./TeacherScreen.module.css";

const HOST_KEY = "dfa.host";
const SCENE = { src: MAP_ART.src, srcSet: MAP_ART.srcSet, position: "50% 50%" };
const TOTAL_STEPS = WORLDS.length * 4;

/** "12:05" from milliseconds. */
const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Where a student is now, in a few words. */
function whereIs(p: LivePlayer): string {
  if (p.finishedAt) return "Finished all 4 worlds!";
  if (!p.world || p.completed.includes(p.world)) return p.stars ? "On the map" : "Getting ready";
  const w = WORLDS.find((x) => x.id === p.world);
  const n = worldNumber(p.world);
  if (!w) return "Playing";
  return p.mission <= 0 ? `World ${n}: story` : p.mission >= 4 ? `World ${n}: final challenge` : `World ${n}: mission ${p.mission}`;
}

/**
 * Teacher screen for live class mode (like a quiz-show host screen):
 *   1. Create a room: a big 6-digit code, a join link and a QR code to show the class.
 *   2. Students appear as they join. Start sends everyone to the map at once.
 *   3. Live dashboard: where each student is, stars, who finished, fastest first.
 *   4. End the game: a podium for the three fastest, then the full ranking.
 */
export function TeacherScreen() {
  const { say } = useSound();
  const [host, setHost] = useState<HostRoom | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [qr, setQr] = useState("");
  const [link, setLink] = useState("");
  const [now, setNow] = useState(() => Date.now());
  const [confirmEnd, setConfirmEnd] = useState(false);
  const { room, players, offline } = useLiveRoom(host?.code);

  // The teacher's room is remembered on this device, so a refresh keeps the class.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHost(readJson<HostRoom>(HOST_KEY));
  }, []);

  // Join link and QR code for the room.
  useEffect(() => {
    if (!host) return;
    // NEXT_PUBLIC_SITE_URL (e.g. https://my-game.vercel.app) makes the QR use the public address
    // even when the teacher opened a private deployment link.
    const site = (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin).replace(/\/+$/, "");
    const url = `${site}/join?room=${host.code}`;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLink(url);
    QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#073D4B", light: "#FFFFFF" } })
      .then(setQr)
      .catch(() => setQr(""));
  }, [host]);

  // A room that no longer exists (deleted after 2 days): start again.
  useEffect(() => {
    if (host && room === null) {
      store.remove(HOST_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHost(null);
    }
  }, [host, room]);

  const playing = room?.status === "playing";
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [playing]);

  const ranked = useMemo(() => rankPlayers(players), [players]);

  // Keep the winners of every finished room on this device, for certificates later.
  const [pastId, setPastId] = useState<string | null>(null);
  const [pastCount, setPastCount] = useState(0);
  useEffect(() => {
    if (room?.status === "ended" && ranked.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPastId(saveEndedRoom(room, ranked).id);
    }
    setPastCount(readHistory().length);
  }, [room, ranked]);

  const run = useCallback(async (task: () => Promise<void>) => {
    setBusy(true);
    setProblem(null);
    try {
      await task();
    } catch {
      setProblem("Something went wrong. Check the internet and try again.");
    } finally {
      setBusy(false);
    }
  }, []);

  const createRoom = () =>
    run(async () => {
      const server = live();
      if (!server) return;
      const r = await server.createRoom();
      store.set(HOST_KEY, JSON.stringify(r));
      setHost(r);
      say("teacherHi");
    });

  const setStatus = (status: "playing" | "ended") =>
    run(async () => {
      if (host) await live()?.setStatus(host, status);
      setConfirmEnd(false);
    });

  const newRoom = () => {
    store.remove(HOST_KEY);
    setHost(null);
    setQr("");
    setConfirmEnd(false);
  };

  const remove = (p: LivePlayer) => run(async () => (host ? live()?.removePlayer(host, p.id) : undefined));

  const signOut = async () => {
    await fetch("/api/teacher-login", { method: "DELETE" }).catch(() => undefined);
    window.location.assign("/");
  };

  const header = (
    <GameHeader
      start={
        <Button variant="secondary" icon="home" href="/" sound="back">
          Home
        </Button>
      }
      end={
        <>
          <span className={styles.badge}>
            <Icon name="school" size={26} />
            Teacher
          </span>
          <Button variant="secondary" icon="lockOpen" onClick={signOut} sound="back">
            Sign out
          </Button>
          <SoundToggle />
        </>
      }
    />
  );

  // Live class is not set up on this website.
  if (!LIVE_ENABLED) {
    return (
      <AdventureFrame header={header} scene={SCENE}>
        <section className={[styles.card, styles.intro].join(" ")}>
          <h1 className={styles.title}>Live class is not set up yet</h1>
          <p className={styles.text}>
            To host a room, the website needs its Supabase settings (<code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>). See <code>README.md</code>.
          </p>
          <p className={styles.text}>Students can still play the whole adventure on their own.</p>
        </section>
      </AdventureFrame>
    );
  }

  if (host === undefined) return <AdventureFrame header={header} scene={SCENE}>{null}</AdventureFrame>;

  // 1. No room yet
  if (!host || room === undefined) {
    return (
      <AdventureFrame header={header} scene={SCENE}>
        <div className={styles.hello}>
          <div className={styles.helloDigi}>
            <SpeechBubble line="teacherHi" tail="bottom" speaker="Digi" />
            <TappableDigi mood="happy" className={styles.digi} sizes="22vw" />
          </div>
          <section className={[styles.card, styles.intro].join(" ")} aria-labelledby="teacher-title">
            <h1 id="teacher-title" className={styles.title}>
              Host a live class
            </h1>
            <ol className={styles.how}>
              <li>
                <span>1</span>Create a room and show the code on the big screen.
              </li>
              <li>
                <span>2</span>Students join with the code, the link or the QR code.
              </li>
              <li>
                <span>3</span>Press Start. Watch who is playing, who has finished and who is fastest.
              </li>
            </ol>
            {problem && (
              <p className={styles.problem} role="alert">
                {problem}
              </p>
            )}
            <Button size="xl" icon="rocket" onClick={createRoom} disabled={busy || host !== null}>
              {busy || host ? "Making a room..." : "Create a room"}
            </Button>
            {pastCount > 0 && (
              <Button variant="secondary" icon="history" href="/teacher/certificates">
                Past winners and certificates
              </Button>
            )}
          </section>
        </div>
      </AdventureFrame>
    );
  }

  const finished = players.filter((p) => p.finishedAt).length;
  const started = room?.startedAt ? new Date(room.startedAt).getTime() : null;
  const elapsed = started ? (room?.endedAt ? new Date(room.endedAt).getTime() : now) - started : 0;
  const timeOf = (p: LivePlayer) => (p.finishedAt && started ? clock(new Date(p.finishedAt).getTime() - started) : null);

  // 2. Waiting room: code, link, QR and the students who have joined
  if (room?.status === "waiting") {
    return (
      <AdventureFrame header={header} scene={SCENE} className={styles.main}>
        <div className={styles.lobby}>
          <section className={[styles.card, styles.join].join(" ")} aria-labelledby="code-title">
            <p className={styles.kicker}>Join at this website with the code</p>
            <h1 id="code-title" className={styles.code} aria-label={`Room code ${host.code.split("").join(" ")}`}>
              {formatRoomCode(host.code)}
            </h1>
            {qr && <div className={styles.qr} role="img" aria-label="QR code to join the room" dangerouslySetInnerHTML={{ __html: qr }} />}
            <p className={styles.link}>{link.replace(/^https?:\/\//, "")}</p>
            <button type="button" className={styles.small} onClick={newRoom}>
              Make a new room
            </button>
          </section>
          <section className={[styles.card, styles.class].join(" ")} aria-labelledby="class-title">
            <div className={styles.classTop}>
              <h2 id="class-title" className={styles.subtitle}>
                Students: <strong>{players.length}</strong>
              </h2>
              <Button size="xl" icon="rocket" onClick={() => setStatus("playing")} disabled={busy || players.length === 0}>
                Start
              </Button>
            </div>
            {players.length === 0 ? (
              <p className={styles.waitText}>Waiting for students to join...</p>
            ) : (
              <ul className={styles.joined}>
                {players.map((p) => {
                  const a = getAvatar(p.avatarId);
                  return (
                    <li key={p.id} className={styles.kid}>
                      {a && <AvatarHeadshot avatar={a} size={56} />}
                      <span className={styles.kidName}>{p.nickname}</span>
                      <button type="button" className={styles.remove} onClick={() => remove(p)} aria-label={`Remove ${p.nickname}`}>
                        <Icon name="close" size={18} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {problem && (
              <p className={styles.problem} role="alert">
                {problem}
              </p>
            )}
          </section>
        </div>
      </AdventureFrame>
    );
  }

  // 4. Game over: podium for the fastest three, then everyone
  if (room?.status === "ended") {
    const top = ranked.slice(0, 3);
    const order = [top[1], top[0], top[2]];
    return (
      <AdventureFrame header={header} scene={SCENE} className={styles.main}>
        <div className={styles.results}>
          <h1 className={styles.bigTitle}>Our Cyber Heroes!</h1>
          <ol className={styles.podium} aria-label="Top three">
            {order.map((p, i) => {
              if (!p) return <li key={i} className={styles.emptyPlace} aria-hidden="true" />;
              const place = i === 1 ? 1 : i === 0 ? 2 : 3;
              const a = getAvatar(p.avatarId);
              return (
                <li key={p.id} className={[styles.place, styles[`place${place}`]].join(" ")} style={{ animationDelay: `${(3 - place) * 0.4}s` }}>
                  {a && <AvatarHeadshot avatar={a} size={place === 1 ? 84 : 64} />}
                  <span className={styles.placeName}>{p.nickname}</span>
                  <span className={styles.placeInfo}>{timeOf(p) ?? `${p.stars} of 4 stars`}</span>
                  <span className={styles.block}>
                    <span className={styles.placeNo}>{place}</span>
                  </span>
                </li>
              );
            })}
          </ol>
          <section className={[styles.card, styles.everyone].join(" ")}>
            <Board ranked={ranked} timeOf={timeOf} />
          </section>
          <div className={styles.endActions}>
            {pastId && (
              <Button size="lg" variant="secondary" icon="verified" href={`/teacher/certificates?room=${encodeURIComponent(pastId)}`}>
                Print certificates
              </Button>
            )}
            <Button size="lg" icon="rocket" onClick={newRoom}>
              New room
            </Button>
          </div>
        </div>
      </AdventureFrame>
    );
  }

  // 3. Live dashboard
  return (
    <AdventureFrame header={header} scene={SCENE} className={styles.main}>
      <div className={styles.dash}>
        <div className={styles.dashTop}>
          <span className={styles.pill}>
            Room <strong>{formatRoomCode(host.code)}</strong>
          </span>
          <span className={styles.pill}>
            <Icon name="hourglass" size={22} />
            <strong>{clock(elapsed)}</strong>
          </span>
          <span className={styles.pill}>
            Finished <strong>{finished}</strong> of <strong>{players.length}</strong>
          </span>
          {offline && <span className={[styles.pill, styles.warn].join(" ")}>Reconnecting...</span>}
          <span className={styles.spacer} />
          {confirmEnd ? (
            <span className={styles.confirm}>
              End the game for everyone?
              <Button variant="secondary" onClick={() => setConfirmEnd(false)}>
                Keep playing
              </Button>
              <Button onClick={() => setStatus("ended")} disabled={busy}>
                End and show winners
              </Button>
            </span>
          ) : (
            <Button icon="star" onClick={() => setConfirmEnd(true)}>
              End game
            </Button>
          )}
        </div>
        <section className={[styles.card, styles.boardCard].join(" ")} aria-label="Live ranking">
          <Board ranked={ranked} timeOf={timeOf} live />
        </section>
        <p className={styles.note}>Late students can still join with code {formatRoomCode(host.code)}. They go straight to the map.</p>
      </div>
    </AdventureFrame>
  );
}

/** The ranking table: place, student, progress through the 16 missions, where they are, stars. */
function Board({ ranked, timeOf, live: isLive = false }: { ranked: LivePlayer[]; timeOf: (p: LivePlayer) => string | null; live?: boolean }) {
  if (ranked.length === 0) return <p className={styles.waitText}>No students in this room.</p>;
  return (
    <ol className={styles.board}>
      {ranked.map((p, i) => {
        const a = getAvatar(p.avatarId);
        const time = timeOf(p);
        return (
          <li key={p.id} className={[styles.row, p.finishedAt ? styles.rowDone : ""].join(" ")} data-player={p.nickname}>
            <span className={[styles.rank, i < 3 ? styles[`rank${i + 1}`] : ""].join(" ")}>{i + 1}</span>
            {a && <AvatarHeadshot avatar={a} size={44} />}
            <span className={styles.name}>{p.nickname}</span>
            <span className={styles.track} role="img" aria-label={`${p.score} of ${TOTAL_STEPS} missions done`}>
              {WORLDS.map((w, wi) => (
                <span key={w.id} className={styles.world} style={{ ["--accent" as string]: w.accent }}>
                  {[0, 1, 2, 3].map((m) => (
                    <span key={m} className={wi * 4 + m < p.score ? styles.stepOn : styles.step} />
                  ))}
                </span>
              ))}
            </span>
            <span className={styles.where}>{time ? `Finished in ${time}` : isLive ? whereIs(p) : `${p.score} of ${TOTAL_STEPS} missions`}</span>
            <span className={styles.stars} aria-label={`${p.stars} stars`}>
              {WORLDS.map((w, si) => (
                <CyberStar key={w.id} size={24} state={si < p.stars ? "found" : "empty"} />
              ))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
