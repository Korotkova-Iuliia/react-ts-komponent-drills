type ProductCardProps = {
  name: string;
  price: number;
  imgUrl: string;
  currency?: string;
};
export function ProductCard({
  name,
  price,
  imgUrl,
  currency = 'credits',
}: ProductCardProps) {
  console.log({ name, price, imgUrl });

  return (
    <div>
      <h2>{name}</h2>
      <img src={imgUrl} alt={name} width="320" />
      <p>
        Price: {price} {currency}
      </p>
    </div>
  );
}
