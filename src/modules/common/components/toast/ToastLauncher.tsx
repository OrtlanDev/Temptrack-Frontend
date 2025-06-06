import { toast } from "sonner";
import { ErrorToaster, SuccessToaster } from "./Toast";

export const launchToast = (type: "success" | "error", title: string, description: string) => {
    const Component = type === "success" ? SuccessToaster : ErrorToaster;
    toast.custom(() => <Component title={title} description={description} />);
};
