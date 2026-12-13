import PhoneField from './PhoneField';

export function PhoneInput({ required = true }: { required?: boolean }) {
  return <PhoneField required={required} />;
}
