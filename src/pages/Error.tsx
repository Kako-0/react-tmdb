import React from 'react';
import { Link } from 'react-router';

const ErrorPage: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-6">
      <h1 className="text-9xl font-extrabold text-blue-600">404</h1>
      <h2 className="mt-4 text-3xl font-bold text-gray-800">Oops! Página não encontrada</h2>
      <p className="mt-2 text-gray-600 max-w-md">
        A página que você está procurando pode ter sido removida, ter mudado de endereço ou talvez
        nunca tenha existido.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        Voltar para a Home
      </Link>
    </main>
  );
};

export default ErrorPage;
