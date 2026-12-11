import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Control, useController } from "react-hook-form";
import { UserInput } from "../../../schema/register.schema";

export const Nameinput = ({ control }: { control: Control<UserInput> }) => {
  const { field, fieldState } = useController({ control, name: "name" });
  const hasError = !!fieldState.error?.message;

  return (
    <Field data-invalid={hasError} className="text-red-500 ? text-neutral-50">
      <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
      <Input {...field} id={field.name} autoComplete="off" aria-invalid={hasError} placeholder="Your Full Name" />
      <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  );
};
