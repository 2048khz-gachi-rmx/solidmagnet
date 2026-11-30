import { For } from "solid-js";
import type { JSX } from "@solidjs/web";
import { useLinkState } from "@solidjs/router";
import { paths } from "~/router";
import { useI18n } from "~/lib/i18n/I18nProvider";
import { useTheme } from "~/lib/theme/ThemeProvider";
import { Icon, MagnetIcon, ExternalLinkIcon } from "~/components/ui/Icon";
import { Menu, MenuItem } from "~/components/ui/Menu";
import { HealthWidget } from "~/components/health/HealthWidget";
import { Version } from "./Version";

/**
 * Brand and application controls for the mobile sidebar. The desktop toolbar
 * carries these in its header; below the Medium breakpoint the header is
 * reduced to the drawer toggle (and search on the torrents page), so the same
 * controls move here.
 */
export function SidebarTop() {
  const { t, availableLanguages, lang, setLanguage } = useI18n();
  const { availableThemes, theme, setTheme } = useTheme();

  return (
    <div class="sidebar-top">
      <a class="sidebar-brand" href={paths.torrents()}>
        <MagnetIcon size={28} />
        <span class="name">bitmagnet</span>
        <Version />
      </a>
      <div class="sidebar-actions">
        <HealthWidget />
        <Menu
          label={t("layout.change_theme")}
          trigger={<Icon name="apparel" />}
          align="start"
        >
          <For each={availableThemes}>
            {(candidate) => (
              <MenuItem
                active={theme() === candidate.key}
                onClick={() => setTheme(candidate.key)}
              >
                <Icon name={candidate.dark ? "dark_mode" : "light_mode"} />
                {candidate.label}
              </MenuItem>
            )}
          </For>
        </Menu>
        <Menu
          label={t("layout.translate")}
          trigger={<Icon name="translate" />}
          align="start"
        >
          <For each={availableLanguages}>
            {(language) => (
              <MenuItem
                active={lang() === language.id}
                onClick={() => setLanguage(language.id)}
              >
                {language.label}
              </MenuItem>
            )}
          </For>
        </Menu>
        <Menu
          label={t("layout.external_links")}
          trigger={<ExternalLinkIcon size={20} />}
          align="start"
        >
          <MenuItem href="https://bitmagnet.io" target="_blank">
            bitmagnet.io
          </MenuItem>
          <MenuItem href="https://discord.gg/6mFNszX8qM" target="_blank">
            {t("layout.bitmagnet_on_service", { service: "Discord" })}
          </MenuItem>
          <MenuItem
            href="https://github.com/bitmagnet-io/bitmagnet"
            target="_blank"
          >
            {t("layout.bitmagnet_on_service", { service: "GitHub" })}
          </MenuItem>
          <MenuItem href="https://opencollective.com/bitmagnet" target="_blank">
            {t("layout.bitmagnet_on_service", { service: "OpenCollective" })}
          </MenuItem>
        </Menu>
        <a
          class="btn btn-icon button-sponsor"
          href="https://opencollective.com/bitmagnet"
          target="_blank"
          rel="noreferrer"
          title={t("layout.support_bitmagnet")}
        >
          <Icon name="favorite" />
        </a>
      </div>
    </div>
  );
}

/** Top-level destinations for the mobile torrents sidebar. */
export function SidebarNavLinks() {
  const { t } = useI18n();

  return (
    <nav class="sidebar-nav">
      <ul>
        <li>
          <SidebarLink href={paths.torrents()} icon={<MagnetIcon />}>
            {t("routes.torrents")}
          </SidebarLink>
        </li>
        <li>
          <SidebarLink
            href={paths.dashboard()}
            end
            icon={<Icon name="dashboard" />}
          >
            {t("routes.dashboard")}
          </SidebarLink>
        </li>
      </ul>
    </nav>
  );
}

type SidebarLinkProps = {
  href: string;
  icon: JSX.Element;
  children: JSX.Element;
  /** Highlight only on an exact pathname match rather than on any child route. */
  end?: boolean;
};

/**
 * Sidebar navigation link. Plain anchors get the router's prefix-matched
 * `data-active`, which highlights a parent route together with its child
 * (e.g. both Home and Torrent stats under `/dashboard/*`), so the active
 * state is computed here instead.
 */
export function SidebarLink(props: SidebarLinkProps) {
  // `end` is a static option; only the href needs to stay reactive.
  // eslint-disable-next-line solid/reactivity
  const link = useLinkState(() => props.href, { end: props.end });

  return (
    <a
      class={["btn", "btn-text", "sidebar-link", { active: link.active() }]}
      href={props.href}
      aria-current={link.active() ? "page" : undefined}
    >
      {props.icon}
      {props.children}
    </a>
  );
}
