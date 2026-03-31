import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LegalNotice() {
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
              Aviso Legal
            </h1>

            <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
              <p>
                En cumplimiento con el deber de información establecido en la Ley 34/2002 de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se facilitan a continuación los datos identificativos del titular del sitio web.
              </p>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">1. Datos identificativos</h2>
                <ul className="list-none space-y-1">
                  <li><span className="font-semibold">Titular:</span> KING LIGHT</li>
                  <li><span className="font-semibold">Dirección:</span> Barcelona, España</li>
                  <li><span className="font-semibold">Teléfono:</span> +34 650 413 267</li>
                  <li><span className="font-semibold">Correo electrónico:</span> confirm@kingteam.tech</li>
                </ul>
                <p>
                  El presente sitio web tiene como finalidad ofrecer información sobre los servicios de Electrical & Solar Solutions por KING LIGHT.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">2. Condiciones de uso</h2>
                <p>
                  El acceso y uso del sitio web atribuye la condición de usuario e implica la aceptación plena y sin reservas de todas las disposiciones incluidas en este Aviso Legal.
                </p>
                <p>
                  El usuario se compromete a utilizar el sitio web de conformidad con la ley, la buena fe, el orden público y el presente Aviso Legal.
                </p>
                <p>
                  Queda prohibido el uso del sitio web con fines ilícitos o que puedan causar perjuicios a KING LIGHT o a terceros.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">3. Propiedad intelectual e industrial</h2>
                <p>
                  Todos los contenidos del sitio web, incluyendo textos, imágenes, logotipos, diseños, estructura, código fuente y demás elementos, están protegidos por la normativa de propiedad intelectual e industrial.
                </p>
                <p>
                  Queda prohibida su reproducción, distribución o modificación sin la autorización previa y expresa del titular del sitio web.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">4. Responsabilidad</h2>
                <p>
                  KING LIGHT no se responsabiliza de los daños o perjuicios derivados del uso de la información contenida en este sitio web ni de posibles errores u omisiones en los contenidos.
                </p>
                <p>
                  Asimismo, KING LIGHT no garantiza la disponibilidad permanente del sitio web ni se hace responsable de posibles interrupciones del servicio.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">5. Enlaces externos</h2>
                <p>
                  Este sitio web puede contener enlaces a sitios web de terceros. KING LIGHT no se responsabiliza del contenido, políticas o prácticas de dichos sitios externos.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">6. Protección de datos personales</h2>
                <p>
                  Los datos personales que el usuario facilite a través del sitio web serán tratados de conformidad con lo establecido en el General Data Protection Regulation y la Ley Orgánica de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).
                </p>
                <p>
                  Para más información sobre el tratamiento de los datos personales, el usuario puede consultar la correspondiente <Link to="/privacy-policy" className="text-primary hover:underline font-medium">Política de Privacidad</Link> del sitio web.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">7. Legislación aplicable y jurisdicción</h2>
                <p>
                  La relación entre KING LIGHT and el usuario se regirá por la normativa vigente en Spain.
                </p>
                <p>
                  Para la resolución de cualquier controversia que pudiera surgir en relación con el acceso o uso del sitio web, las partes se someterán a los juzgados y tribunales de Málaga, salvo que la legislación aplicable disponga otra cosa.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">8. Resolución de conflictos en línea</h2>
                <p>
                  De acuerdo con la normativa europea de protección al consumidor, los usuarios tienen la posibilidad de acudir a la plataforma de resolución de litigios en línea facilitada por la European Commission.
                </p>
                <p>
                  La plataforma está disponible en el siguiente enlace: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">https://ec.europa.eu/consumers/odr/</a>
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
