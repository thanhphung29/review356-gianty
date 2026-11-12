/*
 * Classes the FAB / chat widgets put on <html> (r365-zalo-slot, r365-zalo-ready, r365-fab-open…).
 *
 * The root layout lives under app/[locale], so a client-side language switch re-mounts <html>:
 * React keeps the element (and the Zalo/Koriva DOM inside <body>) but resets its attributes,
 * wiping these classes for a frame or two — the Zalo bubble jumped to its default corner.
 * Every class is recorded here and re-applied by restoreHtmlClasses() in a layout effect,
 * i.e. in the same commit, before the browser paints.
 */
const active = new Set<string>();

export function setHtmlClass(name: string, on: boolean) {
  if (on) active.add(name);
  else active.delete(name);
  document.documentElement.classList.toggle(name, on);
}

export function restoreHtmlClasses() {
  active.forEach((name) => document.documentElement.classList.add(name));
}
