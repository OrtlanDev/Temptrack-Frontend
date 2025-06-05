import { Label } from "@radix-ui/react-label";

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
};

export const FormHeader = ({ title, description }: FormHeaderProps) => (
    <div className="flex flex-col gap-2 select-none">
        <h2 className="text-center text-xl">{title}</h2>
        <p className="text-center text-secondary-foreground px-6">{description}</p>
    </div>
);

export const InputContainer = ({ children, id, label, icon: Icon }: InputContainerProps) => (
    <div className="flex flex-col gap-2 relative">
        <Label
            htmlFor={id}
            className="flex-center w-min text-nowrap gap-1 ml-3 select-none text-xs text-secondary-foreground cursor-pointer"
        >
            {Icon && <Icon size={16} className="text-secondary-foreground" />}
            {label}
        </Label>
        {children}
    </div>
);
