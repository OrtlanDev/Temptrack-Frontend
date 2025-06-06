import { toast } from "sonner";
import { ErrorToaster, SuccessToaster } from "./Toast";

export const showToast = (type: "success" | "error", title: string, description: string) => {
    const Component = type === "success" ? SuccessToaster : ErrorToaster;
    toast.custom(() => <Component title={title} description={description} />);
};
