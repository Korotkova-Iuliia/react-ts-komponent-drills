import { clsx } from 'clsx';
import { CircleCheck, CircleX, Clock, PhoneCall } from 'lucide-react';
import styles from './Icon.module.css';

export function Icon() {
  return (
    <div className={styles.badges}>
      <span className={clsx(styles.badge, styles.done)}>
        <CircleCheck size={16} />
        Done
      </span>
      <span className={clsx(styles.badge, styles.failed)}>
        <CircleX size={16} />
        Failed
      </span>
      <span className={clsx(styles.badge, styles.inProgress)}>
        <Clock size={16} />
        In progress
      </span>
      <span className={clsx(styles.badge, styles.booking)}>
        <PhoneCall size={16} />
        Booking
      </span>
    </div>
  );
}
