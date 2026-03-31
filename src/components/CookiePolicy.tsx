import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link 
            to="/" 
            className="inline-flex items-center text-primary hover:text-secondary transition-colors mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-6">
              Política de Cookies
            </h1>

            <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">¿Qué son las cookies?</h2>
                <p>
                  Las cookies son pequeños archivos de texto que se almacenan en el dispositivo del usuario cuando visita un sitio web. Su finalidad es recordar información sobre la visita del usuario para mejorar la experiencia de navegación.
                </p>
                <p>
                  El sitio web de KING LIGHT utiliza cookies propias y de terceros con el objetivo de mejorar la navegación del usuario, analizar el uso del sitio web y ofrecer contenidos adaptados a los intereses de los usuarios.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">¿Qué tipos de cookies utilizamos?</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800">Cookies técnicas</h3>
                    <p>Son aquellas necesarias para el funcionamiento básico del sitio web y permiten la navegación y el uso de sus diferentes opciones o servicios.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-800">Cookies de análisis</h3>
                    <p>Estas cookies permiten analizar el comportamiento de los usuarios en el sitio web con el fin de mejorar el funcionamiento del mismo.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-800">Cookies de personalización</h3>
                    <p>Permiten recordar información para que el usuario acceda al servicio con determinadas características que pueden diferenciar su experiencia de la de otros usuarios.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-800">Cookies de terceros</h3>
                    <p>Este sitio web puede utilizar servicios de terceros que recopilarán información con fines estadísticos y de uso del sitio web.</p>
                    <p>Entre ellos pueden incluirse herramientas como:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Google Analytics para el análisis del tráfico web.</li>
                      <li>Integraciones de WhatsApp para facilitar el contacto con los usuarios.</li>
                    </ul>
                    <p>Estas herramientas pueden utilizar cookies para recopilar información anónima sobre el uso del sitio web.</p>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">¿Cómo gestionar o desactivar las cookies?</h2>
                <p>
                  El usuario puede permitir, bloquear o eliminar las cookies instaladas en su dispositivo mediante la configuración de las opciones del navegador utilizado.
                </p>
                <p>
                  A continuación se proporcionan enlaces con información sobre cómo gestionar las cookies en los navegadores más utilizados:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Safari</a></li>
                  <li><a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Microsoft Edge</a></li>
                </ul>
                <p className="italic">La desactivación de cookies puede afectar al funcionamiento correcto del sitio web.</p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Aceptación de la política de cookies</h2>
                <p>
                  Al acceder a este sitio web, el usuario verá un aviso o banner de cookies. Al continuar navegando o aceptar el aviso, el usuario consiente el uso de cookies conforme a esta política.
                </p>
                <p>
                  El usuario puede modificar su consentimiento en cualquier momento a través de la configuración de su navegador.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Cambios en la política de cookies</h2>
                <p>
                  KING LIGHT se reserva el derecho a modificar la presente política de cookies para adaptarla a cambios legislativos o técnicos. Se recomienda a los usuarios revisar esta página periódicamente.
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
