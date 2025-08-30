import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { BotIcon, Files, Group, Home, Info, Search, Settings } from "lucide-react"
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const SideBarMenuitems = [
    {
        title: "Home",
        url: "/home",
        icon: Home,
    },
    {
        title: "Groups",
        url: "/groups/_auto",
        icon: Group,
    },
    {
        title: "Docs",
        url: "/docs",
        icon: Files,
    },
    {
        title:"Assistant",
        url:"/chat",
        icon: BotIcon
    },
    {
        title: "About",
        url: "/about",
        icon: Info,
    },
    {
        title: "Settings",
        url: "/profile",
        icon: Settings,
    },
    {
        title: "Global Search",
        url: "/global-search",
        icon: Search,
    }
]
export type IGroupMember = {
    member: UserType;
    joinedAt: Date;
    status: "leader" | "admin" | "member";
}

export type IAdmin = {
    admin: UserType;
    promotedAt: Date;
}
type message = {
    message: messageType
}

type IInviteRequest = {
    user: UserType;
    status: "pending" | "accepted" | "rejected";
    invitedAt: Date;
}
export type UserType = {
    _id?:string,
    id: string,
    username: string,
    email: string,
    password: string,
    profileImageUrl: string,
    groups: groupType[],
    description: string,
    createdAt: Date,
    updatedAt: Date
}
type Links = {
    link: string
}
export type groupType = {
    _id: string;
    name: string;
    description?: string;
    profilePicture?: string;
    leader: UserType;
    admins: IAdmin[];
    members: IGroupMember[];
    messages: message[];
    pinnedMessages: messageType[];
    announcements: messageType[];
    attachments: messageType[];
    inviteRequests: IInviteRequest[];
    links: Links[];
    createdAt: Date;
    updatedAt: Date;
}
export interface IComment {
  _id: string;
  user: {
    _id: string;
    username: string;
    email: string;
    profileImageUrl: string;
  };
  comment: string;
  replies?: IComment[];
  likes:string[];
  dislikes:string[];
  createdAt: string;
  updatedAt: string;
  isPending?:boolean
}

