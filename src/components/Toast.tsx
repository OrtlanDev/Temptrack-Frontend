import { CircleAlert, CircleCheck } from "lucide-react";

type IconProps = {
    size?: number;
};

type BaseToasterProps = {
    title: string;
    description: string;
    icon: React.ComponentType<IconProps>;
    titleColor: string;
    className: string;
};

type CustomToasterProps = {
    title: string;
    description: string;
};

export const BaseToaster = ({ title, description, titleColor, className, icon: Icon }: BaseToasterProps) => (
    <div className={`flex flex-col gap-2 w-100 select-none container c-shadow-lg c-font ${className}`}>
        <div className={`flex items-center gap-2 ${titleColor}`}>
            <Icon size={20} />
            <p className="font-medium">{title}</p>
        </div>
        <p className="text-sm text-secondary-foreground">{description}</p>
    </div>
);

export const ErrorToaster = ({ title, description }: CustomToasterProps) => (
    <BaseToaster
        title={title}
        description={description}
        icon={CircleAlert}
        titleColor="text-destructive"
        className="bg-red-50"
    />
);

export const SuccessToaster = ({ title, description }: CustomToasterProps) => (
    <BaseToaster
        title={title}
        description={description}
        icon={CircleCheck}
        titleColor="text-green-600"
        className="bg-green-50"
    />
);
