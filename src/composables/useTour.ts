import { computed, Ref, ref, watch } from "vue";

function clamp(value: number, minValue: number, maxValue: number): number {
  return Math.min(maxValue, Math.max(minValue, value));
}

type TourStepSetupFunction<O> = (step: number, oldStep?: number, options?: O) => Promise<void>;

export interface BaseTourStepContent<O extends BaseTourStepOptions> {
  id: string;
  title: string;
  text: string[];
  instaText?: string;
  setup?: TourStepSetupFunction<O>;
  awaitSetup?: boolean;
}

export interface UseTourOptions<O extends BaseTourStepOptions, S extends BaseTourStepContent<O>> {
  steps: S[];
  initialStep?: number;
  /** run the initial step's setup() as soon as the tour is created. Default: false */
  autostart?: boolean;
}

export interface BaseTourStepOptions {
  force?: boolean;
}

export interface Tour<O extends BaseTourStepOptions, S extends BaseTourStepContent<O>> {
  stepID: Ref<string>;
  stepIndex: Ref<number>;
  steps: S[];
  length: number;
  stepContent: Ref<S>;
  goToStep: (step: number, options: O) => Promise<void>;
  next: () => Promise<void>;
  previous: () => Promise<void>;
};

export function useTour<O extends BaseTourStepOptions, S extends BaseTourStepContent<O>>(options: UseTourOptions<O,S>): Tour<O,S> {
  const steps = options.steps;
  const stepNumber = clamp(options.initialStep ?? 0, 0, steps.length - 1);
  const stepIndex = ref(stepNumber);
  const stepContent = computed(() => steps[stepIndex.value]);
  const length = steps.length;

  const stepID = computed({
    get(): string {
      return steps[stepIndex.value].id;
    },
    set(id: string) {
      const index = steps.findIndex(s => s.id === id);
      if (index > -1) {
        stepIndex.value = index;
      } else {
        console.warn(`No step found with ID ${id}`);
      }
    }
  });

  async function goToStep(newStep: number | string, options: O) {
    console.log("gotostep");
    if (typeof newStep === "number") {
      return updateStep(newStep, stepIndex.value, options);
    } else {
      const index = steps.findIndex(s => s.id === newStep);
      if (index > -1) {
        return updateStep(index, stepIndex.value, options);
      }
      console.warn(`No step found with ID ${newStep}`);
    }
  }

  async function updateStep(newStep: number, oldStep?: number, options?: O) {
    const clampedNew = clamp(newStep, 0, steps.length - 1);
    if (clampedNew === oldStep && !options?.force) {
      return;
    }

    const newStepContent = steps[clampedNew];
    const setup = newStepContent.setup;
    if (setup) {
      if (newStepContent.awaitSetup ?? true) {
        await setup(clampedNew, oldStep, options);
      } else {
        setup(clampedNew, oldStep, options);
      }
    }
    stepIndex.value = newStep;
  }

  if (options.autostart) {
    updateStep(stepIndex.value, stepIndex.value, {});
  }

  watch(stepIndex, (newStep: number, oldStep: number) => {
    updateStep(newStep, oldStep, {});
  });

  async function next() {
    stepIndex.value += 1;
  }

  async function previous() {
    stepIndex.value -= 1;
  }

  return {
    steps,
    stepIndex,
    stepID,
    length,
    stepContent,
    goToStep,
    previous,
    next,
  };

}
