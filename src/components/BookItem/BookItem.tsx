type BookItemProps = {
  title: string;
  isBestseller?: boolean;
  copies: number;
};
export function BookItem({ title, isBestseller, copies }: BookItemProps) {
  return (
    <>
      <h3>{title}</h3>
      {isBestseller && <p>Bestseller!</p>}
      {copies > 0 ? <p>Copies: {copies}</p> : <p>Not available</p>}
    </>
  );
}
