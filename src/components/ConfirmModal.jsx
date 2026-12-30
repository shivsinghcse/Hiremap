const ConfirmModal = ({
  title,
  description,
  confirmLabel = "Delete",
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-lg">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-muted">{description}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="border border-border px-5 py-2 rounded-lg font-medium cursor-pointer active:scale-98 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="border border-danger bg-danger px-5 py-2 rounded-lg font-medium text-on-primary cursor-pointer active:scale-98 transition"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;