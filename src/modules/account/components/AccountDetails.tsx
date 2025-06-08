import { Button } from "@/components/ui/button";
import Pressable from "@/modules/common/animations/PressableAnimation";
import { Title } from "@/modules/common/components/Text";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, SquareAsterisk, UserRound, UserRoundX } from "lucide-react";
import { useState } from "react";
import AccountService from "../services/account-service";
import ChangePasswordForm from "./ChangePasswordForm";

interface IAccountDetailsProps {
    id: number;
    username: string;
    role: string;
}

type ActiveForm = "none" | "change" | "delete";

const buttonVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98, height: 0 },
    visible: { opacity: 1, y: 0, scale: 1, height: 36, transition: { duration: 0.35, delay: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: 10, scale: 0.98, height: 0, transition: { duration: 0.35, ease: "easeIn" } },
};

const formVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98, height: 0 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        height: 250,
        transition: { duration: 0.6, delay: 0.5, ease: "easeInOut" },
    },
    exit: { opacity: 0, y: 10, scale: 0.98, height: 0, transition: { duration: 0.35, ease: "easeIn" } },
};

export default function AccountDetails({ id, username, role }: IAccountDetailsProps) {
    const [activeForm, setActiveForm] = useState<ActiveForm>("none");

    async function handleChangePassword(data: { oldPassword: string; newPassword: string }) {
        try {
            await AccountService.updateAccountPassword(data.oldPassword, data.newPassword);
            setActiveForm("none");
        } catch (err: any) {
            console.error(err);
        }
    }

    return (
        <div className="flex items-center justify-start flex-col gap-12 mt-20 w-100 h-full">
            <div className="hidden">{id}</div>
            <div className="flex-center w-20 h-20 rounded-full! neumorphic">
                <UserRound size={32} />
            </div>
            <div className="flex-center flex-col gap-2">
                <h2 className="text-6xl font-bold">{username}</h2>
                <p className="text-secondary-foreground text-2xl tracking-widest">{role}</p>
            </div>

            <div className="w-full">
                <AnimatePresence>
                    {activeForm === "none" && (
                        <motion.div
                            key="buttons"
                            className="grid grid-cols-2 gap-6 "
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            variants={buttonVariants}
                        >
                            <Pressable>
                                <Button
                                    onClick={() => setActiveForm("delete")}
                                    className="px-4 btn-destructive rounded-full w-full "
                                >
                                    <UserRoundX /> Eliminar Cuenta
                                </Button>
                            </Pressable>
                            <Pressable>
                                <Button onClick={() => setActiveForm("change")} className="px-4 rounded-full w-full">
                                    <SquareAsterisk /> Cambiar Contraseña
                                </Button>
                            </Pressable>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {activeForm === "change" && (
                        <motion.div
                            key="change"
                            className="space-y-4"
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            variants={formVariants}
                        >
                            <FormHeader title="Cambiar Contraseña" onClose={() => setActiveForm("none")} />
                            <ChangePasswordForm onChangePassword={handleChangePassword} />
                        </motion.div>
                    )}

                    {activeForm === "delete" && (
                        <motion.div
                            key="delete"
                            className="space-y-4"
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            variants={formVariants}
                        >
                            <FormHeader title="Eliminar Cuenta" onClose={() => setActiveForm("none")} />
                            {/* Aquí puedes poner el formulario de eliminación */}
                            <ChangePasswordForm onChangePassword={handleChangePassword} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

interface FormHeaderProps {
    title: string;
    onClose: () => void;
}

function FormHeader({ title, onClose }: FormHeaderProps) {
    return (
        <div className="flex justify-between items-center">
            <Title title={title} className="ml-3" />
            <Pressable>
                <Button
                    onClick={onClose}
                    className="btn-destructive rounded-full min-w-16 shadow-sm active:shadow-none transition-colors"
                >
                    <Plus className="rotate-45" />
                </Button>
            </Pressable>
        </div>
    );
}
