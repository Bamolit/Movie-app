import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Control, useController } from "react-hook-form";
import { UserInput } from "../../../schema/register.schema";

export const PhoneNumberinput = ({ control }: { control: Control<UserInput> }) => {
  const { field, fieldState } = useController({ control, name: "phoneNumber" });
  const hasError = !!fieldState.error?.message;

  return (
    <Field data-invalid={hasError}>
      <FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
      <Input {...field} id={field.name} type="tel" inputMode="numeric" autoComplete="tel" aria-invalid={hasError} placeholder="99112233" />
      <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  );
};
