import { beforeEach, describe, expect, it, vi } from "vitest";
import { getDocumentIdentityStore } from "@/lib/workbench/detection-workflow/document-identity-store";
import { usePolicyTabsStore } from "@/features/policy/stores/policy-tabs-store";
import { useProjectStore } from "../project-store";

const tauriBridgeMocks = vi.hoisted(() => ({
  createDetectionFile: vi.fn(),
  renameDetectionFile: vi.fn(),
  deleteDetectionFile: vi.fn(),
}));

vi.mock("@/lib/tauri-bridge", () => tauriBridgeMocks);

describe("project-store file mutations", () => {
  const rootPath = "/workspace/project";
  const filePath = "/workspace/project/policies/example.yml";
  const renamedPath = "/workspace/project/policies/renamed.yml";
  const relPath = "policies/example.yml";
  const renamedRelPath = "policies/renamed.yml";

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    getDocumentIdentityStore().clear();
    usePolicyTabsStore.getState()._reset();

    const actions = useProjectStore.getState().actions;
    useProjectStore.setState({
      project: {
        rootPath,
        name: "project",
        files: [
          {
            path: "policies",
            name: "policies",
            fileType: "clawdstrike_policy",
            isDirectory: true,
            depth: 0,
            children: [
              {
                path: relPath,
                name: "example.yml",
                fileType: "clawdstrike_policy",
                isDirectory: false,
                depth: 1,
              },
            ],
          },
        ],
        expandedDirs: new Set(["policies"]),
      },
      loading: false,
      error: null,
      filter: "",
      formatFilter: null,
      fileStatuses: new Map([[relPath, { modified: true }]]),
      actions,
    });

    const activeTabId = usePolicyTabsStore.getState().activeTabId;
    usePolicyTabsStore.setState((state) => ({
      ...state,
      tabs: state.tabs.map((tab) =>
        tab.id === activeTabId
          ? {
              ...tab,
              name: "example.yml",
              filePath,
              dirty: true,
              fileType: "clawdstrike_policy",
            }
          : tab,
      ),
    }));
  });

  it("rejects rename inputs that contain path components", async () => {
    const renamed = await useProjectStore.getState().actions.renameFile(
      filePath,
      "../outside.yml",
    );

    expect(renamed).toBe(false);
    expect(tauriBridgeMocks.renameDetectionFile).not.toHaveBeenCalled();
  });

  it("retargets open tabs, file statuses, and document identities on rename", async () => {
    tauriBridgeMocks.renameDetectionFile.mockResolvedValue(true);
    getDocumentIdentityStore().register(filePath, "doc-1");

    const renamed = await useProjectStore.getState().actions.renameFile(
      filePath,
      "renamed.yml",
    );

    expect(renamed).toBe(true);
    expect(tauriBridgeMocks.renameDetectionFile).toHaveBeenCalledWith(filePath, renamedPath);
    expect(
      usePolicyTabsStore.getState().tabs.some((tab) => tab.filePath === renamedPath),
    ).toBe(true);
    expect(
      usePolicyTabsStore.getState().tabs.some((tab) => tab.filePath === filePath),
    ).toBe(false);
    expect(usePolicyTabsStore.getState().tabs[0]?.name).toBe("renamed.yml");
    expect(useProjectStore.getState().fileStatuses.has(relPath)).toBe(false);
    expect(useProjectStore.getState().fileStatuses.get(renamedRelPath)).toEqual({ modified: true });
    expect(getDocumentIdentityStore().resolve(filePath)).toBeNull();
    expect(getDocumentIdentityStore().resolve(renamedPath)).toBe("doc-1");
  });

  it("closes open tabs and clears stale metadata on delete", async () => {
    tauriBridgeMocks.deleteDetectionFile.mockResolvedValue(true);
    getDocumentIdentityStore().register(filePath, "doc-1");

    const deleted = await useProjectStore.getState().actions.deleteFile(filePath);

    expect(deleted).toBe(true);
    expect(tauriBridgeMocks.deleteDetectionFile).toHaveBeenCalledWith(filePath);
    expect(
      usePolicyTabsStore.getState().tabs.some((tab) => tab.filePath === filePath),
    ).toBe(false);
    expect(useProjectStore.getState().fileStatuses.has(relPath)).toBe(false);
    expect(getDocumentIdentityStore().resolve(filePath)).toBeNull();
  });
});
