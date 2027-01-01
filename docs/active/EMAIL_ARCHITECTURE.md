# TSTR Hub (tstrhub.com) Email Architecture

## Email Providers Overview

| Type | Provider | Domain/Subdomain | Free Tier | Status |
|------|----------|------------------|-----------|--------|
| **Transactional** | Resend | `mail.tstrhub.com` | 3,000/mo | ✅ Active |
| **Sales/Marketing** | SendPulse | *Separate domain (TBD)* | 15,000/mo | ⏳ Pending Setup |
| **Receiving** | Cloudflare | `tstrhub.com` | Unlimited | ✅ Active |

---

## Transactional Emails (Resend)

**Use Cases:**

- Claim verification codes
- Payment confirmations (EFT, Bitcoin, PayPal)
- Sign-up confirmations
- Draft save/resume links
- Contact form submissions

**Configuration:**

- API Key: `re_eYDmQ352_...` (in `.env`)
- From Address: `noreply@mail.tstrhub.com` (Verified)
- Login: `tstr.directory1@gmail.com`
- Subdomain: `mail.tstrhub.com`

**Code Location:**

- Service: `src/lib/email.ts`
- Templates: Same file (inline HTML templates)

---

## Sales/Marketing Emails (SendPulse - Future)

**Use Cases:**

- Welcome emails for new users
- Promotional campaigns
- Newsletter/updates
- Re-engagement emails

**Why Separate Domain:**

- Protects main domain reputation
- Marketing emails have higher spam risk
- Separate analytics and deliverability tracking

**SendPulse API Capabilities:**

- REST API with JSON responses
- Email sending via API or SMTP
- Mailing list management
- Template management with variables
- Campaign scheduling and analytics
- Webhooks for delivery events
- Automation flows (Automation360)

---

## Receiving (Cloudflare Email Routing)

**Configured Addresses:**

- `sales@tstrhub.com` → Sales inquiries
- `support@tstrhub.com` → General support
- `admin@tstrhub.com` → Administrative

**Code Location:**

- Configuration: `src/lib/contacts.ts`

---

## Integration Recommendations

### When SendPulse is Ready

1. **Create separate module**: `src/lib/marketing-email.ts`
2. **Keep providers isolated**: Don't mix transactional and marketing
3. **Use environment variables**:

   ```
   SENDPULSE_API_USER_ID=xxx
   SENDPULSE_API_SECRET=xxx
   SENDPULSE_FROM_EMAIL=hello@[marketing-domain].com
   ```

4. **Template structure**:
   - Welcome email
   - Newsletter template
   - Promotional template
   - Re-engagement template

---

**Last Updated**: 2026-01-26
**Updated By**: Gemini (Antigravity)
