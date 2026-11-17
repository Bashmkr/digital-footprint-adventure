"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AvatarOption } from "@/components/characters/AvatarOption";
import { CharacterImage } from "@/components/characters/CharacterImage";
import { Digi } from "@/components/characters/Digi";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { CodeSlots } from "@/components/game/CodeSlots";
import { NumberKeypad } from "@/components/game/NumberKeypad";
import { HoverPad } from "@/components/game/PortalRing";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { StepDots } from "@/components/layout/StepDots";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { TextField } from "@/components/ui/TextField";
import { AVATARS, getAvatar, type AvatarId } from "@/lib/assets";
import { DIGI_LINES, type DigiLineId } from "@/lib/digiLines";
import { usePlayer } from "@/lib/player";
import { ROOM_PARAM, readRoomParam } from "@/lib/roomLink";
import {
  NICKNAME_MAX,
  ROOM_CODE_LENGTH,
  cleanNickname,
  formatRoomCode,
  isNicknameValid,
  isRoomCodeValid,
} from "@/lib/validation";
import styles from "./JoinScreen.module.css";

type Step = 0 | 1 | 2;
type LinkState = "none" | "valid" | "invalid";

/**
 * Student join screen: room code (keypad or room link) → name → explorer → Join Game.
 * Visual only: the room code is not checked against a server yet.
 */
export function JoinScreen() {
  const router = useRouter();
  const params = useSearchParams();
  const { player, ready, join } = usePlayer();
  const [step, setStep] = useState<Step>(0);
  const [roomCode, setRoomCode] = useState("");
  const [link, setLink] = useState<LinkState>("none");
  const [nickname, setNickname] = useState("");
  const [avatarId, setAvatarId] = useState<AvatarId | null>(null);
  const initialised = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);

  // Read the room link once (?room=482913), otherwise restore what the child typed before.
  useEffect(() => {
    if (initialised.current || !ready) return;
    initialised.current = true;
    const fromLink = readRoomParam(params.get(ROOM_PARAM));
    /* eslint-disable react-hooks/set-state-in-effect */
    if (fromLink.kind === "valid") {
      setRoomCode(fromLink.code);
      setLink("valid");
      setStep(1);
    } else if (fromLink.kind === "invalid") {
      setLink("invalid");
    } else if (player) {
      setRoomCode(player.roomCode);
    }
    if (player) {
      setNickname(player.nickname);
      setAvatarId(player.avatarId);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [params, player, ready]);

  useEffect(() => {
    if (step === 1) nameRef.current?.focus({ preventScroll: true });
  }, [step]);

  const digiLine: DigiLineId =
    step === 0 ? (link === "invalid" ? "wrongLink" : "keypad") : step === 1 ? (link === "valid" ? "fromLink" : "name") : "explorer";

  const submitCode = useCallback(() => {
    if (isRoomCodeValid(roomCode)) setStep(1);
  }, [roomCode]);

  const changeRoom = () => {
    setRoomCode("");
    setLink("none");
    setStep(0);
  };

  const goBack = () => {
    if (step === 0) router.push("/");
    else setStep((step - 1) as Step);
  };

  const finish = () => {
    if (!isRoomCodeValid(roomCode) || !isNicknameValid(nickname) || !avatarId) return;
    join({ roomCode, nickname: nickname.trim(), avatarId });
    router.push("/lobby");
  };

  const chosen = getAvatar(avatarId);

  return (
    <AdventureFrame
      header={
        <GameHeader
          end={
            <>
              <StepDots total={3} current={step} />
              <SoundToggle />
            </>
          }
        />
      }
      className={styles.screen}
    >
      <div className={styles.layout}>
        <aside className={styles.guide}>
          <SpeechBubble line={digiLine} tail="bottom" speaker="Digi" className={styles.bubble} />
          <div className={[styles.stage, step === 2 && chosen ? styles.duo : ""].join(" ")}>
            <span className={styles.spot}>
              <HoverPad className={styles.pad} />
              <Digi className={styles.digi} priority mood={DIGI_LINES[digiLine].mood} sizes="(max-width: 900px) 25vw, 18vw" />
            </span>
            {step === 2 && chosen && (
              <span className={[styles.spot, styles.previewSpot].join(" ")}>
                <HoverPad className={styles.pad} />
                <span key={chosen.id} className={styles.preview}>
                  <CharacterImage image={chosen.image} alt="" className={styles.previewImg} sizes="15vw" />
                </span>
              </span>
            )}
          </div>
        </aside>

        <section className={styles.card} aria-label="Join the adventure">
          {step === 0 && (
            <div className={styles.codeStep}>
              <div className={styles.codeInfo}>
                <h1 className={styles.stepTitle}>Room code</h1>
                <CodeSlots value={roomCode} length={ROOM_CODE_LENGTH} label="Room code" />
                <p className={styles.hint}>{ROOM_CODE_LENGTH} numbers from your teacher</p>
                <Button variant="secondary" icon="back" onClick={goBack} className={styles.codeBack}>
                  Back
                </Button>
              </div>
              <NumberKeypad value={roomCode} length={ROOM_CODE_LENGTH} onChange={setRoomCode} onSubmit={submitCode} />
            </div>
          )}

          {step === 1 && (
            <form
              className={styles.step}
              onSubmit={(e) => {
                e.preventDefault();
                if (isNicknameValid(nickname)) setStep(2);
              }}
            >
              <div className={styles.roomChip}>
                <span className={styles.roomOk} aria-hidden="true">
                  <Icon name="check" size={24} />
                </span>
                <span>
                  Room <strong>{formatRoomCode(roomCode)}</strong>
                </span>
                <button type="button" className={styles.changeRoom} onClick={changeRoom}>
                  <Icon name="edit" size={22} />
                  Change room
                </button>
              </div>
              <TextField
                ref={nameRef}
                id="nickname"
                label="Your name"
                value={nickname}
                onChange={(e) => setNickname(cleanNickname(e.target.value))}
                placeholder="First name"
                autoComplete="off"
                autoCapitalize="words"
                spellCheck={false}
                maxLength={NICKNAME_MAX}
                enterKeyHint="next"
                hint="Use your first name or a nickname."
              />
              <div className={styles.actions}>
                <Button variant="secondary" icon="back" onClick={goBack}>
                  Back
                </Button>
                <Button type="submit" icon="next" iconPosition="end" disabled={!isNicknameValid(nickname)}>
                  Next
                </Button>
              </div>
            </form>
          )}

          {step === 2 && (
            <div className={styles.step}>
              <fieldset className={styles.avatars}>
                <legend className={styles.stepTitle}>Pick your explorer</legend>
                <div className={styles.avatarGrid}>
                  {AVATARS.map((avatar) => (
                    <AvatarOption
                      key={avatar.id}
                      avatar={avatar}
                      name="avatar"
                      selected={avatarId === avatar.id}
                      onSelect={(a) => setAvatarId(a.id)}
                    />
                  ))}
                </div>
              </fieldset>
              <div className={styles.actions}>
                <Button variant="secondary" icon="back" onClick={goBack}>
                  Back
                </Button>
                <Button size="lg" icon="rocket" onClick={finish} disabled={!avatarId}>
                  Join Game
                </Button>
              </div>
            </div>
          )}
        </section>
      </div>
    </AdventureFrame>
  );
}
