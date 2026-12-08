import { useState } from "react";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { EyeCloseIcon, EyeIcon } from "../../icons";

// Estilo de marca Izkal para las pantallas fuera del sistema (login, recuperar contraseña, 404):
// fondo crema con ondas terracota, el logo destacado arriba y una tarjeta clara.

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

/** Fondo de marca, logo y tarjeta. `pie` va debajo de la tarjeta. */
export function AuthLayout({ children, pie }: { children?: ReactNode; pie?: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#E9CDBE] via-[#F1DDD1] to-[#EBD0C2] px-4 py-10">
      <FondoOndas />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <div className="mb-6 w-full max-w-[400px] overflow-hidden rounded-2xl bg-black shadow-[0_18px_40px_-12px_rgba(60,20,10,0.55)] ring-1 ring-black/10">
          <img src="/images/logo/logoe.jpg" alt="Izkal by Eduardo" className="block h-auto w-full" />
        </div>

        {children && (
          <div className="w-full rounded-3xl bg-[#FCFAF8]/95 p-8 shadow-[0_24px_60px_-20px_rgba(90,35,20,0.45)] backdrop-blur-sm sm:p-10">
            {children}
          </div>
        )}

        {pie}
      </div>
    </div>
  );
}

export function AuthTitulo({ titulo, subtitulo }: { titulo: ReactNode; subtitulo?: ReactNode }) {
  return (
    <div className="mb-7 text-center">
      <h1 className="mb-1.5 text-3xl font-bold tracking-tight text-gray-900">{titulo}</h1>
      {subtitulo && <p className="text-[15px] text-gray-500">{subtitulo}</p>}
    </div>
  );
}

type CampoProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  id: string;
  etiqueta: string;
  icono: ReactNode;
  error?: string;
  ayuda?: string;
  /** Campo de contraseña con botón para mostrarla u ocultarla */
  clave?: boolean;
  type?: string;
};

export function CampoAuth({ id, etiqueta, icono, error, ayuda, clave, type = "text", className = "", ...resto }: CampoProps) {
  const [visible, setVisible] = useState(false);
  const tipo = clave ? (visible ? "text" : "password") : type;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-gray-800">
        {etiqueta} <span className="text-[#B5402A]">*</span>
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 [&_svg]:size-5 [&_svg]:fill-gray-500">
          {icono}
        </span>
        <input
          id={id}
          type={tipo}
          className={
            "h-12 w-full rounded-xl border bg-white/80 pl-12 text-[15px] text-gray-800 placeholder:text-gray-400 shadow-sm outline-none transition focus:bg-white focus:ring-4 " +
            (clave ? "pr-12 " : "pr-4 ") +
            (error
              ? "border-red-400 focus:border-red-500 focus:ring-red-100 "
              : "border-gray-200 focus:border-[#B5402A] focus:ring-[#B5402A]/15 ") +
            className
          }
          aria-invalid={error ? true : undefined}
          {...resto}
        />
        {clave && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg hover:bg-gray-100 [&_svg]:fill-gray-500"
          >
            {visible ? <EyeIcon /> : <EyeCloseIcon />}
          </button>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-sm text-red-500">{error}</p>
      ) : (
        ayuda && <p className="mt-1.5 text-xs text-gray-500">{ayuda}</p>
      )}
    </div>
  );
}

export function BotonAuth({ className = "", type = "button", ...resto }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={
        "h-12 w-full rounded-xl bg-gradient-to-r from-[#C2502F] to-[#9E3520] text-base font-semibold text-white shadow-[0_10px_24px_-8px_rgba(158,53,32,0.7)] transition hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-[#B5402A]/30 disabled:cursor-not-allowed disabled:opacity-60 " +
        className
      }
      {...resto}
    />
  );
}
