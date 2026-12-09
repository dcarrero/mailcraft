import Link from "next/link";
import { PLAN_LIMITS } from "@/lib/plans";
import { REPO_URL } from "@/lib/site";
import { Mail, Section } from "@/components/legal/legal-page";
import type { LegalInfo } from "@/lib/legal";

export function TermsEs({ legal }: { legal: LegalInfo }) {
  return (
    <>
      <Section title="1. Sobre estas condiciones">
        <p>
          Estas condiciones regulan el uso de esta instancia de MailCraft, gestionada por{" "}
          {legal.operatorName} («nosotros»). Al crear una cuenta o usar el servicio, las aceptas.
        </p>
        <p>
          El software MailCraft es de código abierto, publicado bajo la licencia AGPL-3.0, y su
          código está disponible en{" "}
          <a href={REPO_URL} className="text-accent hover:underline">{REPO_URL.replace("https://", "")}</a>.
          Estas condiciones se refieren a este servicio alojado, no a los derechos que te otorga
          esa licencia.
        </p>
      </Section>

      <Section title="2. Tu cuenta">
        <p>
          Necesitas una dirección de email válida para iniciar sesión. Eres responsable de la
          actividad que se realice con tu cuenta y de mantener seguro el acceso a tu email.
        </p>
      </Section>

      <Section title="3. Planes y límites">
        <p>
          El plan gratuito permite hasta {PLAN_LIMITS.FREE.templates} plantillas y añade una pequeña
          insignia «Powered by MailCraft» a los emails exportados. Los enlaces de inicio de sesión y
          los emails de prueba tienen un límite de envíos para proteger el servicio.
        </p>
      </Section>

      <Section title="4. Uso aceptable">
        <p>Te comprometes a no utilizar el servicio para:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Enviar spam o diseñar emails destinados al fraude, el phishing, la suplantación de identidad o el engaño.</li>
          <li>Distribuir malware, contenido ilegal o contenido que vulnere derechos de terceros.</li>
          <li>Intentar interrumpir el servicio, eludir sus límites o medidas de seguridad, o acceder a los datos de otros usuarios.</li>
        </ul>
        <p>Podemos suspender las cuentas que incumplan estas normas.</p>
      </Section>

      <Section title="5. Tu contenido">
        <p>
          Conservas la titularidad de tus plantillas y tu contenido. Solo nos concedes el permiso
          necesario para almacenarlos, renderizarlos y exportarlos por ti. Eres responsable de
          contar con los derechos sobre las imágenes, los textos y las marcas que utilices.
        </p>
      </Section>

      <Section title="6. Disponibilidad y garantía">
        <p>
          El servicio se ofrece «tal cual» y «según disponibilidad». No garantizamos que funcione sin
          interrupciones ni errores, ni que los emails exportados se vean igual en todos los clientes
          de correo. Guarda tus propias copias de las plantillas importantes.
        </p>
      </Section>

      <Section title="7. Responsabilidad">
        <p>
          En la medida en que lo permita la ley, no somos responsables de los daños indirectos, la
          pérdida de datos ni el lucro cesante derivados del uso del servicio.
        </p>
      </Section>

      <Section title="8. Fin del servicio">
        <p>
          Puedes dejar de usar el servicio en cualquier momento y pedirnos que eliminemos tu cuenta.
          Podemos finalizar o modificar el servicio con un preaviso razonable.
        </p>
      </Section>

      <Section title="9. Privacidad">
        <p>
          Consulta la <Link href="/privacy" className="text-accent hover:underline">Política de privacidad</Link>.
        </p>
      </Section>

      <Section title="10. Cambios y legislación aplicable">
        <p>
          Podemos actualizar estas condiciones; la fecha que aparece al principio indica la versión
          más reciente. Estas condiciones se rigen por la legislación de {legal.jurisdiction}, sin
          perjuicio de las normas imperativas de protección de los consumidores. Contacto:{" "}
          <Mail legal={legal} />.
        </p>
      </Section>
    </>
  );
}
