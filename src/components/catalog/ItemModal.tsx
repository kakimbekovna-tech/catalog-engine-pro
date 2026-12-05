"use client";

import Image from "next/image";
import { useEffect, useId, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  Minus,
  Plus,
  Store,
  X,
} from "lucide-react";
import type { CatalogItem } from "@/types/catalog";
import type {
  OrderErrorResponse,
  OrderRequest,
  OrderSuccessResponse,
} from "@/types/order";
import { SITE_CONFIG } from "@/config/siteConfig";
import { getAccentClasses, STATUS_COLOR_MAP } from "@/lib/accent";
import { formatPrice, formatPriceAmount } from "@/lib/format";

type ModalView = "details" | "form" | "success";

interface ItemModalProps {
  item: CatalogItem | null;
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  contact: string;
  quantity: number;
}

interface FormErrors {
  name?: string;
  contact?: string;
}

export function ItemModal({ item, open, onClose }: ItemModalProps) {
  const titleId = useId();
  const accent = getAccentClasses(SITE_CONFIG.accentColor);
  const [view, setView] = useState<ModalView>("details");
  const [form, setForm] = useState<FormState>({
    name: "",
    contact: "",
    quantity: 1,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    if (!open) return;

    setView("details");
    setForm({ name: "", contact: "", quantity: 1 });
    setErrors({});
    setSubmitting(false);
    setSubmitError(null);
    setOrderId("");
  }, [open, item?.id]);

  useEffect(() => {
    if (!open) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !item) return null;

  const total = item.price * form.quantity;

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Укажите имя";
    if (!form.contact.trim()) next.contact = "Укажите телефон или @username";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate() || submitting) return;

    const payload: OrderRequest = {
      itemId: item.id,
      quantity: form.quantity,
      customerName: form.name.trim(),
      customerContact: form.contact.trim(),
    };

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data: OrderSuccessResponse | OrderErrorResponse;
      try {
        data = (await response.json()) as
          | OrderSuccessResponse
          | OrderErrorResponse;
      } catch {
        setSubmitError("Некорректный ответ сервера. Попробуйте ещё раз.");
        return;
      }

      if (!response.ok || !("success" in data) || !data.success) {
        const message =
          "error" in data && data.error
            ? data.error
            : "Не удалось отправить заявку. Попробуйте ещё раз.";
        setSubmitError(message);
        return;
      }

      setOrderId(data.orderNumber);
      setView("success");
    } catch {
      setSubmitError("Ошибка сети. Проверьте соединение и попробуйте снова.");
    } finally {
      setSubmitting(false);
    }
  };

  const setQuantity = (value: number) => {
    const next = Math.min(99, Math.max(1, value));
    setForm((prev) => ({ ...prev, quantity: next }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        aria-label="Закрыть"
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-6">
          <h2 id={titleId} className="text-base font-semibold text-slate-900">
            {view === "details" && "Подробности"}
            {view === "form" && SITE_CONFIG.primaryActionLabel}
            {view === "success" && "Заявка оформлена"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Закрыть окно"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-4 py-5 sm:px-6">
          {view === "details" ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100 sm:aspect-square">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {item.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_COLOR_MAP[item.status.color]}`}
                    >
                      {item.status.label}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.shortDescription}
                  </p>
                  <p className="text-lg font-semibold text-slate-900">
                    {formatPrice(item.price, item.priceUnit)}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-semibold text-slate-900">
                    Характеристики
                  </h4>
                  <dl className="overflow-hidden rounded-xl border border-slate-200">
                    {Object.entries(item.specs).map(([key, value], index) => (
                      <div
                        key={key}
                        className={`grid grid-cols-2 gap-3 px-3 py-2.5 text-sm ${
                          index % 2 === 0 ? "bg-slate-50" : "bg-white"
                        }`}
                      >
                        <dt className="text-slate-500">
                          {key.replaceAll("_", " ")}
                        </dt>
                        <dd className="font-medium text-slate-800">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${accent.softBg}`}
                    >
                      <Store
                        className={`h-5 w-5 ${accent.softText}`}
                        aria-hidden
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Продавец
                      </p>
                      <p className="font-semibold text-slate-900">
                        {SITE_CONFIG.seller.name}
                      </p>
                      <p className="text-sm text-slate-600">
                        {SITE_CONFIG.seller.role}
                      </p>
                      <p className="text-sm font-medium text-slate-800">
                        {SITE_CONFIG.seller.contact}
                      </p>
                      <p className="text-xs text-slate-500">
                        {SITE_CONFIG.seller.note}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setView("form")}
                  className={`w-full rounded-xl px-4 py-3 text-sm font-semibold text-white transition ${accent.solid} ${accent.solidHover}`}
                >
                  {SITE_CONFIG.primaryActionLabel}
                </button>
              </div>
            </div>
          ) : null}

          {view === "form" ? (
            <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">{item.title}</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {formatPrice(item.price, item.priceUnit)}
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="order-name"
                  className="text-sm font-medium text-slate-700"
                >
                  Имя
                </label>
                <input
                  id="order-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-200"
                  placeholder="Как к вам обращаться"
                  autoComplete="name"
                />
                {errors.name ? (
                  <p className="text-xs text-rose-600">{errors.name}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="order-contact"
                  className="text-sm font-medium text-slate-700"
                >
                  Контакт (Телефон или @username)
                </label>
                <input
                  id="order-contact"
                  value={form.contact}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, contact: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-200"
                  placeholder="+7… или @username"
                  autoComplete="tel"
                />
                {errors.contact ? (
                  <p className="text-xs text-rose-600">{errors.contact}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="order-quantity"
                  className="text-sm font-medium text-slate-700"
                >
                  {SITE_CONFIG.quantityLabel}
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity(form.quantity - 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
                    aria-label="Уменьшить"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    id="order-quantity"
                    type="number"
                    min={1}
                    max={99}
                    value={form.quantity}
                    onChange={(e) =>
                      setQuantity(Number(e.target.value) || 1)
                    }
                    className="w-20 rounded-xl border border-slate-200 px-3 py-2.5 text-center text-sm outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-200"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity(form.quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
                    aria-label="Увеличить"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
                <span className="text-sm text-slate-500">Итого</span>
                <span className="text-lg font-semibold text-slate-900">
                  {formatPriceAmount(total)}
                </span>
              </div>

              {submitError ? (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                >
                  {submitError}
                </div>
              ) : null}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setView("details")}
                  disabled={submitting}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-70 ${accent.solid} ${accent.solidHover}`}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Отправка...
                    </>
                  ) : (
                    "Отправить заявку"
                  )}
                </button>
              </div>
            </form>
          ) : null}

          {view === "success" ? (
            <div className="mx-auto flex max-w-md flex-col items-center py-8 text-center">
              <CheckCircle2
                className={`mb-4 h-14 w-14 ${accent.softText}`}
                aria-hidden
              />
              <h3 className="text-xl font-semibold text-slate-900">
                Заявка принята
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Номер заявки:{" "}
                <span className="font-semibold text-slate-800">{orderId}</span>
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Мы свяжемся с вами в ближайшее время.
              </p>
              <button
                type="button"
                onClick={onClose}
                className={`mt-8 rounded-xl px-6 py-3 text-sm font-semibold text-white transition ${accent.solid} ${accent.solidHover}`}
              >
                Закрыть
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
