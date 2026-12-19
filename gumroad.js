(() => {
  // Isi dengan URL produk resmi dari Gumroad. Biarkan kosong sampai siap dijual.
  const products = {
    financeDashboard: 'https://shadowcaster415.gumroad.com/l/ts-finance-dashboard-ecommerce?wanted=true',
    cashflow: 'https://shadowcaster415.gumroad.com/l/ts-cashflow-optimization?wanted=true',
    roiKampanye: 'https://shadowcaster415.gumroad.com/l/analisis-roi-kampanye?wanted=true'
  };

  const status = document.querySelector('.purchase [data-gumroad]');
  if (!status) return;

  // Bandingkan kode produk tanpa parameter pelacakan atau nama toko.
  function productCode(link) {
    const match = link?.trim().match(/^https:\/\/(?:[a-z0-9-]+\.)?gumroad\.com\/l\/([a-z0-9_-]+)\/?(?:[?#]\S*)?$/i);
    return match?.[1];
  }

  const url = products[status.dataset.gumroad];
  const code = productCode(url);
  if (!code || Object.values(products).filter(link => productCode(link) === code).length !== 1) return;

  const buy = document.createElement('a');
  buy.className = 'example flex-shrink-0';
  buy.href = url;
  buy.textContent = 'Beli di Gumroad';
  status.replaceWith(buy);
})();
