import { engineStore } from "@wwtelescope/engine-pinia";

type WWTEngineStore = ReturnType<typeof engineStore>;

const ACTIONS = [
  "zoomIn",
  "zoomOut",
  "moveUp",
  "moveDown",
  "moveLeft",
  "moveRight",
  "rollClockwise",
  "rollCounterClockwise",
] as const;

type Action = typeof ACTIONS[number];
type Handler = () => void;

interface KeyPressInfo {
  code: string;
  modifiers?: Partial<ModifierState>;
}

type ActionKeys = Record<Action,KeyPressInfo[]>;

export type WWTKeyboardOptions = Partial<ActionKeys> & {
  moveAmount?: number;
  zoomFactor?: number;
}

interface ModifierState {
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
  meta: boolean;
}

export class WWTKeyboardController {

  store: WWTEngineStore;
  modifierState: ModifierState;
  actions: Record<Action,Handler>;
  actionKeys: ActionKeys;
  moveAmount: number;
  tiltAmount: number;
  zoomFactor: number;
  target: EventTarget;
  keysPressed: Set<string>;

  constructor(
    store: WWTEngineStore,
    target?: EventTarget,
    options?: WWTKeyboardOptions,
  ) {
    this.store = store;
    this.modifierState = { ctrl: false, alt: false, shift: false, meta: false };
    this.actionKeys = {
      zoomIn: options?.zoomIn ?? [{ code: "KeyI" }],
      zoomOut: options?.zoomOut ?? [{ code: "KeyO" }],
      moveUp: options?.moveUp ?? [{ code: "KeyW" }],
      moveLeft: options?.moveLeft ?? [{ code: "KeyA" }],
      moveDown: options?.moveDown ?? [{ code: "KeyS" }],
      moveRight: options?.moveRight ?? [{ code: "KeyD" }],
      rollClockwise: options?.rollClockwise ?? [{ code: "KeyQ" }],
      rollCounterClockwise: options?.rollCounterClockwise ?? [{ code: "KeyE" }],
    };
    this.moveAmount = options?.moveAmount ?? 20;
    this.zoomFactor = options?.zoomFactor ?? 1.3;
    this.tiltAmount = 15;
    this.keysPressed = new Set();

    this.actions = {
      zoomIn: () => store.zoom(this.zoomFactor),
      zoomOut: () => store.zoom(1 / this.zoomFactor),
      moveUp: () => store.move({ x: 0, y: this.moveAmount }),
      moveDown: () => store.move({ x: 0, y: -this.moveAmount }),
      moveLeft: () => store.move({ x: -this.moveAmount, y: 0 }),
      moveRight: () => store.move({ x: this.moveAmount, y: 0 }),
      rollClockwise: () => store.tilt({ x: this.tiltAmount, y: this.tiltAmount }),
      rollCounterClockwise: () => store.tilt({ x: -this.tiltAmount, y: -this.tiltAmount }),
    };

    this.target = target ?? window;

    this.target.addEventListener("keydown", (event: KeyboardEvent) => {
      this.keysPressed.add(event.code);
      this.updateModifierState(event);
    });

    this.target.addEventListener("keyup", (event: KeyboardEvent) => {
      this.keysPressed.delete(event.code);
      this.updateModifierState(event);
    });

    this.store.addFrameCallback(() => {
      this.doActions();
    });
  }

  modifierSatisfied(info: KeyPressInfo, modifier: keyof ModifierState) {
    return !info[modifier] || this.modifierState[modifier];
  }

  satisfied(info: KeyPressInfo) {
    if (!(this.keysPressed.has(info.code) || info.modifiers)) {
      return false;
    }
    const modifiers = ["ctrl", "alt", "shift", "meta"] as const;
    return modifiers.every(mod => this.modifierSatisfied(info, mod));
  }

  updateModifierState(event: KeyboardEvent) {
    this.modifierState = {
      ctrl: event.ctrlKey,
      alt: event.altKey,
      shift: event.shiftKey,
      meta: event.metaKey,
    };
  }

  doActions() {
    for (const action of ACTIONS) {
      const keys = this.actionKeys[action];
      if (keys.some(this.satisfied)) {
        this.actions[action]();
      }
    }
  }
}
