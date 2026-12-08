import { Link } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import { AuthLayout } from "../../components/auth/AuthMarca";

export default function NotFound() {
  return (
      <>
        <PageMeta
            title="Página no encontrada | 404"
            description="La página que buscas no existe"
        />
        <AuthLayout
            pie={
              <p className="mt-8 text-sm text-gray-600">
                &copy; {new Date().getFullYear()} - Izkal
              </p>
            }
        >
          <div className="text-center">
            <h1 className="mb-4 text-6xl font-bold text-[#B5402A]">404</h1>

            <h2 className="mb-4 text-2xl font-semibold text-gray-800">
              Página no encontrada
            </h2>

            <p className="mb-8 text-gray-600">
              Lo sentimos, no pudimos encontrar la página que estás buscando.
            </p>

            <Link
                to="/"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#C2502F] to-[#9E3520] text-base font-semibold text-white shadow-[0_10px_24px_-8px_rgba(158,53,32,0.7)] transition hover:brightness-110"
            >
              Volver al inicio
            </Link>
          </div>
        </AuthLayout>
      </>
  );
}
