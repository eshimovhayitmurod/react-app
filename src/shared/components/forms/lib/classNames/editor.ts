import clsx from 'clsx';
export const editorClass = ({ error = false }) => {
   return clsx(
      // ELEMENT STYLES
      'rounded-[10px] overflow-hidden w-full',
      // PROSE MIRROR STYLES
      '[&_.ProseMirror]:px-2.5 [&_.ProseMirror]:border [&_.ProseMirror]:rounded-b-[10px] [&_.ProseMirror]:field-sizing:content [&_.ProseMirror]:max-h-125 [&_.ProseMirror]:min-h-23.5 [&_.ProseMirror]:outline-none [&_.ProseMirror]:overflow-y-auto [&_.ProseMirror_*]:[all:revert] [&_.ProseMirror_*]:isolate',
      // PROSE MIRROR BACKGROUND
      '[&_.ProseMirror]:bg-transparent',
      `[&_.ProseMirror[contenteditable='false']]:bg-(--editor-disabled-bg-color)`,
      // PROSE MIRROR COLOR
      '[&_.ProseMirror]:text-(--editor-color) [&_.ProseMirror_*]:text-(--editor-color)!',
      // PROSE MIRROR BORDER COLOR
      '[&_.ProseMirror]:border-(--editor-border-color)',
      `[&_.ProseMirror:focus:not([contenteditable='false'])]:border-(--input-border-focus-color) [&_.ProseMirror:hover:not([contenteditable='false'])]:border-(--input-border-focus-color)`,
      {
         "[&_.ProseMirror:not([contenteditable='false'])]:border-(--input-border-error-color)":
            error,
      },
   );
};
