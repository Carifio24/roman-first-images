import { computed, Ref, ref, watch } from "vue";

function clamp(value: number, minValue: number, maxValue: number): number {
  return Math.min(maxValue, Math.max(minValue, value));
}

type TourStepSetupFunction<O> = (step: number, oldStep?: number, options?: O) => Promise<void>;

export interface TourSheetProps<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>> {
    /** The tour object to use in the component. */
    tour: Tour<O, S>;
    /** Whether to apply small-size classes to the component. */
    smallSize?: boolean;
    /** Whether to show the tour step dots. */
    showBreadcrumbs?: boolean;
    /** Whether to show the next button on the last tour step. */
    showNextOnLastStep?: boolean;
    /** Whether to show the back button on the first tour step. */
    showBackOnFirstStep?: boolean;
    /** The text to use for the "Next" buttons */
    nextText?: string;
    /** The text to use for the "Back" buttons */
    backText?: string;
    /** If true, the next button is disabled. */
    disableNext?: boolean;
    /** If true, the previous button is disabled. */
    disablePrevious?: boolean;
    /** Whether to show the close icon in the corner*/
    showClose?: boolean;
    /**
     * Whether to show the Back/Next row.
     * Set to off for callers to only show the box -
     * `controls` slot won't do it, since a slot rendering nothing falls back to
     * its default content
     */
    showControls?: boolean;
    /** The color to use for the buttons and active dot. Should be a valid CSS color. */
    accentColor?: string;
    /** The color to use for the border. Should be a valid CSS color */
    borderColor?: string;
    /** The color to use for the card background. Should be a valid CSS color. */
    backgroundColor?: string;
    /** The color to use for the text. Should be a valid CSS color. */
    textColor?: string;
    /** The size to use for the font. Should be a valid CSS font size. */
    fontSize?: string;
}

export interface BaseTourStepContent<O extends BaseTourStepOptions & Partial<O>> {
  id: string;
  title: string;
  text: string[];
  instaText?: string;
  setup?: TourStepSetupFunction<O>;
  awaitSetup?: boolean;
}

export interface UseTourOptions<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>> {
  steps: S[];
  initialStep?: number;
  /** run the initial step's setup() as soon as the tour is created. Default: false */
  autostart?: boolean;
}

export interface BaseTourStepOptions {
  force?: boolean;
  instant?: boolean;
}

export interface Tour<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>> {
  stepID: Ref<string>;
  stepIndex: Ref<number>;
  steps: S[];
  length: number;
  stepContent: Ref<S>;
  goToStep: (step: number, options?: O) => Promise<void>;
  next: () => Promise<void>;
  previous: () => Promise<void>;
};

export function useTour<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>>(options: UseTourOptions<O,S>): Tour<O,S> {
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

  async function goToStep(newStep: number | string, options?: O) {
    console.log("gotostep", newStep);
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
    updateStep(stepIndex.value, stepIndex.value);
  }

  watch(stepIndex, (newStep: number, oldStep: number) => {
    updateStep(newStep, oldStep);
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
