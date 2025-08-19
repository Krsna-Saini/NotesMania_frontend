// AppSidebar.tsx
"use client";

// ----------------------------
// Imports
// ----------------------------
import React, { useState } from "react";
import SidebarIcon from "../../Icons/Sidebar/Index";
import NewChatIcon from "../../Icons/newChat";
import Image from "next/image";
import Button from "../../Multipurpose/Button/Index";
import ModalNewChat from "@/components/AI-Assistant/CreateNewChat";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import { Skeleton } from "@/components/ui/skeleton";
import { Cross, Pencil, MessageCircle, Save, DropletOff, Search } from "lucide-react";
import { SideBarMenuitems } from "@/lib/utils";
import {
  useGetAiHistoryByUserQuery,
  useUpdateChatNameMutation,
  useAddAiResponseMutation,
} from "@/state/Api/ai-assistant/api";
import { setMessages, themeStatetype } from "@/state/Global";
import { TypewriterEffectSmooth } from "@/components/ui/typewritter-effect";

// ----------------------------
// Component: AppSidebar
// ----------------------------
const AppSidebar = ({ setIsOpen, isOpen, openSerch }: {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  openSerch: () => void;
}) => {
  // Hooks and state
  const dispatch = useDispatch();
  const path = usePathname();
  const router = useRouter();
  const { toggleSidebar, open } = useSidebar();
  const [newName, setNewName] = useState<string>("");
  const [EditingId, setIsEditing] = useState<string>("");
  const [UpdatingName, setUpdatingName] = useState<boolean>(false);

  const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id);
  const [updateChatName] = useUpdateChatNameMutation();
  const [addAiResponse] = useAddAiResponseMutation();
  const { data: Response, error, refetch, isLoading } = useGetAiHistoryByUserQuery({ userId: userId || "" });

  const ChatData = Response?.data?.getAiHistoryByUser || [];

  // Handlers
  const HandleClick = async (chatId: string) => {
    dispatch(setMessages([]));
    router.push(`/chat/${chatId}`);
  };

  const handleUpdateChatName = async (chatId: string, chatName: string) => {
    setUpdatingName(true);
    if (userId) {
      await updateChatName({ chatId, name: chatName, userId });
    }
    await refetch();
    setUpdatingName(false);
    setIsEditing("");
  };

  const handleCreateNewChat = async (chatName: string) => {
    const data = await addAiResponse({ userId: userId || "", name: chatName }).unwrap();
    router.push(`/chat/${data?.data?.addAiResponse?.id}`);
  };

  if (error) {
    return (
      <div>
        some error has occured
      </div>
    )
  }
  // Render
  return (
    <div>
      <ModalNewChat onClick={handleCreateNewChat} isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <Sidebar className="bg-black z-[100] border-r border-gray-600">
        <Command>
          <SidebarContent>
            {/* Header: New Chat + Close Sidebar */}
            <SidebarGroup>
              <div className="flex w-full p-2 justify-between">
                <Button role="Create New chat" align="right">
                  <NewChatIcon func={() => setIsOpen(true)} className="size-9 flex items-center justify-center dark:hover:bg-gray-700 hover:bg-gray-200  rounded-lg cursor-pointer" />
                </Button>
                <Button role="Close Sidebar" align="left">
                  <SidebarIcon func={toggleSidebar} className="size-9 flex items-center justify-center dark:hover:bg-gray-700 hover:bg-gray-200 rounded-lg cursor-pointer" />
                </Button>
              </div>

              {/* Search Bar */}
              <div className="flex w-full mb-2 justify-between">
                <CommandInput className="text-black" placeholder="Type a command or search..." />
              </div>
            </SidebarGroup>

            {/* Static Menu Items */}
            <SidebarGroup>
              <CommandList>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <CommandGroup heading="Menu Items">
                      <CommandItem className="p-0 hover:bg-accent cursor-pointer">
                        <SidebarMenuItem className="flex items-center w-full justify-between">
                          <SidebarMenuButton asChild>
                            <div onClick={openSerch} className="curseur-pointer">
                              <Search />
                              <span>Search Chat</span>
                            </div>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      </CommandItem>
                      {SideBarMenuitems.map((item) => (
                        <CommandItem className="p-0 hover:bg-accent cursor-pointer" key={item.title}>
                          <SidebarMenuItem className="flex items-center w-full justify-between">
                            <SidebarMenuButton asChild>
                              <div onClick={() => router.push(item.url)} className="curseur-pointer">
                                <item.icon />
                                <span>{item.title}</span>
                              </div>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CommandList>

              {/* Dynamic: Chat History */}
              <CommandList>
                {ChatData.length !== 0 && <CommandEmpty>No results found.</CommandEmpty>}
                <SidebarGroupContent>
                  <SidebarMenu>
                    <CommandGroup heading={`${open ? "Previous" : ""}`}>
                      {isLoading ? (
                        <SidebarMenuItem className="flex flex-col gap-0.5">
                          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10 w-full rounded" />)}
                        </SidebarMenuItem>
                      ) : (
                        ChatData.map((item) => (
                          <CommandItem
                            key={item.id}
                            className={`p-0 ${path.includes(item.id) && "bg-accent"} hover:bg-accent cursor-pointer`}
                          >
                            <SidebarMenuItem className="flex items-center w-full justify-between">
                              <SidebarMenuButton asChild>
                                {EditingId === item.id ? (
                                  <input
                                    type="text"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    className="bg-transparent mx-2 dark:text-white border-b-2 border-gray-500 focus:outline-none"
                                  />
                                ) : (
                                  <div onClick={() => HandleClick(item.id)} className="curseur-pointer">
                                    <MessageCircle />
                                    <div className="max-w-40">
                                      <TypewriterEffectSmooth
                                        className="text-sm"
                                        words={item.name.split(" ").map((word) => {
                                          const obj = { text: word };
                                          return obj;
                                        })}
                                      />
                                    </div>
                                  </div>
                                )}
                              </SidebarMenuButton>

                              {/* Edit Controls */}
                              <div className={`${!open && "hidden"}`}>
                                {EditingId === item.id ? (
                                  <div className="flex gap-1 items-center justify-center">
                                    <Button role="Cancel Editting" align="left" onClick={() => setIsEditing("")}>
                                      <div className="flex items-center gap-1 text-xs text-white hover:bg-gray-300 dark:hover:bg-gray-700 px-2 py-1 rounded">
                                        <DropletOff className="size-4 text-black dark:text-white" />
                                      </div>
                                    </Button>
                                    {UpdatingName ? (
                                      <div className="flex items-center justify-center overflow-hidden size-7 rounded-full">
                                        <Image
                                          src="/loading2.gif"
                                          alt="Loading..."
                                          className="h-[80px] w-[80px] scale-200 object-contain"
                                          width={200}
                                          height={200}
                                        />
                                      </div>
                                    ) : (
                                      <Button role="Save Name" align="left" onClick={() => handleUpdateChatName(item.id, newName)}>
                                        <div className="flex items-center gap-1 text-xs hover:bg-gray-300 dark:hover:bg-gray-700 px-2 py-1 rounded">
                                          <Save className="size-4 dark:text-white" />
                                        </div>
                                      </Button>
                                    )}
                                  </div>
                                ) : (
                                  <Button role="Edit Name" align="left" onClick={() => {
                                    setIsEditing(item.id);
                                    setNewName(item.name);
                                  }}>
                                    <div className="flex items-center gap-1 text-xs dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700 px-2 py-1 rounded">
                                      <span className="relative">
                                        <Pencil className="size-4" />
                                        <Cross size={4} className="absolute top-0 -left-0.5 size-2 dark:bg-gray-700 rounded-full" />
                                      </span>
                                    </div>
                                  </Button>
                                )}
                              </div>
                            </SidebarMenuItem>
                          </CommandItem>
                        ))
                      )}
                    </CommandGroup>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CommandList>
            </SidebarGroup>
          </SidebarContent>
        </Command>
      </Sidebar>
    </div>
  );
};

export default React.memo(AppSidebar);