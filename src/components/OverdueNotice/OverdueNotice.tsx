type overdueNoticeProps = {
  overdueCount: number;
};
export function OverdueNotice({ overdueCount }: overdueNoticeProps) {
  if (overdueCount === 0) {
    return null;
  }
  return <p>Overdue books: {overdueCount}</p>;
}
