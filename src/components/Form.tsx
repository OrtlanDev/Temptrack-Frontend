import { Label } from "@radix-ui/react-label";

type FormHeaderProps = {
    title: string;
    description: string;
};

type InputContainerProps = {
    children: React.ReactNode;
    id: string;
    label: string;
};

export const FormHeader = ({ title, description }: FormHeaderProps) => (
    <div className="flex flex-col gap-2 select-none">
        <h2 className="text-center text-xl">{title}</h2>
        <p className="text-center text-secondary-foreground px-6">{description}</p>
    </div>
);

export const InputContainer = ({ children, id, label }: InputContainerProps) => (
    <div className="flex flex-col gap-2">
        <Label htmlFor={id} className="ml-3 select-none cursor-pointer">
            {label}
        </Label>
        {children}
    </div>
);