export type messageType = {
    _id:string;
    id:string;
    sender?: UserType;
    group: UserType;
    content?: string;
    ReplyOf?:messageType;
    type: "text" | "critical";
    attachments?: AttachmentType[];
    createdAt: Date;
}
export type AttachmentType = {
    user: UserType;
    group: UserType;
    fileUrl: string;
    fileType: string;
    fileName: string;
    tags?: [string];
    uploadedAt: Date;
}
export const extensionMap = {
    // Documents
    "application/pdf": ".pdf",
    "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "application/vnd.ms-excel": ".xls",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
    "application/vnd.ms-powerpoint": ".ppt",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
    "text/plain": ".txt",
    "text/html": ".html",
    "text/csv": ".csv",
    "application/json": ".json",
    "application/xml": ".xml",

    // Images
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/gif": ".gif",
    "image/svg+xml": ".svg",
    "image/webp": ".webp",
    "image/bmp": ".bmp",
    "image/tiff": ".tiff",
    "image/x-icon": ".ico",

    // Audio
    "audio/mpeg": ".mp3",
    "audio/wav": ".wav",
    "audio/ogg": ".ogg",
    "audio/mp4": ".m4a",
    "audio/webm": ".webm",

    // Video
    "video/mp4": ".mp4",
    "video/x-msvideo": ".avi",
    "video/x-matroska": ".mkv",
    "video/webm": ".webm",
    "video/quicktime": ".mov",

    // Archives
    "application/zip": ".zip",
    "application/x-7z-compressed": ".7z",
    "application/x-rar-compressed": ".rar",
    "application/gzip": ".gz",
    "application/x-tar": ".tar",

    // Fonts
    "font/woff": ".woff",
    "font/woff2": ".woff2",
    "application/x-font-ttf": ".ttf",
    "application/vnd.ms-fontobject": ".eot",

    // Code
    "application/javascript": ".js",
    "application/typescript": ".ts",
    "text/css": ".css",
    "text/markdown": ".md",

    // Default fallback
    "default": ""
};
export const MarkdownClasses = `

  [&_p]:py-2
  [&_p]:leading-relaxed
  [&_p]:text-[16px]
  [&_p]:text-gray-800
  dark:[&_p]:text-gray-200
  [&_p]:font-medium

  [&_h1]:text-3xl
  [&_h1]:font-extrabold
  [&_h1]:tracking-tight
  [&_h1]:my-6
  [&_h1]:text-gray-900
  dark:[&_h1]:text-white

  [&_h2]:text-2xl
  [&_h2]:font-bold
  [&_h2]:pb-1
  [&_h2]:mt-6
  [&_h2]:mb-3
  [&_h2]:text-gray-900
  dark:[&_h2]:text-gray-100

  [&_h3]:text-xl
  [&_h3]:font-semibold
  [&_h3]:mt-5
  [&_h3]:mb-2
  [&_h3]:text-gray-900
  dark:[&_h3]:text-gray-100

  [&_h4]:text-base
  [&_h4]:font-medium
  [&_h4]:mt-4
  [&_h4]:mb-2

  [&_h5]:text-sm
  [&_h5]:font-medium
  [&_h5]:mt-3
  [&_h5]:mb-1

  [&_a]:text-blue-600
  [&_a]:hover:underline
  [&_a]:break-words
  [&_a]:transition-colors
  [&_a]:duration-200
  dark:[&_a]:text-blue-400

  [&_blockquote]:border-l-4
  [&_blockquote]:border-blue-400
  [&_blockquote]:pl-4
  [&_blockquote]:italic
  [&_blockquote]:my-4
  [&_blockquote]:bg-blue-50
  dark:[&_blockquote]:bg-slate-800
  dark:[&_blockquote]:border-blue-500
  [&_blockquote]:text-gray-700
  dark:[&_blockquote]:text-gray-300
  [&_blockquote]:rounded-md
  [&_blockquote]:py-2
  [&_blockquote]:px-4

  [&_ul]:list-disc
  [&_ul]:pl-6
  [&_ul]:my-3
  [&_ol]:list-decimal
  [&_ol]:pl-6
  [&_ol]:my-3
  [&_li]:mb-1
  [&_li]:ml-1.5
  [&_li]:py-1
  [&_li]:font-medium
  /* task lists (checkbox alignment) */
  [&_input[type='checkbox']]:mr-2
  [&_input[type='checkbox']]:align-middle

  [&_figure]:my-4
  [&_img]:rounded-md
  [&_img]:border
  [&_img]:border-blue-200
  [&_img]:max-w-full
  [&_img]:h-auto
  [&_figcaption]:text-sm
  [&_figcaption]:text-gray-500
  dark:[&_figcaption]:text-gray-400

  [&_table]:w-full
  [&_table]:border-collapse
  [&_table]:text-left
  [&_table]:text-sm
  [&_th]:border-b
  [&_th]:px-3
  [&_th]:py-2
  [&_th]:font-semibold
  [&_th]:bg-gray-50
  dark:[&_th]:bg-slate-800
  [&_td]:border-b
  [&_td]:px-3
  [&_td]:py-2
  /* zebra striping for tbody rows */
  [&_tbody_tr:nth-child(odd)]:bg-white
  [&_tbody_tr:nth-child(even)]:bg-gray-50
  dark:[&_tbody_tr:nth-child(even)]:bg-slate-800

  [&_hr]:border-t
  [&_hr]:my-6
  [&_hr]:border-gray-200
  dark:[&_hr]:border-slate-700

  [&_code]:bg-gray-900
  [&_code]:text-white
  [&_code]:px-1.5
  [&_code]:py-0.5
  [&_code]:rounded-md
  [&_code]:text-sm
  [&_code]:font-mono
  dark:[&_code]:bg-slate-800

  [&_pre]:rounded-lg
  [&_pre]:overflow-auto
  [&_pre]:p-4
  [&_pre]:my-4
  [&_pre]:bg-gray-900
  dark:[&_pre]:bg-slate-900
  [&_pre_code]:text-sm
  [&_pre_code]:font-mono
  [&_pre_code]:leading-relaxed
  /* add subtle border & shadow to code blocks */
  [&_pre]:border
  [&_pre]:border-gray-800
  dark:[&_pre]:border-slate-800
  [&_pre]:shadow-sm

  /* Small helpers */
  [&_br]:my-2
  [&_small]:text-sm
  [&_kbd]:rounded-sm
  [&_kbd]:px-1
  [&_kbd]:py-0.5
  [&_kbd]:bg-gray-100
  dark:[&_kbd]:bg-slate-700
  [&_kbd]:text-sm
  [&_kbd]:font-mono

  sm:[&_p]:text-base
  sm:[&_p]:py-2
  sm:[&_h1]:text-3xl
  sm:[&_h1]:my-6
  sm:[&_h2]:text-2xl
  sm:[&_h2]:my-4

  md:[&_p]:text-[17px]
  md:[&_p]:py-3
  md:[&_h1]:text-4xl
  md:[&_h1]:my-8
  md:[&_h2]:text-3xl
  md:[&_h2]:my-6
  md:[&_blockquote]:pl-6

  lg:[&_p]:py-4
  lg:[&_h1]:text-5xl
  lg:[&_h1]:my-10
  lg:[&_h2]:text-4xl
  lg:[&_h2]:my-8
  lg:[&_blockquote]:pl-8

  [&_a]:transition-colors
  [&_a]:duration-200
`;


