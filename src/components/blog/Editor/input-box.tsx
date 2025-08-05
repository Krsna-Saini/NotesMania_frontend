
import { HeadingNode, QuoteNode} from "@lexical/rich-text"
import EditorInner from "./Editor-inner"
import { ListItemNode, ListNode } from "@lexical/list"
import {
  CodeNode
} from '@lexical/code'
import { LinkNode } from "@lexical/link"
import { LexicalComposer } from '@lexical/react/LexicalComposer';
const theme = {
  text: {
    bold: 'font-bold',
    italic: 'italic',
    code: 'px-1 rounded font-mono',
  },
  paragraph: 'first:mt-0 last:mb-0',
  quote: 'pl-4 border-l-4 border-gray-300 italic',
  list: {
    listitem: 'ml-6 list-disc',
  },
  link: 'text-blue-400'
}




function onError(error: Error) {
  console.error('Lexical error:', error)
}

export default function MarkdownEditor({ onChange, blogId }:
  {
    onChange?: (html: string) => void,
    blogId: string
  }) {
  const initialConfig = {
    namespace: 'WYSIWYGEditor',
    theme,
    onError,
    nodes: [
      HeadingNode,
      QuoteNode,
      ListNode,
      ListItemNode,
      CodeNode,
      LinkNode,
    ],
  }
  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="space-y-4 w-full mb-5 p-4 border-2 rounded-3xl border-gray-800 dark:border-gray-200">
        <EditorInner onChange={onChange} blogId={blogId} />
      </div>
    </LexicalComposer>
  )
}
