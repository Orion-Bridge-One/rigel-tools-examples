# Example outputs

Tables cut from real outputs of [`rigel-tools/document-to-markdown`](https://apify.com/rigel-tools/document-to-markdown), December 2026. Nothing was corrected by hand.

## A two-level header
Source: [W3C sample PDF](https://www.w3.org/WAI/WCAG20/Techniques/working-examples/PDF20/table.pdf). "Results" stands over two columns there, so each of them gets the full name.

| Disability Category | Participants | Ballots Completed | Ballots Incomplete/ Terminated | Results / Accuracy | Results / Time to complete |
| --- | --- | --- | --- | --- | --- |
| Blind | 5 | 1 | 4 | 34.5%, n=1 | 1199 sec, n=1 |
| Low Vision | 5 | 2 | 3 | 98.3% n=2 (97.7%, n=3) | 1716 sec, n=3 (1934 sec, n=2) |
| Dexterity | 5 | 4 | 1 | 98.3%, n=4 | 1672.1 sec, n=4 |
| Mobility | 3 | 3 | 0 | 95.4%, n=3 | 1416 sec, n=3 |

## 25 columns under a grouped header
Source: [FBI NICS report, November 2015](https://raw.githubusercontent.com/jsvine/pdfplumber/stable/tests/pdfs/nics-background-checks-2015-11.pdf). First two rows of the table.

| State / Territory | Permit | Handgun | Long Gun | *Other | **Multiple | Admin | Pre-Pawn / Handgun | Pre-Pawn / Long Gun | Pre-Pawn / *Other | Redemption / Handgun | Redemption / Long Gun | Redemption / *Other | Returned/Disposition / Handgun | Returned/Disposition / Long Gun | Returned/Disposition / *Other | Rentals / Handgun | Rentals / Long Gun | Private Sale / Handgun | Private Sale / Long Gun | Private Sale / *Other | Return to Seller - Private Sale / Handgun | Return to Seller - Private Sale / Long Gun | Return to Seller - Private Sale / *Other | Totals |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alabama | 18,870 | 23,022 | 22,650 | 859 | 1,178 | 0 | 14 | 15 | 0 | 2,179 | 2,307 | 11 | 0 | 0 | 0 |  |  | 13 | 14 | 0 | 3 | 2 | 0 | 71,137 |
| Alaska | 209 | 3,062 | 3,209 | 191 | 184 | 0 | 9 | 3 | 0 | 100 | 100 | 0 | 18 | 9 | 1 |  |  | 0 | 0 | 0 | 0 | 0 | 0 | 7,095 |

## A table without ruling lines
Source: [Head Start study summary, page 1](https://github.com/camelot-dev/camelot/blob/master/tests/files/tabula/icdar2013-dataset/competition-dataset-us/us-006.pdf).

| Child Race/Ethnicity | 3-Year-Old Cohort | 4-Year-Old Cohort |
| --- | --- | --- |
| Hispanic | 37.4% | 51.6% |
| Black | 32.8% | 17.5% |
| White/Other | 29.8% | 30.8% |
