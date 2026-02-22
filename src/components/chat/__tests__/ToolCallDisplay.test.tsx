import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ToolCallDisplay } from "../ToolCallDisplay";

describe("ToolCallDisplay", () => {
  describe("str_replace_editor tool", () => {
    it("displays 'Creating' message for create command", () => {
      render(
        <ToolCallDisplay
          toolName="str_replace_editor"
          state="result"
          args={{
            command: "create",
            path: "/components/Button.jsx",
            file_text: "content",
          }}
        />
      );

      expect(screen.getByText("Creating /components/Button.jsx")).toBeDefined();
    });

    it("displays 'Updating' message for str_replace command", () => {
      render(
        <ToolCallDisplay
          toolName="str_replace_editor"
          state="result"
          args={{
            command: "str_replace",
            path: "/App.jsx",
            old_str: "old",
            new_str: "new",
          }}
        />
      );

      expect(screen.getByText("Updating /App.jsx")).toBeDefined();
    });

    it("displays 'Viewing' message for view command", () => {
      render(
        <ToolCallDisplay
          toolName="str_replace_editor"
          state="result"
          args={{
            command: "view",
            path: "/components/Card.tsx",
          }}
        />
      );

      expect(screen.getByText("Viewing /components/Card.tsx")).toBeDefined();
    });

    it("displays 'Inserting' message for insert command", () => {
      render(
        <ToolCallDisplay
          toolName="str_replace_editor"
          state="result"
          args={{
            command: "insert",
            path: "/utils/helper.js",
            insert_line: 10,
            new_str: "new line",
          }}
        />
      );

      expect(screen.getByText("Inserting into /utils/helper.js")).toBeDefined();
    });

    it("displays generic message when args are missing", () => {
      render(
        <ToolCallDisplay
          toolName="str_replace_editor"
          state="result"
        />
      );

      expect(screen.getByText("Editing file")).toBeDefined();
    });
  });

  describe("file_manager tool", () => {
    it("displays 'Listing' message for list action", () => {
      render(
        <ToolCallDisplay
          toolName="file_manager"
          state="result"
          args={{
            action: "list",
            path: "/components",
          }}
        />
      );

      expect(screen.getByText("Listing /components")).toBeDefined();
    });

    it("displays 'Deleting' message for delete action", () => {
      render(
        <ToolCallDisplay
          toolName="file_manager"
          state="result"
          args={{
            action: "delete",
            path: "/temp/old.js",
          }}
        />
      );

      expect(screen.getByText("Deleting /temp/old.js")).toBeDefined();
    });

    it("displays 'Renaming' message for rename action", () => {
      render(
        <ToolCallDisplay
          toolName="file_manager"
          state="result"
          args={{
            action: "rename",
            path: "/components/OldName.jsx",
            new_path: "/components/NewName.jsx",
          }}
        />
      );

      expect(screen.getByText("Renaming /components/OldName.jsx")).toBeDefined();
    });

    it("displays generic message when args are missing", () => {
      render(
        <ToolCallDisplay
          toolName="file_manager"
          state="result"
        />
      );

      expect(screen.getByText("Managing files")).toBeDefined();
    });
  });

  describe("tool states", () => {
    it("shows spinner and no checkmark when state is pending", () => {
      const { container } = render(
        <ToolCallDisplay
          toolName="str_replace_editor"
          state="pending"
          args={{ command: "create", path: "/test.js" }}
        />
      );

      const spinner = container.querySelector(".animate-spin");
      expect(spinner).toBeTruthy();

      const checkmark = container.querySelector(".bg-emerald-500");
      expect(checkmark).toBeNull();
    });

    it("shows checkmark and no spinner when state is result", () => {
      const { container } = render(
        <ToolCallDisplay
          toolName="str_replace_editor"
          state="result"
          args={{ command: "create", path: "/test.js" }}
        />
      );

      const checkmark = container.querySelector(".bg-emerald-500");
      expect(checkmark).toBeTruthy();

      const spinner = container.querySelector(".animate-spin");
      expect(spinner).toBeNull();
    });
  });

  describe("unknown tools", () => {
    it("displays tool name for unknown tools", () => {
      render(
        <ToolCallDisplay
          toolName="unknown_tool"
          state="result"
        />
      );

      expect(screen.getByText("unknown_tool")).toBeDefined();
    });
  });
});
