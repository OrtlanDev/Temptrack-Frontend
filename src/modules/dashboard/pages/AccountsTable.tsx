import { useAccountStore } from "@/modules/accounts/stores/accounts-store";
import type { Account } from "@/modules/accounts/types/Account";
import { FormHeader } from "@/modules/common/components/Form";
import {
    type ColumnDef,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    type SortingState,
    useReactTable,
} from "@tanstack/react-table";
import { ArrowDownUp, ArrowDownWideNarrow, ArrowUpWideNarrow, WifiOff } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type AccountTableProps = {
    onRowClick?: (account: Account) => void;
};

export default function AccountTable({ onRowClick }: AccountTableProps) {
    const listAccounts = useAccountStore((state) => state.listAccounts);
    const accounts = useAccountStore((state) => state.accounts);
    const isLoading = useAccountStore((state) => state.isLoading);
    const error = useAccountStore((state) => state.error);

    useEffect(() => {
        listAccounts();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const [sorting, setSorting] = useState<SortingState>([{ id: "username", desc: false }]);

    const columns = useMemo<ColumnDef<Account>[]>(
        () => [
            {
                accessorKey: "username",
                header: "Nombre de usuario",
                enableSorting: true,
                cell: ({ getValue }) => <span>{getValue<string>()}</span>,
                meta: { className: "font-medium text-left" },
            },
        ],
        []
    );

    const table = useReactTable<Account>({
        data: accounts,
        columns,
        state: { sorting },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    if (isLoading)
        return (
            <div className="flex flex-col h-full gap-4">
                <div className="cloud-loader drop-shadow-lg drop-shadow-sky-800/10"></div>
            </div>
        );

    if (!error && accounts.length === 0) return <p className="p-4">No hay cuentas registradas.</p>;

    if (error && accounts.length === 0)
        return (
            <div className="flex-center flex-col gap-4 h-full">
                <WifiOff />
                <FormHeader
                    title="Error de Conexión"
                    description="No se ha podido establecer conexión con el servidor. Revise su conexión a internet o inténtelo luego."
                />
            </div>
        );

    return (
        <div className="h-auto min-h-0 scrollbar-custom">
            <table className="w-full table-auto border-collapse select-none">
                <thead className="c-shadow-sm z-10 sticky top-0">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    colSpan={header.colSpan}
                                    className="p-2 text-left text-sm font-medium bg-[#E9F6FE] sticky top-0 z-10"
                                >
                                    <div className="flex items-center space-x-2 font-bold">
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                        {header.column.getCanSort() && (
                                            <button
                                                onClick={header.column.getToggleSortingHandler()}
                                                aria-label="Ordenar"
                                                className="inline-flex items-center justify-center w-4 h-4"
                                            >
                                                {header.column.getIsSorted() === "asc" ? (
                                                    <ArrowUpWideNarrow size={16} />
                                                ) : header.column.getIsSorted() === "desc" ? (
                                                    <ArrowDownWideNarrow size={16} />
                                                ) : (
                                                    <ArrowDownUp size={16} className="text-muted-foreground" />
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.length > 0 ? (
                        table.getRowModel().rows.map((row) => (
                            <tr
                                key={row.id}
                                onClick={() => onRowClick && onRowClick(row.original)}
                                className="hover:scale-x-[101%] hover:shadow-sm rounded-sm hover:shadow-sky-600/10 hover:bg-white/30 hover:cursor-pointer transition-all duration-100"
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <td
                                        key={cell.id}
                                        className={`p-2 text-sm border-b ${cell.column.columnDef.meta?.className}`}
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="p-4 text-center text-gray-500">
                                No se encontraron registros.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
