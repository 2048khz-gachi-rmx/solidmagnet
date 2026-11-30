import { createSignal, Show } from "solid-js";
import type { RouteSectionProps } from "@solidjs/router";
import { paths } from "~/router";
import { useBreakpoints } from "~/lib/platform/breakpoints";
import { useI18n } from "~/lib/i18n/I18nProvider";
import { Divider } from "~/components/ui/Card";
import { Icon, MagnetIcon, QueueIcon } from "~/components/ui/Icon";
import { Sidebar, DrawerLayout } from "~/components/ui/Sidebar";
import { MobileHeader } from "~/components/layout/MobileHeader";
import { SidebarTop } from "~/components/layout/SidebarTop";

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
                  <a class="btn btn-text sidebar-link" href={paths.dashboard()}>
                    <Icon name="dashboard" />
                    {t("routes.home")}
                  </a>
                </li>
                <li>
                  <a
                    class="btn btn-text sidebar-link"
                    href={paths.dashboard.queues()}
                  >
                    <QueueIcon />
                    {t("routes.queues")}
                  </a>
                </li>
                <li>
                  <a
                    class="btn btn-text sidebar-link"
                    href={paths.dashboard.torrents()}
                  >
                    <MagnetIcon />
                    {t("routes.torrents")}
                  </a>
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
