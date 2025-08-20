"use client";

import React, { useState} from "react";
import { useSidebar } from "@/components/ui/sidebar";
import AIHeader from "@/components/AI-Assistant/AiHeader";

const Chat = () => {

  // Sidebar state and toggle function from context
  const { toggleSidebar } = useSidebar();
  const [isOpen, setIsOpen] = useState(false); // Local state for sidebar open/close

  return (
    <div className="h-[100vh] w-full overflow-hidden absolute top-0 dark:bg-neutral-900 bg-white dark:text-white">
      {/* Header with sidebar toggle and chat info */}
      
      <AIHeader
        id={""} // You can later pass a dynamic chat ID here
        open={isOpen}
        setIsOpen={setIsOpen}
        toggleSidebar={toggleSidebar}
      />
    </div>
  );
};

export default React.memo(Chat);
