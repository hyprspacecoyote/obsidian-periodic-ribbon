const { Plugin, Notice } = require("obsidian");

// Daily is omitted: Periodic Notes already adds its own daily ribbon button.
const BUTTONS = [
  { periodicity: "weekly", icon: "calendar-week", label: "Open this week's note" },
  { periodicity: "monthly", icon: "calendar-month", label: "Open this month's note" },
  { periodicity: "quarterly", icon: "calendar-quarter", label: "Open this quarter's note" },
  { periodicity: "yearly", icon: "calendar-year", label: "Open this year's note" },
];

module.exports = class PeriodicRibbonPlugin extends Plugin {
  onload() {
    // Icons are registered by Periodic Notes, so wait until all plugins are loaded.
    this.app.workspace.onLayoutReady(() => {
      for (const { periodicity, icon, label } of BUTTONS) {
        const commandId = `periodic-notes:open-${periodicity}-note`;
        this.addRibbonIcon(icon, label, () => {
          if (!this.app.commands.executeCommandById(commandId)) {
            new Notice(`Command not available: ${commandId}`);
          }
        });
      }
    });
  }
};
