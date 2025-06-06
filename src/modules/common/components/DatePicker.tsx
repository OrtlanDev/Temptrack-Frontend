import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { es } from "date-fns/locale";

type DatePickerProps = {
    value: Date | undefined;
    onChange: (date: Date | undefined) => void;
};

export function DatePicker({ value, onChange }: DatePickerProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="ghost"
                    className={cn(
                        "input w-full justify-start font-normal cursor-pointer",
                        !value && "text-muted-foreground"
                    )}
                >
                    {value ? format(value, "PPP", { locale: es }) : <span>Seleccionar fecha</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-transparent glass-2 rounded-lg shadow-none!" align="start">
                <Calendar mode="single" selected={value} onSelect={onChange} initialFocus locale={es} />
            </PopoverContent>
        </Popover>
    );
}
