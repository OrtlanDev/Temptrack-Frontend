export type ProvinceMapTemperature = {
    province: string;
    count: number;
    average_temperature: number;
    max_temperature: number;
    min_temperature: number;
};

export type CubaMapAnalytics = {
    date_range: { start: string | null; end: string | null };
    statistics: {
        total: { count: number; average: number; max: number; min: number };
        per_province: ProvinceMapTemperature[];
    };
};
