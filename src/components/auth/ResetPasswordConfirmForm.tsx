import { useState } from "react";
import { LockIcon } from "../../icons";
import { BotonAuth, CampoAuth } from "./AuthMarca";
import LoadingOverlay from "../ui/loading/LoadingOverlay";
import {confirmResetPassword} from "../../services/api.ts";
import toast from "react-hot-toast";

interface ResetPasswordConfirmFormProps {
    token: string;
    email: string;
    onSuccess: () => void;
}

const ResetPasswordConfirmForm = ({ token, email, onSuccess }: ResetPasswordConfirmFormProps) => {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        if (password.length < 8) {
            setError("La contraseña debe tener al menos 8 caracteres");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const data = await confirmResetPassword(token, email, password, confirmPassword);

            toast.success(data.message);

            onSuccess();
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Error desconocido';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <CampoAuth
                id="nueva-contrasena"
                etiqueta="Nueva contraseña"
                icono={<LockIcon />}
                clave
                autoComplete="new-password"
                placeholder="Nueva contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                maxLength={50}
                ayuda="Mínimo 8 caracteres"
            />

            <CampoAuth
                id="confirmar-contrasena"
                etiqueta="Confirmar contraseña"
                icono={<LockIcon />}
                clave
                autoComplete="new-password"
                placeholder="Repite la contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                maxLength={50}
            />

            {loading && <LoadingOverlay />}

            <BotonAuth type="submit" disabled={loading}>
                {loading ? "Restableciendo..." : "Restablecer contraseña"}
            </BotonAuth>
        </form>
    );
};

export default ResetPasswordConfirmForm;