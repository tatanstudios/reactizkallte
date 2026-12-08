import PageMeta from "../../components/common/PageMeta";
import ResetPasswordForm from "../../components/auth/ResetPasswordForm";
import { AuthLayout, AuthTitulo } from "../../components/auth/AuthMarca";
import { Link } from "react-router-dom";

const ResetPassword = () => {
  return (
    <>
      <PageMeta title="Recuperar contraseña | Izkal" description="" />

      <AuthLayout>
        <AuthTitulo
          titulo="¿Olvidaste tu contraseña?"
          subtitulo="Ingresa tu correo y te enviaremos un enlace para restablecerla."
        />

        <ResetPasswordForm />

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm font-medium text-[#B5402A] hover:text-[#8E2F1C] hover:underline">
            ← Volver a inicio
          </Link>
        </div>
      </AuthLayout>
    </>
  );
};

export default ResetPassword;
