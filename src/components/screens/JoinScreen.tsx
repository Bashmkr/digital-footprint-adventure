"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AvatarOption } from "@/components/characters/AvatarOption";
import { Digi } from "@/components/characters/Digi";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { ScreenShell } from "@/components/layout/ScreenShell";
import { StepDots } from "@/components/layout/StepDots";
import { Wordmark } from "@/components/layout/Wordmark";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { AVATARS, type AvatarId } from "@/lib/assets";
import { usePlayer } from "@/lib/player";
import {
  NICKNAME_MAX,
  ROOM_CODE_LENGTH,
  cleanNickname,
  cleanRoomCode,
  isNicknameValid,
  isRoomCodeValid,
} from "@/lib/validation";
import styles from "./JoinScreen.module.css";

type Step = 0 | 1 | 2;

/** What Digi says on each step (short, simple English: §3.4, §3.5). */
const DIGI_SAYS: Record<Step, string> = {
  0: "Type the code your teacher shows you.",
  1: "What is your name?",
  2: "Pick your explorer!",
};

/**
 * Student join screen (Phase 1, screen 2).
 * One task per step: room code → nickname → avatar → Join Game.
 * Visual only: the room code is not checked against a server yet.
 */
export function JoinScreen() {
  const router = useRouter();
  const { player, join } = usePlayer();
  const [step, setStep] = useState<Step>(0);
  const [roomCode, setRoomCode] = useState("");
  const [nickname, setNickname] = useState("");
  const [avatarId, setAvatarId] = useState<AvatarId | null>(null);
  const prefilled = useRef(false);
  const fieldRef = useRef<HTMLInputElement>(null);

  // If the student comes back from the lobby, keep what they typed.
  useEffect(() => {
    if (player && !prefilled.current) {
      prefilled.current = true;
       
      setRoomCode(player.roomCode);
      setNickname(player.nickname);
      setAvatarId(player.avatarId);
       
    }
  }, [player]);

  useEffect(() => {
    fieldRef.current?.focus({ preventScroll: true });
  }, [step]);

  const canContinue =
    step === 0 ? isRoomCodeValid(roomCode) : step === 1 ? isNicknameValid(nickname) : avatarId !== null;

  const goNext = () => {
    if (!canContinue) return;
    if (step < 2) {
      setStep((step + 1) as Step);
      return;
    }
    join({ roomCode, nickname: nickname.trim(), avatarId: avatarId! });
    router.push("/lobby");
  };

  const goBack = () => {
    if (step === 0) router.push("/");
    else setStep((step - 1) as Step);
  };

  return (
    <ScreenShell
      header={
        <>
          <Wordmark size="sm" as="p" />
          <StepDots total={3} current={step} />
        </>
      }
      className={styles.screen}
    >
      <div className={styles.layout}>
        <aside className={styles.guide}>
          <SpeechBubble key={step} text={DIGI_SAYS[step]} tail="bottom" className={styles.bubble} />
          <Digi className={styles.digi} priority sizes="(max-width: 900px) 30vw, 20vw" />
        </aside>

        <form
          className={styles.card}
          onSubmit={(event) => {
            event.preventDefault();
            goNext();
          }}
          aria-label="Join the adventure"
        >
          <div className={styles.body}>
            {step === 0 && (
              <TextField
                ref={fieldRef}
                id="room-code"
                label="Room code"
                code
                value={roomCode}
                onChange={(e) => setRoomCode(cleanRoomCode(e.target.value))}
                placeholder={"•".repeat(ROOM_CODE_LENGTH)}
                inputMode="text"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                hint={`${ROOM_CODE_LENGTH} letters or numbers`}
              />
            )}

            {step === 1 && (
              <TextField
                ref={fieldRef}
                id="nickname"
                label="Your name"
                value={nickname}
                onChange={(e) => setNickname(cleanNickname(e.target.value))}
                placeholder="First name"
                autoComplete="off"
                autoCapitalize="words"
                spellCheck={false}
                maxLength={NICKNAME_MAX}
                hint="Use your first name or a nickname."
              />
            )}

            {step === 2 && (
              <fieldset className={styles.avatars}>
                <legend className="visually-hidden">Pick your explorer</legend>
                {AVATARS.map((avatar) => (
                  <AvatarOption
                    key={avatar.id}
                    avatar={avatar}
                    name="avatar"
                    selected={avatarId === avatar.id}
                    onSelect={(a) => setAvatarId(a.id)}
                  />
                ))}
              </fieldset>
            )}
          </div>

          <div className={styles.actions}>
            <Button variant="secondary" icon="back" onClick={goBack}>
              Back
            </Button>
            {step < 2 ? (
              <Button type="submit" icon="next" iconPosition="end" disabled={!canContinue}>
                Next
              </Button>
            ) : (
              <Button type="submit" size="lg" icon="rocket" disabled={!canContinue}>
                Join Game
              </Button>
            )}
          </div>
        </form>
      </div>
    </ScreenShell>
  );
}
