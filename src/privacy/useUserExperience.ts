import { ref, toValue, watch, type Ref, MaybeRef } from "vue";
import {
  API_BASE_URL,
  type UserExperienceRating,
} from "@cosmicds/vue-toolkit";

export interface UserExperienceSubmissionInfo {
    story_name: string;
    uuid: string;
    question: string;
    comments?: string;
    rating?: UserExperienceRating;
    dev?: boolean;
}

export interface UseUserExperienceRatingOptions {
  storyPrefix: string;
  uuid: MaybeRef<string>;
  apiKey: string;
  responseOptOut?: Ref<boolean | null>;
  timeout?: number;
  questions?: string[];
  debug?: boolean;
  /** defaults to the story prefix */
  storagePrefix?: string;
  mixin?: boolean;
  dev?: boolean;
}

export async function submitUserExperienceRating(
  info: UserExperienceSubmissionInfo,
  apiKey: string,
  url?: string
): Promise<Response | null> {
  const body: UserExperienceSubmissionInfo = {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    story_name: info.story_name, // doesn't actually get used
    uuid: info.uuid,
    question: info.question,
  };
  if (info.comments) {
    body.comments = info.comments;
  }
  if (info.rating) {
    body.rating = info.rating;
  }
  if (info.dev != undefined) {
    body.dev = info.dev;
  }
  const destination = url ?? `${API_BASE_URL}/${info.story_name}/user-experience`;
  return fetch(destination, {
    method: "PUT",
    body: JSON.stringify(body),
    headers: {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      "Authorization": apiKey,
      "Content-Type": "application/json",
    },
  })
    .catch(error => {
      console.error(error);
      return null;
    });
}

export function useUserExperienceRating(options: UseUserExperienceRatingOptions) {

  const responseOptOut = options.responseOptOut ?? ref(null);
  const dev = options.dev ?? false;

  const storagePrefix = options.storagePrefix ?? options.storyPrefix;
  const ratingOptOutKey = `${storagePrefix}-rating-optout` as const;
  const storyRatingUrl = (options.mixin === false)
    ? `${API_BASE_URL}/stories/user-experience/${options.storyPrefix}`
    : `${API_BASE_URL}/${options.storyPrefix}/user-experience`;

  const storedRatingOptOut = window.localStorage.getItem(ratingOptOutKey);
  const parsedRatingOptOut = typeof storedRatingOptOut === "string" ? storedRatingOptOut === "true" : null;
  const ratingOptOut = ref<boolean | null>(responseOptOut.value || parsedRatingOptOut);


  const showRating = ref(false);
  const showRatingPrivacyPolicy = ref(false);

  function debugLog(...args: unknown[]) {
    if (options.debug) {
      console.debug("[useUserExperienceRating]", ...args);
    }
  }

  function randomQuestion() {
    const questions = options.questions ?? [
      "Does this spark your curiosity?",
      "Are you learning something new?",
    ];
    const randIndex = Math.floor(Math.random() * questions.length);
    return questions[randIndex];
  }

  const question = ref(randomQuestion());

  const ratingTimeout = ref<ReturnType<typeof setTimeout> | null>(null);

  function clearRatingTimeout() {
    if (ratingTimeout.value !== null) {
      clearTimeout(ratingTimeout.value);
      ratingTimeout.value = null;
    }
  }

  async function checkForExistingRating() {
    const response = await fetch(`${storyRatingUrl}/${toValue(options.uuid)}?dev=${dev.toString()}`, {
      method: "GET",
      headers: {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        Authorization: options.apiKey,
      },
    });

    const content = await response.json();
    return response.status === 200 && (content.ratings?.length > 0);
  }

  async function initializePrompt() {
    if (ratingOptOut.value) {
      return;
    }

    let gaveRating = false;
    try {
      gaveRating = await checkForExistingRating();
    } catch (error) {
      console.error("Error checking if user has given a rating:", error);
    }

    if (!gaveRating) {
      clearRatingTimeout();
      ratingTimeout.value = setTimeout(() => {
        showRating.value = true;
      }, options.timeout ?? 90_000); // default to 90 seconds
    }
  }

  function dismiss() {
    showRating.value = false;
    clearRatingTimeout();
  }

  function optOut() {
    ratingOptOut.value = true;
    dismiss();
  }


  /** sends the rating/comments without closing the prompt, so a rating given before any comments are typed doesn't get lost */
  async function updateUserExperienceInfo(rating: UserExperienceRating | null, comments: string | null) {
    const info: UserExperienceSubmissionInfo = {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      story_name: options.storyPrefix,
      uuid: toValue(options.uuid),
      question: question.value,
      dev,
    };
    if (rating) {
      info.rating = rating;
    }
    if (comments) {
      info.comments = comments;
    }
    debugLog("Submitting user experience rating with info:", info);
    return submitUserExperienceRating(info, options.apiKey, storyRatingUrl)
      .then((response) => {
        if (!response || !response.ok) {
          throw new Error(`Failed to submit rating: ${response?.statusText ?? "No response"}`);
        }
        debugLog("Successfully submitted user experience rating", response);
      })
      .catch((error) => {
        console.error("Error submitting user experience rating:", error);
      });
  }

  if (responseOptOut) {
    watch(responseOptOut, (optOutValue) => {
      if (optOutValue) {
        showRating.value = false;
        clearRatingTimeout();
      }
    });
  }

  watch(ratingOptOut, (optingOut) => {
    if (optingOut === null) return;
    window.localStorage.setItem(ratingOptOutKey, String(optingOut));
    if (optingOut) {
      clearRatingTimeout();
    }
  });

  return {
    ratingOptOut,
    showRating,
    showRatingPrivacyPolicy,
    question,
    initializePrompt,
    dismiss,
    optOut,
    updateUserExperienceInfo,
  };
}
