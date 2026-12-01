export default function Icon({
  icon: IconComponent,
  boxClassName = "size-6",
  iconClassName = "size-6",
}) {
  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${boxClassName}`}>
      <IconComponent className={`${iconClassName} shrink-0`} />
    </span>
  );
}