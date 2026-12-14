"use client";

import { Control, useController } from "react-hook-form";
import { UserInput } from "../../../schema/register.schema";

export const PhoneNumberinput = ({ control }: { control: Control<UserInput> }) => {
  const { field, fieldState } = useController({ control, name: "phoneNumber" });

  return (
    <div className={fieldState.invalid ? "text-red-500 gap-2 flex flex-col mb-3" : "gap-2 flex flex-col mb-3"}>
      <label htmlFor="phoneNumber">Phone number *</label>
      <input
        {...field}
        onChange={(event) => {
          field.onChange(event);
        }}
        id="phoneNumber"
        placeholder="99112233"
        type="text"
        autoComplete="off"
        className="border border-[#737373] h-12 rounded-[10px] px-3"
        aria-invalid={fieldState.invalid}
        aria-describedby={fieldState.error ? "phone-number-error" : undefined}
      />
      {fieldState.error && (
        <span id="phone-number-error" role="alert" className="text-red-500">
          {fieldState.error.message}
        </span>
      )}
    </div>
  );
};
