import { onMounted, ref, watch, type WatchSource, type Ref } from "vue";

interface BaseUseLocalStorageOptions<T> {
  key: string;
  autosave?: boolean;
  // false: the stored value isn't put into the ref as the component mounts, only when updateFromStore is called
  loadOnMount?: boolean;
  waitFor?: Promise<void>;
  deserializer: (s: string | null) => T | null;
  serializer?: (t: T) => string;
  storage?: Storage;
}

interface CreatedUseLocalStorageOptions<T> extends BaseUseLocalStorageOptions<T> {
  defaultValue: T;
}

interface ManagedUseLocalStorageOptions<T> extends BaseUseLocalStorageOptions<T> {
  ref: Ref<T>;
}

interface GetSetUseLocalStorageOptions<T> extends BaseUseLocalStorageOptions<T> {
  get: () => T;
  set: (t: T) => void;
}

type UseLocalStorageOptions<T> = CreatedUseLocalStorageOptions<T> | ManagedUseLocalStorageOptions<T> | GetSetUseLocalStorageOptions<T>;

export function useLocalStorage<T>(options: UseLocalStorageOptions<T>) {
  const stringifier = options?.serializer ?? String;
  const storage = options?.storage ?? window.localStorage;
  const autosave = options.autosave ?? true;
  const loadOnMount = options.loadOnMount ?? true;

  function getStoredValue() {
    try {
      return options.deserializer(storage.getItem(options.key));
    } catch {
      console.warn(`Error retrieving value for ${options.key}`);
      if ("defaultValue" in options) {
        return options.defaultValue;
      }
      return null;
    }
  }

  function storeValue(value: T) {
    try {
      storage.setItem(options.key, stringifier(value));
    } catch {
      console.warn(`Error storing value for ${options.key}`);
    }
  }

  let source: WatchSource<T>;
  let get: () => T;
  let set: (t: T) => void;
  if ("ref" in options) {
    source = options.ref;
    get = () => options.ref.value;
    set = (t: T) => { options.ref.value = t; };
  } else if ("defaultValue" in options) {
    const reference = ref<T>(options.defaultValue) as Ref<T>;
    source = reference;
    get = () => reference.value;
    set = (t: T) => { reference.value = t; };
  } else {
    source = options.get;
    get = options.get;
    set = options.set;
  }

  function updateStore() {
    storeValue(get());
  }

  // with a fallback, nothing stored sets that instead (otherwise it's left as it is)
  function updateFromStore(fallback?: T) {
    const storedValue = getStoredValue();
    if (storedValue != null) {
      set(storedValue);
    } else if (fallback !== undefined) {
      set(fallback);
    } else if ("defaultValue" in options) {
      set(options.defaultValue);
    }
  }

  onMounted(() => {
    if (!loadOnMount) {
      return;
    }
    const waitFor = options.waitFor ?? new Promise(resolve => resolve());
    waitFor.then(() => {
      const value = getStoredValue();
      if (value != null) {
        set(value);
      }
    });
  });

  if (autosave) {
    watch(source, storeValue);
  }

  return {
    source,
    getStoredValue,
    updateStore,
    updateFromStore,
  };

}
