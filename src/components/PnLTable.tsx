import type { FC } from 'react';
import type { PnLRow } from '../types';

const PnLTable: FC<{
  title: string;
  rows: PnLRow[];
  onChangeRow: (id: string, field: 'description' | 'quantity' | 'unitPrice', value: string | number) => void;
  onRemoveRow: (id: string) => void;
  onAddRow: () => void;
}> = ({ title, rows, onChangeRow, onRemoveRow, onAddRow }) => {
  const total = rows.reduce((sum, row) => sum + row.quantity * row.unitPrice, 0);
  return (
    <div className="pnl-section">
      <div className="pnl-header">
        <h4>{title}</h4>
        <span className="pnl-total">₹{total.toFixed(2)}</span>
      </div>
      <div className="pnl-table">
        <div className="pnl-row pnl-head">
          <div>Description</div>
          <div>Qty</div>
          <div>Unit Price</div>
          <div>Total</div>
          <div />
        </div>
        {rows.map((row) => (
          <div key={row.id} className="pnl-row">
            <input
              type="text"
              value={row.description}
              onChange={(event) => onChangeRow(row.id, 'description', event.target.value)}
              placeholder="e.g. Lesson session"
            />
            <input
              type="number"
              min="0"
              value={row.quantity}
              onChange={(event) => onChangeRow(row.id, 'quantity', Number(event.target.value))}
            />
            <input
              type="number"
              min="0"
              step="0.01"
              value={row.unitPrice}
              onChange={(event) => onChangeRow(row.id, 'unitPrice', Number(event.target.value))}
            />
            <div className="row-total">₹{(row.quantity * row.unitPrice).toFixed(2)}</div>
            <button type="button" className="delete-button" onClick={() => onRemoveRow(row.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="add-row-button" onClick={onAddRow}>
        + Add row
      </button>
    </div>
  );
};

export default PnLTable;
