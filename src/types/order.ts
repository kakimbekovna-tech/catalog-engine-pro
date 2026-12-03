/** Client → server: only trust identity + quantity + customer fields */
export interface OrderRequest {
  itemId: string;
  quantity: number;
  customerName: string;
  customerContact: string;
}

/** Fully resolved order used for Telegram / success UI */
export interface OrderPayload {
  orderNumber: string;
  brandName: string;
  itemTitle: string;
  itemCategory: string;
  unitPrice: number;
  quantity: number;
  quantityLabel: string;
  totalPrice: number;
  currencySymbol: string;
  customerName: string;
  customerContact: string;
}

export interface OrderSuccessResponse {
  success: true;
  orderNumber: string;
}

export interface OrderErrorResponse {
  error: string;
}
