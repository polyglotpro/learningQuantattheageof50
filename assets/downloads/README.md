# Lab 1: From a question to evidence

This lab uses a **synthetic** 16-symbol, 150-session panel (2,400 rows), not historical prices. Session dates are generated weekdays, not an exchange calendar. Common simulated shocks deliberately make stocks on the same day dependent. No claim about real momentum is possible from this dataset. The example is an event study, not a portfolio backtest.

## Before running

Write down your hypothesis. The default signal is a completed daily close-to-close return greater than 2.5%, selected before running the lab; the example in the article uses 5% for its conceptual illustration. The lab uses a smaller threshold to provide more synthetic observations. Entry is the next session's open; exit is the fifth session's close including the entry session. The outcome is gross terminal return at least 3%, not an intraday touch. The simple cost model subtracts 0.2 percentage points of entry notional from every gross return. The first 70% of session dates are the development signal period; development rows whose exits cross the holdout boundary are removed. The later rows are for confirmation. No model is trained. This simple lab shows the split and measurement discipline, not a statistically robust inference procedure.

## Run it (Python 3.10+; no dependencies)

From the `labs` directory:

```sh
python first_experiment.py
```

Compare the output to [expected-output.txt](expected-output.txt). The data are versioned with the exercise. The `--generate` option will regenerate the same artificial dataset using the fixed seed. Do not overwrite any real data. For a cost sensitivity exercise use `python first_experiment.py --cost 0.005`. It should reduce mean net returns by 0.3 percentage points, but not change gross hit rates.

## Inspect the data

Open `synthetic_prices.csv`. Check that `(symbol, date)` is unique, all symbols share the same ordered dates, and highs/lows are consistent. Pick a signal row: calculate the daily return from the preceding close. Find the next open and the fifth-session close, then compute gross and net returns. A script should reproduce your arithmetic. Duplicate a line in a **copy** of the CSV and run with `--data your_copy.csv`: it should fail with a duplicate-key error.

## Interpret the result

1. Compare the development signal group with the non-signal group. How many observations are in each? Is the difference in hit rates large? Is the mean net return positive? These answer different questions.
2. Do the same for the holdout once. A difference of a few cases may not be meaningful. The samples share dates and overlapping labels; treating the count as independent trades would be wrong.
3. Change the cost assumption. Why does gross target hit rate not change? Why does average net return change? What costs or execution effects are missing?
4. If you want to try other thresholds, treat the entire current dataset as exploration once you have repeatedly viewed the holdout. Obtain a genuinely new untouched sample for confirmation. This tiny synthetic sample is for practice, not strategy selection.
5. Write down why this is not a portfolio simulation: no ranking, finite cash ledger, fill model, overlapping position rules, maximum slots or mark-to-market portfolio equity curve.

## Extend the exercise

Obtain legally usable point-in-time market data. Verify security identity, corporate actions, missing sessions and data licensing. Use exchange sessions rather than generated weekdays; do not assume the complete-panel validation in the lab works for delisted and newly listed securities. A real dataset will require instrument-specific history and a dated universe. Predefine comparisons and use dependence-aware evaluation, realistic execution and independent validation. Add a condition only if it has a plausible rationale; assess incremental value against a simpler comparator.

## Other practice files

- [strategy-worksheet.md](strategy-worksheet.md): specify a hypothesis and rejection conditions before coding.
- [decision-journal.csv](decision-journal.csv): preserve point-in-time reasons separately from later outcomes.

This is educational material. It does not place orders, connect to a broker or provide investment recommendations.
