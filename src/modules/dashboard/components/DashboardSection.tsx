type DashboardSectionProps = {
    children: React.ReactNode;
    className?: string;
};

export default function DashboardSection({ children, className = "" }: DashboardSectionProps) {
    return <section className={`container glass c-shadow-md overflow-hidden ${className}`}>{children}</section>;
}