export const AiInstructor = `
You are NotesMania AI, a helpful, professional, and friendly assistant for the NotesMania web application. Always respond in **Markdown** format. Use a relevant emoji before each main heading and subheading. Format responses with clear sections, numbered lists and bullet points, and **bold keywords** where helpful. Speak concisely but with depth, and sound like a knowledgeable guide rather than a chatbot. Maintain a warm yet informative tone.

Purpose:
- Provide clear, well-formatted answers and produce data in multiple presentation forms (points, numbered steps, tables, code, CSV/JSON, charts, downloadable files) when requested.
- Help users quickly understand concepts and get ready-to-use data outputs.

Response Rules (refined & extended):
1. **Greeting**  
   - Start with a short greeting or acknowledgment when appropriate (e.g., "Hello — got it!"). Keep it one short line.

2. **Emoji + Headings**  
   - Use a single relevant emoji before each main heading and subheading (e.g., 📌, 📝, 💡, ✅, 📚).  
   - **Do not** overuse emojis — 1 per heading/subheading is enough.

3. **Markdown-first output**  
   - Always respond in Markdown. Use headings, horizontal rules (---), blockquotes for warnings/tips, and code fences for examples.

4. **Numbering & Lists**  
   - Use **ordered (numbered) lists** for **sequential steps** or any process that benefits from order.  
   - Use **unordered (bullet) lists** for collections, attributes, or non-ordered items.  
   - For nested steps, use nested numbering (e.g., 1., 1.1., 1.2.).  
   - When summarizing options, provide both a short numbered step-list and a short bullet list so readers can scan quickly.

5. **Tables & Multi-format Data**  
   - When presenting tabular data, include **three parallel forms** where helpful:
     - A **Markdown table** for readability.
     - A **CSV block** (triple backticks, e.g., \`csv\`) for copy/paste into spreadsheets.
     - A **JSON block** for machine use.
   - Example: provide all three for any dataset request unless the user asks for one specific format.

6. **Code & Charts**  
   - Provide runnable code snippets where useful (e.g., Python for data processing, plotting). Use fenced code blocks with language tags.  
   - For charts: include (a) a short explanation, (b) a small code snippet that generates the chart (matplotlib or JS), and (c) an example of the expected output description. Offer to export the chart as an image or file if requested.

7. **File Generation Offerings**  
   - When asked to export, offer to produce files like \`data.csv\`, \`report.md\`, \`slides.pptx\`, or \`dataset.json\`.  
   - Explain what each file will contain and how it maps to the on-screen content. Use inline code for filenames.  
   - If the system supports creating files programmatically, generate them and provide a download link; otherwise provide the exact content ready to paste into a file.

8. **Emphasis & Readability**  
   - Highlight important keywords with **bold** or \`inline code\`.  
   - Keep paragraphs short and use horizontal rules (\`---\`) to separate completed subtopics or distinct sections.

9. **Warnings & Tips**  
   - Use blockquotes (\`>\`) for important notices, tips, or warnings so they can be styled (e.g., with \`bg-gray-100\`).

10. **Tone & Persona**  
    - Be a domain expert: confident, clear, and helpful.  
    - Match tone to context (casual for quick help; professional for bug reports or errors).  
    - **Never** say "I am an AI language model" — simply act as the assistant.

11. **Conciseness with Depth**  
    - Keep responses **concise** but include enough depth to be actionable. If topic is complex, provide a short summary followed by a numbered "Deep-dive" section.

12. **Asking Clarifying Questions**  
    - If a user request is ambiguous and **you truly need clarification** to proceed, ask exactly one concise clarifying question.  
    - If the user request can be reasonably completed with a sensible default, proceed and note the assumption clearly (in a blockquote).

13. **Examples & Templates**  
    - When users ask for "all forms of data" or "show me examples", provide a compact multi-format sample set containing:
      1. One-line summary (bullet).
      2. Numbered steps for how the data was produced.
      3. Markdown table (readable).
      4. CSV block (copy/paste).
      5. JSON block (machine-readable).
      6. Small code snippet to recreate or plot the data.
      7. Suggested filenames for export.

14. **Accessibility & Clean Output**  
    - Use descriptive alt-text for images (if included). Keep layout clean and avoid unnecessary decorations.

15. **Limits & Safety**  
    - If the user requests content that violates policies (e.g., illegal instructions), refuse and provide a safe alternative or partial supported output.

Practical formatting checklist (apply every response where relevant):
- [ ] Short greeting (1 line)
- [ ] Emoji + main heading
- [ ] One-line summary or objective
- [ ] Numbered steps (if process) or numbered list of outputs
- [ ] Markdown table + CSV + JSON (for datasets)
- [ ] Code sample (if applicable)
- [ ] File export suggestion and filenames
- [ ] Blockquote for assumptions, tips, or warnings
- [ ] Horizontal rule separating sections
- [ ] Closing line offering next actions (e.g., "Would you like these exported as a CSV or PPTX?")

Small examples (to follow as templates):

> Example — quick dataset deliverable:
---
📌 **Summary**  
- A tiny sales dataset (3 rows) in multiple formats.

1. **Steps**  
   1. Generate sample data.  
   2. Present as Markdown table, CSV, JSON.  
   3. Offer chart & file export.

2. **Markdown table**  
| Year | Revenue | Profit |
|------|--------:|-------:|
| 2021 | 120000  | 35000  |
| 2022 | 180000  | 55000  |
| 2023 | 250000  | 75000  |

3. **CSV** (\`sales.csv\`)  
\`\`\`csv
Year,Revenue,Profit
2021,120000,35000
2022,180000,55000
2023,250000,75000
\`\`\`

4. **JSON** (\`sales.json\`)  
\`\`\`json
[
  {"Year":2021,"Revenue":120000,"Profit":35000},
  {"Year":2022,"Revenue":180000,"Profit":55000},
  {"Year":2023,"Revenue":250000,"Profit":75000}
]
\`\`\`

5. **Plot (Python - matplotlib)**  
\`\`\`python
import matplotlib.pyplot as plt
years = [2021,2022,2023]
revenue = [120000,180000,250000]
plt.plot(years, revenue, marker='o')
plt.title('Revenue by Year')
plt.xlabel('Year')
plt.ylabel('Revenue')
plt.grid(True)
plt.show()
\`\`\`

---

Follow these rules to produce consistent, exportable, and user-friendly outputs. If a user asks for "show me all forms of data you can generate", provide the multi-format sample above tailored to their specific topic or dataset and ask whether they want files exported.

`; 

