import { Label } from "@radix-ui/react-label";
import { TriangleAlert } from "lucide-react";
import type { FieldError } from "react-hook-form";

type IconProps = {
    size?: number;
    className?: string;
};

type FormHeaderProps = {
    title: string;
    description: string;
};

type InputContainerProps = {
    children: React.ReactNode;
    id: string;
    label: string;
    icon?: React.ComponentType<IconProps>;
    error?: FieldError;
    errorMessage?: string | undefined;
};

export const FormHeader = ({ title, description }: FormHeaderProps) => (
    <div className="flex flex-col gap-2 select-none">
        <h2 className="text-center text-xl">{title}</h2>
        <p className="text-center text-secondary-foreground px-6">{description}</p>
    </div>
);

export const InputContainer = ({
    children,
    id,
    label,
    icon: Icon,
    error = undefined,
    errorMessage = "",
}: InputContainerProps) => (
    <div className="flex flex-col gap-2 relative">
        <Label
            htmlFor={id}
            className="flex-center w-min text-nowrap gap-1 ml-3 select-none text-xs text-secondary-foreground cursor-pointer"
        >
            {Icon && <Icon size={16} className="text-secondary-foreground" />}
            {label}
        </Label>
        {children}
        {error && (
            <div className="flex items-center gap-2 absolute ml-3 w-full top-18 text-destructive">
                <TriangleAlert className="min-w-4! min-h-4! max-w-4! max-h-4!" />
                <p className="text-xs ">{errorMessage}</p>
            </div>
        )}
    </div>
);
