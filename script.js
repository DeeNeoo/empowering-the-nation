function calculateQuote() {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
  let total = 0;

  checkboxes.forEach((box) => {
    total += parseFloat(box.value);
  });

  const count = checkboxes.length;
  let discount = 0;

  if (count === 2) discount = 0.05;
  else if (count === 3) discount = 0.1;
  else if (count > 3) discount = 0.15;

  const discountedTotal = total - total * discount;

  document.getElementById("quoteResult").innerText =
    count === 0
      ? "Please select at least one course."
      : `You selected ${count} course(s). Total after discount: R${discountedTotal.toFixed(2)}`;
}
