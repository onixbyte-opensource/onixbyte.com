import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput"
import { Heading } from "@astryxdesign/core/Heading"
import { Selector } from "@astryxdesign/core/Selector"
import { Text } from "@astryxdesign/core/Text"
import { TextArea } from "@astryxdesign/core/TextArea"
import { TextInput } from "@astryxdesign/core/TextInput"
import { useRef, useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { uiFor } from "@/lib/i18n"
import { localePath, ORIGIN } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

const CONTACT_ENDPOINT = (
  import.meta.env.VITE_CONTACT_ENDPOINT ??
  (import.meta.env.DEV ? "http://localhost:8787/api/contact" : "/api/contact")
).replace(/\/+$/, "")

interface FormValues {
  name: string
  email: string
  company: string
  phone: string
  projectType: string
  message: string
  website: string
  consent: boolean
}

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  projectType: "",
  message: "",
  website: "",
  consent: false,
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type SubmitStatus = "idle" | "submitting" | "success" | "error"

function statusFor(message?: string) {
  return message ? { type: "error" as const, message } : undefined
}

export default function ContactForm() {
  const lang = useLang()
  const ui = uiFor(lang)
  const copy = ui.contactForm
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const startedAt = useRef(Date.now())

  const projectTypeOptions = Object.entries(copy.projectTypes).map(([value, label]) => ({
    value,
    label,
  }))

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => {
      if (!previous[field]) return previous
      const next = { ...previous }
      delete next[field]
      return next
    })
    if (status === "error") setStatus("idle")
  }

  function validate(current: FormValues): FormErrors {
    const next: FormErrors = {}
    if (current.name.trim().length < 2) next.name = copy.validation.name
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = copy.validation.email
    }
    if (current.message.trim().length < 10) next.message = copy.validation.message
    if (!current.consent) next.consent = copy.validation.consent
    return next
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "submitting") return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const elapsed = Date.now() - startedAt.current

    // Honeypot and time trap: accept silently without notifying the team.
    if (values.website || elapsed < 1500) {
      setStatus("success")
      setValues(EMPTY_VALUES)
      startedAt.current = Date.now()
      return
    }

    if (!CONTACT_ENDPOINT) {
      setStatus("error")
      setErrorMessage(copy.configError)
      return
    }

    setStatus("submitting")
    setErrorMessage("")

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim() || null,
          phone: values.phone.trim() || null,
          project_type: values.projectType || null,
          message: values.message.trim(),
          locale: lang,
          source: ORIGIN,
          website: values.website,
          elapsed_ms: elapsed,
          consent: values.consent,
        }),
      })

      if (!response.ok) throw new Error(`Contact request failed with ${response.status}`)

      setStatus("success")
      setValues(EMPTY_VALUES)
      setErrors({})
      startedAt.current = Date.now()
    } catch {
      setStatus("error")
      setErrorMessage(copy.errorText)
    }
  }

  const submitting = status === "submitting"

  return (
    <Card padding={6}>
      <Heading level={2} className="text-2xl font-semibold tracking-tight">
        {copy.heading}
      </Heading>
      <Text as="p" display="block" color="secondary" className="mt-2">
        {copy.intro}
      </Text>

      <form onSubmit={handleSubmit} noValidate className="relative mt-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput
            label={copy.name}
            value={values.name}
            onChange={(value) => update("name", value)}
            placeholder={copy.namePlaceholder}
            isRequired
            isDisabled={submitting}
            autoComplete="name"
            width="100%"
            htmlName="name"
            status={statusFor(errors.name)}
          />
          <TextInput
            label={copy.email}
            type="email"
            value={values.email}
            onChange={(value) => update("email", value)}
            placeholder={copy.emailPlaceholder}
            isRequired
            isDisabled={submitting}
            autoComplete="email"
            width="100%"
            htmlName="email"
            status={statusFor(errors.email)}
          />
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <TextInput
            label={copy.company}
            value={values.company}
            onChange={(value) => update("company", value)}
            placeholder={copy.companyPlaceholder}
            isOptional
            isDisabled={submitting}
            autoComplete="organization"
            width="100%"
            htmlName="company"
          />
          <TextInput
            label={copy.phone}
            type="tel"
            value={values.phone}
            onChange={(value) => update("phone", value)}
            placeholder={copy.phonePlaceholder}
            isOptional
            isDisabled={submitting}
            autoComplete="tel"
            width="100%"
            htmlName="phone"
          />
        </div>

        <div className="mt-5">
          <Selector
            label={copy.projectType}
            options={projectTypeOptions}
            value={values.projectType || null}
            onChange={(value) => update("projectType", value ?? "")}
            placeholder={copy.projectTypePlaceholder}
            isOptional
            hasClear
            isDisabled={submitting}
            width="100%"
            htmlName="project_type"
          />
        </div>

        <div className="mt-5">
          <TextArea
            label={copy.message}
            value={values.message}
            onChange={(value) => update("message", value)}
            placeholder={copy.messagePlaceholder}
            isRequired
            isDisabled={submitting}
            rows={6}
            maxLength={5000}
            width="100%"
            htmlName="message"
            status={statusFor(errors.message)}
          />
        </div>

        <div className="mt-5">
          <CheckboxInput
            label={copy.consent}
            value={values.consent}
            onChange={(value) => update("consent", value)}
            isRequired
            isDisabled={submitting}
            htmlName="consent"
            status={statusFor(errors.consent)}
          />
          <Link
            to={localePath(lang, "/legal/privacy")}
            className="mt-2 inline-block text-sm text-(--brand) underline underline-offset-4">
            {copy.privacyLink}
          </Link>
        </div>

        {/* Honeypot: real visitors never see or fill this field. */}
        <input
          type="text"
          name="website"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-px w-px opacity-0"
        />

        {status === "success" ? (
          <div
            role="status"
            className="mt-6 rounded-lg border border-(--divider) bg-(--bg-soft) p-4 text-sm">
            <p className="font-medium text-(--fg)">{copy.successTitle}</p>
            <p className="mt-1 text-(--fg-2)">{copy.successText}</p>
          </div>
        ) : null}

        {status === "error" ? (
          <div
            role="alert"
            className="mt-6 rounded-lg border border-(--color-border-error) bg-(--color-background-red) p-4 text-sm">
            <p className="font-medium text-(--fg)">{copy.errorTitle}</p>
            <p className="mt-1 text-(--fg-2)">{errorMessage}</p>
          </div>
        ) : null}

        <Button
          className="mt-6"
          label={submitting ? copy.submitting : copy.submit}
          type="submit"
          variant="primary"
          isLoading={submitting}
          width="100%"
        />

        {!CONTACT_ENDPOINT ? (
          <Text as="p" display="block" color="secondary" className="mt-3 text-sm">
            {copy.configError}
          </Text>
        ) : null}
      </form>
    </Card>
  )
}
