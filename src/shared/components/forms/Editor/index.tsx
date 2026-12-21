import sanitizeHtml from '@shared/helpers/sanitizeHtml';
import Highlight from '@tiptap/extension-highlight';
import Placeholder from '@tiptap/extension-placeholder';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import TextAlign from '@tiptap/extension-text-align';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useId } from 'react';
import ErrorMessage from '../components/ErrorMessage';
import { containerClass } from '../lib/classNames';
import { editorClass } from '../lib/classNames/editor';
import { EditorProps } from '../types';
import Toolbar from './Toolbar';
const Editor = ({
   'aria-label': ariaLabel,
   'data-cy': dataCY,
   disabled = false,
   error = '',
   id,
   name,
   onBlur,
   onChange,
   onFocus,
   placeholder = '',
   size = 'md',
   value,
}: EditorProps) => {
   const errorId = useId();
   const editor = useEditor({
      content: value,
      editable: !disabled,
      injectCSS: false,
      onBlur,
      onFocus,
      onUpdate: ({ editor }) => {
         if (!disabled) {
            const rawHtml = editor.getHTML();
            const cleanHtml = sanitizeHtml(rawHtml);
            onChange?.(cleanHtml);
         }
      },
      extensions: [
         StarterKit,
         Highlight.configure({ multicolor: true }),
         Placeholder.configure({ placeholder, showOnlyWhenEditable: true }),
         Subscript,
         Superscript,
         TextAlign.configure({ types: ['heading', 'paragraph'] }),
      ],
      editorProps: {
         attributes: {
            ...(dataCY ? { 'data-cy': dataCY } : {}),
            ...(id ? { id } : {}),
            ...(name ? { name } : {}),
            'data-error': String(!!error),
         },
         transformPastedHTML(html: string) {
            const cleanHtml = sanitizeHtml(html);
            return cleanHtml;
         },
      },
   });
   useEffect(() => {
      if (editor && editor.isEditable === disabled) {
         editor.setEditable(!disabled, false);
      }
   }, [editor, disabled]);
   return (
      <div
         aria-describedby={error ? errorId : undefined}
         aria-label={ariaLabel}
         className={containerClass({ className: 'w-full' })}
      >
         <div className={editorClass({ error: !!error })}>
            <div>
               <Toolbar disabled={!!disabled} editor={editor} />
            </div>
            <EditorContent editor={editor} />
         </div>
         <ErrorMessage size={size} error={error} id={errorId} />
      </div>
   );
};
export default Editor;
