export function FormField({ label, name, register, error, id, ...inputProps }) {
  const errorId = `${id}-error`;
  return (
    <label htmlFor={id}>
      {label}
      {inputProps.as === 'textarea' ? (
        <textarea id={id} {...register(name)} {...Object.fromEntries(Object.entries(inputProps).filter(([key]) => key !== 'as'))} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      ) : (
        <input id={id} {...register(name)} {...Object.fromEntries(Object.entries(inputProps).filter(([key]) => key !== 'as'))} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      )}
      {error && <span className="field-error" id={errorId}>{error.message}</span>}
    </label>
  );
}
