import React from 'react';
import { Order } from './App';

type SelectedStatus = 'all' | 'received' | 'in_cleaning' | 'ready' | 'delivered';

const statusLabel: Record<string, string> = {
  received: 'Received',
  in_cleaning: 'In Cleaning',
  ready: 'Ready for Pickup',
  delivered: 'Delivered',
};

interface Props {
  orders: Order[];
  selectedStatus: SelectedStatus;
}

export const OrdersList: React.FC<Props> = ({ orders, selectedStatus }) => {
  const hasAnyMatch = orders.some((order) =>
    selectedStatus === 'all'
      ? true
      : order.garments.some((g) => g.status === selectedStatus)
  );

  return (
    <div>
      {orders.map((order) => {
        const filteredGarments =
          selectedStatus === 'all'
            ? order.garments
            : order.garments.filter((g) => g.status === selectedStatus);

        if (filteredGarments.length === 0) return null;

        return (
          <div
            key={order.id}
            style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{order.id}</strong>
              <span>{order.customerName}</span>
            </div>
            <small>Created: {new Date(order.createdAt).toLocaleString()}</small>
            <ul>
              {filteredGarments.map((g) => (
                <li key={g.id}>
                  {g.description} – <em>{statusLabel[g.status] ?? g.status}</em>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      {!hasAnyMatch && (
        <p>No garments with status "{statusLabel[selectedStatus]}".</p>
      )}
    </div>
  );
};