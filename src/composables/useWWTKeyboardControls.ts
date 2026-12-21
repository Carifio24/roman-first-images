import { engineStore } from "@wwtelescope/engine-pinia";

/** Class representing a key press */
export class KeyPressInfo {
  /** The code of the key that was pressed */
  code: string;
  /** Whether the control modifier was pressed */
  ctrl: boolean;
  /** Whether the alt modifier was pressed */
  alt: boolean;
  /** Whether the shift modifier was pressed */
  shift: boolean;
  /** Whether the meta modifier was pressed */
  meta: boolean;

  /**
    * Create an instance of key press information
    * @param code The key code describing the keypress
    * @param modifiers An object of boolean values describing which modifier keys were pressed down
    */
  constructor(
    code: string,
    modifiers?: {
      ctrl?: boolean;
      alt?: boolean;
      shift?: boolean;
      meta?: boolean;
    }
  ) {
    this.code = code;
    this.ctrl = modifiers?.ctrl ?? false;
    this.alt = modifiers?.alt ?? false;
    this.shift = modifiers?.shift ?? false;
    this.meta = modifiers?.meta ?? false;
  }

  static fromEvent(event: KeyboardEvent) {
    return new KeyPressInfo(event.code, {
      ctrl: event.ctrlKey,
      alt: event.altKey,
      shift: event.shiftKey,
      meta: event.metaKey,
    });
  }

  /**
    * Determine whether a keyboard event matches this key press information
    * @param event - The keyboard event to test
    * @returns Whether or not the given event matches
    */
  matches(event: KeyboardEvent): boolean {
    return (
      event.code === this.code &&
      event.ctrlKey === this.ctrl &&
      event.altKey === this.alt &&
      event.shiftKey === this.shift &&
      event.metaKey === this.meta
    );
  }

  same(other: KeyPressInfo): boolean {
    return(
      other.code === this.code &&
      other.ctrl === this.ctrl &&
      other.alt === this.alt &&
      other.shift === this.shift &&
      other.meta === this.meta
    );
  }

  hash(): string {
    return `${this.code}_C${this.ctrl ? 1 : 0}A${this.alt ? 1 : 0}S${this.shift ? 1 : 0}M${this.meta ? 1 : 0}`;
  }
}

/** Type describing the possible WWT actions */
type ActionType = WWTKeyboardControlHandler["actionTypes"][number];

interface WWTKeyboardControlOptions {
  target?: Window | HTMLElement;
  zoomIn?: KeyPressInfo[];
  /** A list of key presses that should result in zooming out */
  zoomOut?: KeyPressInfo[];
  /** A value describing how much to change the zoom by on a zoom press. Larger means a larger zoom change */
  zoomFactor?: number;
  /** A list of key presses that should result in moving the view up */
  moveUp?: KeyPressInfo[];
  /** A list of key presses that should result in moving the view down */
  moveDown?: KeyPressInfo[];
  /** A list of key presses that should result in moving the view left */
  moveLeft?: KeyPressInfo[];
  /** A list of key presses that should result in moving the view right */
  moveRight?: KeyPressInfo[];
  /** A value describing how much to move on a movement press. Larger means more movement. */
  moveAmount?: number;
  /** A list of key presses that should result in rotating the view clockwise */
  rollClockwise?: KeyPressInfo[];
  /** A list of key presses that should result in rotating the view counterclockwise */
  rollCounterClockwise?: KeyPressInfo[];
}

/**
  * Class describing keyboard control settings for WorldWide Telescope actions
  */
export class WWTKeyboardControlHandler {
  store: WWTEngineStore;
  moveAmount: number;
  zoomFactor: number;
  target: Window | HTMLElement;
  actionKeys: Record<ActionType, KeyPressInfo[]>;
  actionHashes: Record<ActionType, string[]>;
  keysPressed: Set<string>;
  rollAmount: number;

