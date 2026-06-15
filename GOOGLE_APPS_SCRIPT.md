# Google Apps Script — Orders Webhook

Paste this into your Apps Script project, deploy as **Web app** (Execute as: Me, Access: Anyone),
and put the resulting `/exec` URL into `GOOGLE_SCRIPT_URL`.

```js
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Orders")
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet("Orders");

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "orderId","createdAt","customerName","customerEmail","phone",
      "address","province","city","barangay","street","houseNumber","country",
      "productId","productName","productType","variantSize","variantGrams",
      "quantity","unitPrice","subtotal","shipping","total","currency"
    ]);
  }

  sheet.appendRow([
    data.orderId, data.createdAt, data.customerName, data.customerEmail, data.phone,
    data.address, data.province, data.city, data.barangay, data.street, data.houseNumber, data.country,
    data.productId, data.productName, data.productType, data.variantSize, data.variantGrams,
    data.quantity, data.unitPrice, data.subtotal, data.shipping, data.total, data.currency,
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## EmailJS template variables

Both `template_nfaayah` (customer) and `template_92rm59k` (owner) receive the same params:

`to_email`, `order_id`, `order_date`, `customer_name`, `customer_email`, `customer_phone`,
`shipping_address`, `product_name`, `product_variant`, `quantity`, `unit_price`,
`subtotal`, `shipping`, `total`

In each EmailJS template's **To Email** field, use `{{to_email}}`.
