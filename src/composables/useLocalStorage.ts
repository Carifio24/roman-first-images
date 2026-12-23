import { onMounted, ref, watch, type WatchSource, type Ref } from "vue";

interface BaseUseLocalStorageOptions<T> {
  key: string;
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
  let set: (t: T) => void;
  if ("ref" in options) {
    source = options.ref;
    set = (t: T) => { options.ref.value = t; };
  } else if ("defaultValue" in options) {
    const reference = ref<T>(options.defaultValue) as Ref<T>;
    source = reference;
    set = (t: T) => { reference.value = t; };
  } else {
    source = options.get;
    set = options.set;
  }

  onMounted(() => {
    const value = getStoredValue();
    if (value != null) {
      set(value);
    }
  });

  watch(source, storeValue);

  return {
    source,
    getStoredValue,
    storeValue,
  };

}
