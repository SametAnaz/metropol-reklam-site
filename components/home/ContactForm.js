import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import ReCAPTCHA from 'react-google-recaptcha';
import Button from '../ui/Button';

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const [serverMessage, setServerMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const recaptchaRef = useRef();

  const onSubmit = async (data) => {
    try {
      setServerMessage("");
      setMessageType("");

      // reCAPTCHA doğrulaması
      const recaptchaValue = recaptchaRef.current?.getValue();
      if (!recaptchaValue) {
        setMessageType("error");
        setServerMessage("Lütfen robot olmadığınızı doğrulayın.");
        return;
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          recaptchaToken: recaptchaValue
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setMessageType("success");
        setServerMessage("Mesajınız başarıyla gönderildi! Teşekkürler.");
        reset();
        recaptchaRef.current?.reset();
      } else {
        setMessageType("error");
        setServerMessage(result.message || "Bir hata oluştu.");
        recaptchaRef.current?.reset();
      }
    } catch (err) {
      console.error(err);
      setMessageType("error");
      setServerMessage("Gönderim sırasında bir hata oluştu.");
      recaptchaRef.current?.reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-base font-semibold mb-1">
          İsim
        </label>
        <input
          type="text"
          id="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register("name", { required: "İsim zorunludur." })}
          className="form-field"
          placeholder="Adınız Soyadınız"
        />
        {errors.name && (
          <p id="name-error" className="text-text font-semibold text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-base font-semibold mb-1">
          E-Posta
        </label>
        <input
          type="email"
          id="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register("email", {
            required: "E-posta zorunludur.",
            pattern: {
              value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
              message: "Geçerli bir e-posta girin.",
            },
          })}
          className="form-field"
          placeholder="ornek@email.com"
        />
        {errors.email && (
          <p id="email-error" className="text-text font-semibold text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-base font-semibold mb-1">
          Mesaj
        </label>
        <textarea
          id="message"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          rows={4}
          {...register("message", {
            required: "Mesaj zorunludur.",
            minLength: {
              value: 10,
              message: "Mesaj en az 10 karakter olmalı.",
            },
          })}
          className="form-field"
          placeholder="Mesajınızı buraya yazın..."
        />
        {errors.message && (
          <p id="message-error" className="text-text font-semibold text-sm mt-1">{errors.message.message}</p>
        )}
      </div>

      {/* reCAPTCHA */}
      <div>
        <ReCAPTCHA
          size="compact"
          ref={recaptchaRef}
          sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
          className="mb-4"
        />
      </div>

      <div>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Gönderiliyor..." : "Mesaj Gönder"}
        </Button>
      </div>

      {serverMessage && (
        <div role={messageType === "success" ? "status" : "alert"} className="border-l-2 border-primary bg-paper p-3">
          {serverMessage}
        </div>
      )}
    </form>
  );
}
