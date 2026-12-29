/** Error text tied to a field by id, announced when it appears. */
export function FieldError({ form, name, message, className }: { form: string; name: string; message?: string; className?: string }) {
  return (
    <p id={`${form}-${name}-error`} role="alert" className={className} hidden={!message}>
      {message}
    </p>
  );
}
