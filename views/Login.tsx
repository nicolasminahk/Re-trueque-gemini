import React from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between bg-gray-50 p-6">
      <div className="w-full max-w-sm text-center pt-16">
        <h1 className="text-5xl font-extrabold text-gray-800 tracking-tighter">
          Re-Trueque
        </h1>
        <p className="mt-3 text-lg text-gray-500">Intercambia cosas, conoce gente.</p>
      </div>
      
      <div className="w-full max-w-sm">
        <div className="space-y-3">
           <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full px-4 py-4 bg-gray-100 border-2 border-transparent rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white"
            defaultValue="ana@email.com"
          />
           <input
            type="password"
            placeholder="Contraseña"
            className="w-full px-4 py-4 bg-gray-100 border-2 border-transparent rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white"
            defaultValue="********"
          />
        </div>

        <div className="mt-6 space-y-4">
          <button
            onClick={onLogin}
            className="w-full bg-rose-500 text-white font-bold py-4 rounded-xl text-lg hover:bg-rose-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-rose-500/30"
          >
            Ingresar
          </button>
          <p className="text-center text-sm text-gray-500">
            ¿No tienes cuenta? <a href="#" className="font-bold text-rose-500 hover:underline">Regístrate</a>
          </p>
        </div>

        <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-50 text-gray-500">O continúa con</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-4">
                <button className="w-full bg-white border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition font-semibold text-gray-700">Google</button>
                <button className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition font-semibold">Apple</button>
            </div>
        </div>
      </div>
      
      <div className="text-center text-xs text-gray-400 pb-2">
        Al continuar, aceptas nuestros Términos y Política de Privacidad.
      </div>
    </div>
  );
};

export default Login;