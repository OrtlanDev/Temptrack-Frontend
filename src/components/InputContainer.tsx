import { Label } from "@radix-ui/react-label";

type InputContainerProps = {
    children: React.ReactNode;
    inputId: string;
    label: string;
};

const InputContainer = ({ children, inputId, label }: InputContainerProps) => (
    <div>
        <Label htmlFor={inputId} className="mb-2 ml-3 select-none cursor-pointer">
            {label}
        </Label>
        {children}
    </div>
);

export default InputContainer;
