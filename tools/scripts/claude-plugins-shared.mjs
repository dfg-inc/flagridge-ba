import { join } from "node:path";

export const PLUGINS = [
{
    id: "flagridge-ba",
    title: "Flagridge BA",
    src: "plugins/ba",
    role: "ba",
    requiredSkills: [
      "jira-epic-analysis",
      "resume-ba-work",
      "ba-jira-status",
      "local-workflow",
      "requirements-review",
      "prototype",
      "story-plan",
      "stories-review",
      "change-request",
      "resume-work",
    ],
    helpCommands: [["ba", "--help"], ["ba", "preview", "--help"]],
  }
]

export const PLUGIN_ZIP_FILES = PLUGINS.map((p) => `${p.id}.zip`);
export const MANIFEST_CONTRACT = "flagridge.claude-plugins.manifest";

export function distClaudePluginsDir(root, version) {
  return join(root, "dist", "claude-plugins", version);
}

export function repoClaudePluginsDir(root) {
  return join(root, "claude-plugins");
}
