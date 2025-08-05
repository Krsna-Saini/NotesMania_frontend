'use client'

import {
    $createParagraphNode,
    $createTextNode,
    $getRoot,
    $getSelection,
    $isRangeSelection,
    FORMAT_TEXT_COMMAND,
    LexicalEditor
} from 'lexical'
import { $generateHtmlFromNodes } from '@lexical/html';
import {
    INSERT_UNORDERED_LIST_COMMAND,
} from '@lexical/list'

import {
    $createLinkNode,
    LinkNode,
    TOGGLE_LINK_COMMAND
} from '@lexical/link'

import {
    QuoteNode
} from '@lexical/rich-text'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { useSelector } from 'react-redux'
import {
    Bold as BoldIcon,
    Italic as ItalicIcon,
    Code as CodeIcon,
    Quote as QuoteIcon,
    Link as LinkIcon,
    List as ListIcon,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useAddCommentMutation } from '@/state/Api/blog'
import { toast } from 'sonner'
import { themeStatetype } from '@/state/Global'


function insertLink(editor: LexicalEditor, url: string): void {
    editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
            editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
            if (selection.isCollapsed()) {
                const linkNode: LinkNode = $createLinkNode(url);
                linkNode.append($createTextNode(url));
                selection.insertNodes([linkNode]);
            }
        }
    });
}

// Escape message text to make it GraphQL-safe
const escapeForGraphQL = (str: string): string =>
    str.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");


export function Toolbar({ blogId }: {
    blogId: string
}) {
    const [editor] = useLexicalComposerContext();
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [addComment] = useAddCommentMutation();
    const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id);


    const handleSubmit = () => {
        
        const html = escapeForGraphQL(
            editor.getEditorState().read(() =>
            $generateHtmlFromNodes(editor, null)
        ));

        if (!html.trim()) {
            toast.error("The comment section is empty")
        }

        addComment({
            userId,
            blogId,
            comment: html
        })
            .unwrap()
            .then((data) => {
                console.log(data)
                editor.update(() => {
                    const root = $getRoot();
                    root.clear();
                    root.append($createParagraphNode());
                });
                toast.success("Comment added sucessfully");
            })
            .catch((console.log))
    }

    // Listen to selection changes and update active formats
    useEffect(() => {
        const unregister = editor.registerUpdateListener(({ editorState }) => {
            editorState.read(() => {
                const selection = $getSelection();
                if ($isRangeSelection(selection)) {
                    setIsBold(selection.hasFormat('bold'));
                    setIsItalic(selection.hasFormat('italic'));
                } else {
                    setIsBold(false);
                    setIsItalic(false);
                }
            });
        });
        return () => unregister();
    }, [editor]);

    const applyLink = useCallback(() => {
        const url = prompt('Enter a URL:');
        if (!url) return;
        insertLink(editor, url);
    }, [editor]);

    const insertQuote = useCallback(() => {
        editor.update(() => {
            const quote = new QuoteNode();
            quote.append($createTextNode(''));
            const root = $getRoot();
            quote.select();
            root.append(quote);
        });
    }, [editor]);

    const baseBtnStyles = 'p-1 md:p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700';
    const activeStyles = 'bg-gray-300 dark:bg-gray-700';

    return (
        <div className='w-full flex items-center justify-between dark:text-white'>
            <div className="flex gap-2 mb-4 flex-wrap">
                <button
                    title="Bold"
                    className={`${baseBtnStyles} ${isBold ? activeStyles : ''}`}
                    onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')}>
                    <BoldIcon size={18} />
                </button>

                <button
                    title="Italic"
                    className={`${baseBtnStyles} ${isItalic ? activeStyles : ''}`}
                    onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')}>
                    <ItalicIcon size={18} />
                </button>

                <button
                    title="Inline Code"
                    className={baseBtnStyles}
                    onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'code')}>
                    <CodeIcon size={18} />
                </button>
                <button
                    title="Quote"
                    className={baseBtnStyles}
                    onClick={insertQuote}>
                    <QuoteIcon size={18} />
                </button>

                <button
                    title="List"
                    className={baseBtnStyles}
                    onClick={() => editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)}>
                    <ListIcon size={18} />
                </button>

                <button
                    title="Insert Link"
                    className={baseBtnStyles}
                    onClick={applyLink}>
                    <LinkIcon size={18} />
                </button>
            </div>

            <button
                onClick={handleSubmit}
                title="Submit content"
                className="md:px-8 md:py-2 p-2 text-sm rounded-full bg-pink-400 font-bold text-white tracking-widest uppercase transform hover:scale-105 hover:bg-pink-500 transition-colors duration-200">
                Submit
            </button>
        </div>
    );
}
