type TitleProps = {
    title: string;
    className?: string;
};

export const Title = ({ title, className }: TitleProps) => <h2 className={`text-xl ${className}`}>{title}</h2>;
