import Link from "next/link";
import { Mail, Section } from "@/components/legal/legal-page";
import type { LegalInfo } from "@/lib/legal";

export function PrivacyPolicyEs({ legal }: { legal: LegalInfo }) {
  return (
    <>
      <Section title="1. Responsable del tratamiento">
        <p>
          El responsable del tratamiento de los datos personales que se tratan a través de esta
          instancia de MailCraft es {legal.operatorName}, {legal.address}. Contacto: <Mail legal={legal} />.
        </p>
      </Section>

      <Section title="2. Datos que tratamos">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Datos de la cuenta:</strong> dirección de email y, si inicias sesión con un proveedor externo, tu nombre y tu foto de perfil.</li>
          <li><strong>Tu contenido:</strong> plantillas, kits de marca (colores, fuentes, URL del logotipo, pie) e historial de exportaciones.</li>
          <li><strong>Datos de seguridad:</strong> tu dirección IP y tu dirección de email en los registros de limitación de peticiones, que se conservan un máximo de 2 días para evitar abusos en el inicio de sesión y en los emails de prueba.</li>
          <li><strong>Datos técnicos:</strong> registros del servidor necesarios para operar el servicio y mantener su seguridad.</li>
        </ul>
      </Section>

      <Section title="3. Para qué los tratamos">
        <ul className="list-disc space-y-1 pl-5">
          <li>Para crear y gestionar tu cuenta y permitirte iniciar sesión (prestación del servicio).</li>
          <li>Para guardar tus plantillas y enviar emails de prueba a tu propia dirección cuando lo solicites.</li>
          <li>Para mantener la seguridad del servicio y evitar abusos (interés legítimo).</li>
        </ul>
        <p>No vendemos tus datos ni utilizamos tus plantillas con fines publicitarios.</p>
      </Section>

      <Section title="4. Proveedores de servicios">
        <p>
          Esta instancia utiliza los siguientes proveedores, que actúan como encargados del
          tratamiento y tratan los datos únicamente por cuenta del operador:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          {legal.processors.map((p) => (
            <li key={p.name}><strong>{p.name}:</strong> {p.purpose}.</li>
          ))}
        </ul>
        <p>
          Algunos proveedores pueden tratar datos fuera de tu país. En ese caso, se aplican las
          garantías adecuadas que exige la normativa aplicable.
        </p>
      </Section>

      <Section title="5. Cuánto tiempo los conservamos">
        <p>
          Los datos de la cuenta y el contenido se conservan mientras exista tu cuenta. Los registros
          de limitación de peticiones se eliminan a los 2 días. Cuando eliminas tu cuenta o nos lo
          pides, tus datos se suprimen, salvo que la ley nos obligue a conservarlos.
        </p>
      </Section>

      <Section title="6. Tus derechos">
        <p>
          Según dónde residas, puedes tener derecho a acceder a tus datos, rectificarlos, suprimirlos
          o exportarlos, y a oponerte a su tratamiento o solicitar su limitación. Para ejercerlos,
          escribe a <Mail legal={legal} />. También puedes presentar una reclamación ante tu
          autoridad de protección de datos.
        </p>
      </Section>

      <Section title="7. Cookies">
        <p>
          Consulta la <Link href="/cookies" className="text-accent hover:underline">Política de cookies</Link>.
        </p>
      </Section>

      <Section title="8. Cambios">
        <p>Podemos actualizar esta política. La fecha que aparece al principio indica la versión más reciente.</p>
      </Section>
    </>
  );
}
