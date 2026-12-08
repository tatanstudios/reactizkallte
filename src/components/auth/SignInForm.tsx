import { Link } from "react-router-dom";
import { EnvelopeIcon, LockIcon } from "../../icons";
import { useSignIn } from "../../hooks/login/useSignIn.ts";
import LoadingOverlay from "../ui/loading/LoadingOverlay.tsx";
import { AuthLayout, AuthTitulo, BotonAuth, CampoAuth } from "./AuthMarca";

function SignInForm() {
  const {
    email,
    emailError,
    password,
    passwordError,
    loading,
    aviso,
    setEmail,
    setPassword,
    validateEmail,
    handleSubmit,
  } = useSignIn();

  return (
    <AuthLayout>
      <AuthTitulo titulo="Iniciar sesión" subtitulo="Ingresa tu correo y contraseña" />

      {aviso && (
        <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {aviso}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <CampoAuth
          id="correo"
          etiqueta="Correo electrónico"
          icono={<EnvelopeIcon />}
          type="email"
          autoComplete="email"
          placeholder="Correo electrónico"
          value={email}
          maxLength={100}
          error={emailError}
          onChange={(e) => {
            setEmail(e.target.value);
            validateEmail(e.target.value);
          }}
        />

        <CampoAuth
          id="contrasena"
          etiqueta="Contraseña"
          icono={<LockIcon />}
          clave
          autoComplete="current-password"
          placeholder="Contraseña"
          value={password}
          error={passwordError}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="text-right">
          <Link to="/reset-password" className="text-sm font-medium text-[#B5402A] hover:text-[#8E2F1C] hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        {loading && <LoadingOverlay />}

        <BotonAuth type="submit" disabled={loading}>
          {loading ? "Iniciando sesión..." : "Iniciar sesión"}
        </BotonAuth>
      </form>
    </AuthLayout>
  );
}

export default SignInForm;
