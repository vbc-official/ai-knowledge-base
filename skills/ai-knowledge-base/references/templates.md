# Knowledge Base & RAG Article Templates

## 1. English Example: RAG-Ready Help Center & Troubleshooting Article

```yaml
article_id: kb-auth-004
category: Account & Security / Two-Factor Authentication
audience: End-Users & Support Agents
tags: [2fa, authenticator, login-error, recovery]
owner: Support Operations
review_cadence: Quarterly
last_verified: 2026-12-01
```

### How to Reset Two-Factor Authentication (2FA) When Locked Out

**TL;DR:** Users who lose access to their authenticator app can regain access to their Workspace Account using a saved 10-character backup code or by submitting an identity verification request to Support Operations.

#### Prerequisites
- Your registered account email address.
- At least one unused 10-character backup code (if available).

#### Step-by-Step Resolution
1. Open the **Sign In** page and enter your email and password.
2. On the **Two-Factor Verification** prompt, select **Use a backup code**.
3. Enter one unused 10-character code and click **Verify**.
4. Immediately navigate to **Account Settings -> Security -> 2FA** to pair a new authenticator device.

#### Troubleshooting Decision Tree
- **Symptom:** Error `Invalid or expired 2FA code` even with a new phone.
  - **Cause:** Device system clock is out of sync.
  - **Fix:** Enable **Set time automatically** in phone OS settings and retry.
- **Symptom:** All backup codes are lost.
  - **Escalation Path:** Submit a ticket via `support@company.example` with subject `[2FA Reset]` for manual ID verification (SLA: 4 business hours).

---

## 2. Vietnamese Example: Tài liệu SOP nội bộ & FAQ chuẩn RAG

```yaml
article_id: sop-ops-012
category: Vận hành đơn hàng / Xử lý hoàn tiền
audience: Nhân viên CSKH & Kế toán
tags: [hoan-tien, don-hang, quy-trinh, sla]
owner: Trưởng nhóm Vận hành
review_cadence: Hàng quý
last_verified: 2026-12-01
```

### Quy trình Xử lý Yêu cầu Hoàn tiền Đơn hàng Nội địa

**Tóm tắt nhanh (TL;DR):** Nhân viên CSKH tiếp nhận yêu cầu hoàn tiền hợp lệ trong vòng 7 ngày kể từ khi giao hàng, xác minh tình trạng hoàn kho và tạo phiếu chi trên hệ thống ERP để Kế toán giải ngân trong 24 giờ làm việc.

#### Điều kiện áp dụng
- Đơn hàng ở trạng thái `Đã giao` không quá 7 ngày.
- Có hình ảnh/video mở hộp hoặc biên bản xác nhận hoàn kho từ đơn vị vận chuyển.

#### Các bước thực hiện
1. Kiểm tra mã đơn hàng trên **CRM -> Quản lý Đơn hàng** và đối chiếu điều kiện hoàn tiền.
2. Chuyển trạng thái đơn sang **Chờ hoàn tiền** và đính kèm bằng chứng vào mục **Ghi chú nội bộ**.
3. Tạo phiếu yêu cầu trên **ERP -> Phiếu chi hoàn tiền**, chọn đúng lý do hoàn.
4. Gắn thẻ `@KeToan` để xác nhận giải ngân và thông báo mã giao dịch cho khách hàng.

#### Câu hỏi thường gặp (FAQ)
- **Hỏi:** Khách thanh toán COD thì hoàn tiền qua kênh nào?
  - **Đáp:** Chuyển khoản trực tiếp vào tài khoản ngân hàng chính chủ do khách cung cấp trên phiếu xác nhận.
- **Hỏi:** Quá 24 giờ làm việc khách chưa nhận được tiền thì xử lý sao?
  - **Đáp:** Leo thang trực tiếp lên kênh `#ops-ketoan` kèm mã phiếu ERP để kiểm tra trạng thái ngân hàng.
