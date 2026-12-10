export const MoneyForm = (money: number | string) => {
  return Math.ceil(Number(money))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
