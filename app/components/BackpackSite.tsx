"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { flushSync } from "react-dom";
import Home from "../HomeView";
import Projects from "../projects/ProjectsView";
import Fieldnotes from "../fieldnotes/FieldnotesView";
import Philosophy from "../philosophy/PhilosophyView";
import Events from "../events/EventsView";
import Favourites from "../favourites/FavouritesView";
import MurphE from "../murph-e/MurphEView";
import Read from "../read/ReadView";
import { BACKPACK_ROUTES, createBackpackNavigation, getBackpackPath, type BackpackPath, type ScrollPosition } from "../lib/backpackNavigation";
import { BackpackNavigationContext } from "./BackpackLink";

// Eager imports are intentional: every route's UI and static content travels in
// the initial backpack. Images and video remain separate, visibility-loaded assets.
const VIEWS: Record<BackpackPath, ComponentType<{ from?: BackpackPath | null }>> = {
  "/": Home,
  "/projects": Projects,
  "/fieldnotes": Fieldnotes,
  "/philosophy": Philosophy,
  "/events": Events,
  "/favourites": Favourites,
  "/murph-e": MurphE,
  "/read": Read,
};

export default function BackpackSite({ initialPath }: { initialPath: BackpackPath }) {
  // The server route supplies the initial URL, so direct links also have complete
  // prerendered HTML. Subsequent navigation is owned by local state.
  const [{ path, from }, setRoute] = useState<{ path: BackpackPath; from: BackpackPath | null }>({ path: initialPath, from: null });
  const entryKey = useRef<string | null>(null);
  const positions = useRef(new Map<string, ScrollPosition>());
  const navigation = useMemo(() => createBackpackNavigation(initialPath, {
    rememberScroll() {
      if (entryKey.current) positions.current.set(entryKey.current, { x: window.scrollX, y: window.scrollY });
    },
    commit(nextPath) {
      const currentUrlPath = getBackpackPath(window.location.pathname);
      // On popstate the URL already points at the destination entry.
      const previousPath = currentUrlPath === nextPath ? window.history.state?.backpackFrom : currentUrlPath;
      const from = typeof previousPath === "string" ? getBackpackPath(previousPath) : null;
      flushSync(() => setRoute({ path: nextPath, from }));
    },
    push(nextPath) {
      const key = crypto.randomUUID();
      entryKey.current = key;
      // Next's documented History API integration preserves its own router state.
      window.history.pushState({ backpackKey: key, backpackFrom: getBackpackPath(window.location.pathname) }, "", nextPath);
    },
    focus() {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    },
    scroll(position) {
      window.scrollTo({ left: position.x, top: position.y, behavior: "instant" });
    },
  }), [initialPath]);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const key = window.history.state?.backpackKey ?? crypto.randomUUID();
    entryKey.current = key;
    window.history.replaceState({ ...window.history.state, backpackKey: key }, "");
    const previousPath = window.history.state?.backpackFrom;
    if (typeof previousPath === "string") {
      setRoute((route) => ({ ...route, from: getBackpackPath(previousPath) }));
    }

    const rememberScroll = () => {
      if (entryKey.current) positions.current.set(entryKey.current, { x: window.scrollX, y: window.scrollY });
    };
    const restore = () => {
      const nextPath = getBackpackPath(window.location.pathname);
      if (!nextPath) {
        window.location.reload();
        return;
      }
      const nextKey = window.history.state?.backpackKey ?? crypto.randomUUID();
      const position = positions.current.get(nextKey) ?? { x: 0, y: 0 };
      entryKey.current = nextKey;
      navigation.restore(nextPath, position);
      if (window.location.hash === "#main-content") document.getElementById("main-content")?.scrollIntoView();
    };
    window.addEventListener("scroll", rememberScroll, { passive: true });
    window.addEventListener("popstate", restore);
    return () => {
      window.history.scrollRestoration = previousRestoration;
      window.removeEventListener("scroll", rememberScroll);
      window.removeEventListener("popstate", restore);
    };
  }, [navigation]);

  useEffect(() => {
    const metadata = BACKPACK_ROUTES[path];
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
  }, [path]);

  const View = VIEWS[path];
  return (
    <BackpackNavigationContext value={navigation.navigate}>
      <View from={from} />
    </BackpackNavigationContext>
  );
}
