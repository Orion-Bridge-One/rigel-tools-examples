# EU tender alerts: only new public tenders, every day

Get open EU public tenders for your keywords, countries and CPV codes as clean rows, and see only the ones you have not seen yet.
Built on the Apify Actor [`rigel-tools/eu-tenders-ted`](https://apify.com/rigel-tools/eu-tenders-ted), which uses the official API of TED (Tenders Electronic Daily), the EU journal for public procurement. No TED key or login.

## 1. Run it once
1. Open https://apify.com/rigel-tools/eu-tenders-ted and click **Try for free**.
2. Paste this input and press **Start**:
```json
{"countries": ["DE", "AT"], "cpvCodes": ["72", "48"], "publishedWithinDays": 7, "onlyOpen": true, "maxItems": 50}
```
CPV prefixes work: `72` is all IT services, `48` software, `45` construction, `33` medical equipment.

## 2. What you get
One row per notice: `title` in English, `titleOriginal`, `buyerName`, `buyerCountry`, `deadline`, `estimatedValue`, `currency`, `mainCpv`, `url` and `pdfUrl`.

In our test run (open "software" tenders from the last 7 days, capped at 200) the rows came back in about 8 seconds. About half of them had an estimated value; the other buyers did not publish one.

## 3. Make it a daily alert
1. Add `"onlyNew": true` to the input. Each run then returns, and charges for, only tenders this search has not returned before.
2. Actor page → *Schedules* → daily.
3. *Integrations* → Slack or email on run success.

## Who won, and for how much
```json
{"noticeKinds": ["contract-award"], "cpvCodes": ["33"], "publishedFrom": "2026-11-01", "publishedTo": "2026-11-30", "maxItems": 100}
```

## Cost
$0.003 per tender + $0.00005 per run. 50 tenders is about $0.15. `maxItems` caps the bill.

## Limits
Tenders below the EU publication thresholds usually appear only on national portals, not on TED. Check the notice itself before you bid.

Not affiliated with the EU Publications Office.
