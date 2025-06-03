type FormHeaderProps = {
    title: string;
    description: string;
};
export const FormHeader = ({ title, description }: FormHeaderProps) => (
    <div className="flex flex-col gap-2 select-none">
        <h2 className="text-center text-xl">{title}</h2>
        <p className="text-center text-secondary-foreground px-6">{description}</p>
    </div>
);
