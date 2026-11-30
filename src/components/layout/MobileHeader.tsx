import { onSettled, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { IconButton } from "~/components/ui/Button";
import { Icon, MagnetIcon } from "~/components/ui/Icon";
import { useI18n } from "~/lib/i18n/I18nProvider";
import { paths } from "~/router";

type MobileHeaderProps = {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  /** Page title, shown while the sidebar is collapsed. */
  title?: string;
  /**
   * The page's primary control (the search field on the torrents page), shown
   * while the sidebar is collapsed.
   */
  children?: JSX.Element;
};

let mountedHeaders = 0;

/**
 * The compact page header shown below the Medium breakpoint. The desktop
 * toolbar is hidden at that size; navigation and settings live in the
 * sidebar, so all that remains here is the drawer toggle and either the
 * page's title/search field (collapsed) or the brand (expanded sidebar).
 */
export function MobileHeader(props: MobileHeaderProps) {
  const { t } = useI18n();

  // Pages without a mobile header (permalink, 404) keep the full toolbar, so
  // their navigation does not disappear on small screens.
  onSettled(() => {
    mountedHeaders += 1;
    document.body.classList.add("has-mobile-header");
    return () => {
      mountedHeaders -= 1;
      if (mountedHeaders <= 0) {
        document.body.classList.remove("has-mobile-header");
      }
    };
  });

  return (
    <header class="mobile-header">
      <IconButton
        label={t("torrents.toggle_drawer")}
        onClick={() => props.onToggleSidebar()}
      >
        <Icon name={props.sidebarOpen ? "close" : "menu"} />
      </IconButton>
      <Show
        when={props.sidebarOpen}
        fallback={
          <Show
            when={props.children}
            fallback={<span class="mobile-header-title">{props.title}</span>}
          >
            {props.children}
          </Show>
        }
      >
        <a class="mobile-brand" href={paths.torrents()}>
          <MagnetIcon size={24} />
          <span>bitmagnet</span>
        </a>
      </Show>
    </header>
  );
}
