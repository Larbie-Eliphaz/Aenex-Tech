import { useId, useState } from "react";
import { CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button/Button";
import { services } from "@/data/services";
import { sendMessage } from "@/lib/api";
import "./ContactForm.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.service) errors.service = "Please choose a service.";
  if (values.message.trim().length < 10)
    errors.message = "Please write at least 10 characters.";
  return errors;
}

export default function ContactForm({ initialService = "" }) {
  const uid = useId();
  const emptyValues = {
    name: "",
    email: "",
    service: initialService,
    message: "",
    website: "",
  };

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Honeypot: real users never see this field, bots fill it in
    if (values.website) {
      setStatus("success");
      return;
    }

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first invalid field
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerMessage("");
    try {
      const { website, ...payload } = values;
      await sendMessage(payload);
      setStatus("success");
    } catch (err) {
      // Show the server's own message for rate limits and validation problems
      setServerMessage(
        err.status === 429 || err.status === 400 ? err.message : "",
      );
      setStatus("error");
    }
  }

  function reset() {
    setValues(emptyValues);
    setErrors({});
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div className="contact-form contact-form--done" role="status">
        <CheckCircle size={48} aria-hidden="true" />
        <h2 className="contact-form__done-title">Message sent</h2>
        <p>Thanks for reaching out. We'll get back to you soon.</p>
        <Button variant="outline" onClick={reset}>
          Send another message
        </Button>
      </div>
    );
  }

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
  });

  const error = (name) =>
    errors[name] && (
      <span id={`${uid}-${name}-error`} className="contact-form__error">
        {errors[name]}
      </span>
    );

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor={`${uid}-name`}>Your name</label>
          <input type="text" autoComplete="name" {...field("name")} />
          {error("name")}
        </div>

        <div className="contact-form__field">
          <label htmlFor={`${uid}-email`}>Email address</label>
          <input type="email" autoComplete="email" {...field("email")} />
          {error("email")}
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor={`${uid}-service`}>What do you need?</label>
        <select {...field("service")}>
          <option value="">Choose a service</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
          <option value="other">Not sure yet / something else</option>
        </select>
        {error("service")}
      </div>

      <div className="contact-form__field">
        <label htmlFor={`${uid}-message`}>Tell us about your project</label>
        <textarea rows="6" {...field("message")} />
        {error("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers */}
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this empty</label>
        <input
          type="text"
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      {status === "error" && (
        <p className="contact-form__alert" role="alert">
          {serverMessage ||
            "Something went wrong and your message wasn't sent. Please try again."}
        </p>
      )}

      <Button
        type="submit"
        variant="accent"
        size="lg"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
