import { afterEach, describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { screen } from "@testing-library/react";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { DesktopLayout, shouldSyncLocationToActivePane } from "../desktop-layout";

let hasDirtyBackgroundTabs = false;

vi.mock("@/lib/tauri-bridge", () => ({
  isDesktop: vi.fn(() => false),
  isMacOS: vi.fn(() => false),
  minimizeWindow: vi.fn(),
  maximizeWindow: vi.fn(),
  closeWindow: vi.fn(),
}));

vi.mock("@/lib/commands/init-commands", () => ({
  InitCommands: () => null,
}));

vi.mock("@/features/policy/stores/multi-policy-store", () => ({
  useMultiPolicy: () => ({
    tabs: hasDirtyBackgroundTabs
      ? [{ id: "dirty", dirty: true, validation: { errors: [] } }]
      : [{ id: "clean", dirty: false, validation: { errors: [] } }],
  }),
}));

vi.mock("@/lib/workbench/use-auto-save", () => ({
  useAutoSave: () => ({
    pendingRecovery: [],
    dismissRecovery: vi.fn(),
    restoreRecovery: vi.fn(),
  }),
}));

vi.mock("@/components/desktop/titlebar", () => ({
  Titlebar: () => (
    <header>
      <span>Clawdstrike</span>
      <span>Workbench</span>
    </header>
  ),
}));

vi.mock("@/components/desktop/desktop-sidebar", () => ({
  DesktopSidebar: () => null,
  SystemHeartbeat: () => null,
}));

vi.mock("@/components/desktop/status-bar", () => ({
  StatusBar: () => <footer role="contentinfo">Status</footer>,
}));

vi.mock("@/components/desktop/shortcut-provider", () => ({
  ShortcutProvider: () => null,
}));

vi.mock("@/components/desktop/command-palette", () => ({
  CommandPalette: () => null,
}));

vi.mock("@/components/desktop/crash-recovery-banner", () => ({
  CrashRecoveryBanner: () => null,
}));

vi.mock("@/features/bottom-pane/bottom-pane", () => ({
  BottomPane: () => <div data-testid="bottom-pane">Bottom Pane</div>,
}));

vi.mock("@/features/panes/pane-root", () => ({
  PaneRoot: () => <div data-testid="pane-root">Pane Root</div>,
}));

vi.mock("@/features/activity-bar/components/activity-bar", () => ({
  ActivityBar: () => (
    <aside role="complementary">
      <span>Editor</span>
      <span>Lab</span>
    </aside>
  ),
}));

vi.mock("@/features/activity-bar/components/sidebar-panel", () => ({
  SidebarPanel: () => null,
}));

vi.mock("@/features/activity-bar/components/sidebar-resize-handle", () => ({
  SidebarResizeHandle: () => null,
}));

vi.mock("@/features/navigation/quick-open-dialog", () => ({
  QuickOpenDialog: () => null,
}));

vi.mock("@/features/right-sidebar/components/right-sidebar", () => ({
  RightSidebar: () => null,
}));

vi.mock("@/features/right-sidebar/components/right-sidebar-resize-handle", () => ({
  RightSidebarResizeHandle: () => null,
}));

vi.mock("@/features/spirit/components/spirit-field-injector", () => ({
  SpiritFieldInjector: () => null,
}));

vi.mock("@/features/spirit/components/spirit-mood-reactor", () => ({
  SpiritMoodReactor: () => null,
}));

vi.mock("@/features/spirit/components/spirit-experience-tracker", () => ({
  SpiritExperienceTracker: () => null,
}));

vi.mock("@/features/hunt/components/HuntTelemetryBridge", () => ({
  HuntTelemetryBridge: () => null,
}));

vi.mock("@/features/observatory/components/ObservatoryTelemetryBridge", () => ({
  ObservatoryTelemetryBridge: () => null,
}));

vi.mock("@/features/bottom-pane/bottom-pane-store", () => ({
  useBottomPaneStore: vi.fn((selector) =>
    selector({ isOpen: false, size: 30, setSize: vi.fn() }),
  ),
}));

vi.mock("@/features/right-sidebar/stores/right-sidebar-store", () => ({
  useRightSidebarStore: vi.fn((selector) =>
    selector({ visible: false }),
  ),
}));

vi.mock("@/features/panes/pane-store", () => ({
  getActivePaneRoute: vi.fn(() => "/editor"),
  usePaneStore: Object.assign(
    vi.fn((selector) =>
      selector({ root: {}, activePaneId: "main" }),
    ),
    {
      getState: vi.fn(() => ({
        root: {},
        activePaneId: "main",
        syncRoute: vi.fn(),
      })),
    },
  ),
}));

vi.mock("@/components/ui/resizable", () => ({
  ResizableHandle: () => null,
  ResizablePanel: (props: Record<string, unknown>) => props.children,
  ResizablePanelGroup: (props: Record<string, unknown>) => props.children,
}));

vi.mock("@/components/desktop/workbench-routes", () => ({
  normalizeWorkbenchRoute: (r: string) => r,
}));

afterEach(() => {
  hasDirtyBackgroundTabs = false;
  cleanup();
});

function renderLayout(route = "/editor", withDirtyBackgroundTab = false) {
  hasDirtyBackgroundTabs = withDirtyBackgroundTab;
  return render(
    <MemoryRouter initialEntries={[route]}>
      <DesktopLayout />
    </MemoryRouter>,
  );
}

describe("DesktopLayout", () => {
  it("renders the titlebar", () => {
    renderLayout();

    // The titlebar renders a header with the brand name (split into two spans)
    expect(screen.getByText("Clawdstrike")).toBeTruthy();
    expect(screen.getByText("Workbench")).toBeTruthy();
  });

  it("renders the sidebar", () => {
    renderLayout();

    // ActivityBar renders as complementary region
    expect(screen.getByRole("complementary")).toBeTruthy();
    expect(screen.getByText("Editor")).toBeTruthy();
    expect(screen.getByText("Lab")).toBeTruthy();
  });

  it("renders the status bar", () => {
    renderLayout();

    // Status bar renders as a footer
    expect(screen.getByRole("contentinfo")).toBeTruthy();
  });

  it("renders the pane root", () => {
    renderLayout("/editor");

    expect(screen.getByTestId("pane-root")).toBeTruthy();
    expect(screen.getByText("Pane Root")).toBeTruthy();
  });

  it("keeps the pane root mounted across routes", () => {
    renderLayout("/simulator");

    expect(screen.getByTestId("pane-root")).toBeTruthy();
  });

  it("has a flex column layout structure", () => {
    renderLayout();

    // The root div should have flex flex-col
    const root = screen.getByText("Clawdstrike").closest("div.flex.flex-col");
    expect(root).toBeTruthy();
  });

  it("has a flex row section for sidebar + content", () => {
    renderLayout();

    // The sidebar and content area should be in a flex row container
    const sidebar = screen.getByRole("complementary");
    const flexRow = sidebar.parentElement;
    expect(flexRow).toBeTruthy();
    expect(flexRow!.className).toContain("flex");
    expect(flexRow!.className).toContain("flex-1");
  });

  it("warns before unload when a background tab is dirty", () => {
    renderLayout("/editor", true);

    const event = new Event("beforeunload", { cancelable: true });
    const preventDefault = vi.spyOn(event, "preventDefault");

    window.dispatchEvent(event);

    expect(preventDefault).toHaveBeenCalled();
  });

  it("skips syncing a stale browser route into a pane that already switched views", () => {
    expect(
      shouldSyncLocationToActivePane("/overview", "/home", "/home", "/editor"),
    ).toBe(false);
    expect(
      shouldSyncLocationToActivePane(
        "/editor",
        "/lab?tab=simulate",
        "/lab?tab=simulate",
        "/editor",
      ),
    ).toBe(true);
  });
});
