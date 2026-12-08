import { Link } from "react-router-dom";
import { EnvelopeIcon, EyeCloseIcon, EyeIcon, LockIcon } from "../../icons";
import { useSignIn } from "../../hooks/login/useSignIn.ts";
import LoadingOverlay from "../ui/loading/LoadingOverlay.tsx";

// Colores de la marca Izkal (los del logo)
const TERRACOTA = "#B5402A";

const campo =
  "h-12 w-full rounded-xl border bg-white/80 pl-12 pr-4 text-[15px] text-gray-800 placeholder:text-gray-400 " +
  "shadow-sm outline-none transition focus:bg-white focus:ring-4";

function FondoOndas() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="izkal-onda-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9E3520" />
          <stop offset="1" stopColor="#C8664A" />
        </linearGradient>
        <linearGradient id="izkal-onda-b" x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#8E2F1C" />
          <stop offset="1" stopColor="#C25A3E" />
        </linearGradient>
      </defs>
      {/* Esquina superior izquierda */}
      <path d="M0 0H430C330 40 250 90 170 150C110 195 55 230 0 250Z" fill="url(#izkal-onda-a)" opacity="0.95" />
      <path d="M0 330C90 250 160 170 240 110C300 65 360 30 430 0H520C420 40 330 100 250 170C170 240 90 310 0 390Z" fill="#B5402A" opacity="0.18" />
      <path d="M0 215C80 160 150 105 215 55C240 35 265 17 290 0" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
      {/* Esquina inferior derecha */}
      <path d="M1600 900H1200C1290 860 1370 800 1440 730C1500 670 1550 620 1600 590Z" fill="url(#izkal-onda-b)" opacity="0.95" />
      <path d="M1600 470C1520 560 1440 650 1350 740C1290 800 1220 860 1140 900H1060C1160 850 1250 780 1330 700C1420 610 1510 530 1600 450Z" fill="#B5402A" opacity="0.15" />
      <path d="M1600 640C1530 700 1460 770 1390 830C1360 855 1330 880 1300 900" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function SignInForm() {
  const {
    email,
    emailError,
    password,
    passwordError,
    loading,
    showPassword,
    aviso,
    setEmail,
    setPassword,
    setShowPassword,
    validateEmail,
    handleSubmit,
  } = useSignIn();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#E9CDBE] via-[#F1DDD1] to-[#EBD0C2] px-4 py-10">
      <FondoOndas />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        {/* Logo destacado */}
        <div className="mb-6 w-full max-w-[400px] overflow-hidden rounded-2xl bg-black shadow-[0_18px_40px_-12px_rgba(60,20,10,0.55)] ring-1 ring-black/10">
          <img src="/images/logo/logoe.jpg" alt="Izkal by Eduardo" className="block h-auto w-full" />
        </div>

        <div className="w-full rounded-3xl bg-[#FCFAF8]/95 p-8 shadow-[0_24px_60px_-20px_rgba(90,35,20,0.45)] backdrop-blur-sm sm:p-10">
          <div className="mb-7 text-center">
            <h1 className="mb-1.5 text-3xl font-bold tracking-tight text-gray-900">Iniciar sesión</h1>
            <p className="text-[15px] text-gray-500">Ingresa tu correo y contraseña</p>
          </div>

          {aviso && (
            <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              {aviso}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="correo" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Correo electrónico <span style={{ color: TERRACOTA }}>*</span>
              </label>
              <div className="relative">
                <EnvelopeIcon className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 fill-gray-500" />
                <input
                  id="correo"
                  type="email"
                  autoComplete="email"
                  placeholder="Correo electrónico"
                  value={email}
                  maxLength={100}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    validateEmail(e.target.value);
                  }}
                  className={`${campo} ${
                    emailError
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-gray-200 focus:border-[#B5402A] focus:ring-[#B5402A]/15"
                  }`}
                />
              </div>
              {emailError && <p className="mt-1.5 text-sm text-red-500">{emailError}</p>}
            </div>

            <div>
              <label htmlFor="contrasena" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Contraseña <span style={{ color: TERRACOTA }}>*</span>
              </label>
              <div className="relative">
                <LockIcon className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 fill-gray-500" />
                <input
                  id="contrasena"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${campo} pr-12 ${
                    passwordError
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-gray-200 focus:border-[#B5402A] focus:ring-[#B5402A]/15"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 [&_svg]:fill-gray-500"
                >
                  {showPassword ? <EyeIcon /> : <EyeCloseIcon />}
                </button>
              </div>
              {passwordError && <p className="mt-1.5 text-sm text-red-500">{passwordError}</p>}
            </div>

            <div className="text-right">
              <Link to="/reset-password" className="text-sm font-medium text-[#B5402A] hover:text-[#8E2F1C] hover:underline">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            {loading && <LoadingOverlay />}

            <button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-xl bg-gradient-to-r from-[#C2502F] to-[#9E3520] text-base font-semibold text-white shadow-[0_10px_24px_-8px_rgba(158,53,32,0.7)] transition hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-[#B5402A]/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignInForm;
