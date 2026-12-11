type LoanSummaryProps = {
  name: string;
  bookCount: number;
  daysLeft: number;
};
export function LoanSummary({ name, bookCount, daysLeft }: LoanSummaryProps) {
  {
    if (bookCount === 0) {
      return <p>{name} have no borrowed books</p>;
    }
  }
  return (
    <>
      <p>
        {name} borrowed books: {bookCount}
      </p>
      <p>Return in {daysLeft} days</p>
    </>
  );
}
