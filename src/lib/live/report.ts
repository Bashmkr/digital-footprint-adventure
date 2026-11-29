import type { WorldId } from "../assets";
import type { Player } from "../player";
import { live } from "./index";

/**
 * Sends the student's progress to the teacher's live dashboard (live class mode only).
 * Progress is merged here, so the world/mission and the finished worlds can be
 * reported from different places. Sends are queued, so updates arrive in order.
 */
type State = { world: WorldId | null; mission: number; completed: WorldId[] };
let state: State = { world: null, mission: 0, completed: [] };
let owner = "";
let queue: Promise<void> = Promise.resolve();

export function reportLive(player: Player | null, patch: Partial<State>) {
  const server = live();
  if (!server || !player?.live) return;
  const id = player.live.id;
  if (owner !== id) {
    owner = id;
    state = { world: null, mission: 0, completed: [] };
  }
  state = { ...state, ...patch };
  const snapshot = { ...state, completed: [...state.completed] };
  const ticket = player.live;
  queue = queue
    .then(() => server.report(ticket, snapshot.world, snapshot.mission, snapshot.completed))
    .catch(() => {
      // Offline for a moment: the next report sends the full state again.
    });
}
