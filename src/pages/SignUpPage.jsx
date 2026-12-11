import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import { Loader2 } from "lucide-react";
import { axiosInstance } from "../api/axiosInstance";

export default function SignUpPage() {
  const [roles, setRoles] = useState([]);
  const [submitError, setSubmitError] = useState("");
  const history = useHistory();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onBlur",
    shouldUnregister: true,
    defaultValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirm: "",
      role_id: "",
    },
  });

  const passwordValue = watch("password");
  const selectedRoleId = watch("role_id");

  const selectedRoleObj = roles.find(
    (role) => String(role.id) === String(selectedRoleId)
  );
  const isStoreSelected = selectedRoleObj?.code === "store";

  useEffect(() => {
    axiosInstance
      .get("/roles")
      .then((res) => {
        setRoles(res.data);
        const customerRole = res.data.find((role) => role.code === "customer");
        if (customerRole) {
          setValue("role_id", String(customerRole.id));
        }
      })
      .catch((err) => {
        console.error("Roller alınırken hata oluştu:", err);
        toast.error("Failed to load user roles.");
      });
  }, [setValue]);

  const onSubmit = async (formData) => {
    setSubmitError("");

    // Backend'in istediği birebir JSON formatı (ekstra alan gönderilmez)
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      role_id: Number(formData.role_id),
    };

    if (isStoreSelected) {
      payload.store = {
        name: formData.store_name.trim(),
        phone: formData.store_phone.replace(/\s+/g, ""),
        tax_no: formData.store_tax_no.trim(),
        bank_account: formData.store_bank_account
          .replace(/\s+/g, "")
          .toUpperCase(),
      };
    }

    try {
      await axiosInstance.post("/signup", payload);

      toast.warning(
        "You need to click link in email to activate your account!"
      );

      // Önceki sayfaya yönlendir (doğrudan URL ile gelindiyse ana sayfaya dön)
      if (history.length > 2) {
        history.goBack();
      } else {
        history.push("/");
      }
    } catch (err) {
      const backendMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Registration failed. Username or email might already be in use.";

      setSubmitError(backendMessage);
      toast.error(backendMessage);
    }
  };

  return (
    <section className="w-full bg-[#FAFAFA] py-12 lg:py-20">
      <div className="w-full max-w-lg mx-auto px-6">
        <div className="bg-white p-8 sm:p-10 rounded-lg shadow-sm border border-[#E6E6E6]">
          <h1 className="text-3xl font-bold text-[#252B42] text-center mb-2">
            Sign Up
          </h1>
          <p className="text-sm text-[#737373] text-center mb-8">
            Create your account to start shopping
          </p>

          {/* Backend Hata Kutusu (Başarısız kayıtta form sayfasında kalarak bilgilendirir) */}
          {submitError && (
            <div className="mb-6 p-3.5 rounded bg-red-50 border border-[#E74040] text-xs font-medium text-[#E74040]">
              {submitError}
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
            noValidate
          >
            {/* 1. NAME */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#252B42]">Name *</label>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
              />
              {errors.name && (
                <span className="text-xs text-[#E74040]">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* 2. EMAIL */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#252B42]">
                Email *
              </label>
              <input
                type="email"
                placeholder="example@mail.com"
                className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <span className="text-xs text-[#E74040]">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* 3. PASSWORD */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#252B42]">
                Password *
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
                    message:
                      "Min 8 chars, including uppercase, lowercase, number, and special character",
                  },
                })}
              />
              {errors.password && (
                <span className="text-xs text-[#E74040]">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* 4. PASSWORD VALIDATION */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#252B42]">
                Confirm Password *
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                {...register("passwordConfirm", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === passwordValue || "Passwords do not match",
                })}
              />
              {errors.passwordConfirm && (
                <span className="text-xs text-[#E74040]">
                  {errors.passwordConfirm.message}
                </span>
              )}
            </div>

            {/* 5. ROLE */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-[#252B42]">Role *</label>
              <select
                className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                {...register("role_id", { required: "Role is required" })}
              >
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 6. KOŞULLU MAĞAZA (STORE) ALANLARI */}
            {isStoreSelected && (
              <div className="flex flex-col gap-5 pt-4 mt-2 border-t border-[#E6E6E6]">
                <h2 className="text-base font-bold text-[#252B42]">
                  Store Information
                </h2>

                {/* Store Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-[#252B42]">
                    Store Name *
                  </label>
                  <input
                    type="text"
                    placeholder="My Store"
                    className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                    {...register("store_name", {
                      required: "Store name is required",
                      minLength: {
                        value: 3,
                        message: "Store name must be at least 3 characters",
                      },
                    })}
                  />
                  {errors.store_name && (
                    <span className="text-xs text-[#E74040]">
                      {errors.store_name.message}
                    </span>
                  )}
                </div>

                {/* Store Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-[#252B42]">
                    Store Phone *
                  </label>
                  <input
                    type="tel"
                    placeholder="+905XXXXXXXXX or 05XXXXXXXXX"
                    className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                    {...register("store_phone", {
                      required: "Store phone is required",
                      validate: (value) => {
                        const cleaned = value.replace(/\s+/g, "");
                        return (
                          /^(\+90|0)?5\d{9}$/.test(cleaned) ||
                          "Enter a valid Türkiye mobile phone number (e.g., 05XXXXXXXXX)"
                        );
                      },
                    })}
                  />
                  {errors.store_phone && (
                    <span className="text-xs text-[#E74040]">
                      {errors.store_phone.message}
                    </span>
                  )}
                </div>

                {/* Store Tax ID */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-[#252B42]">
                    Store Tax ID *
                  </label>
                  <input
                    type="text"
                    placeholder="TXXXXVXXXXXX (e.g., T1234V123456)"
                    className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                    {...register("store_tax_no", {
                      required: "Store Tax ID is required",
                      pattern: {
                        value: /^T\d{4}V\d{6}$/,
                        message:
                          "Tax ID must match pattern TXXXXVXXXXXX (e.g., T1234V123456)",
                      },
                    })}
                  />
                  {errors.store_tax_no && (
                    <span className="text-xs text-[#E74040]">
                      {errors.store_tax_no.message}
                    </span>
                  )}
                </div>

                {/* Store Bank Account (IBAN) */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-[#252B42]">
                    Store Bank Account (IBAN) *
                  </label>
                  <input
                    type="text"
                    placeholder="TRXXXXXXXXXXXXXXXXXXXXXXXX"
                    className="w-full px-4 py-3 text-sm bg-[#F9F9F9] border border-[#E6E6E6] rounded focus:outline-none focus:border-[#23A6F0]"
                    {...register("store_bank_account", {
                      required: "IBAN is required",
                      validate: (value) => {
                        const cleaned = value.replace(/\s+/g, "").toUpperCase();
                        return (
                          /^TR\d{24}$/.test(cleaned) ||
                          "Enter a valid 26-character TR IBAN (TR followed by 24 digits)"
                        );
                      },
                    })}
                  />
                  {errors.store_bank_account && (
                    <span className="text-xs text-[#E74040]">
                      {errors.store_bank_account.message}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* SUBMIT BUTTON + SPINNER */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-3 py-3.5 bg-[#23A6F0] hover:bg-[#1b8fd4] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Sign Up</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}