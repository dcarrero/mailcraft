import { Mail, Section } from "@/components/legal/legal-page";
import type { LegalInfo } from "@/lib/legal";

export function CookiePolicyEs({ legal }: { legal: LegalInfo }) {
  const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);
  return (
    <>
      <Section title="1. Qué son las cookies">
        <p>
          Las cookies son pequeños archivos de texto que un sitio web guarda en tu navegador.
          MailCraft solo utiliza las cookies estrictamente necesarias para iniciar sesión.
        </p>
      </Section>

      <Section title="2. Cookies que utilizamos">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>authjs.session-token</strong> (o <code>__Secure-authjs.session-token</code>): mantiene tu sesión iniciada. Caduca a los 30 días o cuando cierras sesión.</li>
          <li><strong>authjs.csrf-token</strong> (o <code>__Host-authjs.csrf-token</code>): protege los formularios de inicio de sesión frente a la falsificación de peticiones en sitios cruzados (CSRF). Cookie de sesión.</li>
          <li><strong>authjs.callback-url</strong>: recuerda adónde llevarte después de iniciar sesión. Cookie de sesión.</li>
        </ul>
        <p>Estas cookies son estrictamente necesarias, por lo que no requieren consentimiento.</p>
      </Section>

      <Section title="3. Analítica">
        {analytics ? (
          <p>
            Esta instancia utiliza Google Analytics configurado sin cookies ni almacenamiento local
            (<code>client_storage: none</code>) y con las direcciones IP anonimizadas, para obtener
            estadísticas de uso agregadas.
          </p>
        ) : (
          <p>Esta instancia no utiliza herramientas de analítica.</p>
        )}
      </Section>

      <Section title="4. Gestión de las cookies">
        <p>
          Puedes eliminar o bloquear las cookies desde la configuración de tu navegador. Si bloqueas
          las cookies anteriores, no podrás iniciar sesión.
        </p>
      </Section>

      <Section title="5. Contacto">
        <p>Si tienes preguntas sobre esta política, escribe a <Mail legal={legal} />.</p>
      </Section>
    </>
  );
}
