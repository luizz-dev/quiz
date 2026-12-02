export default function CodeBlock({ code }) {
  return (
    <pre className="code" tabIndex={0} aria-label="Trecho de código">
      <code>{code}</code>
    </pre>
  );
}
