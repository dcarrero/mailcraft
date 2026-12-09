import Link from "next/link";
import { REPO_URL } from "@/lib/site";
import { Mail, Section } from "@/components/legal/legal-page";
import type { LegalInfo } from "@/lib/legal";

export function LegalNoticeEs({ legal }: { legal: LegalInfo }) {
  return (
    <>
      <Section title="1. Titular">
        <p>Esta instancia de MailCraft está gestionada por:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Titular:</strong> {legal.operatorName}</li>
          <li><strong>Domicilio:</strong> {legal.address}</li>
          {legal.taxId && <li><strong>NIF:</strong> {legal.taxId}</li>}
          {legal.registry && <li><strong>Datos registrales:</strong> {legal.registry}</li>}
          <li><strong>Contacto:</strong> <Mail legal={legal} /></li>
        </ul>
      </Section>

      <Section title="2. Objeto">
        <p>
          MailCraft es una aplicación web para crear, editar y exportar plantillas de email. Este
          sitio web da acceso a las cuentas de usuario, al editor de plantillas, a una galería de
          plantillas y a información relacionada.
        </p>
      </Section>

      <Section title="3. Software y propiedad intelectual">
        <p>
          MailCraft es software libre publicado bajo la{" "}
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" className="text-accent hover:underline">GNU Affero General Public License v3.0</a>.
          Su código fuente está disponible en{" "}
          <a href={REPO_URL} className="text-accent hover:underline">{REPO_URL.replace("https://", "")}</a>.
        </p>
        <p>
          Los usuarios conservan la plena titularidad de las plantillas y los contenidos que crean.
          Los nombres o marcas de terceros que puedan aparecer en el contenido de los usuarios
          pertenecen a sus respectivos titulares.
        </p>
      </Section>

      <Section title="4. Uso del sitio web">
        <p>
          Al utilizar este sitio web te comprometes a hacerlo de forma lícita y de acuerdo con las{" "}
          <Link href="/terms" className="text-accent hover:underline">Condiciones de uso</Link>.
        </p>
      </Section>

      <Section title="5. Responsabilidad">
        <p>
          El titular hace esfuerzos razonables para mantener el servicio disponible y su información
          exacta, pero no garantiza la ausencia de errores o interrupciones. El servicio se ofrece
          «tal cual», dentro de los límites que permita la legislación aplicable.
        </p>
      </Section>

      <Section title="6. Datos personales">
        <p>
          El tratamiento de los datos personales se describe en la{" "}
          <Link href="/privacy" className="text-accent hover:underline">Política de privacidad</Link>.
        </p>
      </Section>

      <Section title="7. Enlaces externos">
        <p>
          Este sitio web puede contener enlaces a sitios de terceros. El titular no se hace
          responsable de su contenido ni de sus prácticas.
        </p>
      </Section>

      <Section title="8. Legislación aplicable">
        <p>
          Este aviso se rige por la legislación de {legal.jurisdiction}, sin perjuicio de las normas
          imperativas de protección de los consumidores que puedan ser aplicables.
        </p>
      </Section>
    </>
  );
}
