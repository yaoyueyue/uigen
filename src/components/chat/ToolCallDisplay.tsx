"use client";

import { Loader2, FileEdit, FolderTree } from "lucide-react";

interface ToolCallDisplayProps {
  toolName: string;
  state: "pending" | "result" | "error";
  args?: Record<string, any>;
}

export function ToolCallDisplay({ toolName, state, args }: ToolCallDisplayProps) {
  const getToolInfo = (name: string, toolArgs?: Record<string, any>) => {
    switch (name) {
      case "str_replace_editor":
        if (!toolArgs) return { icon: FileEdit, message: "Editing file" };

        const command = toolArgs.command;
        const path = toolArgs.path;

        if (command === "create") {
          return {
            icon: FileEdit,
            message: `Creating ${path}`,
          };
        } else if (command === "str_replace") {
          return {
            icon: FileEdit,
            message: `Updating ${path}`,
          };
        } else if (command === "view") {
          return {
            icon: FileEdit,
            message: `Viewing ${path}`,
          };
        } else if (command === "insert") {
          return {
            icon: FileEdit,
            message: `Inserting into ${path}`,
          };
        }
        return { icon: FileEdit, message: "Editing file" };

      case "file_manager":
        if (!toolArgs) return { icon: FolderTree, message: "Managing files" };

        const action = toolArgs.action;
        const filePath = toolArgs.path;

        if (action === "list") {
          return {
            icon: FolderTree,
            message: `Listing ${filePath || "files"}`,
          };
        } else if (action === "delete") {
          return {
            icon: FolderTree,
            message: `Deleting ${filePath}`,
          };
        } else if (action === "rename") {
          return {
            icon: FolderTree,
            message: `Renaming ${filePath}`,
          };
        }
        return { icon: FolderTree, message: "Managing files" };

      default:
        return { icon: FileEdit, message: name };
    }
  };

  const { icon: Icon, message } = getToolInfo(toolName, args);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200">
      {state === "result" ? (
        <>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <Icon className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-neutral-700">{message}</span>
        </>
      ) : (
        <>
          <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
          <Icon className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-neutral-700">{message}</span>
        </>
      )}
    </div>
  );
}
