import { useSyncExternalStore, type ComponentProps, type MouseEvent } from "react";

/**
 * Мини-роутер на History API без зависимостей. Для прямых ссылок вроде /hours
 * Cloudflare отдаёт index.html (notFoundHandling: "single-page-application").
 */

function currentPath(): string {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

export function usePath(): string {
  return useSyncExternalStore(subscribe, currentPath, () => "/");
}

export function navigate(to: string) {
  if (to === currentPath()) return;
  window.history.pushState(null, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}

type LinkProps = Omit<ComponentProps<"a">, "href"> & { to: string };

export function Link({ to, onClick, ...rest }: LinkProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    if (e.defaultPrevented || e.button !== 0 || modified) return;
    e.preventDefault();
    navigate(to);
  }

  return <a {...rest} href={to} onClick={handleClick} />;
}
