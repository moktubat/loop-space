import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** true after hydration on the client, false during SSR — without setState-in-effect. */
export const useIsClient = () =>
    useSyncExternalStore(subscribe, () => true, () => false);
