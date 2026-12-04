export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is generated at build time from local content.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
