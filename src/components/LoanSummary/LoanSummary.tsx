type LoanSummaryProps = {
  bookCount: number;
  daysLeft: number;
};
export function LoanSummary({ bookCount, daysLeft }: LoanSummaryProps) {
  {
    if (bookCount === 0) {
      return <p>You have no borrowed books</p>;
    }

    return (
      <>
        <p>Borrowed books: {bookCount}</p>
        <p>Return in {daysLeft} days</p>
      </>
    );
  }
}
