"use client";

import React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  ColumnFiltersState,
  VisibilityState,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronDown, ArrowUpDown, LucideDownload } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import * as XLSX from "xlsx";

import { Attachment, getIconFromFileType, handleDownload } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import AddAttachmentDropdown from "../CreateAttachment";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

// -------------------------
// Attachment Table Component
// -------------------------
export default function AttachmentTable({
  all,
  refetch,
}: {
  all: Attachment[];
  refetch: () => void;
}) {
  // -------------------------
  // States
  // -------------------------
  const [filter, setFilter] = React.useState("");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [tagFilter, setTagFilter] = React.useState<string | null>(null);

  // -------------------------
  // Derived values
  // -------------------------
  const uniqueTags = Array.from(new Set(all.flatMap((att) => att.tags)));

  const filteredAttachments = React.useMemo(() => {
    return all.filter((att) => {
      const nameMatch = att.fileName.toLowerCase().includes(filter.toLowerCase());
      const tagMatch = tagFilter ? att.tags?.includes(tagFilter) : true;
      return nameMatch && tagMatch;
    });
  }, [all, filter, tagFilter]);

  // -------------------------
  // Export to Excel
  // -------------------------
  const exportToExcel = () => {
    const worksheetData = filteredAttachments.map((att) => ({
      FileName: att.fileName,
      FileType: att.fileType,
      UploadedBy: att.uploadedBy.username,
      Tags: att.tags?.join(", "),
      UploadedAt: format(new Date(att.uploadedAt), "dd MMM yyyy, hh:mm a"),
    }));

    const ws = XLSX.utils.json_to_sheet(worksheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attachments");
    XLSX.writeFile(wb, "attachments.xlsx");
  };

  // -------------------------
  // Table Columns Definition
  // -------------------------
  const columns: ColumnDef<Attachment>[] = [
    {
      accessorKey: "fileType",
      header: "Type",
      cell: ({ row }) => {
        const { fileType, fileName, uploadedBy, uploadedAt } = row.original;
        const icon = getIconFromFileType(fileType).image;
        const uploadedDate = format(new Date(uploadedAt), "dd MMM yyyy");

        return (
          <div className="flex gap-3 items-center max-w-full overflow-x-auto">
            <img src={icon} alt="icon" className="w-8 h-8" />
            <div className="max-w-full">
              <h2 className="line-clamp-1 font-semibold text-[1.09rem] capitalize">
                {fileName}
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-200">
                uploaded by {uploadedBy.username} on {uploadedDate}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "fileName",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          File Name <ArrowUpDown className="ml-1" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.fileName}</span>
      ),
    },
    {
      accessorKey: "tags",
      header: "Tags",
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1 max-w-60 overflow-x-auto">
          {row.original.tags?.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs bg-blue-200 text-blue-800">
              {tag}
            </Badge>
          ))}
          {(row.original.tags?.length === 0 || !row.original.tags) && (
            <Badge variant="outline" className="text-xs bg-rose-100 text-rose-600">
              No tags
            </Badge>
          )}
        </div>
      ),
    },
    {
      accessorKey: "Att_group",
      header: "Shared With",
      cell: ({ row }) => {
        const group = row.original.Att_group;
        const sampleMembers = group?.sampleMembers.map((m) => ({
          id: m._id,
          name: m.username,
          designation: group.name,
          image: m.profileImageUrl || "/meeting4.jpg",
        })) || [];

        return group ? (
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" className="px-2 py-1 text-sm hover:bg-accent min-w-40">
                {group.sampleMembers.length > 0 ? (
                  <div className="flex items-center -space-x-4">
                    <div className="scale-[0.6] flex flex-row items-center justify-center w-full">
                      <AnimatedTooltip items={sampleMembers} />
                    </div>
                    <Badge className="rounded-full p-0.5 size-8 bg-white dark:bg-black text-blue-400 border border-teal-400 font-semibold">
                      {group.totalMembers > 3
                        ? group.totalMembers < 23
                          ? `+${group.totalMembers - 3}`
                          : "20+"
                        : ""}
                    </Badge>
                  </div>
                ) : (
                  <div className="bg-rose-200 text-rose-600 w-fit mx-auto p-2 rounded-full text-sm">
                    Personal
                  </div>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-84 shadow-md border bg-popover text-popover-foreground">
              <p className="font-semibold mb-2 text-sm">{group.name}</p>
              <div className="space-y-1">
                {sampleMembers.length > 0 ? (
                  sampleMembers.map((m) => (
                    <div key={m.id} className="flex bg-accent rounded-2xl p-2 items-center gap-2 text-sm">
                      <img src={m.image} alt={m.name} className="size-8 rounded-full" />
                      <span>{m.name}</span>
                    </div>
                  ))
                ) : (
                  <span className="italic text-muted-foreground">This is your Personal Attachment</span>
                )}
              </div>
            </PopoverContent>
          </Popover>
        ) : (
          <span className="italic text-muted-foreground">No Group</span>
        );
      },
    },
    {
      accessorKey: "uploadedAt",
      header: "Uploaded",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {format(new Date(row.original.uploadedAt), "dd MMM yyyy, hh:mm a")}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Action",
      cell: ({ row }) => {
        const attachment = row.original;
        return (
          <button
            onClick={() =>
              handleDownload({
                fileUrl: attachment.fileUrl,
                fileName: attachment.fileName,
                fileType: attachment.fileType,
              })
            }
            className="flex items-center rounded-2xl cursor-pointer text-sm p-2 text-accent-foreground bg-black border-2 border-accent-foreground hover:scale-105"
          >
            <LucideDownload className="w-4 h-4 mr-1" /> Download
          </button>
        );
      },
    },
  ];

  // -------------------------
  // React Table Setup
  // -------------------------
  const table = useReactTable({
    data: filteredAttachments,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
    },
  });

  // -------------------------
  // JSX Render
  // -------------------------
  return (
    <div className="w-full text-foreground px-2 md:px-6">
      {/* Header Tools */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-4 mb-3">
        <Input
          placeholder="Search by file name..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-sm"
        />
        <div className="flex gap-2 items-center flex-wrap">
          {/* Column Visibility Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Columns <ChevronDown /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table.getAllColumns()
                .filter((col) => col.getCanHide())
                .map((col) => (
                  <DropdownMenuCheckboxItem
                    key={col.id}
                    checked={col.getIsVisible()}
                    onCheckedChange={(val) => col.toggleVisibility(!!val)}
                    onSelect={(e) => e.preventDefault()}
                  >
                    {col.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <AddAttachmentDropdown refetch={refetch} />
          <Button onClick={exportToExcel} variant="outline">
            Export to Excel
          </Button>
        </div>
      </div>

      {/* Tag Filters */}
      <div className="flex flex-wrap gap-2 pb-4">
        <Badge
          className={`cursor-pointer ${tagFilter === null ? "bg-accent text-accent-foreground" : "bg-accent-foreground text-accent"}`}
          onClick={() => setTagFilter(null)}
        >
          All
        </Badge>
        {uniqueTags?.map((tag) =>
          tag && (
            <Badge
              key={tag}
              className={`cursor-pointer ${tagFilter === tag ? "bg-accent text-accent-foreground" : "bg-accent-foreground text-accent"}`}
              onClick={() => setTagFilter(tag)}
            >
              {tag}
            </Badge>
          )
        )}
      </div>

      {/* Table */}
      <div className="rounded-md border shadow-sm overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="hover:bg-white dark:hover:bg-black">
                {group.headers.map((header) => (
                  <TableHead key={header.id} className="font-semibold text-sm">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className="hover:bg-accent/40 transition-colors duration-200">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3 text-sm ml-2">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-2 py-4">
        <div className="text-sm text-muted-foreground">
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
