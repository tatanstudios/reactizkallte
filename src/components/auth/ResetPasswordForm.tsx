import { useResetPassword } from "../../hooks/login/useResetPassword.ts";
import { EnvelopeIcon } from "../../icons";
import { BotonAuth, CampoAuth } from "./AuthMarca";

const ResetPasswordForm = () => {
    const {
        email,
        emailError,
        loading,
        setEmail,
        handleSubmit,
    } = useResetPassword();

    return (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <CampoAuth
                id="correo"
                etiqueta="Correo electrónico"
                icono={<EnvelopeIcon />}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                maxLength={100}
                autoComplete="off"
                error={emailError}
            />

            <BotonAuth type="submit" disabled={loading}>
                {loading ? "Enviando..." : "Enviar enlace"}
            </BotonAuth>
        </form>
    );
};

export default ResetPasswordForm;
