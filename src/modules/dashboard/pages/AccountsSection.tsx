import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AccountForm from "@/modules/accounts/components/AccountsForm";
import { useAccountStore } from "@/modules/accounts/stores/accounts-store";
import type { Account } from "@/modules/accounts/types/Account";
import Pressable from "@/modules/common/animations/PressableAnimation";
import { Title } from "@/modules/common/components/Text";
import { launchToast } from "@/modules/common/components/toast/ToastLauncher";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import AccountTable from "./AccountsTable";

// Animations
const FORM_VARIANTS = {
    hidden: { opacity: 0, y: -20, scale: 0.98 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
        opacity: 0,
        y: -20,
        scale: 0.98,
        transition: { duration: 0.25, ease: [0.55, 0, 0.55, 0.2] },
    },
};

type HeaderProps = { isOpen: boolean; handleAddClick: () => void };
type FormProps = {
    isOpen: boolean;
    selected: Account | null;
    handleSave: (payload: Account | Omit<Account, "id">) => Promise<void>;
    handleDelete: (id: number) => Promise<void>;
};
type TableProps = { onRowClick: (account: Account) => void };

export default function AccountSection() {
    const [isFormOpen, setFormOpen] = useState(false);
    const [selected, setSelected] = useState<Account | null>(null);

    const listAccounts = useAccountStore((state) => state.listAccounts);
    const createAccount = useAccountStore((state) => state.createAccount);
    const updateAccount = useAccountStore((state) => state.updateAccount);
    const deleteAccountById = useAccountStore((state) => state.deleteAccountById);

    const handleAddClick = useCallback(() => {
        setSelected(null);
        setFormOpen((prev) => !prev);
    }, []);

    const handleRowClick = useCallback((account: Account) => {
        setSelected(account);
        setFormOpen(true);
    }, []);

    const handleSave = useCallback(
        async (payload: Account | Omit<Account, "id">) => {
            try {
                if ("id" in payload) {
                    await updateAccount(payload.id, payload as Account);
                    launchToast("success", "Cuenta actualizada", "Registro actualizado exitosamente.");
                    setFormOpen(false);
                } else {
                    await createAccount(payload as Omit<Account, "id">);
                    launchToast("success", "Cuenta creada", "Registro creado exitosamente.");
                }
            } catch (error) {
                launchToast("error", "Error de conexión", "Revise su conexión o inténtelo más tarde.");
                console.error(error);
            } finally {
                setSelected(null);
            }
        },
        [createAccount, updateAccount]
    );

    const handleDelete = useCallback(
        async (id: number) => {
            try {
                await deleteAccountById(id);
                launchToast("success", "Cuenta eliminada", "Registro eliminado exitosamente.");
                setFormOpen(false);
            } catch (error) {
                launchToast("error", "Error de conexión", "No se pudo eliminar el registro. Inténtelo más tarde.");
                console.error(error);
            } finally {
                setSelected(null);
            }
        },
        [deleteAccountById]
    );

    useEffect(() => {
        listAccounts();
    }, [listAccounts]);

    return (
        <>
            <div className="flex flex-col gap-6 w-full">
                <Header isOpen={isFormOpen} handleAddClick={handleAddClick} />
                <Form isOpen={isFormOpen} selected={selected} handleSave={handleSave} handleDelete={handleDelete} />
            </div>
            <Table onRowClick={handleRowClick} />
        </>
    );
}

function Header({ isOpen, handleAddClick }: HeaderProps) {
    return (
        <div className="flex-between">
            <Title title="Gestión de Cuentas" />
            <Pressable>
                <Button
                    onClick={handleAddClick}
                    className={cn(
                        isOpen && "btn-destructive",
                        "rounded-full min-w-16 shadow-sm active:shadow-none transition-colors"
                    )}
                >
                    <motion.div
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                        <Plus size={16} />
                    </motion.div>
                </Button>
            </Pressable>
        </div>
    );
}

function Form({ isOpen, selected, handleSave, handleDelete }: FormProps) {
    return (
        <div
            style={{
                minHeight: isOpen ? 185 : 0,
                transition: "min-height .5s cubic-bezier(0.22,1,0.36,1)",
            }}
            className="w-full"
        >
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="form"
                        variants={FORM_VARIANTS}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        style={{ willChange: "opacity, transform, filter" }}
                        className="mb-6"
                    >
                        <AccountForm initialData={selected} onSave={handleSave} onDelete={handleDelete} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function Table({ onRowClick }: TableProps) {
    return (
        <div className="min-h-0 h-full w-full overflow-y-auto overflow-x-hidden scrollbar-custom">
            <AccountTable onRowClick={onRowClick} />
        </div>
    );
}
