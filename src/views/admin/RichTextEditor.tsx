"use client";

/** VIEW: the article editor (TipTap). Its HTML is sent with the form in a hidden field. */
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Tool {
  label: string;
  icon: LucideIcon;
  run: (editor: Editor) => void;
  /** The TipTap mark or node that lights the button up. */
  active?: [string, Record<string, unknown>?];
}

function editLink(editor: Editor) {
  const current = editor.getAttributes("link").href as string | undefined;
  const address = window.prompt(
    "Link address (leave empty to remove the link)",
    current ?? "https://",
  );
  if (address === null) return;
  const chain = editor.chain().focus().extendMarkRange("link");
  if (!address.trim() || address.trim() === "https://") chain.unsetLink().run();
  else chain.setLink({ href: address.trim() }).run();
}

const tools: Tool[] = [
  { label: "Bold", icon: Bold, active: ["bold"], run: (e) => e.chain().focus().toggleBold().run() },
  {
    label: "Italic",
    icon: Italic,
    active: ["italic"],
    run: (e) => e.chain().focus().toggleItalic().run(),
  },
  {
    label: "Heading",
    icon: Heading2,
    active: ["heading", { level: 2 }],
    run: (e) => e.chain().focus().toggleHeading({ level: 2 }).run(),
  },
  {
    label: "Small heading",
    icon: Heading3,
    active: ["heading", { level: 3 }],
    run: (e) => e.chain().focus().toggleHeading({ level: 3 }).run(),
  },
  {
    label: "Bullet list",
    icon: List,
    active: ["bulletList"],
    run: (e) => e.chain().focus().toggleBulletList().run(),
  },
  {
    label: "Numbered list",
    icon: ListOrdered,
    active: ["orderedList"],
    run: (e) => e.chain().focus().toggleOrderedList().run(),
  },
  {
    label: "Quote",
    icon: Quote,
    active: ["blockquote"],
    run: (e) => e.chain().focus().toggleBlockquote().run(),
  },
  { label: "Link", icon: Link2, active: ["link"], run: editLink },
  { label: "Undo", icon: Undo2, run: (e) => e.chain().focus().undo().run() },
  { label: "Redo", icon: Redo2, run: (e) => e.chain().focus().redo().run() },
];

export function RichTextEditor({
  name,
  initial,
  error,
}: {
  name: string;
  /** Starting HTML. */
  initial: string;
  error?: string;
}) {
  const [html, setHtml] = useState(initial);
  const editor = useEditor({
    // Draw only in the browser, so the server and browser HTML never disagree.
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
    ],
    content: initial,
    editorProps: {
      attributes: {
        class: "prose-calm min-h-80 px-5 py-4 text-lg focus:outline-none",
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": `${name}-label`,
      },
    },
    onUpdate: ({ editor }) => setHtml(editor.getHTML()),
  });

  const active = useEditorState({
    editor,
    selector: ({ editor }) =>
      tools.map((t) => Boolean(t.active && editor?.isActive(t.active[0], t.active[1]))),
  });

  return (
    <div className="flex flex-col gap-2">
      <p id={`${name}-label`} className="text-base font-medium">
        Article
      </p>
      <div
        className={cn(
          "rounded-2xl border bg-white focus-within:border-sage-deep",
          error ? "border-terracotta-deep" : "border-charcoal/20",
        )}
      >
        <div
          role="toolbar"
          aria-label="Text formatting"
          className="sticky top-0 z-10 flex flex-wrap gap-1 rounded-t-2xl border-b border-charcoal/10 bg-sand-50 p-2"
        >
          {tools.map((tool, i) => (
            <button
              key={tool.label}
              type="button"
              title={tool.label}
              aria-label={tool.label}
              aria-pressed={tool.active ? (active?.[i] ?? false) : undefined}
              disabled={!editor}
              // Keep the text selected while pressing the button.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => editor && tool.run(editor)}
              className="grid size-11 place-items-center rounded-xl text-sage-deep hover:bg-sage-100 aria-pressed:bg-sage-deep aria-pressed:text-white"
            >
              <tool.icon aria-hidden className="size-5" />
            </button>
          ))}
        </div>
        <EditorContent editor={editor} />
      </div>
      <input type="hidden" name={name} value={html} />
      {error && (
        <p role="alert" className="text-sm font-medium text-terracotta-deep">
          {error}
        </p>
      )}
    </div>
  );
}
