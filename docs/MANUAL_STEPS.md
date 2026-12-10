# WINGHOUSE Mongolia (`winghousemongolia.com`) — erxes 3.0 & Production Manual Steps

These merchant-side steps require live credentials and admin access inside **erxes 3.0** and Mongolian merchant portals (QPay / eBarimt PosAPI 3.0).

## 1. QPay Live Merchant Credentials
- **erxes 3.0 path:** `Settings → Payments → QPay`
- Enter live QPay v2 merchant credentials (`QPAY_USERNAME`, `QPAY_PASSWORD`, `QPAY_INVOICE_CODE`) and `QPAY_CALLBACK_SECRET` in Vercel Environment Variables (`Settings → Environment Variables`).
- Callback URL: `https://winghouse-web.vercel.app/api/payments/qpay/callback`
- Until live credentials are configured, checkout operates in **QPay Sandbox Demo Mode**.

## 2. eBarimt PosAPI 3.0 Connection
- **erxes 3.0 path:** `Settings → Integrations → eBarimt (PosAPI)`
- Configure `EBARIMT_POSAPI_URL`, `EBARIMT_MERCHANT_TIN`, `EBARIMT_DISTRICT_CODE=25` (Сүхбаатар дүүрэг — Shangri-La Mall), `EBARIMT_BRANCH_NO`, `EBARIMT_POS_NO`, and `EBARIMT_VAT_ENABLED`.
- Until configured, receipts operate in **eBarimt Sandbox Demo Mode** with full B2C lottery format and B2B 7-digit Mongolian РД validation.

## 3. Delivery Zones, Fees & Order Statuses
- **erxes 3.0 path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- Mirror the storefront's official `winghousemongolia.com` rules:
  - **Улаанбаатар хот (48–72 цаг, орцны үүдэн дээр):** `5,000₮` (`100,000₮`-өөс дээш **ҮНЭГҮЙ**)
  - **Орон нутгийн унаанд хүргэх:** `5,000₮` (`100,000₮`-өөс дээш **ҮНЭГҮЙ**)
  - **Дэлгүүрээс өөрөө авах (Shangri-La Mall, 2 давхарт, Могжоохон булан):** `0₮`
- Mirror the 7-stage order workflow: `Төлбөр хүлээгдэж байна` → `Төлбөр төлөгдсөн` → `Баталгаажсан` → `Савлаж бэлтгэж байна` → `Хүргэлтэд гарсан` → `Хүргэгдсэн` / `Цуцлагдсан`.

## 4. Custom Domain (`winghousemongolia.com`)
- Attach `winghousemongolia.com` and `www.winghousemongolia.com` in Vercel Project `winghouse-web` → `Settings → Domains` when ready for DNS cutover.
