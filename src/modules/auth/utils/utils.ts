const getFromStorage = <T>(key: string, fallback: T): T => {
    const raw = localStorage.getItem(key);
    try {
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
};

const saveToStorage = (data: Record<string, string | number | boolean | object | null>) => {
    Object.entries(data).forEach(([key, value]) => {
        localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
    });
};

const removeKeys = (keys: string[]) => keys.forEach((k) => localStorage.removeItem(k));

export { getFromStorage, removeKeys, saveToStorage };
