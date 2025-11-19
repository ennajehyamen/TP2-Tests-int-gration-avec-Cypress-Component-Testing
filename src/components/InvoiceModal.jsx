import { useEffect, useState } from "react";

export default function InvoiceModal({ invoice, onClose }) {
  const items = invoice?.items ?? [];
  const localTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const [remoteInvoice, setRemoteInvoice] = useState(null);
  const [remoteError, setRemoteError] = useState(null);
  const [remoteLoading, setRemoteLoading] = useState(true);

  useEffect(() => {
    fetch("/api/invoice.json")
      .then((res) => {
        if (!res.ok) throw new Error("Server error");
        return res.json();
      })
      .then((data) => {
        setRemoteInvoice(data);
      })
      .catch(() => {
        setRemoteError("Failed to load invoice from server");
      })
      .finally(() => {
        setRemoteLoading(false);
      });
  }, []);

  return (
    <div
      className="modal d-block"
      aria-modal="true"
      role="dialog"
      aria-label="invoice modal"
      style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Invoice preview</h5>
            <button className="btn-close" aria-label="Close" onClick={onClose} />
          </div>

          <div className="modal-body">
            {/* --- Local invoice --- */}
            <p>
              <strong>Customer:</strong> {invoice?.customer ?? "Unknown"}
            </p>

            <p>
              <strong>Local total:</strong> ${localTotal.toFixed(2)}
            </p>

            <hr />
            <h6>Remote invoice (mocked API)</h6>

            {/* --- LOADING --- */}
            {remoteLoading && (
              <p data-testid="remote-loading">Loading...</p>
            )}

            {/* --- SUCCESS --- */}
            {!remoteLoading && remoteInvoice && (
              <div data-testid="remote-invoice">
                <p>
                  <strong>Remote client:</strong> {remoteInvoice.customer}
                </p>
                <p>
                  <strong>Remote total:</strong> ${remoteInvoice.total.toFixed(2)}
                </p>
              </div>
            )}

            {/* --- ERROR --- */}
            {!remoteLoading && remoteError && (
              <p className="text-danger" role="alert">
                {remoteError}
              </p>
            )}
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
