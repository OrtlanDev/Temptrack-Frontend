import {
    type ColumnDef,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    type SortingState,
    useReactTable,
} from "@tanstack/react-table";
import { formatDistance, subDays } from "date-fns";
import { es } from "date-fns/locale";
import { ArrowDownUp, ArrowDownWideNarrow, ArrowUpWideNarrow } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTemperatureStore } from "../store/temperatures-store";
import type { Temperature } from "../types/temperatures.types";

type TemperatureTableProps = {
    onRowClick?: (temperature: Temperature) => void;
};

export default function TemperatureTable({ onRowClick }: TemperatureTableProps) {
    // Seleccionar únicamente fetchTemperatures, temperatures, isLoading, error
    const fetchTemperatures = useTemperatureStore((state) => state.fetchTemperatures);
    const temperatures = useTemperatureStore((state) => state.temperatures);
    const isLoading = useTemperatureStore((state) => state.isLoading);
    const error = useTemperatureStore((state) => state.error);

    // Llamar a fetchTemperatures UNA SOLA VEZ al montar
    useEffect(() => {
        fetchTemperatures();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const [sorting, setSorting] = useState<SortingState>([{ id: "timestamp", desc: true }]);

    const columns = useMemo<ColumnDef<Temperature>[]>(
        () => [
            {
                accessorKey: "value",
                header: "Valor (°C)",
                enableSorting: true,
                cell: ({ getValue }) => <span>{getValue<number>()}°</span>,
                meta: {
                    className: "font-bold text-left",
                },
            },
            {
                accessorKey: "location",
                header: "Ubicación",
                enableSorting: true,
                cell: ({ getValue }) => <span>{getValue<string>()}</span>,
                meta: {
                    className: "font-medium text-secondary-foreground text-left",
                },
            },
            {
                accessorKey: "timestamp",
                header: "Fecha",
                enableSorting: true,
                cell: ({ getValue }) => {
                    const date = new Date(getValue<string>());
                    return (
                        <span>
                            {formatDistance(subDays(date, 0), new Date(), {
                                addSuffix: true,
                                locale: es,
                            })}
                        </span>
                    );
                },
                meta: {
                    className: "text-sm text-secondary-foreground/75 text-xs text-left",
                },
            },
        ],
        []
    );

    const table = useReactTable<Temperature>({
        data: temperatures,
        columns,
        state: { sorting },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    if (isLoading) return <p className="p-4">Cargando...</p>;
    if (error) return <p className="p-4 text-red-600">Error al cargar datos: {error}</p>;
    if (temperatures.length === 0) return <p className="p-4">No hay temperaturas registradas.</p>;

    return (
        <div className="h-auto min-h-0 overflow-y-auto overflow-x-hidden scrollbar-custom">
            <table className="w-full table-auto border-collapse select-none">
                <thead className="c-shadow-sm sticky top-0 z-10">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    colSpan={header.colSpan}
                                    className="p-2 text-left text-sm text-nowrap font-medium bg-[#E9F6FE] sticky top-0 z-10"
                                >
                                    <div className="flex items-center space-x-2 font-bold">
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                        {header.column.getCanSort() && (
                                            <button
                                                className="inline-flex items-center justify-center w-4 h-4"
                                                onClick={header.column.getToggleSortingHandler()}
                                                aria-label="Ordenar"
                                            >
                                                {header.column.getIsSorted() === "asc" ? (
                                                    <div className="ml-4">
                                                        <ArrowUpWideNarrow size={16} />
                                                    </div>
                                                ) : header.column.getIsSorted() === "desc" ? (
                                                    <div className="ml-4">
                                                        <ArrowDownWideNarrow size={16} />
                                                    </div>
                                                ) : (
                                                    <div className="ml-4">
                                                        <ArrowDownUp size={16} className="text-muted-foreground" />
                                                    </div>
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
                                        className={`p-2 text-sm border-b ${
                                            cell.column.columnDef.meta?.className ?? "text-secondary-foreground"
                                        }`}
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
