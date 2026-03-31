import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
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
              Privacidad
            </h1>

            <div className="prose prose-slate max-w-none space-y-6 text-slate-600 leading-relaxed">
              <p>
                De conformidad con lo establecido en el Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo de 27 de abril de 2016 (GDPR) y la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), se informa a los usuarios del sitio web de la siguiente política de privacidad relativa al tratamiento de datos personales.
              </p>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Responsable del tratamiento</h2>
                <ul className="list-none space-y-1">
                  <li><span className="font-semibold">Razón social:</span> KING LIGHT</li>
                  <li><span className="font-semibold">Dirección:</span> Barcelona, España</li>
                  <li><span className="font-semibold">Teléfono:</span> +34 650 413 267</li>
                  <li><span className="font-semibold">Correo electrónico:</span> confirm@kingteam.tech</li>
                </ul>
                <p>
                  KING LIGHT es responsable del tratamiento de los datos personales recogidos a través de este sitio web.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Finalidad del tratamiento de los datos</h2>
                <p>
                  Los datos personales que el usuario facilite a través de los formularios de contacto del sitio web serán tratados con las siguientes finalidades:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Gestionar solicitudes de información o presupuestos.</li>
                  <li>Atender consultas o peticiones realizadas por los usuarios.</li>
                  <li>Gestionar la prestación de Electrical & Solar Solutions.</li>
                  <li>Mantener la comunicación con los clientes y potenciales clientes.</li>
                  <li>Elaborar, en su caso, un perfil comercial basado en la información facilitada para ofrecer servicios relacionados.</li>
                </ul>
                <p>No se tomarán decisiones automatizadas basadas en perfiles.</p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Legitimación para el tratamiento de datos</h2>
                <p>La base legal para el tratamiento de los datos personales es:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>El consentimiento del interesado, otorgado al aceptar el formulario de contacto o al comunicarse con KING LIGHT.</li>
                  <li>El interés legítimo del responsable para atender solicitudes y prestar los servicios solicitados.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Conservación de los datos</h2>
                <p>
                  Los datos personales se conservarán mientras exista una relación comercial o mientras el usuario no solicite su supresión. Cuando los datos ya no sean necesarios para los fines para los que fueron recogidos, serán eliminados aplicando las medidas de seguridad adecuadas.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Destinatarios de los datos</h2>
                <p>Los datos personales no se cederán a terceros, salvo en los siguientes casos:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Cuando exista una obligación legal.</li>
                  <li>Cuando sea necesario para la prestación del servicio solicitado.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Derechos de los usuarios</h2>
                <p>Los usuarios tienen derecho a:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Solicitar el acceso a sus datos personales.</li>
                  <li>Solicitar la rectificación de datos inexactos.</li>
                  <li>Solicitar la supresión de sus datos (derecho al olvido).</li>
                  <li>Solicitar la limitación del tratamiento.</li>
                  <li>Oponerse al tratamiento de sus datos.</li>
                  <li>Solicitar la portabilidad de los datos.</li>
                  <li>Retirar el consentimiento en cualquier momento.</li>
                </ul>
                <p>
                  Para ejercer estos derechos, el usuario puede contactar con el responsable a través del correo electrónico: <a href="mailto:confirm@kingteam.tech" className="text-primary hover:underline font-medium">confirm@kingteam.tech</a>
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