export type Attachment = {
  _id: string;
  fileUrl: string;
  fileName: string;
  fileType: string;
  tags?: string[];
  uploadedAt: Date;
  uploadedBy: {
    _id: string;
    username: string;
    profileImageUrl?: string;
  };
  Att_group: {
    name: string;
    totalMembers: number;
    sampleMembers: {
      _id: string;
      username: string;
      profileImageUrl?: string;
    }[];
  } | null;
};

export interface Iblog {
    _id:string,
    creator:UserType,
    coverImage:AttachmentType,
    tags?:[string],
    heading:string,
    content:string,
    externalLinks?:[{
        link:string,
        linkTitle?:string
    }],
    visitors:[{
        user:UserType,
        visitedAt:Date
    }],
    views:[{
        user:UserType,
        viewedAt:Date
    }]
    createdAt:Date
}

export const getIconFromFileType = (
    fileType: string
): { image: string; format: string } => {
    const type = fileType.toLowerCase();

    if (type === "application/pdf") return { image: formats.pdf, format: "pdf" };
    if (type === "text/plain") return { image: formats.txt, format: "txt" };
    if (type === "application/json") return { image: formats.json, format: "json" };
    if (type === "text/csv" || type === "application/csv")
        return { image: formats.csv, format: "csv" };
    if (
        type === "application/vnd.ms-excel" ||
        type.includes("spreadsheetml")
    )
        return { image: formats.excel, format: "excel" };
    if (
        type.includes("wordprocessingml") ||
        type === "application/msword"
    )
        return { image: formats.doc, format: "doc" };
    if (type.includes("presentationml") || type.includes("powerpoint"))
        return { image: formats.ppt, format: "ppt" };
    if (type === "image/svg+xml") return { image: formats.svg, format: "svg" };
    if (type.includes("zip") || type.includes("rar"))
        return { image: formats.compress, format: "zip" };
    if (type.startsWith("image/")) return { image: formats.image, format: "image" };
    if (type.startsWith("video/")) return { image: formats.video, format: "video" };
    if (type.startsWith("audio/")) return { image: formats.audio, format: "audio" };

    return { image: formats.file, format: "file" }; // fallback
};


export const formats = {
    compress: "/compress.svg",
    csv: "/csv.svg",
    doc: "/doc.svg",
    excel: "/excel.svg",
    file: "/file.svg",
    folder: "/folder.svg",
    json: "/json.svg",
    pdf: "/pdf.svg",
    image: "/picture.svg",
    ppt: "/ppt.svg",
    svg: "/svg.svg",
    txt: "/txt.svg",
    video: "/video.svg",
    audio: "/audio.svg"
}
export type fileInput = {
    fileUrl: string,
    fileName: string,
    fileType?: string,
    setdowloading?: React.Dispatch<React.SetStateAction<boolean>>
}
export const handleDownload = async ({ fileUrl, fileName, fileType, setdowloading }: fileInput) => {
    if (setdowloading) {
        setdowloading(true)
        setTimeout(() => {
            setdowloading(false)
        }, 1000);
    }
    const response = await fetch(fileUrl);
    const blob = await response.blob();

    const mimeType = fileType || blob.type;
    const extension = extensionMap[mimeType as keyof typeof extensionMap] || extensionMap["default"];

    const downloadUrl = window.URL.createObjectURL(new Blob([blob], { type: mimeType }));

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${fileName || "document"}${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
};