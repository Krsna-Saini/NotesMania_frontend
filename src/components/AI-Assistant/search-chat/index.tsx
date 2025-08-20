"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Modal from "@/components/Multipurpose/Modal";
import { Search, X } from "lucide-react";
import { useSearchChatMutation } from "@/state/Api/ai-assistant/api";
import debounce from "lodash.debounce";
import { useSelector } from "react-redux";
import { themeStatetype } from "@/state/Global";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";
type ResultItem = {
  _id: string;
  name: string;
  matchedLine?: string | null;
  matchedField?: "content" | "selectedText" | null;
  role?: "user" | "assistant";
  timestamp?: string | Date;
};

const SearchChat = ({
  isOpen = false,
  onClose,
}: {
  isOpen?: boolean;
  onClose: () => void;
}) => {
    const router=useRouter();

  const [search, setSearch] = useState("");
  const [results, setResults] = useState<ResultItem[]>([]);
  const [searchChat, searchChatState] = useSearchChatMutation();
  const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id);

  const debouncedRef = useRef<ReturnType<typeof debounce> | null>(null);

  const searchNow = useCallback(
    async (q: string) => {
      if (!q || !userId) {
        setResults([]);
        return;
      }
      try {
        const res = await searchChat({ userId, query: q }).unwrap();
        setResults(res.data.searchChat);
      } catch (err) {
        console.error("searchChat error:", err);
      }
    },
    [searchChat, userId]
  );

  useEffect(() => {
    debouncedRef.current?.cancel();
    debouncedRef.current = debounce((q: string) => {
      void searchNow(q);
    }, 700);

    return () => {
      debouncedRef.current?.cancel();
      debouncedRef.current = null;
    };
  }, [searchNow]);

  const onChange = (val: string) => {
    setSearch(val);
    if (!val) {
      debouncedRef.current?.cancel();
      setResults([]);
      return;
    }
    debouncedRef.current?.(val);
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      debouncedRef.current?.cancel();
      void searchNow(search);
    }
    if (e.key === "Escape") {
      onClose?.();
    }
  };

  const handleResultClick = (item: ResultItem) => {
    router.push(`/chat/${item._id}`)
    onClose?.();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} name={"Search Previous Chat"}>
      <div className="w-[480px] max-w-full h-[520px] bg-neutral-900 text-neutral-200 rounded-xl shadow-xl flex flex-col">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-neutral-700">
          <Search className="w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search chats..."
            value={search}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            className="flex-1 ml-2 bg-transparent outline-none placeholder-neutral-500 text-sm"
            autoFocus
          />
          {search && (
            <button
              onClick={() => {
                setSearch("");
                debouncedRef.current?.cancel();
                setResults([]);
              }}
              aria-label="Clear search"
              className="ml-2"
            >
              <X className="w-5 h-5 text-neutral-400 hover:text-neutral-200" />
            </button>
          )}
        </div>
         {/* Result Count */}
        {search && !searchChatState.isLoading && (
          <div className="px-4 py-2 text-xs text-neutral-400 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-700">
            {results.length} relevant {results.length === 1 ? "result" : "results"} found
          </div>
        )}
        {/* Chat List */}
        <div className="overflow-y-auto flex-1 px-2 py-3">
          {/* New Chat */}
          <div
            className="flex items-center gap-2 px-3 py-2 hover:bg-neutral-800 rounded-lg cursor-pointer"
            onClick={() => {
              router.push("/chat")
              onClose?.();
            }}
          >
            <span className="w-5 h-5 flex items-center justify-center border border-neutral-500 rounded-md text-neutral-400">+
            </span>
            <span className="text-sm">New chat</span>
          </div>

          {/* Status / Empty */}
          <div className="mt-3 px-3">
            {searchChatState.isLoading && search ? (
              <div className="text-sm text-neutral-400">Searching...</div>
            ) : search && results.length === 0 ? (
              <div className="text-sm text-neutral-500">No matches</div>
            ) : null}
          </div>

          {/* Skeleton while loading (shadcn/ui Skeleton) */}
          {searchChatState.isLoading && search ? (
            <div className="mt-2 space-y-3 px-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="w-full p-3 rounded-lg bg-neutral-800">
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : null}

          {/* Results */}
          <div className="mt-2 space-y-1 px-1">
            {results.map((item,idx) => (
              <button
                key={idx}
                onClick={() => handleResultClick(item)}
                className="w-full cursor-pointer text-left flex flex-col px-3 py-2 rounded-lg hover:bg-neutral-800"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium truncate">{item.name}</div>
                  <div className="text-xs text-neutral-500 ml-2">
                    {item.role ? item.role : null}
                  </div>
                </div>
                {item.matchedLine ? (
                  <div className="text-xs text-neutral-400 mt-1 truncate">{item.matchedLine}</div>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        {/* Footer (optional) */}
        <div className="px-4 py-3 border-t border-neutral-700 text-xs text-neutral-500">
          Tip: press <span className="px-1 mx-1 border rounded">Enter</span> to search immediately
        </div>
      </div>
    </Modal>
  );
};

export default SearchChat;
