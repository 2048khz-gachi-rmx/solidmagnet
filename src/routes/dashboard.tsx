import { createSignal, Show } from "solid-js";
import type { RouteSectionProps } from "@solidjs/router";
import { paths } from "~/router";
import { useBreakpoints } from "~/lib/platform/breakpoints";
import { useI18n } from "~/lib/i18n/I18nProvider";
import { Divider } from "~/components/ui/Card";
import { Icon, MagnetIcon, QueueIcon } from "~/components/ui/Icon";
import { Sidebar, DrawerLayout } from "~/components/ui/Sidebar";
import { MobileHeader } from "~/components/layout/MobileHeader";
import { SidebarLink, SidebarTop } from "~/components/layout/SidebarTop";

export default function DashboardLayout(props: RouteSectionProps) {
  const { t } = useI18n();
  const { atLeast } = useBreakpoints();
  const [mobileOpen, setMobileOpen] = createSignal(false);
  const open = () => atLeast("Medium") || mobileOpen();

  return (
    <>
      <Show when={!atLeast("Medium")}>
        <MobileHeader
          sidebarOpen={mobileOpen()}
          onToggleSidebar={() => setMobileOpen((value) => !value)}
        />
      </Show>
      <DrawerLayout
        sidebar={
          <Sidebar open={open()} onClose={() => setMobileOpen(false)}>
            <Show when={!atLeast("Medium")}>
              <SidebarTop />
              <Divider class="sidebar-divider" />
            </Show>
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
                    {t("routes.home")}
                  </SidebarLink>
                </li>
                <li>
                  <SidebarLink
                    href={paths.dashboard.queues()}
                    icon={<QueueIcon />}
                  >
                    {t("routes.queues")}
                  </SidebarLink>
                </li>
                <li>
                  <SidebarLink
                    href={paths.dashboard.torrents()}
                    icon={<Icon name="monitoring" />}
                  >
                    {t("routes.torrent_stats")}
                  </SidebarLink>
                </li>
              </ul>
            </nav>
          </Sidebar>
        }
      >
        {props.children}
      </DrawerLayout>
    </>
  );
}
