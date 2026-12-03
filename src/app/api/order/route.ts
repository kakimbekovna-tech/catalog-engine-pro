import dns from "node:dns";
import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/siteConfig";
import { CATALOG_ITEMS } from "@/data/items";
import { escapeHtml } from "@/lib/escapeHtml";
import type { OrderPayload, OrderRequest } from "@/types/order";

// Windows/Node often tries IPv6 first and times out to api.telegram.org
dns.setDefaultResultOrder("ipv4first");

const numberFormatter = new Intl.NumberFormat("ru-RU");
const MAX_NAME_LENGTH = 120;
const MAX_CONTACT_LENGTH = 120;

function isOrderRequest(value: unknown): value is OrderRequest {
  if (!value || typeof value !== "object") return false;
  const body = value as Record<string, unknown>;

  return (
    typeof body.itemId === "string" &&
    typeof body.quantity === "number" &&
    typeof body.customerName === "string" &&
    typeof body.customerContact === "string"
  );
}

function createOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.floor(Math.random() * 9000 + 1000);
  return `ORD-${stamp}-${rand}`;
}

function buildTelegramMessage(order: OrderPayload): string {
  const unitPrice = numberFormatter.format(order.unitPrice);
  const totalPrice = numberFormatter.format(order.totalPrice);

  return [
    `🔥 <b>Новая заявка с витрины «${escapeHtml(order.brandName)}»</b>`,
    `🆔 <b>Заказ:</b> #${escapeHtml(order.orderNumber)}`,
    "",
    `📦 <b>Позиция:</b> ${escapeHtml(order.itemTitle)} (${escapeHtml(order.itemCategory)})`,
    `🔢 <b>${escapeHtml(order.quantityLabel)}:</b> ${order.quantity} шт. (по ${unitPrice} ${escapeHtml(order.currencySymbol)})`,
    `💰 <b>Итого:</b> ${totalPrice} ${escapeHtml(order.currencySymbol)}`,
    "",
    `👤 <b>Клиент:</b> ${escapeHtml(order.customerName)}`,
    `📞 <b>Контакт:</b> ${escapeHtml(order.customerContact)}`,
  ].join("\n");
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { error: "Telegram интеграция не настроена на сервере" },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Некорректный JSON в теле запроса" },
      { status: 400 },
    );
  }

  if (!isOrderRequest(body)) {
    return NextResponse.json(
      { error: "Некорректные данные заявки" },
      { status: 400 },
    );
  }

  const customerName = body.customerName.trim();
  const customerContact = body.customerContact.trim();
  const quantity = Math.trunc(body.quantity);

  if (!customerName || !customerContact) {
    return NextResponse.json(
      { error: "Укажите имя и контакт" },
      { status: 400 },
    );
  }

  if (
    customerName.length > MAX_NAME_LENGTH ||
    customerContact.length > MAX_CONTACT_LENGTH
  ) {
    return NextResponse.json(
      { error: "Слишком длинные данные в форме" },
      { status: 400 },
    );
  }

  if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
    return NextResponse.json(
      { error: "Количество должно быть от 1 до 99" },
      { status: 400 },
    );
  }

  const item = CATALOG_ITEMS.find((entry) => entry.id === body.itemId);
  if (!item) {
    return NextResponse.json(
      { error: "Позиция каталога не найдена" },
      { status: 404 },
    );
  }

  const order: OrderPayload = {
    orderNumber: createOrderNumber(),
    brandName: SITE_CONFIG.brandName,
    itemTitle: item.title,
    itemCategory: item.category,
    unitPrice: item.price,
    quantity,
    quantityLabel: SITE_CONFIG.quantityLabel,
    totalPrice: item.price * quantity,
    currencySymbol: SITE_CONFIG.currencySymbol,
    customerName,
    customerContact,
  };

  const text = buildTelegramMessage(order);

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
        }),
        signal: AbortSignal.timeout(15_000),
      },
    );

    if (!telegramResponse.ok) {
      const errorBody = await telegramResponse.text();
      console.error("Telegram API error:", telegramResponse.status, errorBody);
      return NextResponse.json(
        { error: "Не удалось отправить заявку в Telegram" },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
    });
  } catch (error) {
    console.error("Telegram network error:", error);
    return NextResponse.json(
      { error: "Не удалось отправить заявку в Telegram" },
      { status: 502 },
    );
  }
}
