# Sugar: the diabetes risk, one question at a time

A page that reads a diabetes risk from twelve questions anyone can answer, asked one per
screen, with no score shown until the last one is answered. Then it names the answers
pushing the score up. English by default, with an العربية switch that flips the whole page
to RTL.

## What it does

* Twelve questions from the CDC's national health survey, one per screen: age band, sex,
  body mass index, self-rated health, high blood pressure, high cholesterol, physical
  activity, smoking, difficulty walking, heart disease, fruit daily, vegetables daily.
* A tick rail across the top fills as you answer, and nothing is scored while you are
  answering, so there is no number to nudge. Enter moves on, the left arrow goes back.
* At the end, a score from 0 to 100 with a band (low / worth a check / high).
* Up to three answers that move the score most, each shown with the number it would fall to
  if that answer were the healthy one. Those are counterfactuals: the model is re-run with
  one field changed, not read from an importance chart.
* The measured numbers beside the score, taken from the test split.

## How to run

```bash
pip install -r requirements.txt
python fetch_data.py   # downloads brfss.csv, 22 MB, CDC public data
python train.py        # rebuilds model.joblib and results.json, about 5 seconds
python app.py          # http://127.0.0.1:8070
python -m unittest test_app -q
```

`model.joblib` and `results.json` are committed, so `python app.py` runs without
downloading the data or retraining.

## The data and the split

The CDC BRFSS 2015 health indicators file: 253,680 American adults, 21 columns, one label
for "ever told you have diabetes". 13.9% of the file has the label.

The split is a stratified 80/20 (`random_state=7`): 202,944 rows to fit, 50,736 rows held
out. Every number below is measured on the held-out rows only.

## Measured result (held-out 50,736 adults, 7,069 with diabetes)

| | Value |
| --- | --- |
| ROC AUC | 0.829 |
| Average precision | 0.433 (base rate 13.9%) |
| Brier score | 0.0967 |
| Logistic regression baseline, same rows | AUC 0.822, AP 0.402 |
| Top tenth of adults by score | 5,073 people, 48.4% of them have diabetes |
| Share of all cases caught in that tenth | 34.7% |
| Lift over the base rate | 3.47x |

The gradient boosting model beats a plain logistic regression, but only by 0.007 AUC, which
is worth saying out loud: most of the signal here is linear and old.

## Limitations

* This is a survey model, not a diagnosis. It cannot see blood, and a low score does not
  clear anyone.
* The survey is cross-sectional and self-reported: answers and the diabetes label were
  collected in the same interview. It captures association, not cause.
* The page asks twelve of the 21 columns. The other eleven (cholesterol check, stroke history,
  alcohol, healthcare access, cost barrier, mental and physical health days, education,
  income) are held at their population values, listed in `POPULATION` in `app.py`. A score
  from the page is therefore the score for someone with typical answers on those eleven.
* BRFSS over-represents some groups and under-represents others; the 2015 file is not
  reweighted here.
* 34.7% of cases in the top tenth also means 65.3% of cases fall outside it. A screening
  tool built on this would miss most of them.

## In plain language

The model is a pattern finder. It was shown a quarter of a million adults' answers, along
with whether each of them had ever been told they have diabetes. It learned which
combinations of answers travel with that label: high body mass index, poor self-rated
health, high blood pressure, older age bands. When you answer the ten questions, it looks
for the same combination in your answers and returns a number between 0 and 100.

That number is not a test result. It is the share of similar people in the survey who had
diabetes. Ten out of a hundred is a low-risk profile; seventy out of a hundred is a profile
that looks like the ones that did.

The "what moves it" list is honest in a narrow way: it takes your answers, changes one of
them to the healthy value, and re-runs the model. If the score falls from 68 to 37 when
body mass index drops, that is the model saying body mass index is doing work here. It does
not say that changing your body mass index would drop your real risk by that much, and it
should not be read that way.

## Files

```
app.py            the page, the API and the model loading, standard library only
train.py          the fit, the split and every number in the table above
test_app.py       seven checks: columns, range, ordering, bands, drivers, results, server
fetch_data.py     downloads brfss.csv from the public mirror
static/           index.html, app.js, style.css
fonts/            IBM Plex Sans Arabic, Regular and Bold, SIL Open Font License
results.json      the measured numbers the page prints
model.joblib      the fitted model
```

## Licence

Code MIT. Data: CDC BRFSS 2015, public domain. Font: IBM Plex Sans Arabic, SIL OFL 1.1.
