export function CloseButton() {
  const closeBanner = () => {
    console.log('Banner closed');
  };

  return (
    <button type="button" onClick={closeBanner}>
      Close
    </button>
  );
}

export function AddToCardButton() {
  const addToCart = (productName: string) => {
    console.log('Added:', productName);
  };

  return (
    <button type="button" onClick={() => addToCart('Fish Tacos')}>
      Add to cart
    </button>
  );
}

export function HandleClickButton() {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log(event.target);
  };
  const handleClickText = (event: React.MouseEvent<HTMLParagraphElement>) => {
    console.log(event.target);
    console.dir(event.currentTarget);
  };

  return (
    <>
      <button type="button" onClick={handleClick}>
        Close HandleClick
      </button>
      <p onClick={handleClickText}>Click on Text</p>
    </>
  );
}
