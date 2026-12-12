import { clsx } from 'clsx';
import styles from './Tag.module.css';

type TagProps = {
  name: string;
  isActive: boolean;
};
export function Tag({ name, isActive }: TagProps) {
  const tagClass = clsx(styles.tag, isActive && styles.active);

  return <span className={tagClass}>{name}</span>;
}
