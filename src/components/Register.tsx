import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

interface FormData {
  email: string
  username: string
  password: string
  confirmPassword: string
}

interface Errors {
  email?: string
  username?: string
  password?: string
  confirmPassword?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const NO_SPACE_RE = /^\S+$/
const HAS_LOWER = /[a-z]/
const HAS_UPPER = /[A-Z]/
const HAS_DIGIT = /\d/
const HAS_SPECIAL = /[!@#$%^&*(),.?":{}|<>]/

function validate(data: FormData): Errors {
  const errors: Errors = {}

  if (!data.email.trim()) errors.email = "Email is required"
  else if (!EMAIL_RE.test(data.email)) errors.email = "Enter a valid email address"

  if (!data.username.trim()) errors.username = "Username is required"
  else if (!NO_SPACE_RE.test(data.username)) errors.username = "Username must not contain spaces"

  if (!data.password) errors.password = "Password is required"
  else {
    if (data.password.length < 8) errors.password = "At least 8 characters"
    else if (!HAS_LOWER.test(data.password)) errors.password = "Missing a lowercase letter"
    else if (!HAS_UPPER.test(data.password)) errors.password = "Missing an uppercase letter"
    else if (!HAS_DIGIT.test(data.password)) errors.password = "Missing a digit"
    else if (!HAS_SPECIAL.test(data.password)) errors.password = "Missing a special character (!@#$%^&* etc.)"
  }

  if (!data.confirmPassword) errors.confirmPassword = "Please confirm your password"
  else if (data.password !== data.confirmPassword) errors.confirmPassword = "Passwords do not match"

  return errors
}

export function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState<FormData>({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const errors = submitted ? validate(form) : {}

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)

    const errs = validate(form)
    if (Object.keys(errs).length > 0) return

    alert(JSON.stringify(form, null, 2))
    navigate("/")
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-lg border bg-card p-8 shadow-sm">
        <h1 className="mb-6 text-center text-2xl font-bold">Create an Account</h1>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {(
            [
              { name: "email", label: "Email", type: "email", placeholder: "email" },
              { name: "username", label: "Username", type: "text", placeholder: "" },
              { name: "password", label: "Password", type: "password", placeholder: "password" },
              { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "password" },
            ] as const
          ).map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-1 block text-sm font-medium">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
              {errors[field.name] && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors[field.name]}</p>
              )}
            </div>
          ))}

          <Button type="submit" className="w-full">
            Register
          </Button>
        </form>
      </div>
    </div>
  )
}