  constructor(
    store: WWTEngineStore,
    options?: WWTKeyboardControlOptions,
  ) {
    this.store = store;
    this.target = options?.target ?? window;
    this.actionKeys = {
      zoomIn: options?.zoomIn ?? [new KeyPressInfo("KeyI")],
      zoomOut: options?.zoomOut ?? [new KeyPressInfo("KeyO")],
      moveUp: options?.moveUp ?? [new KeyPressInfo("KeyW")],
      moveDown: options?.moveDown ?? [new KeyPressInfo("KeyD")],
      moveLeft: options?.moveLeft ?? [new KeyPressInfo("KeyA")],
      moveRight: options?.moveRight ?? [new KeyPressInfo("KeyS")],
      rollClockwise: options?.rollClockwise ?? [new KeyPressInfo("KeyQ")],
      rollCounterClockwise: options?.rollCounterClockwise ?? [new KeyPressInfo("KeyE")],
    }
    this.actionHashes = {} as Record<ActionType, string[]>;
    for (const [actionType, keys] of Object.entries(this.actionKeys)) {
      this.actionHashes[actionType] = keys.map(key => key.hash());
    }
    this.moveAmount = options?.moveAmount ?? 20;
    this.zoomFactor = options?.zoomFactor ?? 1.3;
    this.rollAmount = 15;
    this.keysPressed = new Set<string>();

    this.target.addEventListener("keydown", (event: KeyboardEvent) => {
      const info = KeyPressInfo.fromEvent(event);
      const hash = info.hash();
      for (const keys of Object.values(this.actionHashes)) {
        if (keys.includes(hash)) {
          this.keysPressed.add(hash);
          return;
        }
      }
    });

    this.target.addEventListener("keyup", (event: KeyboardEvent) => {
      const hash = KeyPressInfo.fromEvent(event).hash();
      this.keysPressed.delete(hash);
    });
  }

  // This is to make sure that we can't make a listener for an action type that doesn't exist
  readonly actionTypes = [
    "zoomIn",
    "zoomOut",
    "moveUp",
    "moveDown",
    "moveLeft",
    "moveRight",
    "rollClockwise",
    "rollCounterClockwise",
  ] as const;

  readonly actions: Record<ActionType, () => void> = {
    zoomIn: () => this.doZoom(true),
    zoomOut: () => this.doZoom(false),
    moveUp: () => this.doMove(0, this.moveAmount),
    moveDown: () => this.doMove(0, -this.moveAmount),
    moveLeft: () => this.doMove(-this.moveAmount, 0),
    moveRight: () => this.doMove(this.moveAmount, 0),
    rollClockwise: () => this.doTilt(-this.rollAmount, -this.rollAmount),
    rollCounterClockwise: () => this.doTilt(this.rollAmount, this.rollAmount),
  };

  doZoom(zoomIn: boolean) {
    const factor = zoomIn ? 1 / this.zoomFactor : this.zoomFactor;
    this.store.zoom(factor);
  }

  doMove(x: number, y: number) {
    this.store.move({ x, y });
  }

  doTilt(x: number, y: number) {
    this.store.tilt({ x, y });
  }

  keyPressed(info: KeyPressInfo) {
    const hash = info.hash();
    return this.keysPressed.has(hash);
  }

  doActions() {
    if (this.keysPressed.size === 0) return;

    for (const actionType in this.actionTypes) {
      const hashes = this.actionHashes[actionType as ActionType];
      if (hashes.some(info => this.keyPressed(info))) {
        this.actions[actionType as ActionType]();
      }
    }
  }

  addListener(
    target: EventTarget,
    actionName: ActionType,
    action: () => void,
  ) {
    target.addEventListener("keyup", (event: KeyboardEvent) => {
      const keyInfo = KeyPressInfo.fromEvent(event);
      for (const info of this.keysPressed) {
        if (keyInfo.same(info)) {
          this.keysPressed.delete(info);
        }
      }
    });

    this.store.addFrameCallback(() => this.doActions());
  }
}

type WWTEngineStore = ReturnType<typeof engineStore>;
/**
  * A composable that sets up WWT keyboard controls.
  * @param store The WWT engine's Pinia store
  * @param element The element on which to attach the keyboard listeners. Uses the browser window if none is given
  * @returns The `KeyboardControlSettings` instance that was used to create the listeners
  */
export function useWWTKeyboardControls(store: WWTEngineStore, element?: Window | HTMLElement): WWTKeyboardControlHandler {
  const root = element || window;
  const kcs = new WWTKeyboardControlHandler({});
  const keysPressed = new Set();
  root.addEventListener(
    "keydown",
    kcs.makeListener("zoomIn", () => doZoom(store, true)) as EventListener
  );
  root.addEventListener(
    "keydown",
    kcs.makeListener("zoomOut", () => doZoom(store, false)) as EventListener
  );
  root.addEventListener(
    "keydown",
    kcs.makeListener("moveUp", () =>
      doMove(store, 0, kcs.moveAmount)
    ) as EventListener
  );
  root.addEventListener(
    "keydown",
    kcs.makeListener("moveDown", () =>
      doMove(store, 0, -kcs.moveAmount)
    ) as EventListener
  );
  root.addEventListener(
    "keydown",
    kcs.makeListener("moveLeft", () =>
      doMove(store, kcs.moveAmount, 0)
    ) as EventListener
  );
  root.addEventListener(
    "keydown",
    kcs.makeListener("moveRight", () =>
      doMove(store, -kcs.moveAmount, 0)
    ) as EventListener
  );

  return kcs;
}
