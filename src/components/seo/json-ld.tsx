/**
 * Renders a JSON-LD block as an inline script.
 *
 * The `<` character is escaped so a stray closing tag inside content can't
 * break out of the script element (XSS hardening recommended by Next.js docs).
 */
export default function JsonLd({
  id,
  data,
}: {
  id: string;
  data: Record<string, unknown>;
}) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
