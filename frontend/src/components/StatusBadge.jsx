const StatusBadge = ({ status }) => {
  const config = {
    pending: { class: 'badge-pending', label: 'Pending' },
    confirmed: { class: 'badge-confirmed', label: 'Confirmed' },
    'in-progress': { class: 'badge-in-progress', label: 'In Progress' },
    completed: { class: 'badge-completed', label: 'Completed' },
    cancelled: { class: 'badge-cancelled', label: 'Cancelled' },
  };

  const { class: cls, label } = config[status] || { class: 'badge-pending', label: status };

  return <span className={cls}>{label}</span>;
};

export default StatusBadge;
