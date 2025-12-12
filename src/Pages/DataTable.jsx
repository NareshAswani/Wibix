import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import React, { useState } from "react";
import mockData from "../Constants/data.json";
import { useNavigate } from "react-router-dom"; // Corrected import location
import {
  Mail,
  User,
  Phone,
  ArrowUpDown,
  Search,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Edit,
} from "lucide-react";

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("id", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        ID
      </span>
    ),
  }),
  columnHelper.accessor("firstName", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        First Name
      </span>
    ),
  }),
  columnHelper.accessor("lastName", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        Last Name
      </span>
    ),
  }),
  columnHelper.accessor("email", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <Mail className="mr-2" size={16} />
        Email
      </span>
    ),
  }),
  columnHelper.accessor("access", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        Access
      </span>
    ),
  }),

  columnHelper.accessor("status", {
    cell: (info) => {
      const status = info.getValue();
      const isActive = status.toLowerCase() === "active";
      return (
        <span className="flex items-center">
          <span
            className={`h-2 w-2 rounded-full mr-2 ${isActive ? "bg-green-500" : "bg-red-500"}`}
          ></span>
          {status}
        </span>
      );
    },
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        Status
      </span>
    ),
  }),

  columnHelper.accessor("phoneNumber", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <Phone className="mr-2" size={16} />
        Phone Number
      </span>
    ),
  }),
  columnHelper.accessor("company", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        Company
      </span>
    ),
  }),
  {
    id: "action",
    header: () => (
      <span className="flex items-center justify-center">Action</span>
    ),
    cell: ({ row }) => {
      const navigate = useNavigate(); // Corrected placement of useNavigate hook
      const userId = row.original.id; // Access the user ID here
      return (
        <div className="flex justify-center">
          <Edit
            size={18}
            className="text-indigo-600 hover:text-indigo-800 cursor-pointer"
            onClick={() => navigate("/edit-user")} // Use user ID in the URL
          />
        </div>
      );
    },
  },
];

export default function DataTable() {
  const [data] = React.useState(() => [...mockData]);
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),

    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="flex flex-col min-h-screen max-w-4xl ms-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="overflow-x-auto bg-white shadow-md rounded-b-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    <div
                      {...{
                        className: header.column.getCanSort()
                          ? "cursor-pointer select-none flex items-center"
                          : "",
                        onClick: header.column.getToggleSortingHandler(),
                      }}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getCanSort() && (
                        <ArrowUpDown className="ml-2" size={14} />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center space-x-2">
        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronsLeft size={20} />
        </button>

        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft size={20} />
        </button>
        <span className="flex items-center">
          <input
            min={1}
            max={table.getPageCount()}
            type="number"
            value={table.getState().pagination.pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              table.setPageIndex(page);
            }}
            className="w-16 p-2 rounded-md border border-gray-300 text-center"
          />
          <span className="ml-1">of {table.getPageCount()}</span>
        </span>
        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <ChevronRight size={20} />
        </button>
        <button
          className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
        >
          <ChevronsRight size={20} />
        </button>
      </div>
    </div>
  );
}
