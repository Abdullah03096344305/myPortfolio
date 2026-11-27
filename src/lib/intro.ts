/** sessionStorage flag set once the intro has played this session. */
export const INTRO_STORAGE_KEY = "intro-seen";

/**
 * Runs before first paint (inlined in <head>): decides whether the intro plays so the
 * server-rendered overlay never flashes on repeat visits or under reduced motion.
 * Sets `<html data-intro="pending" | "done">`.
 */
export const preloaderBootScript = `(function(){var d=document.documentElement;try{var s=sessionStorage.getItem("${INTRO_STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches;d.dataset.intro=s?"done":"pending";}catch(e){d.dataset.intro="done";}})();`;
