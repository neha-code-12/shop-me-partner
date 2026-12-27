import React, { useState } from "react";
import { GoEye, GoEyeClosed } from "react-icons/go";

const PasswordInput = ({
  id,
  label,
  placeholder,
  required,
  register,
  hasError,
  errorText,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full flex flex-col gap-1">
      <label htmlFor={id} className="text-base front-medium flex gap-0.5">
        <span>{label}</span>
        {required ? <span className="text-red-500">*</span> : null}
      </label>
      <div className="w-full flex gap-1 bg-white roundes-lg border border-gray-200 pr-3">
        <input
          className="flex-1 px-3 py-2"
          id={id}
          placeholder={placeholder}
          type={showPassword ? "text" : "password"}
          {...register(id)}
        />
        {showPassword ? (
          <GoEyeClosed
            className="relative top-1/2 -translate-y-1/2"
            onClick={() => setShowPassword(!showPassword)}
          />
        ) : (
          <GoEye
            className="relative top-1/2 -translate-y-1/2"
            onClick={() => setShowPassword(!showPassword)}
          />
        )}
      </div>
      {hasError ? <p className="text-sm text-red-500">{errorText}</p> : null}
    </div>
  );
};
export default PasswordInput;
