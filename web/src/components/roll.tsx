/**
 * A button label that rolls on hover: the words lift out of view and a copy rises into their
 * place (globals.css .roll). The copy is generated content with empty alt text, so it is never read twice.
 */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}
