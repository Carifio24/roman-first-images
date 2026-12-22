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

const MODIFIERS = ["ctrl", "alt", "shift", "meta"] as const;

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
  rollMax?: number;
  rollAcceleration?: number;
}

interface ModifierState {
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
  meta: boolean;
}

export class WWTKeyboardController {

  store: WWTEngineStore;
  moveAmount: number;
  zoomFactor: number;
  target: EventTarget;

  #modifierState: ModifierState;
  #actions: Record<Action,Handler>;
  #actionKeys: ActionKeys;
  #keysPressed: Set<string>;
  #rollAmount: number;
  #rollMax: number;
  #rollAcceleration: number;

  // eslint-disable-next-line @typescript-eslint/naming-convention
  static ACTIONS = ACTIONS;

  constructor(
    store: WWTEngineStore,
    target?: EventTarget,
    options?: WWTKeyboardOptions,
  ) {
    this.store = store;
    this.#modifierState = { ctrl: false, alt: false, shift: false, meta: false };
    this.#actionKeys = {
      zoomIn: options?.zoomIn ?? [{ code: "KeyI" }],
      zoomOut: options?.zoomOut ?? [{ code: "KeyO" }],
      moveUp: options?.moveUp ?? [{ code: "KeyW" }],
      moveLeft: options?.moveLeft ?? [{ code: "KeyA" }],
      moveDown: options?.moveDown ?? [{ code: "KeyS" }],
      moveRight: options?.moveRight ?? [{ code: "KeyD" }],
      rollClockwise: options?.rollClockwise ?? [{ code: "KeyQ" }],
      rollCounterClockwise: options?.rollCounterClockwise ?? [{ code: "KeyE" }],
    };
    this.moveAmount = options?.moveAmount ?? 10;
    this.zoomFactor = options?.zoomFactor ?? 1.1;
    this.#rollMax = Math.abs(options?.rollMax ?? 75);
    this.#rollAcceleration = options?.rollAcceleration ?? 0.7;
    this.#rollAmount = 0;

    this.#actions = {
      zoomIn: () => store.zoom(this.zoomFactor),
      zoomOut: () => store.zoom(1 / this.zoomFactor),
      moveUp: () => store.move({ x: 0, y: this.moveAmount }),
      moveDown: () => store.move({ x: 0, y: -this.moveAmount }),
      moveLeft: () => store.move({ x: this.moveAmount, y: 0 }),
      moveRight: () => store.move({ x: -this.moveAmount, y: 0 }),
      rollClockwise: () => store.tilt({ x: -this.#rollAmount, y: -this.#rollAmount }),
      rollCounterClockwise: () => store.tilt({ x: this.#rollAmount, y: this.#rollAmount }),
    };
    this.#keysPressed = new Set();

    this.target = target ?? window;

    this.target.addEventListener("keydown", this.keydownHandler.bind(this) as EventListener);
    this.target.addEventListener("keyup", this.keyupHandler.bind(this) as EventListener);
    this.store.waitForReady().then(() => {
      this.store.addFrameCallback(() => {
        this.doActions();
      });
    });
  }

  #roll() {
    this.store.tilt({ x: this.#rollAmount, y: this.#rollAmount });
  }

  keydownHandler(event: KeyboardEvent) {
    this.#keysPressed.add(event.code);
    this.#updateModifierState(event);
  }

  keyupHandler(event: KeyboardEvent) {
    this.#keysPressed.delete(event.code);
    this.#updateModifierState(event);
  }

  #updateRollAmount() {
    const accCW = this.#actionSatisfied("rollClockwise") ? 1 : 0;
    const accCCW = this.#actionSatisfied("rollCounterClockwise") ? -1 : 0;
    const rollSign = Math.sign(this.#rollAmount);
    let acceleration: number;
    if (accCW === 0 && accCCW === 0) {
      if (this.#rollAmount === 0) {
        return;
      }
      acceleration = (rollSign >= 0 ? -1 : 1) * 10;
    } else {
      acceleration = accCW + accCCW;
    }
    const rollAmount = this.#rollAmount + this.#rollAcceleration * acceleration;
    const rollAbs = Math.min(this.#rollMax, Math.abs(rollAmount));
    const accelerationSign = Math.sign(acceleration);
    if (rollSign !== accelerationSign && rollSign !== 0) {
      this.#rollAmount = 0;
    } else {
      this.#rollAmount = rollAmount > 0 ? rollAbs : -rollAbs;
    }
  }

  #modifierSatisfied(info: KeyPressInfo, modifier: keyof ModifierState) {
    return !info[modifier] || this.#modifierState[modifier];
  }

  #infoSatisfied(info: KeyPressInfo) {
    if (!(this.#keysPressed.has(info.code) || !!info.modifiers)) {
      return false;
    }
    return MODIFIERS.every(mod => this.#modifierSatisfied(info, mod));
  }

  static #eventModifierSatisfied(event: KeyboardEvent, info: KeyPressInfo, modifier: keyof ModifierState) {
    return !info[modifier] || event[`${modifier}Key`];
  }

  static #matchesInfo(event: KeyboardEvent, info: KeyPressInfo) {
    if (event.code !== info.code) return false;

    let match = true;
    if (info.modifiers) {
      match = MODIFIERS.every(modifier => WWTKeyboardController.#eventModifierSatisfied(event, info, modifier));
    }
    return match;
  }

  matchesActions(event: KeyboardEvent, actions?: readonly Action[]) {
    const actionsToCheck = actions ?? ACTIONS;
    for (const action of actionsToCheck) {
      const keys = this.#actionKeys[action];
      for (const key of keys) {
        if (WWTKeyboardController.#matchesInfo(event, key)) return true;
      }
    }
    return false;
  }

  satisfied(event: KeyboardEvent) {
    return this.#infoSatisfied(WWTKeyboardController.eventInfo(event));
  }

  static createModifierState(event: KeyboardEvent) {
    return {
      ctrl: event.ctrlKey,
      alt: event.altKey,
      shift: event.shiftKey,
      meta: event.metaKey,
    };
  }

  static eventInfo(event: KeyboardEvent): KeyPressInfo {
    return {
      code: event.code,
      modifiers: this.createModifierState(event),
    };
  }

  #updateModifierState(event: KeyboardEvent) {
    this.#modifierState = WWTKeyboardController.createModifierState(event);
  }

  #actionSatisfied(action: Action) {
    const keys = this.#actionKeys[action];
    return keys.some(key => this.#infoSatisfied(key));
  }

  doActions() {
    let rolled = false;
    for (const action of ACTIONS) {
      if (action == "rollClockwise" || action == "rollCounterClockwise") {
        if (!rolled) {
          this.#updateRollAmount();
          this.#roll();
          rolled = true;
        }
        continue;
      }
      if (this.#actionSatisfied(action)) {
        this.#actions[action]();
      }
    }
  }
}
