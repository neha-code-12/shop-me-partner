import React from "react";
import { AuthLayout } from "../../layout";
import { NormalInput, PasswordInput } from "../../components/InputTypes";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter valid email",
    ),

  password: yup
    .string()
    .trim()
    .required("Password is required")
    .min(8, "Password must be 8 character")
    .max(20, "Password must not be more than 20 characters")
    .matches(/[A-Z]/, "Password must be in capital letter")
    .matches(/[a-z]/, "Password must be in small letter")
    .matches(/[0-9]/, "Password must include a number")
    .matches(/[^A-Za-z0-9]/, "Password must include a special character"),

  confirmPassword: yup
    .string()
    .trim()
    .required("Confirm password is required")
    .min(8, "Confirm password must be 8 character")
    .max(20, "Confirm password must not be more than 20 characters")
    .matches(/[A-Z]/, "Confirm password must be in capital letter")
    .matches(/[a-z]/, "Confirm password must be in small letter")
    .matches(/[0-9]/, "Confirm password must include a number")
    .matches(
      /[^A-Za-z0-9]/,
      "Confirm password must include a special character",
    )
    .oneOf([yup.ref("password")], "Passwords must match"),
});

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const handleSignUp = (data) => {
    console.log("signUp form data", data);
  };

  return (
    <AuthLayout>
      <div className="flex-1 flex flex-col justify-center items-center">
        <form
          className="flex flex-col gap-3 w-2/3"
          onSubmit={handleSubmit(handleSignUp)}
        >
          <h1 className="text-3xl text-left font-bold mb-4">SignUp</h1>
          <NormalInput
            id="email"
            type="email"
            label="Email"
            placeholder="Enter email"
            register={register}
            hasError={errors.email}
            errorText={errors.email?.message}
            required
          />
          <PasswordInput
            id="password"
            placeholder="Enter password"
            label="Password"
            register={register}
            hasError={errors.password}
            errorText={errors.password?.message}
            required
          />

          <PasswordInput
            id="confirmPassword"
            placeholder="Enter confirm password"
            label="Confirm Password"
            register={register}
            hasError={errors.confirmPassword}
            errorText={errors.confirmPassword?.message}
            required
          />
          <button
            type="submit"
            className="w-full mt-4 bg-[#ff6255] text-white text-lg font-semibold rounded-full cursor-pointer py-2"
          >
            SignUp
          </button>

          <p className="flex justify-center gap-1">
            <span className="text-base">Already have an account?</span>
            <Link to={"/sign-in"}>
              <span className="text-base font-semibold text-[#ff6255] cursor-pointer">
                SignIn
              </span>
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};
export default SignUp;
