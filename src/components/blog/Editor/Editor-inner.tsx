// src/components/blog/input-box/EditorInner.tsx
'use client';

import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { $generateHtmlFromNodes } from '@lexical/html';
import { Toolbar } from './toolbar';

export default function EditorInner({
  onChange,
  blogId
}: {
  onChange?: (html: string) => void;
  blogId: string;
}) {
  const [editor] = useLexicalComposerContext();

  return (
    <div className="relative w-full">
      <RichTextPlugin
        contentEditable={
          <ContentEditable className="w-full focus:outline-none min-h-[100px] resize-none p-2" />
        }
        placeholder={
          <div className="absolute top-2 left-2 pointer-events-none text-gray-400">
            Write your comment...
          </div>
        }
        ErrorBoundary={LexicalErrorBoundary}
      />
      <ListPlugin />
      <HistoryPlugin />
      <AutoFocusPlugin />
      <OnChangePlugin
        onChange={() => {
          editor.update(() => {
            const html = $generateHtmlFromNodes(editor, null);
            onChange?.(html);
          });
        }}
      />
      <Toolbar blogId={blogId} />
    </div>
  );
}
