import { createSignal, Show } from "solid-js";
import { useLocation, type RouteSectionProps } from "@solidjs/router";
import { paths } from "~/router";
import { useBreakpoints } from "~/lib/platform/breakpoints";
import { useI18n } from "~/lib/i18n/I18nProvider";
import { Icon, MagnetIcon, QueueIcon } from "~/components/ui/Icon";
import { Sidebar, DrawerLayout } from "~/components/ui/Sidebar";
import { MobileHeader } from "~/components/layout/MobileHeader";
import { SidebarActions, SidebarLink } from "~/components/layout/SidebarNav";

export default function DashboardLayout(props: RouteSectionProps) {
  const { t } = useI18n();
  const { atLeast } = useBreakpoints();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = createSignal(false);
  const open = () => atLeast("Medium") || mobileOpen();

  const pageTitle = () => {
    const path = location.pathname;
    if (path.includes("/queues")) return t("routes.queues");
    if (path.includes("/torrents")) return t("routes.torrent_stats");
    return t("routes.dashboard");
  };

  return (
    <>
      <Show when={!atLeast("Medium")}>
        <MobileHeader
          sidebarOpen={mobileOpen()}
          onToggleSidebar={() => setMobileOpen((value) => !value)}
          title={pageTitle()}
        />
      </Show>
      <DrawerLayout
        sidebar={
          <Sidebar
            open={open()}
            onClose={() => setMobileOpen(false)}
            footer={!atLeast("Medium") ? <SidebarActions /> : undefined}
          >
            <nav class="sidebar-nav">
              <ul>
                <Show when={!atLeast("Medium")}>
                  <li>
                    <SidebarLink href={paths.torrents()} icon={<MagnetIcon />}>
                      {t("routes.torrents")}
                    </SidebarLink>
                  </li>
                </Show>
                <li>
                  <SidebarLink
                    href={paths.dashboard()}
                    end
                    icon={<Icon name="dashboard" />}
                  >
                    {t("routes.dashboard")}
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
