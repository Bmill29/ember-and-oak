import type { Metadata } from 'next';
import OrderClient from '@/components/OrderClient';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  title: `Order Ahead — ${SITE.fullName}`,
  description:
    'Build your order, pick a pickup time, and pay online. Most orders are ready in about twelve minutes.',
};

export default function OrderPage() {
  return <OrderClient />;
}
