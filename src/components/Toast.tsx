import { CircleAlert } from "lucide-react";

type IconProps = {
    size?: number;
};

type BaseToasterProps = {
    title: string;
    description: string;
    icon: React.ComponentType<IconProps>;
    titleColor: string;
};

type CustomToasterProps = {
    title: string;
    description: string;
};

export const BaseToaster = ({ title, description, titleColor, icon: Icon }: BaseToasterProps) => (
    <div className="flex flex-col gap-2 w-100  select-none container glass c-shadow-lg c-font">
        <div className={`flex items-center gap-2 ${titleColor}`}>
            <Icon size={20} />
            <p className="font-medium">{title}</p>
        </div>
        <p className="text-sm text-secondary-foreground">{description}</p>
    </div>
);

export const ErrorToaster = ({ title, description }: CustomToasterProps) => (
    <BaseToaster title={title} description={description} icon={CircleAlert} titleColor="text-destructive" />
);
