export const Events = {
  ORDER_CREATED:   'order.created',
  ORDER_CONFIRMED: 'order.confirmed',
  ORDER_PAID:      'order.paid',
  ORDER_FULFILLED: 'order.fulfilled',
  ORDER_CANCELLED: 'order.cancelled',
  PAYMENT_COMPLETED: 'payment.completed',
  PAYMENT_FAILED:    'payment.failed',
} as const;