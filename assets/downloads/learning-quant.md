# Learning Quant at the age of 50

A practical guide to thinking, researching and trading

A living resource by [Prakash Jothiramalingam](https://prodllmsignals.substack.com/about)


### Why this document?

When I started learning Quant trading in April 2026, at the age of 50, I struggled to find a learning resource that helped me connect the dots.

There are hundreds of books on trading, mathematics, statistics, machine learning, technical analysis and financial markets. There is no shortage of videos, articles or courses either. But I found it difficult to understand how all these things fit together. What should I learn first? Why do I need to learn it? How do I use what I have learned to make a trading decision?

At some point, I asked myself a simple question. If my son wanted to learn Quant trading, how would I teach him? Where would I ask him to start? How would I help him understand the relationship between markets, trading strategies, research, technology, risk and the decisions he would eventually have to make?

That is the idea behind this document. I wanted to create the kind of learning resource I would have liked to find when I started. Something that brings these subjects together, explains them in simple English and helps someone learn through examples, experiments and practice.

I am still learning myself. Some of the subjects covered here are things I have spent considerable time on. Others are areas I am only beginning to understand. I will try to be clear about the difference.

This is a living document. As I read more, conduct more experiments, make mistakes and understand things better, I will continue to add to it and revisit what I have written. Some of what I believe today may change. That is part of learning.

### A special thanks to Rishi K. Narang

One book that deserves a special mention is Rishi K. Narang's [*Inside the Black Box*](https://onlinelibrary.wiley.com/doi/book/10.1002/9781118662717).

The book helped me understand what a Quant actually does and how the different parts of a quantitative trading system fit together. It helped me see that finding an opportunity, deciding how much to invest, managing risk and executing a trade are different problems. That understanding has influenced the way I think about Quant trading and the way this document is organised.

If you are starting your own journey, this is a book I would recommend reading. My special thanks to Rishi for making a complex subject accessible to someone entering this field.

### Where I started

**A stock rises 5% today. Will it rise tomorrow?**

When I started exploring quantitative trading, I thought my background in technology and access to powerful Large Language Models (LLMs) would give me a significant advantage in answering questions like this. Get the data. Find the patterns. Build a system. Start trading. How difficult could it be?

Several months later, I still think technology and AI give me an advantage. But I have a much better appreciation of what I don't know. I was learning how to build software, how to understand financial markets, how to conduct research, how to manage risk and how to make decisions when real money is involved. These are different disciplines.

You don't need to know Python or calculus to read the first few chapters. This resource is for anyone curious about Quant, whether coming from technology, mathematics, finance or trading. You will need to learn some mathematics and programming as the questions become more interesting.

My own work has focused on short-term momentum and continuation in Indian equities. That is used here as one running example, not as the definition of Quant. We will also look at mean reversion, relative value, portfolio construction, derivatives, order flow and other areas I have not explored in the same depth.

**How to read this:** Start with the map of the field, pick a question that interests you, and work through the examples. The exercises are part of the resource. Reading a description of a backtest is not the same as doing one. The notes from my experience are personal observations, not evidence of a profitable strategy. All numerical scenarios and charts in this resource are illustrative unless explicitly identified as published research. No trading recommendations, promised returns or universal entry rules are provided.

## 1. What is Quant? The world beyond stock picking

Quant is short for quantitative. In finance, it generally describes the use of mathematics, statistics, data and computational methods to understand financial problems and make decisions. Quantitative finance is the larger field; quantitative trading and systematic investing are parts of it. There is no single job, model, instrument or timeframe called Quant.

Imagine a share closes at ₹100 yesterday and ₹105 today. One trader thinks that strong demand will continue. Another thinks the price has risen too far and will correct. Both have reasonable explanations. A quantitative researcher turns these into questions that can be investigated: how often have comparable moves continued, over what horizon, under which conditions and after what costs? The answer might support one hypothesis, neither, or each in a different market environment.

The difference is not that a Quant has no intuition. Intuition is useful for generating ideas. Quantitative work tries to make the assumptions explicit and evaluate the ideas using evidence. Not every quantitative process is fully automated; not every automated process is quantitative research. A broker script that buys whenever a moving average crosses another is an algorithm, but it may never have been tested.

### How is Quant different from traditional investing?

Imagine two investors considering the same company. Both believe it has a good business, growing earnings and a reasonable valuation. One reads annual reports, speaks to management where possible, studies competitors and decides how much to invest based on judgement. The other defines measurable versions of profitability, valuation and growth, ranks a universe of companies, tests those rankings over time, and constructs a portfolio under explicit risk constraints. Both are investing. They may even reach the same decision.

| Dimension | Judgement-led investing | Systematic quantitative investing |
| --- | --- | --- |
| Starting point | A business thesis, market view or valuation | A hypothesis expressed in measurable terms |
| Evidence | Financial reports, industry research, prices and qualitative information | Any of these, where reliably available and represented as data |
| Decision | Judgement informed by evidence | An explicit rule, model or repeatable decision process |
| Evaluation | Thesis review, portfolio returns, risk and benchmark comparisons | The same, plus formal tests of the signal, model and decision process |
| Strength | Can use context and information difficult to quantify | Can compare many opportunities consistently and audit decisions |
| Limitation | Judgement can be inconsistent or hard to reproduce | Models can omit important context or fit the past too closely |

These are examples, not two mutually exclusive professions. Fundamental investors routinely use statistics and valuation models; passive index investing uses systematic rules; some discretionary investors formally test their ideas. Quantitative investors can use accounting data, and need not trade frequently. An investor who rebalances a factor portfolio once a year may be doing Quant. Someone who buys and sells daily based on intuition may not be doing Quant research.

One useful difference is the ability to examine the decision process itself. If I say I buy good businesses at attractive prices, what is a good business? What is attractive? How do I compare two opportunities? Which evidence was available at the time? Making the decision explicit allows us to investigate it, though not every valuable judgement can be captured in a number.

**Try it:** Choose a familiar investment idea such as buying profitable companies at reasonable valuations. Define one measurable version of profitability and valuation, and a rebalancing rule. Then identify what the numerical representation misses. You have started converting an investment thesis into a researchable hypothesis, not established that it works.

### What problems do Quants work on?

| Area | A question it tries to solve | Example output |
| --- | --- | --- |
| Research / alpha | Is there a repeatable investment opportunity? | Tested signal or forecast |
| Systematic investing | How should we choose and weight investments? | Portfolio of securities |
| Trading | How do we act on opportunities under uncertainty? | Orders and risk decisions |
| Market making | Can we provide liquidity while managing inventory and adverse selection? | Bid and ask quotes |
| Execution research | Can we trade a large order without unnecessary market impact? | Order scheduling algorithm |
| Derivatives pricing | What is a reasonable price for a contingent payoff? | Pricing and hedging model |
| Risk management | What losses or exposures could occur? | Risk report, limits, stress scenarios |
| Quant development | How can the models and decisions operate correctly at scale? | Data and execution infrastructure |

Consider two different jobs. A researcher predicts which securities may outperform over the next month. An execution researcher tries to buy the securities cheaply without revealing too much information to the market. The latter need not predict the next month's price at all. Both are doing quantitative work.

### Quant researcher, developer, trader and risk manager

![Four responsibilities with a feedback loop](../images/quant-responsibilities.svg)

Figure 1.Four responsibilities with a feedback loop

The roles overlap. A researcher may write production code or help manage live positions; a trader may design signals; risk management can be a separate function or shared responsibility. The boundaries vary by firm and strategy. The useful distinction is between responsibilities, not job titles or personalities.

A researcher asks whether a signal is real and persistent. A developer asks whether the data, calculations and systems are correct and reproducible. A trader asks whether a particular opportunity is worth taking at an available price. A risk manager asks what happens when the forecast, model or execution is wrong. Each can be excellent at their own work and still need the others.

As an independent learner, I end up wearing several of these hats. My technology experience helped with the developer's problems. It didn't automatically make me a good researcher, trader or risk manager.

### Quantitative trading, algorithmic trading and automation

These terms overlap, but they do not mean exactly the same thing. Quantitative research uses measurable evidence to investigate an investment or trading idea. Quantitative trading uses quantitative methods to inform actual trading decisions. Algorithmic trading uses explicit instructions implemented in software to generate, route or execute orders. High-frequency trading is a specialised style involving high trading frequency and demanding requirements for execution, market data and latency; it is not a synonym for quantitative trading.

| Situation | What is happening? |
| --- | --- |
| A researcher evaluates a factor model, ranks stocks and manually places the resulting orders | Quantitative investing, with manual execution |
| A script automatically trades a moving-average crossover chosen without historical evaluation | Algorithmic trading; its automation does not establish a statistical advantage |
| An algorithm divides a large institutional order into smaller orders to reduce market impact | Algorithmic execution; predicting the next day's return may not be its goal |

A strategy may involve both quantitative models and automated execution. But we should not confuse a reliable execution system with a profitable strategy. Automation faithfully applies the instructions we give it; those instructions still need to be justified.

### What does it take to practise quantitative trading?

When I started, I was thinking primarily about research, models and software. In practice, the work involves a much wider set of capabilities. I found the role diagram in [The Trading Bible's introduction to quantitative trading](https://thetradingbible.com/quantitative-trading) useful for seeing the connections between research, modelling, backtesting, implementation, execution, risk and monitoring. The map below expands that view to include learning the domain, designing strategies, data quality, evaluations, explainability and the human side of trading.

![A capability map of quantitative trading: ten interconnected areas, from market knowledge to risk, live trading, monitoring and human judgement. Inspired by The Trading Bible; expanded for this learning resource.](../images/quant-capability-map.svg)

Figure 2.A capability map of quantitative trading: ten interconnected areas, from market knowledge to risk, live trading, monitoring and human judgement. Inspired by The Trading Bible; expanded for this learning resource.

| Capability | What we need to understand or do | Where to explore it |
| --- | --- | --- |
| Domain knowledge | Instruments, market mechanics, price formation and the behaviour of participants | [Chapters 2–4](#2-the-foundations-what-do-you-actually-need-to-learn) |
| Strategy design | Develop ideas, combine evidence and define decisions | [Chapter 5](#5-the-art-of-creating-trading-strategies) |
| Research | Turn observations into hypotheses, compare outcomes and challenge explanations | [Chapter 6](#6-the-science-of-research-from-an-idea-to-evidence) |
| Modelling | Use mathematical, statistical or machine learning methods to answer well-defined questions | [Chapter 10](#8-ai-machine-learning-and-llms) |
| Engineering | Collect and validate data, implement calculations, use libraries and maintain systems | [Chapter 8](#7-technology-and-tools-build-what-the-question-needs) |
| Testing and evaluations | Verify software, data, hypotheses, model outputs and realistic execution assumptions | [Chapter 6](#6-the-science-of-research-from-an-idea-to-evidence) |
| Risk and portfolio | Decide how much to risk, understand exposure and protect capital | [Chapter 11](#9-thinking-about-risk-what-happens-when-we-are-wrong) |
| Trading and execution | Select opportunities, place orders, monitor positions and manage exits | [Chapter 12](#10-from-research-to-trading-building-a-repeatable-process) |
| Observability and explainability | Reconstruct decisions, detect failures and investigate changes in performance | [Chapter 8](#7-technology-and-tools-build-what-the-question-needs) and [Chapter 12](#10-from-research-to-trading-building-a-repeatable-process) |
| Human skills | Develop patience, judgement, self-awareness and discipline through practice | [Chapter 13](#11-the-human-side-small-wins-patience-and-practice) |

These are responsibilities, not ten jobs a person must master before beginning. A firm may divide the work among specialists; an independent trader may use existing platforms and external expertise for some of it. The required depth depends on what you are trying to trade. Use this map to identify your gaps, not to create a checklist of credentials.

### Markets and instruments

| Instrument | What you own or contract for | Distinct questions and risks |
| --- | --- | --- |
| Equities | Ownership in a company | Earnings, corporate actions, liquidity, business and market risk |
| Bonds | A debt claim with agreed payments | Yield, duration, credit and default risk |
| Futures | Agreement to exchange value at a future date under contract terms | Margin, expiry, rolling contracts, basis and leverage |
| Options | A right, not an obligation, to buy or sell under specified terms | Nonlinear payoff, volatility, time decay, margin for writers |
| Foreign exchange | Exposure to one currency versus another | Rate differentials, macro events, funding and liquidity |
| Commodities | Physical exposure or a financial contract linked to goods | Storage, supply, demand, seasonality, futures curve |
| Crypto assets | Exposure to a digital asset or related contract | Venue fragmentation, continuous trading, custody and funding risk |

The same hypothesis can behave differently across these markets. A futures contract expires; an ordinary share does not. Data from one crypto venue may not describe activity on another. An equity backtest is not a valid test of an options strategy just because the underlying stock is the same.

**Try it:** Choose a role and an instrument from these tables. Write down one decision that person needs to make and one thing that could go wrong. Compare it with a different role and instrument. Notice how the required skills change.

## 2. The foundations: what do you actually need to learn?

The temptation is to search for a list of everything a Quant should know: probability, stochastic calculus, linear algebra, Python, machine learning and so on. That isn't a useful starting point unless we understand what problems these subjects help us solve.

| Subject | Why it matters | A small example |
| --- | --- | --- |
| Arithmetic and compounding | Measure returns and the effect of losses | ₹100 rising 10% then falling 10% becomes ₹99 |
| Probability | Reason about uncertain outcomes | What fraction of similar setups reached a target? |
| Statistics | Distinguish evidence from random variation | Is 8 successes out of 12 convincing? |
| Linear algebra | Express relationships among assets and features | A covariance matrix describes how asset returns move together |
| Calculus | Understand change and sensitivity | Delta of an option measures price sensitivity to its underlying |
| Time-series analysis | Study observations in chronological order | Do returns, volatility or spreads depend on recent history? |
| Optimisation | Find a decision subject to limits | Allocate a portfolio with exposure and turnover constraints |
| Game theory | Reason about strategic interaction | How might others react to a large visible order? |
| Programming | Make an idea precise, repeatable and testable | Recompute the same return from the same inputs |
| Finance and accounting | Understand what the numbers represent | Compare company valuations and cash flows |

### Returns, compounding and the benchmark

A simple return is `(new price / old price) - 1`. A move from ₹100 to ₹105 is +5%. A move back to ₹100 is about -4.76%, not -5%. The two compound to zero. A fall of 20% requires a gain of 25% to recover.

For a portfolio, the return depends on position weights, cash, costs and any money entering or leaving it. A price return is not always a total return: dividends, splits and other distributions need appropriate treatment. Log returns add across time, while simple returns compound. Neither removes uncertainty.

If a strategy makes 12% while a comparable benchmark makes 15%, the positive return alone is not enough to establish an advantage. Nor does this simple difference by itself estimate alpha. **Beta** measures sensitivity to market movements (in a simple regression, the slope of strategy excess returns on market excess returns). **Alpha** is the part of return not explained by the chosen exposure model, usually the intercept. The answer depends on the benchmark, factors and estimation period. A long-only momentum strategy might benefit simply because it is exposed to a rising market. More sophisticated factor models examine other exposures too. Explore actual factor data in the [Kenneth French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html).

### Probability is more than win rate

Suppose two independent events each have a 60% chance of succeeding. The probability of both succeeding is 36%, not 60% or 120%. But trades in the same sector or on the same day are often not independent. That assumption can be especially dangerous when estimating the chance of several losses together.

Conditional probability asks a more useful research question: among stocks satisfying condition A, what fraction also have outcome B? A condition can appear helpful because it selects a particular market regime, not because it contains new information. We need comparable groups and a clear time boundary. Correlation is not proof of causation.

### How much mathematics do you need?

You can start studying daily equity returns with arithmetic, basic statistics and Python. A researcher building a portfolio optimiser needs more linear algebra and optimisation. A derivatives specialist may need calculus, stochastic processes and numerical methods. A high-frequency researcher may need deeper market microstructure, statistics and systems knowledge. Learn the mathematics when it helps answer a real question. Don't treat this as a prerequisite checklist you need to finish before learning about markets.

**Try it:** Calculate a 10% gain followed by a 10% loss, a 50% loss followed by a 50% gain, and the recovery required from a 30% fall. Then calculate the effect of those paths on a two-stock portfolio with half the money in each. Answer: the first two finish at 99% and 75% of starting value; a 30% loss requires about 42.86% recovery. Portfolio results depend on the other stock and rebalancing.

## 3. How markets actually work

Before asking what a price will do tomorrow, it helps to understand how today's price came into existence. Markets bring together participants with different objectives. A pension fund, a market maker, a hedger, a short-term trader and a company buying back shares may all transact in the same instrument for very different reasons.

### Orders, trades and price discovery

A **bid** is a quoted buying price and an **ask** is a quoted selling price. The highest displayed bid and lowest displayed ask define the top-of-book spread. A marketable buy order interacts with available offers; a marketable sell interacts with available bids. A resting limit order may wait without executing. Market orders prioritise execution rather than guaranteeing a price. A limit order controls the worst acceptable price but does not guarantee a fill. A stop order is conditional; even a stop-market order can fill well beyond its trigger in a gap. A stop-limit order may not fill at all. Exact order behaviour depends on venue and broker.

![Illustrative order book, trade and spread](../images/order-book.svg)

Figure 3.Illustrative order book, trade and spread

Suppose the best bid is ₹99.90 for 300 shares, the best ask is ₹100.10 for 100 shares, and the next ask is ₹100.20 for 400. A marketable buy for 250 shares, assuming quotes remain available and no other orders intervene, buys 100 at ₹100.10 and 150 at ₹100.20. The average price is ₹100.16. It is not enough to say, “The stock was available at ₹100.10.” The spread, available quantity, order size, competing orders and changes in liquidity matter.

**Liquidity** means the ability to transact a quantity promptly without a large adverse price effect. Daily trading volume is useful, but it cannot tell us exactly what can be bought at a particular instant. Displayed depth can change rapidly; hidden liquidity may exist, and quotes can be cancelled. The order book is not a promise.

### Reading the data a market produces

| Data | What is observed | What cannot be inferred automatically |
| --- | --- | --- |
| OHLCV bar | Open, high, low, close, executed volume for an interval | Order of all trades inside the bar; who initiated them |
| Trades / tick data | Time, price and executed quantity of individual trades | Aggressor side unless provided or estimated with suitable context |
| Quote updates | Best bid/ask or deeper displayed prices and quantities | All hidden liquidity and exact future fills |
| Full order messages | Events such as order additions, modifications, cancellations and executions, as supplied | Participant identities or intent unless explicitly provided; other venues |
| Corporate and economic data | Filings, announcements, macro releases | Information before its publication; later revisions as initially known |

A daily candle is a summary, not a recording of the whole day. A green candle means the close exceeds the open; it does not mean more shares were bought than sold. Each executed trade has a buyer and seller. What matters for order-flow analysis is often which side was aggressive and how prices reacted.

### Order flow from first principles

Order flow is a family of methods for studying the orders and trades underlying price movements. It is not one indicator. It is worth learning the mechanics before learning the patterns.

Imagine that we have five trades with known aggressor sides. Positive signed quantity means buyer-initiated, negative means seller-initiated.

| Trade | Price (₹) | Quantity | Aggressor | Delta | Cumulative delta |
| --- | --- | --- | --- | --- | --- |
| 1 | 100.00 | 80 | Buy | +80 | +80 |
| 2 | 100.00 | 120 | Buy | +120 | +200 |
| 3 | 99.90 | 50 | Sell | -50 | +150 |
| 4 | 100.00 | 150 | Buy | +150 | +300 |
| 5 | 99.90 | 100 | Sell | -100 | +200 |

The total volume is 500 shares. Aggressive buy volume is 350, aggressive sell volume is 150, and **delta** is +200. **Cumulative volume delta (CVD)** adds each interval's delta from a chosen starting point. Reset it at the session open or another explicitly defined anchor; different reset rules produce different numbers.

A **footprint chart** groups trades by price within a candle or chosen interval. In this example ₹100.00 has 350 buyer-initiated and zero seller-initiated shares; ₹99.90 has zero buyer-initiated and 150 seller-initiated shares. Footprint displays often place bid-side selling on the left and ask-side buying on the right, but platform conventions vary. An imbalance can be calculated at the same price or diagonally; define the convention and guard against zero or tiny denominators.

![Worked footprint and cumulative delta example](../images/footprint-delta.svg)

Figure 4.Worked footprint and cumulative delta example

What is interesting here? There was substantial aggressive buying, but the final price is ₹99.90, below the first trade. One possible interpretation is passive sell liquidity absorbing buyers. It is not proof. Quotes, replenishment, the intervening price path, and other trades could change the explanation. Absorption is a hypothesis about aggressive activity encountering opposing liquidity, not a synonym for a large volume bar. Exhaustion is a different hypothesis: buying or selling loses persistence or impact. Both need evidence and context.

Suppose a trader sees rising CVD but flat price near a resistance level. It may suggest that buyers are struggling to move the price; it may also reflect a large seller whose supply will eventually be exhausted. We need to observe what happens next without treating future movement as information available now.

**Important data boundary:** True aggressor-side volume cannot be reliably reconstructed from OHLCV alone. With individual trades and quotes, classification algorithms may estimate the initiating side, and the estimates can be wrong. If the feed includes aggressor flags, confirm their meaning. NSE lists several [real-time market data levels, including tick-by-tick data](https://www.nse.in/static/market-data/real-time-data-subscription). Check the exact subscribed product, message specification, latency, historical coverage, and licensing rather than assuming a broker's candle feed provides full order flow. For my research in Indian cash equities, actual order-flow analysis remains a learning area, not an established feature of the strategy.

### Time and participation

A daily total, a five-minute bar and an order-book update describe different things. Volume at 11:00 AM should not be compared directly with a previous day's full-session total when estimating whether participation is unusual. A matched-clock comparison asks how much normally trades by that time. Turnover is monetary value traded; volume is quantity traded. Trade count and average trade size measure still other aspects. Delivery statistics and free float may provide context, but neither proves that institutions are accumulating a stock.

**Try it:** Recompute the delta and CVD table if trade 4 is seller-initiated instead. Delta becomes -100. Now ask whether that changes the interpretation of price behaviour, and what information you would still need. Also calculate the fill price if the marketable buy in the order-book example is reduced to 50 shares (₹100.10 under the stated assumptions).

## 4. From individual indicators to understanding market behaviour

This is the bridge between knowing the terminology and learning to trade. It is also the area in which I have changed my thinking the most.

![Music, trading evidence, practice and iteration](../images/music-and-trading.png)

Figure 5.Music, trading evidence, practice and iteration

Think about music. Sa, Re, Ga, Ma, Pa, Dha, Ni. Seven basic notes, with variations in pitch, rhythm and expression. Generations of musicians have created millions of compositions. Knowing the notes does not make us musicians. Knowing which notes to combine, how long to hold them, in what order, and when to pause requires practice, observation and experience.

Trading feels similar. We have hundreds of indicators, models and libraries. We can implement all of them. The difficult part is understanding which pieces of information belong together, what they tell us at a particular moment, and how to interpret contradictions. One measurement can be meaningful in one situation and unhelpful in another. More measurements do not automatically produce more information. And the analogy has a limit: music can be judged by taste; a trading idea also needs evidence of economic usefulness.

### Five questions to ask about any indicator

1. What precisely is measured, using which data, units and timeframe?
2. What is not measured or cannot be inferred from it?
3. What is the context in which it might be relevant?
4. What other evidence adds information, contradicts it or duplicates it?
5. How could I test whether the measurement adds useful information beyond what I already know?

| Measurement | What it measures | What it does not establish | Evidence to connect |
| --- | --- | --- | --- |
| Simple/EMA moving average | Smoothed historical price; EMA weights recent observations more | Direction of the next trade; support is not guaranteed | Slope, distance from average, price path, broader trend |
| RSI | Relative magnitude of recent gains and losses, bounded 0–100 | That a high reading must reverse or low reading must recover | Trend regime, prior advance, failure to make progress |
| MACD | Difference of fast and slow EMAs, often with a signal EMA | Independent confirmation of several other moving-average indicators | Price structure, momentum changes, signal timing |
| VWAP | Volume-weighted average transaction price within a defined period | Identity, intent or remaining demand of buyers | Price relative to VWAP, slope, persistence, turnover |
| Anchored VWAP | VWAP from a selected historical event or time | A guaranteed support/resistance level | Why the anchor was chosen, recognition time, retests |
| ATR | Smoothed true range; typical price movement magnitude | Direction of movement or a probability of reaching a target | ATR as % of price, target distance, changes in volatility |
| ADX and directional indicators | Trend strength and directional movement components | ADX by itself does not indicate bullish direction | +DI/−DI, price structure, trend age |
| Relative volume | Current volume relative to defined historical comparison | Buying versus selling aggressor or guaranteed continuation | Matched clock, price response, turnover, available float |
| Relative strength | Performance relative to a benchmark or peers | Whether a strong stock will continue to outperform | Sector, market regime, holding period |
| Delivery % / free float | Delivered share ratio / estimated publicly tradable shares under a definition | Identity of participants, or actual supply at a price | Absolute delivered quantity, float accuracy, turnover, price path |

For VWAP the trade-level formula is sum(price × traded quantity) divided by sum(traded quantity) from the anchor. A common OHLCV approximation uses the typical price `(high + low + close)/3` multiplied by bar volume; it is an approximation, not the exact transaction VWAP. True range is the maximum of high−low, |high−previous close| and |low−previous close|; ATR smooths it, often using Wilder's method. For an EMA, the usual smoothing coefficient is 2/(period+1), with a specified initial value. These implementation details matter for reproducibility.

### Same return, different journey

![Three hypothetical price paths with identical start and end prices](../images/three-price-paths.svg)

Figure 6.Three hypothetical price paths with identical start and end prices

Three hypothetical stocks start at ₹100 and end at ₹110. The first advances gradually with shallow corrections. The second rises rapidly to ₹118 before falling back. The third rises, falls below an earlier level, then recovers. Each has the same total return. They need not have the same volatility, recent momentum or amount of selling damage. If we show only the five-day return we lose that information.

This raises several research questions. Did participation grow during the advances or during the declines? Did selling undo most of the earlier progress? Did the recovery hold beyond an earlier resistance level or immediately fail? Was the stock holding above an intraday VWAP at decision time? Was the move large relative to normal volatility? What was happening in its sector?

The point is not that the steady stock is necessarily better. A sharp recovery can continue, a steady rise can reverse, and the same pattern can behave differently in different environments. A description is an observation; the interpretation of underlying demand or supply is an inference; the forecast is a separate hypothesis. Keep them separate.

### A way to read price and volume in sequence

Start before the latest signal. Identify the earlier advance or decline. Note the size and duration of corrections, the trading activity during those corrections, the price levels regained or lost, and whether the recovery persisted. Compare participation during the advance and pullback at a comparable time. Now look at the current state. A high-volume push that travels far and holds near its high differs from a high-volume push that travels little and gives back its gains.

A high-volume bar with a narrow range could reflect opposing liquidity, two-sided trading, a news event or other causes. A wide-range bar on low volume could reflect thin liquidity, not necessarily conviction. OHLCV lets us investigate the effort versus the result of trading activity; it doesn't tell us the identities or precise intentions of participants. Accumulation and distribution are possible interpretations, not facts that can be read directly from the chart.

### Worked example: combining evidence instead of counting signals

Suppose a research screen identifies two stocks at the same point in time. Both have risen from ₹100 to ₹110 over five completed sessions. The table is hypothetical and constructed for this exercise; it does not represent actual trading data.

| Observation (same cutoff) | Stock A | Stock B | What it adds |
| --- | --- | --- | --- |
| Five-session closing return | +10% | +10% | Same headline result |
| Previous session close | ₹108 | ₹115 | Different recent path |
| Current open / high / low / close | 108 / 111 / 107 / 110 | 115 / 118 / 109 / 110 | Range, progress and retention |
| Prior 20-session average daily volume | 500,000 | 500,000 | Common participation baseline |
| Current completed-session volume | 750,000 | 1,000,000 | 1.5× versus 2× usual activity |
| Earlier 14-session ATR | ₹3 | ₹3 | Current move versus typical range |
| Current session VWAP (from trades) | ₹108.90 | ₹113.80 | Relative location within the session |

Stock A has a daily close-to-close return of +1.85%, a close 75% of the way up its range `(110−107)/(111−107)`, and a close 1.01% above VWAP. Stock B has a daily return of −4.35%, a close only 11.1% of the way up its range, and a close 3.34% below VWAP. Their true ranges for this session are ₹4 and ₹9, or approximately 1.33 and 3 times the earlier ATR respectively. B traded more shares but moved down and retained little of its intraday high.

Now connect the evidence. Both have the same earlier momentum; B shows materially more recent selling damage, activity and volatility, and ends below the session VWAP. A retained more of its day's advance. It would be wrong to say that B has stronger demand just because its volume ratio is larger. It would also be wrong to assert that A will outperform tomorrow. B could recover rapidly. We need a historical comparison and feasible entry to test that hypothesis.

A 3% target from ₹110 is ₹3.30, exactly 1.1 times the earlier ATR in both cases. ATR does not tell us the probability of reaching that target. It does help us describe its size relative to a previous measure of typical movement. If the analysis were done before the close, we would replace every completed-session metric with information actually available at the cutoff, not reuse the table.

This is what I mean by composing the music: the return gives context, the daily path tells us how that return was achieved, volume measures participation, VWAP adds price location, and ATR adds the scale of the move. They answer different questions. The sequence and relationships matter more than a count of bullish indicators. Practice is learning to notice those relationships; research is checking whether noticing them leads to better decisions.

### Complementary, redundant and contradictory evidence

If the same closing-price history produces an EMA crossover, positive MACD and a rising moving average, three bullish labels may be three expressions of a similar trend. That is not three independent votes. An increase in turnover, a controlled pullback and a recovery that persists above an earlier level may add different kinds of evidence. But they can still be correlated. Research whether one adds value after accounting for the others.

Consider an apparent contradiction: price makes a fresh high but closes far below it, with unusually high volume. The high suggests an advance occurred; the giveback suggests that advance was not fully retained. Don't force these into one bullish or bearish score. Record both observations, what is unknown and what would resolve the contradiction. The next session's movement cannot be used to justify the earlier decision retrospectively.

### Timeframes and decision time

A five-minute breakout can occur inside a weekly decline. A daily momentum signal can coexist with weakness in the last 30 minutes. Define the role of each timeframe: for example, longer history for context, recent sessions for the setup, and shorter intervals for entry. This is a possible design, not a universal trading rule. Keep each indicator's lookback in its actual units and ensure all bars have completed by the decision cutoff. Do not anchor an AVWAP to a swing low identified only by later bars without delaying recognition to when those bars were available.

> **From my experience:** I had built the ability to calculate indicators for thousands of stocks. I could also get an LLM to describe the indicators. But I was not yet able to connect price and volume behaviour into an understanding of the stock's journey. Reading the books in the learning library and reviewing contrasting historical cases changed the questions I asked. The next step is to establish whether that richer understanding improves decisions, not just explanations.

**Practice:** Take two historical charts without the subsequent five sessions visible. Write a timeline of observations, interpretations, contradictions and missing evidence. Freeze your notes. Reveal the outcomes only afterwards. Repeat with failed setups and quiet stocks, not just successful ones. Over time, compare the quality and consistency of your reading. Do not turn a few good examples into trading rules.

## 5. The art of creating trading strategies

The same musical notes can be used to compose completely different pieces. A limited number of ideas about how markets behave can similarly lead to hundreds of strategies, depending on what we trade, the time horizon, the evidence we use, and how we manage risk and execution. Creativity is personal; a profitable edge is not guaranteed by originality.

![Hand-drawn overview of analytical approaches and strategy ideas](../images/strategy-approaches.png)

Figure 7.Hand-drawn overview of analytical approaches and strategy ideas

![Illustrative holding horizons with a separate distinction for high-frequency trading](../images/holding-horizons.svg)

Figure 8.Illustrative holding horizons with a separate distinction for high-frequency trading

*Reading note for this illustration:* fundamental and technical analysis are sources and ways of analysing evidence; quantitative methods can use both. The categories overlap. The separate horizon illustration is a rough guide: high-frequency trading is an execution and trading style, not a strict holding-period category. The strategy examples are not mutually exclusive, and relative value is broader than strict arbitrage. Illustration adapted from the strategy landscape shared from QuantInsti, with additional examples.

### Start with the underlying idea

| Family | Hypothesis | A concrete investigation | What can go wrong |
| --- | --- | --- | --- |
| Time-series momentum | An asset's own recent direction tends to persist over a given horizon | Compare forward returns after positive vs negative trailing returns | Reversals, trend changes, whipsaws |
| Cross-sectional momentum | Recent relative winners may outperform relative losers | Rank comparable securities by past performance; test future ranked returns | Crowding, crashes, exposures, turnover |
| Trend following | Sustained price trends can be captured by directional rules | Test a moving-average or channel rule across instruments | Long flat markets and frequent small losses |
| Mean reversion | A temporary deviation from a reference level may reverse | Test spread or price deviations from a defensible reference | Reference changes; “cheap” gets cheaper |
| Breakout | Movement beyond a prior range can start a new phase | Define a prior high before the signal; test continuation and failed breaks | False breaks, gaps and poor entry fills |
| Relative value | Related instruments may be mispriced relative to one another | Test a hedged pair's spread and convergence | Relationships break, shorting/funding costs |
| Factor investing | Shared characteristics relate to systematic differences in returns | Construct value, quality, size or momentum portfolios | Uncompensated risk, factor decay, implementation costs |
| Carry | Holding an exposure may earn favourable yield or roll/funding differences | Compare expected carry across futures or currencies | Price moves, adverse roll, funding, leverage |
| Volatility | Market-priced future variability may differ from realised or relative variability | Compare option-implied volatility with a volatility forecast | Tail losses, hedging costs, model errors |
| Market making | Spread capture may compensate for supplying liquidity | Simulate quote fills, inventory and adverse selection | Being filled before unfavourable moves; latency |
| Order-flow strategies | Trade imbalance or liquidity changes may contain short-horizon information | Test known aggressor imbalance and subsequent price response | Classification errors, fast decay, competing traders |
| Event-driven | Events can cause delayed repricing or risk premia | Test post-announcement returns using actual release timestamps | Gaps, anticipation, news uncertainty |
| Systematic macro | Macro conditions and trends influence asset returns | Compare exposures to inflation, rates, growth or cross-asset trends | Data revisions, regime shifts, policy shocks |
| Seasonality | Calendar-related effects may recur | Test a pre-defined month-end effect, accounting for costs | Multiple testing, effect disappearance |

These are families, not a definitive list. Some strategies combine them. Portfolio optimisation and risk parity are allocation methods rather than independent sources of alpha; execution algorithms seek efficient fills; machine learning and regime-switching models may help implement different strategy ideas. News and alternative data are evidence sources, not automatically strategies. Strict arbitrage seeks to lock in a price discrepancy under defined assumptions; statistical arbitrage is a risky relative-value forecast, not a guaranteed profit.

### Four examples beyond momentum

**A mean-reversion idea:** A stock's price is 4% below a recent average. Does it tend to recover within three days? First ask whether the average is a meaningful reference and whether the stock is in a sustained decline. A high RSI or low RSI alone is not a strategy. Compare against equally weak stocks and include losses if the reference moves lower.

**A pairs idea:** Two companies in the same industry have historically moved together. Estimate their relationship using training data only. A spread moves unusually far from its normal range. You hypothesise convergence and design a long/short position with an estimated hedge ratio. Correlation alone does not establish a stable spread; test stationarity or other appropriate stability criteria, funding, short availability, dividends and relationship breakdowns. The strategy can lose on both sides.

**An event idea:** Earnings announcements appear to produce delayed price reactions. Use the actual time of each announcement and only the information published by then. Define how you measure the surprise relative to expectations available at the time. Compare similar events, control for market/sector returns, and simulate the earliest realistically executable entry. After-hours releases cannot be traded at the previous close.

**A volatility idea:** Options imply a certain future variability of the underlying. You hypothesise implied volatility is higher than future realised volatility. A short-volatility position might benefit from that gap, but it is exposed to large moves, nonlinear payoffs, margin requirements and hedging costs. Study payoff and risk first; no simple implied-versus-realised comparison establishes a safe trade.

### A small cross-market exercise

Imagine two shares with a historically estimated relationship `A ≈ 2 × B`. Today A trades at ₹210 and B at ₹100. The illustrative spread is ₹10. If A later falls to ₹204 while B rises to ₹102, the spread becomes zero. A hypothetical short of one A share and long of two B shares would gain ₹6 + ₹4 = ₹10 before all costs, funding and borrowing constraints. If instead A rises to ₹230 while B falls to ₹95, the same position loses ₹20 + ₹10 = ₹30. This is the arithmetic of a relative-value position, not evidence that the spread will converge. Estimate the relationship using earlier data, test stability and check whether both legs can actually be traded.

Or consider a hypothetical call option with strike ₹100 purchased for ₹5 per unit. At expiry, if the underlying is ₹112, the gross payoff is ₹12 and the net payoff after premium is ₹7 before other costs. At ₹96, it expires with zero payoff and loses the ₹5 premium. The payoff is nonlinear, unlike owning the stock. This is why an option strategy requires different modelling and risk analysis even if its underlying trading view is the same. These are educational payoff examples, not recommendations to trade derivatives.

### Time-series versus cross-sectional momentum

Time-series momentum looks at an instrument relative to its own history. Cross-sectional momentum compares its performance with other instruments at a common date. A stock can be up 4% and still rank poorly if peers are up 10%. It can rank first in a falling market even with a negative return. See the distinction in [Moskowitz, Ooi and Pedersen, Time Series Momentum](https://www.aqr.com/insights/research/journal-article/time-series-momentum). Their research is not validation of my short-horizon equity setup.

### Compose a strategy rather than copy one

Choose a market, an underlying hypothesis, information sources, decision time, holding horizon, how to enter, how to exit, how to allocate capital and how to handle risk. A possible idea is to investigate whether an earlier price surge followed by a low-participation correction and a persistent recovery has different forward returns from a simple price-surge baseline. Another person might use a cross-sectional ranking, a completely different horizon or a different set of measurements.

Changing parameters alone does not create a genuinely different hypothesis. If you try 100 moving-average lengths to find the best historical number, you have performed a parameter search, not discovered 100 independent edges. Keep the ideas intelligible and log every test. The freedom to create requires a discipline to reject.

Interactive exercise: available on the website.

### Worked example: when fundamental information meets price and volume

Let us explore a different idea from short-term price momentum alone. Imagine a company announces quarterly earnings that are higher than analysts had expected. Its price rises and trading volume increases. Is the subsequent movement different when participation is unusually high?

A fundamental analyst might investigate what changed in the business. A technical trader might examine the price and volume response. A Quant can connect both into a measurable research question. None of the approaches needs to exclude the others.

**Hypothesis:** Among companies with a positive earnings surprise, those with unusually high relative trading volume during the first completed reaction session may have different subsequent returns from companies without that volume condition.

Define the terms before looking at the results:

* An earnings surprise is actual reported earnings minus the last available consensus estimate before the announcement. Use comparable earnings definitions and record the publication times. If no reliable estimate exists, do not silently substitute zero or use a revised estimate.
* Define the first completed reaction session as the first full regular session whose opening occurs after the results become public. A release during the session therefore belongs to the next full session in this specific study. This deliberately trades off speed for a consistent timing definition.
* Compare that session's volume with the median of the 20 completed sessions preceding the release. A relative-volume threshold of 2 is an illustrative research choice, not a trading rule. Adjust consistently for corporate actions or exclude unresolved cases.
* Measure the return from the next session's opening price to the close of the fifth session after the reaction session. This avoids assuming that we bought at a close which was itself needed to compute the signal. Opening fills still require realistic assumptions in a portfolio simulation.

Here is an invented set of observations for learning, not market results. Every row is a separate eligible earnings event, and every event has a positive surprise. A target hit means a terminal return of at least 3%.

| Relative volume group | Events | Terminal return ≥3% | Hit rate |
| --- | --- | --- | --- |
| At least 2× | 120 | 48 | 40% |
| Below 2× | 180 | 54 | 30% |

The raw difference is 10 percentage points. That is an observation, not evidence that volume caused the difference. The size of the earnings surprise, company size, sector, liquidity and the market environment may matter. Several companies may report on the same day, so observations may be dependent. Compare like with like, include negative returns and costs, and test on a later period without changing the threshold to fit the result.

There are several possible explanations. Perhaps new information takes time to be absorbed. Perhaps the unusually high volume reflects an immediate repricing and there is little left afterwards. Perhaps the apparent relationship disappears once we account for the size of the surprise. These are competing hypotheses, not conclusions.

**Try it:** Write down what evidence would make you reject the idea. For example, what if the high-volume group has a higher hit rate but significantly worse losses? What if a simpler earnings-surprise ranking works just as well? What if the relationship disappears on an unseen period? Use the research procedure in [Chapter 6](#6-the-science-of-research-from-an-idea-to-evidence) before considering an actual trading strategy. The data needed for a real experiment are point-in-time earnings expectations, releases, prices, volumes and a historical eligible universe; the synthetic price-only lab does not contain them.

The useful part of this example is not the number 40%. It is learning to combine evidence from different disciplines into a question we can test.

### A signal is not a strategy

A signal says something about an opportunity. A full strategy defines a tradable universe, data availability, exact decision and execution times, selection or ranking, entry conditions and order type, position size, portfolio constraints, exits, costs, risk limits, handling of missing data and monitoring. It must say what to do when there is no opportunity. An otherwise attractive signal can be unprofitable because of transaction costs or impractical fills.

**Try it:** Write a one-page strategy specification for one idea other than momentum. State a mechanism you think could explain it, an alternative explanation and an observation that would make you reject the idea. No money is needed for this exercise.

## 6. The science of research: from an idea to evidence

A Quant can find thousands of patterns. The problem is knowing which are worth acting on. Research is the process of turning a question into measurable evidence and trying to prove ourselves wrong before the market does it for us.

### Why backtest when past performance does not guarantee future performance?

This used to sound like a contradiction to me. If markets change, why spend so much time testing the past? The answer is that a backtest is not a promise about the future. It is a controlled attempt to find out what a particular decision process would have done under historical conditions, given the information and trading constraints at the time.

Suppose a trader believes a stock rising 5% on unusually high volume is likely to rise further. Without a test, we have an idea. A backtest may tell us that the idea occurred only rarely, that it performed poorly after costs, that losses were much larger than expected, or that most of the apparent gains came from one exceptional market period. Even if it makes money in the simulation, that is only a reason to investigate further.

| Question | What historical testing can tell us | What it cannot tell us |
| --- | --- | --- |
| Does the idea work at all? | Its simulated historical outcomes relative to a comparator | Whether the relationship will persist |
| What if I am wrong? | Observed losses, drawdowns and failure patterns | The maximum possible future loss |
| Does timing matter? | Sensitivity to alternative feasible entry and exit assumptions | The price of the next actual fill |
| Is the idea robust? | Performance in different historical periods and under reasonable changes | Behaviour in conditions never observed |
| Can it be traded? | Simulated turnover, cash constraints and costs | Actual liquidity, slippage and operational reliability in the future |

Think of a backtest as a way of eliminating bad ideas and learning about the remaining ones. A negative test is not conclusive proof that a broad idea can never work; it challenges the specific implementation and assumptions we tested. A positive test doesn't prove causation or profitability. If a strategy fails on unseen data or under realistic costs, that is a reason to pause, not to keep changing the rules until it looks good.

A useful sequence is historical exploration, independent validation, forward observation, paper trading where suitable, and only then consideration of carefully controlled live trading. Each step asks a different question. There is no compulsory trade count or number of profitable months that guarantees readiness. A longer history can provide useful variety but may mix incompatible market structures and rules. Relevance and data quality matter as well as length.

The alternative to backtesting is not certainty about the future. It is making a decision with less evidence. This is why I value backtesting even though I know its limitations.

### Define the question before testing it

Let us return to the stock that rose 5%. A useful first experiment might be: among liquid stocks that have risen more than 5% at the close, how frequently is the closing price five sessions later at least 3% above the next session's opening price? Is that frequency higher than a comparable set of stocks that did not satisfy the condition?

Notice the details. A signal computed from today's final close should not be assumed to execute at that same close without a feasible, explicitly modelled order mechanism. If the final close is used, a next-session entry is a cleaner starting assumption. The outcome is a **terminal return**, not whether the price happened to touch the target at any point. A first-touch target is a different question and requires a fill model. A stop that is hit before the target changes the trade result. Define the universe, dates, entry, outcome, holding period, and costs before seeing the results. A different definition can legitimately produce a different answer.

### Start with a baseline and count the cases

The following counts are invented to illustrate research, not results from the stock market. Each additional condition is applied to the preceding group.

| Condition | Observations | Target reached at the chosen horizon | Rate |
| --- | --- | --- | --- |
| Comparable universe | 10,000 | 2,500 | 25% |
| Daily gain greater than 5% | 1,000 | 400 | 40% |
| Also high relative volume | 400 | 192 | 48% |
| Also strong closing location | 220 | 121 | 55% |
| Also another condition | 12 | 8 | 66.7% |

The first comparison gives a raw difference of 15 percentage points (40% minus 25%), or a relative lift of 1.6 times. It is not automatically a causal effect, and the baseline includes the signal cohort. A more useful test compares matched eligible stock-sessions, with and without the condition, accounting for dates, liquidity, sectors and other relevant exposures. That design has its own assumptions.

Eight successes in twelve cases looks impressive but gives considerable uncertainty. For independent Bernoulli observations, a 95% Wilson interval for 8/12 is approximately 39% to 86%; for 121/220, it is approximately 48% to 61%. Financial observations often share dates, instruments or overlapping outcome windows, violating independence. These intervals illustrate sampling uncertainty, not valid confidence intervals for real stock panels without a dependence-aware method. Block bootstrap or clustered inference may be appropriate; choose the method to fit the research design.

Interactive exercise: available on the website.

### Multiple testing and overfitting

With ten binary conditions there are 1,024 possible subsets, including the empty set. With twenty there are 1,048,576. The fact that a computer can evaluate them all doesn't mean the best result is meaningful. If a thousand people independently toss a fair coin ten times, the chance that at least one gets ten heads is about 62%. No special coin-tossing method is required.

Searching through indicators, periods, targets and thresholds creates the same problem. If we keep checking a test period and change the strategy to improve it, it is no longer a genuinely unseen test. Log all attempts, including failures. Establish a validation protocol before evaluating the strategy. Read [The Probability of Backtest Overfitting](https://scholarworks.wmich.edu/math_pubs/42/) for a more formal treatment. Avoid optimising a headline win rate without considering other measures, stability and implementation constraints.

### Data is part of the research, not a preliminary chore

| Problem | What can go wrong | How to investigate |
| --- | --- | --- |
| Survivorship bias | Today's list excludes historical delistings | Use dated universe membership and security identifiers |
| Corporate actions | A split looks like a sudden 50% price fall | Verify adjustment factors, dates and price/volume treatment |
| Look-ahead | Final daily close is used at 3:25 PM | Track observation, event and availability timestamps |
| Missing or duplicate records | An absent bar is filled as zero or counted twice | Enforce key uniqueness; distinguish missing from zero |
| Inconsistent instruments | A fund or another exchange series is treated as a stock | Use point-in-time security master and segment/series identity |
| Revisions | Later restated results appear available earlier | Preserve publication versions or acknowledge unavailability |
| Incomplete bars | A partial five-minute candle is compared with completed ones | Use exact cutoff and matched intervals |
| Optimistic execution | Every limit order is assumed filled at its quoted price | Model eligibility, queues, gaps, liquidity and unfilled orders |

For Indian equities, NSE's [daily reports](https://www.nseindia.in/all-reports) and [historical archives](https://www.nseindia.in/static/resources/historical-reports-capital-market-daily-monthly-archives) are useful starting points. A Bhavcopy is an end-of-session summary, not evidence of what was available just before the close. Verify field definitions and applicable exchange or vendor terms before collecting, sharing or using data. Don't assume a current list of instruments reconstructs history.

> **From my experience:** There have been occasions when an apparently promising experiment turned out to be a mismatch in how a metric was calculated, how a security was identified or what information was available at the decision time. This isn't wasted work. A result that cannot survive data verification should not be used to make a decision.

### How to separate exploration from confirmation

![Chronological validation with an information boundary](../images/chronological-validation.svg)

Figure 9.Chronological validation with an information boundary

1. Use an initial historical period to explore and develop ideas.
2. Evaluate alternatives on a later validation period while tuning.
3. Freeze the features, rules, parameters, execution assumptions and evaluation measures.
4. Test on a later untouched period; never use it repeatedly as a tuning set.
5. Use walk-forward evaluation to see how a process would have retrained or recalibrated over time. Keep a final confirmation set separate where feasible.
6. Check whether the model is stable across periods and relevant regimes, and compare simple benchmarks. Then consider shadow trading and controlled live testing, only with a risk plan.

Randomly splitting individual rows in a stock panel can put observations from the same date or overlapping future outcome windows into training and test sets. Split by time, with appropriate gaps or purging of overlapping labels. Scalers, feature selection and imputation must be fit only on available training data. A generic [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html) can help with ordered data, but a multi-stock panel and overlapping labels need additional care. No validation method guarantees future profitability.

### Backtesting versus an event study

An event study may ask how many stocks reached a threshold after an observation. A portfolio backtest must model which of those opportunities could actually be selected and traded with finite capital. If 30 stocks qualify and we can hold three, the portfolio cannot earn the average result of all 30 by assumption. It needs ranking, allocation, holding rules, order handling and a cash ledger. Overlapping trades, unavailable capital and corporate actions have to be handled.

A bar can hit both a target and a stop. If you only have daily OHLCV, you may not know which came first. Use finer data if available, report ambiguous cases, or give conservative and optimistic bounds rather than silently assuming the profitable outcome. A model that reaches a target intraday does not automatically capture that target in an actual trade.

### Practical lab: your first controlled research experiment

Use the [downloadable synthetic stock panel](synthetic_prices.csv), [Python script](first_experiment.py) and [step-by-step workbook](README.md). No account, live market data or external library is required. The data is artificial so that you can focus on the method, not on whether a particular stock should be bought.

The exercise uses a predeclared 2.5% daily-gain threshold for this synthetic dataset, rather than the 5% conceptual example above. It calculates daily returns from completed closes, uses next-session open for a hypothetical entry, exits at the close of the fifth session including entry day, subtracts stated costs and compares a predeclared momentum group with other eligible rows. The latest training labels are removed if they reach into the test period. It reports counts, mean net return and gross target hit rate by period. The included output is deliberately not a success story: the default signal has a 28.21% gross hit rate versus 33.84% for non-signals in the synthetic holdout. That is a demonstration of how to interpret a negative result, not evidence about real stocks. It intentionally is not a portfolio simulator. You can modify the threshold in the development period, but the final period should not be repeatedly mined for a favourable result.

**Try it:** Before running the script, predict which group will have the higher hit rate. Record your expectation. Run it, inspect the denominators, and explain whether the result supports the hypothesis. Then change the cost assumption without changing the data. Notice which metrics change. Finally, propose how to convert the event study into a portfolio simulation. A good answer need not include a profitable result.

Research results are only as useful as the tests behind them. The [Testing and evaluations](#testing-and-evaluations-why-this-is-not-just-conventional-software-testing) chapter explores how to test the data, code, strategy, AI and execution separately.

## Testing and evaluations: how do we know it works?

Coming from software engineering, I was familiar with unit tests, integration tests, regression tests and performance tests. All of these remain necessary in Quant. But there is another problem. A program can pass every software test and still lose money. The software might be doing exactly what we asked it to do; our idea of the market might simply be wrong.

### What does it mean for a Quant system to work?

There are two different questions here. Did we calculate and execute the strategy correctly? And does the strategy itself have useful evidence? We can settle the first with known inputs and expected outputs. The second requires research, comparison and an honest account of uncertainty. A backtest is not a substitute for a unit test, and a unit test is not a substitute for a backtest.

We need to distinguish at least five kinds of testing.

| Layer | What we are testing | Example of a useful check |
| --- | --- | --- |
| Data | Whether the information is correct and available at the right time | A final close cannot appear in a 3:25 decision; a split must not look like a price crash |
| Code and calculations | Whether the implementation matches its specification | Compare a five-day return and VWAP with independently calculated fixtures |
| Strategy and model | Whether the decision process has useful historical evidence | Compare against a benchmark on later untouched data, including costs and losses |
| AI interpretation | Whether a model reads evidence correctly and adds value | Give the model frozen evidence, hide outcomes, measure unsupported claims and decision agreement |
| Live system and execution | Whether decisions translate safely into actual orders and positions | Simulate stale data, partial fills, rejected orders and broker timeouts; reconcile with the broker |

This is not to suggest that ordinary software engineering is simple or that conventional software never requires statistical evaluation. Many products also have uncertain outcomes. The difference here is that a correct implementation meets a known specification, while a good trading strategy must survive a changing, uncertain environment that we do not control.

### Why permutations and combinations make this difficult

Imagine experimenting with a momentum strategy. You have five lookback periods, four volume thresholds, three entry windows, four profit targets and three exit policies. That gives 720 configurations before varying any other conditions. Some combinations may be invalid, and many are correlated. Testing the configurations is often the easy part. Understanding what has been tested, why it was tested, and whether the results are meaningful is harder.

Now add six possible risk or market conditions that can independently be enabled or disabled. There are up to 64 subsets, which would create 46,080 configurations if every subset were valid with every original configuration. This is not an argument for running every combination. It illustrates how quickly the search space grows, and how easy it is to find a flattering result by chance.

Software testing faces combinations too. But for a specified calculation, there is often a known correct answer. For a new market hypothesis there is no answer key for tomorrow. Use parameter grids to explore a plausible range, test the most consequential edge cases, compare simple baselines, record all attempts and reserve later data for confirmation. Do not mistake more runs for more independent evidence.

### A small example of an evaluation harness

Suppose the system is supposed to recognise continuation supported by price and volume. A useful evaluation set should contain examples that make it uncomfortable, not merely examples of stocks that subsequently rose.

| Case in the frozen evidence | What to evaluate before revealing outcomes |
| --- | --- |
| Steady advance, mild pullbacks | Does the system describe the sequence accurately? |
| Sharp late surge followed by selling | Does it notice the contradiction instead of just reporting high momentum? |
| Deep correction followed by recovery | Does it distinguish recovery from a new confirmed advance? |
| Missing or stale volume information | Does it abstain or flag the missing evidence? |
| Two nearly identical cases with different later outcomes | Does it avoid inventing a difference after seeing the outcome? |
| Target and stop touched in the same historical bar | Does the simulator expose the ambiguous order of events? |

Freeze the data, cutoff, code version, model version and instructions. Independently establish factual reference observations where possible. Run the evaluation, record what was observed versus inferred, compare with a simple baseline and then reveal the actual outcomes. Keep case-based explanation quality separate from predictive value. A model can accurately describe the market and still fail to predict its next move. A model that ranks stocks well may not be a profitable trading system after execution and costs.

For a classification task, investigate false positives and false negatives, not just accuracy. For a ranking task, compare the results among the opportunities the portfolio could actually take. For an LLM, evaluate factual errors, unsupported inferences, omissions, repeatability, latency, costs and its incremental contribution to decisions. A golden dataset can verify the calculations and factual observations, but subjective interpretations may need multiple reviewers and explicit disagreements rather than a single artificial ground truth.

### Why I need to remain involved

I can ask an AI tool to generate tests and code. I cannot responsibly hand over the definition of success to it. In my own work I need to understand the experiment, inspect the evidence and challenge the results. If an unexpectedly good number appears, I want to know whether it is due to a genuine relationship, a data problem, a coding mistake, a favourable market period or something else.

This is not about manually inspecting every record or checking thousands of combinations myself. It is about owning the research questions, test assumptions, evaluation criteria, exceptions and deployment decisions. Automated checks allow me to concentrate on the cases that need judgement. There is an obvious reason to be involved: it is my own money. But even without that, someone must understand what is being measured and whether the evidence supports the conclusion.

**Try it:** Pick one rule and write a unit test, a data leakage test, a historical evaluation and a simulated execution failure test. Explain why passing any one of them does not replace the others.

### Test the decision at the time it was made

Suppose a strategy uses the last 30 minutes of volume to make a decision at 3:25 PM. At that point, a bar that ends at 3:30 PM is not complete. Comparing that partial session against the previous full session can also give a misleading result. The test should establish which bars were complete and compare like-for-like information at the same time of day.

| Test case | Expected behaviour |
| --- | --- |
| A record arrives after the decision cutoff | Do not make it available to that decision, even if its market timestamp is earlier. |
| A bar straddles the cutoff | Use only the allowed completed-bar or explicitly partial-bar calculation. |
| A split, symbol change or duplicate record | Apply the documented identity and adjustment rules, or flag the input as unresolved. |
| A required feature is missing | Represent it as missing; do not quietly replace it with zero. |

### Regression tests and reproducible experiments

Keep a small collection of independently checked cases, including difficult market sequences. When a calculation, model or prompt changes, rerun them using the same input and cutoff. Compare the old and new outputs. A change may be an intentional correction, an improvement, or a regression. The comparison should make it possible to tell which.

For strategy research, record the universe, data version, assumptions, code, parameters, costs, sample dates and comparison method. Keep exploration separate from confirmation. A result that improves on the same data used to choose the parameters is not evidence of improvement on unseen data.

### What should prevent a release?

Not every failed check has the same meaning. An incorrect return calculation, future information in a historical decision, or an unreconciled order is a blocker. A weaker-than-expected model on untouched data is a reason to question whether to use the model. A slower report might be acceptable in research but unacceptable if it misses the live decision window.

Keep a record of what passed, what failed, what was not tested and why a release was accepted or rejected. Run changes against frozen cases and simulated execution before allowing them to affect real orders. The next step is to observe whether those assumptions continue to hold in the live system.

**Try it:** Take one existing strategy and create a small test plan covering data, calculation, research, AI (if used), and execution. For each test, write the expected result or the evaluation criterion before running it. Mark which failures would stop trading.

## 8. Technology and tools: build what the question needs

Python is popular in quantitative research because it has a wide ecosystem. The diagrams that inspired this chapter ranked libraries in tiers. I wouldn't do that. The importance of a tool depends on the task. A derivatives research desk and an equity event-study project have very different needs.

| Need | Useful tools to explore | What to learn first |
| --- | --- | --- |
| Numerical arrays and linear algebra | [NumPy](https://numpy.org/), [SciPy](https://scipy.org/) | Dimensions, units, numerical accuracy, array operations |
| Tables and time series | [pandas](https://pandas.pydata.org/), [Polars](https://pola.rs/) | Keys, joins, timestamps, missing values, grouped calculations |
| Statistical inference | [statsmodels](https://www.statsmodels.org/) | Regression assumptions, uncertainty, dependence |
| ML and preprocessing | [scikit-learn](https://scikit-learn.org/) | Train/test separation, feature definitions, baselines |
| Neural nets / differentiable computing | [PyTorch](https://pytorch.org/), [JAX](https://docs.jax.dev/) | Loss functions, generalisation, validation, compute |
| Derivatives and curves | [QuantLib](https://www.quantlib.org/) | Payoffs, curves, conventions, numerical models |
| Convex optimisation | [CVXPY](https://www.cvxpy.org/) | Objective functions, constraints, feasibility |
| Backtesting | [vectorbt](https://vectorbt.dev/), [Backtrader](https://www.backtrader.com/), [Zipline Reloaded](https://zipline.ml4trading.io/) | Signals, event ordering, fill models, portfolio accounting |
| Technical measurements | [TA-Lib](https://ta-lib.org/) | Formula definitions, warm-up periods, alignment, edge cases |
| Performance | [Numba](https://numba.pydata.org/) | Profiling and correctness before optimisation |
| Storage / interoperability | [Apache Arrow](https://arrow.apache.org/), [PyArrow](https://arrow.apache.org/docs/python/), [SQLAlchemy](https://www.sqlalchemy.org/) | Schemas, columnar data, provenance, database transactions |
| Visualisation | [Matplotlib](https://matplotlib.org/), [Plotly](https://plotly.com/python/) | Scales, chronological plots, uncertainty, honest comparisons |

These are examples, not a mandatory stack or endorsement. Check the version, documentation, compatibility, license and maintenance of each tool before selecting it. A library for backtesting doesn't make the assumptions in a backtest valid. A library that calculates RSI doesn't teach you when RSI is meaningful. A high-speed array library can make a wrong calculation faster.

### How much platform do you need?

For a first experiment, a CSV, a few lines of Python and a notebook or script are enough. Once the same experiments are repeated, data sources multiply and results become important, the need for engineering grows. If a result was 58% last month and is 52% today, can you explain the difference?

![System components from source data to monitoring and research feedback](../images/system-components.svg)

Figure 10.System components from source data to monitoring and research feedback

A reliable platform typically needs the following capabilities, not necessarily separate services:

* **Data acquisition and identity:** Know the source, instrument, timestamp and version of every record.
* **Data quality:** Check corporate actions, missing values, duplicate keys, freshness and source parity. Make uncertainty explicit.
* **Research and features:** Version the formulas, lookbacks, labels, cutoff and parameters; avoid future data leakage.
* **Simulation and validation:** Preserve experiment inputs, outputs, code version, comparison groups, costs and execution assumptions.
* **Risk and portfolio:** Maintain actual holdings, available cash, concentration, limits and rules for sizing.
* **Execution:** Handle rejected and partially filled orders, reconciliation, idempotency, timeouts and market state.
* **Monitoring:** Detect stale data, calculation errors, missed signals, unusual fills, changes in strategy performance and infrastructure failures.
* **Review:** Store why decisions were made, what was available then and what happened later in separate records.

These components connect the responsibilities in the [capability map in Chapter 1](#what-does-it-take-to-practise-quantitative-trading). Research feeds strategy implementation, live execution feeds monitoring, and monitoring can send us back to research. Risk limits and data quality checks apply throughout.

I have been building my own platform to support my research. Coming from software and data platforms, this was the familiar part of the journey. It gave me the ability to investigate ideas that I couldn't have investigated manually. But a research platform is a means to finding an edge, not an edge itself. I wouldn't recommend building a large platform before you know what research you want to do.

### Bringing the components together: a reference architecture

The diagram below brings together many of the concepts we have discussed. It is a conceptual architecture for a quantitative research and trading platform, not a recommendation to build every component. It is also not a claim that every capability shown has been implemented or that such a system will be profitable.

![A conceptual architecture connecting market data, research, models, candidate selection, evidence-based decisions, execution and continuous learning](../images/quant-platform-architecture.png)

Figure 11.A conceptual architecture connecting market data, research, models, candidate selection, evidence-based decisions, execution and continuous learning

[Open the full-resolution architecture diagram](../images/quant-platform-architecture.png) to read the individual components.

| Area | Responsibility | What we should be able to verify |
| --- | --- | --- |
| Data sources | Obtain prices, volume, market context, fundamentals and other relevant information | Coverage, licensing, timestamps and definitions |
| Ingestion and validation | Collect, reconcile, standardise and validate data | Missing or stale records, corporate actions and instrument identity |
| Data platform | Maintain historical observations, features and research datasets | Reproducibility, versions and point-in-time availability |
| Research and analytics | Develop hypotheses, calculate evidence, fit models and evaluate strategies | Whether the evidence survives meaningful comparisons and independent validation |
| Candidate selection | Combine signals, apply universe constraints and rank eligible opportunities | Why a candidate is included, excluded or ranked above another |
| Decision support | Interpret evidence and apply strategy-specific and risk constraints | What information supports the decision, what contradicts it and when to abstain |
| Research and decision workspace | Review the evidence, experiments, positions and system behaviour | Whether a human can reconstruct and challenge a decision |
| Execution | Submit approved orders manually or through automation, where appropriate | Actual fills, costs, liquidity, reconciliation and risk controls |
| Feedback and continuous learning | Review decisions, results, failures and system health; revisit hypotheses | Whether a proposed change actually improves the process on independent evidence |

The boxes are logical capabilities, not necessarily separate applications. A notebook and a broker interface may be enough for a beginner. An existing research or trading platform may already provide many of these capabilities. The candidate-selection pipeline in the drawing is one possible design for an equity strategy; a market-making, portfolio-rebalancing or relative-value system may have very different workflows. The feedback path is not permission to change a live strategy automatically. Changes should be researched, tested and approved before deployment.

Observability, explainability, risk and data correctness apply across all the components. For example, suppose a candidate unexpectedly moves to the top of a shortlist. Can we see whether the underlying price changed, a feature changed, the data became stale or the ranking model was updated? Can we reconstruct the inputs that the model actually used? If we cannot answer these questions, we should hesitate before trusting the recommendation. See [observability](#observability-know-what-the-system-is-doing-before-trusting-it) and [explainability](#explainability-why-this-stock-why-now-and-why-not-the-alternatives).

### Do you need to build your own platform? Can you use an existing one?

No. In fact, if someone asked me how to start today, I would first ask what they want to research rather than what they want to build. There are open-source engines, libraries, commercial products and broker tools that cover much of the work. Building a custom platform was a choice I made for my own research, not a prerequisite for becoming a Quant.

| Approach | Examples | When it may make sense | What to verify |
| --- | --- | --- | --- |
| Spreadsheet or notebook | Excel, Python, Jupyter | Learning, small studies and transparent calculations | Manual errors, repeatability and data availability |
| Open-source framework or engine | [Backtrader](https://www.backtrader.com/), [LEAN](https://www.quantconnect.com/docs/v2/lean-engine/getting-started) | Custom strategies without building an execution or simulation engine from scratch | License, maintenance, data adapters, fill assumptions and testability |
| Hosted or commercial service | [QuantConnect Cloud](https://www.quantconnect.com/docs/v2/cloud-platform/welcome), [TradingView](https://in.tradingview.com/support/solutions/43000754966-demo-features-on-tradingview/) | Managed research infrastructure or chart-based strategy testing and practice | Market coverage, cost, history, language and strategy limitations, export and broker support |
| Hybrid | Existing data, charts or backtester with your own Python research | Custom analysis while reusing commodity infrastructure | Consistency of data and definitions between tools |
| Custom platform | Your own research, decision and execution capabilities | A well-defined research need that existing tools cannot meet economically | Ongoing maintenance, reliability, security, licensing and opportunity cost |

The products are examples of different approaches, not recommendations or claims that they support every exchange or instrument. LEAN is an open-source engine, while its hosted cloud offering is a separate service. Backtrader is a framework. TradingView offers chart-based strategy testing and simulated trading. Before choosing a tool for Indian cash equities, confirm that it supports the correct NSE instruments, historical universe, corporate actions, decision-time data, costs, broker integrations and permitted use of market data. A product that supports equities in one country need not support the exchange or broker you use. Check official documentation and current terms rather than assuming a feature is available.

How should you make the decision? Start with a real question. Can you express your hypothesis in the existing product? Can you see which data it used, verify the calculations, reproduce the results, export the trade ledger and challenge the execution assumptions? Can you test the same idea in paper mode or with a broker, if needed? How much will data, infrastructure, subscriptions and your own maintenance time cost?

If the existing solution answers these questions, use it. If it lacks one capability, it may be enough to build that one component. For example, you might use an existing backtester and write your own point-in-time data validation or evidence interpretation module. You do not have to replace the entire stack.

Coming from technology, I enjoyed building my own system. It gave me flexibility to investigate specific questions and maintain evidence for my research. But time spent building another data pipeline is time not spent learning the market. I have to keep asking myself whether a new component helps me understand something I could not understand before.

**Try it:** Take one strategy idea and implement the simplest version using a notebook or existing tool. Make a list of the limitations you actually encountered. Only then decide whether you need to build anything else.

### Reliability in a trading system

A trading system is not merely a notebook that worked once. What happens if the data stops updating, the market feed arrives late, a calculation changes after a dependency upgrade, an order is rejected, the broker times out after accepting an order or a position is different from what the local system thinks it is? Design for safe failure: no new orders on critical stale data, explicit missing-data states, reconciliation, audit logs and a manual way to stop trading. Test these failure cases without risking capital.

**Try it:** Use the lab data to calculate a five-day return manually and in code. Introduce a duplicate record and see whether the script detects it. Change the decision cutoff and identify which fields remain available. Record the code version and data checksum alongside results. These habits will be useful long before you need a distributed platform.

Reliability is not just about handling failures we anticipate. The [Observability](#observability-know-what-the-system-is-doing-before-trusting-it) chapter looks at how to detect unexpected problems and reconstruct decisions across the system.

## Observability: how do we know when something is wrong?

In software engineering, we use observability to understand how a system is behaving, not just whether a process is running. A trading system needs this too. A scanner may return a list of stocks successfully while using yesterday's prices or a stale universe. An LLM may produce a well-written report while an important part of the evidence packet is missing. The absence of an error message does not mean the decision is sound.

Observability is the ability to inspect what happened across the data, calculations, models, decisions and execution. Explainability is the ability to understand what information and rules contributed to a particular output. They are related, but neither proves that the trading idea is good.

| Layer | What I want to see | Example of a warning |
| --- | --- | --- |
| Data | Source, as-of time, coverage, missing fields, corporate-action handling | Prices appear current but volume is stale |
| Calculations | Input version, formula version, values, failed checks | The partial session is compared with a full day |
| Screening | Eligible count, inclusion and exclusion reasons, ranking changes | Most symbols disappear after a universe update |
| Models and AI | Evidence packet, model/prompt version, response, judge results, latency and cost | A claim is unsupported or the response arrives too late |
| Risk and orders | Available capital, exposure, order status, fills, reconciliation | The broker accepted an order but the local system recorded a timeout |
| Outcomes and drift | Costs, realised results, comparison against expectations, changing input distributions | Selection quality changes or execution costs rise |

Metrics tell us how often something happens. Logs record particular events. Traces connect the steps involved in one decision. An immutable decision record connects these observations to a particular stock, cutoff, strategy version and eventual order or no-trade decision. For example, a trace ID can connect data retrieval, the calculation run, the ranked shortlist, the explanation, the risk check and the broker response. Do not include account secrets or unnecessary personal information in logs.

Define which defects must block decisions (for example, a critical missing input or an unreconciled position), which require review and which are merely monitored. Set thresholds appropriate to the actual data feed and trading horizon. Test the alerts and the failure handling rather than assuming that a dashboard will protect the system. Monitor research and AI evaluation results as well as infrastructure health. The system can be operationally healthy and the strategy can still be deteriorating.

### What should we actually measure?

Start with the questions that would matter if you were about to act on a signal. Is the data current? Did the scanner evaluate the expected universe? Is the evidence complete? Did the decision arrive on time? Do we agree with the broker about our orders and positions? A dashboard that reports CPU and memory but cannot answer these questions is not enough.

| Area | Example measurements | Why it matters |
| --- | --- | --- |
| Data | Age of latest available observation, missing-field rate, coverage, delayed records | Detect unavailable or stale information before decisions. |
| Research and calculations | Failed validation checks, reproducibility differences, feature missingness | Detect changed calculations or unreliable inputs. |
| Selection and AI | Eligible count, exclusion reasons, unsupported claims, evidence omissions, decision latency | Detect silent changes in the decision process. |
| Execution | Order acknowledgements, rejected orders, fill rate, slippage, reconciliation differences | Understand whether actual execution matches intent. |
| Strategy outcomes | Hit rate, payoff, net returns, drawdown, costs, comparison with baseline | Investigate deterioration; account for sample size and market conditions. |

### Follow one decision from beginning to end

Consider a scanner that produces ten candidates just before market close. The decision record should let us follow the data source and cutoff, the universe and filters, the calculated values, the ranking and reasons for selecting or rejecting a stock, the risk check and the actual order or no-trade decision. Later we can attach the outcome without changing the original evidence.

There is an important distinction between the time a market event occurred, the time we received it and the time we made the decision. Record these separately. Otherwise a seemingly accurate historical explanation may contain information that was not available when the decision was made.

### How do we know it is broken before someone tells us?

Measure data freshness against the expected delivery schedule, not a single universal threshold. Alert when a critical feed stops, a decision misses its deadline, or an order cannot be reconciled. Less urgent changes, such as a gradual shift in the distribution of an indicator, may require investigation rather than an immediate shutdown.

For example, if a broker times out after an order request, do not automatically assume the order failed and send another. Check the order status using a stable client order identifier where supported, reconcile, and suspend new orders if the position cannot be established. The precise response depends on the broker's actual order semantics.

### An operationally healthy system can still be losing its edge

Monitor the strategy and the system separately. A change in results could come from market conditions, higher costs, data defects, a model change, or ordinary statistical variation. Compare against a baseline over a suitable sample and investigate the cases behind the numbers before concluding that the strategy has stopped working.

**Try it:** Choose a trading decision and specify the five or six events needed to reconstruct it. Then simulate a missing data update, a late model response and an ambiguous order status. Decide what gets logged, what raises an alert, what blocks a trade and how you would verify recovery.

## 10. AI, machine learning and LLMs

AI was one of the reasons I became interested in this field. It has allowed me to work at a pace that would have been difficult to imagine a few years ago. But different kinds of AI solve different problems.

### What can machine learning help us investigate?

| Problem | Possible method | A useful evaluation question |
| --- | --- | --- |
| Estimate a future numerical return | Regression | Does it improve error or ranking versus a simple baseline on unseen dates? |
| Estimate probability of a target | Classification | Are predicted probabilities calibrated? Is there useful lift after costs? |
| Rank opportunities | Ranking model | Do top-ranked eligible names outperform a feasible comparator? |
| Discover similar behaviours | Clustering | Are groups stable and interpretable on later data? |
| Detect changing market behaviour | Change-point or regime model | How soon can a change be detected without future information? How many false alarms? |
| Detect unusual observations | Anomaly detection | Is it a genuine market event, bad data or an ordinary rare event? |
| Extract information from text | NLP / language models | Are entities, timestamps and extracted facts correct? |
| Explore sequential decisions | Reinforcement learning | Is the simulation realistic and does the policy survive independent validation and costs? |

A feature is information known when the decision is made. A label is a definition of the outcome we want to learn about. Imagine 50 measurements of price, volume, volatility, sector strength and market conditions. A classifier learns a relationship between those measurements and a later outcome. If it says 65% of a particular class is likely to hit a target, are approximately 65% of comparable 0.65 forecasts successful on unseen data? That is calibration. Ranking may be good even if probabilities are not calibrated; calibration alone does not ensure profit.

A simpler two-condition rule might outperform a model using 50 features. The only way to know is to compare them on the same data and constraints. A model that recognises a strong historical relationship may be exploiting a market regime, a data defect or a feature that contains future information. Evaluate costs, turnover and capacity, not only prediction accuracy.

### When does machine learning become useful? Understand the game first

I started with considerable enthusiasm for ML. The idea of feeding thousands of stock histories into a model and asking it to identify what matters is appealing. But a model learns from the problem we define, the examples we provide and the objective we give it. It does not automatically learn how we should trade.

Consider a model trained to predict whether a stock will touch a 3% target over five sessions. That sounds like a useful objective. But what if the stock first falls 8%, triggering the exit policy, and only later touches the target? What if the stock cannot be bought at the assumed entry price? What if ten candidates qualify, but we can afford only one? The label may be perfectly calculated and the model may predict it accurately, yet it is not answering the decision question we care about.

Understanding the game means knowing the market, instrument, objective, available information, relevant constraints, transaction costs and what constitutes a good outcome. It also means having enough understanding to challenge features that look attractive but add little new information. Several momentum indicators, for example, may be different transformations of the same price series. A model may find useful interactions, but feeding it more correlated features is not a guarantee of better results.

| Before adding ML | With ML | How to decide whether it helps |
| --- | --- | --- |
| Measure a clear phenomenon, such as a sustained price advance | Estimate a conditional probability or rank comparable opportunities | Compare against a simple momentum rule and relevant benchmark |
| Understand the actual trading constraints | Optimise the model for a decision-relevant objective | Evaluate realistic costs, fill assumptions, losses and capacity |
| Establish a point-in-time dataset and validation protocol | Train and tune models on development data | Evaluate frozen models on later untouched data |
| Record failures and alternative explanations | Investigate feature interactions and model errors | Check robustness, calibration, drift and incremental value |

This does not mean we must master the market before touching ML. Using ML to explore relationships can itself improve our understanding. The important distinction is between using a model to learn something about the game and trusting a model to play the game with money. The latter needs stronger evidence.

Sometimes a simple rule wins. Sometimes the relationships are sufficiently complex that ML contributes real value. There is no reason to choose either in advance. My preference now is to establish the question, a reliable dataset and a simple comparison first, then let the experiment tell me whether a model improves the result.

### Where LLMs can help and where I am cautious

| Use | What I expect | How to verify |
| --- | --- | --- |
| Learning a concept | Explanation, examples, alternative perspectives | Compare with primary material; work an example myself |
| Coding and test design | Implementation and faster experimentation | Unit tests, known fixtures, source parity, reproducible runs |
| Research design | Candidate hypotheses, confounders and critiques | Human review, predeclared experiment and rejection criteria |
| Extracting information | Structured evidence from documents | Check citations, timestamps and source passages |
| Evidence interpretation | Connected chronological observations and possible explanations | Freeze identical evidence, compare against blinded human readings and baseline rules |
| Trade recommendation | An additional input to a decision | Only consider deployment after demonstrating incremental value, risk control and repeatability |

If a number can be calculated deterministically, write and test code for it. Let an LLM help write the code and interpret its output; don't depend on its unaudited arithmetic. Keep measurements, model interpretations and trade decisions separate. A convincing explanation of yesterday's chart is not evidence of predictive skill. Do not give a model future outcomes while asking it to explain a decision at the earlier cutoff.

### Use AI as a coach first, then as a developer

If I don't understand a concept, my first conversation with an LLM should not be about implementing it. It should be about understanding it.

Suppose I want to use Anchored VWAP. Instead of asking for Python code, I can ask the model to explain what the anchor represents, why different anchors produce different values, and how an anchor could have been identified at the time rather than with the benefit of hindsight. I can ask it to walk through a small numerical example. Then I can try another example myself and compare my answer with the calculation and the original source. I should also ask when the concept might not be useful and what it cannot tell me.

Once I can explain the idea, its assumptions and limitations in my own words, I am in a much better position to use AI to accelerate development. I can define the contract, provide examples, identify edge cases and ask the model to write the implementation and tests. I do not need to write every line of code myself. But I need to know what I expect the code to do.

Here is a way to practise this:

| Step | What I do | What AI can help with |
| --- | --- | --- |
| Learn | Read the source and identify what I don't understand | Explain, give counterexamples and ask me questions |
| Check my understanding | Solve a small example without relying on the answer | Challenge my reasoning and point out gaps |
| Specify | Define the inputs, output, cutoff, assumptions and exceptions | Review the specification for ambiguity |
| Build | Decide the smallest useful implementation | Write code and propose tests |
| Verify | Compare against independent reference calculations and data | Generate fixtures, inspect failures and suggest additional tests |
| Evaluate | Decide whether the capability adds information or improves decisions | Help design experiments and analyse the results |

The test cases should include missing data, unusual market conditions, an anchor that was not known until later and a correction in the source data. A plausible implementation that silently uses future information is still wrong. Test thoroughly, regardless of how confidently the LLM says that it has implemented the feature correctly. AI can help create the tests, but tests that simply repeat the assumptions of the generated code are not independent verification.

### If Claude can compose music, can it trade?

We can ask Claude to compose a piece of music. We can also ask it to generate a trading strategy, write the code and even suggest which stock to buy. These are remarkable capabilities.

But let me ask a slightly different question. If you have listened to a piece of music created by Claude, how many times did you go back and play it? And how many times did you listen to *Vaseegara* when it first came out?

I am not suggesting that AI cannot create good music. Nor am I suggesting that a human will always make better trading decisions. I am questioning the assumption that the ability to produce something is the same as the ability to produce something of lasting value.

In music, I can decide for myself whether I want to listen to a composition again. In trading, I need a different kind of evidence. Does the idea work beyond the examples used to develop it? Does it survive costs, changes in market conditions and real execution? Does it fit my risk and capital constraints? Can I reproduce and improve the process?

A beautiful explanation or an impressive demonstration might be a reason to investigate further. It is not an answer to those questions. If an AI-generated strategy eventually meets the same standards as any other strategy, I would judge it by that evidence, not by who or what created it.

### Four tests before using an LLM in a decision process

**Reliability.** Does its involvement improve actual decisions compared with a simple rule or human interpretation? Test outcomes blind and include rejected candidates and cases where its explanations conflict with the evidence. Assess factual accuracy as well as returns.

**Repeatability.** Run identical frozen inputs and instructions multiple times. Record model version, configuration, evidence and responses. Measure agreement, unsupported claims and which decisions change. A repeatable wrong answer is still wrong. Deterministic validation, constrained outputs and human review may help.

**Timeliness.** A model that takes longer than the time available to trade is not useful for that decision. Evaluate end-to-end data freshness, inference latency, retries and timeouts rather than only model speed.

**Economics.** A few hundred analyses each day, with repeated checks, could cost more than the value they add. Estimate cost per decision, not just token price. Compare the marginal improvement against all costs. Screen cheaply and reserve expensive interpretation for a shortlist if the evidence supports doing so.

> **From my experience:** The biggest mistake I made was trying to outsource domain knowledge to LLMs. I could ask an LLM to implement indicators, backtest combinations and explain a stock. But I didn't always know enough to ask the right questions or challenge the conclusions. As I began reading more about markets and interpreting price-volume sequences, the questions I asked changed. AI became a better tool because I was becoming a better user of it. I have not established that an LLM can independently generate a profitable trading decision process.

**Try it:** Give an LLM the hypothetical paths from Chapter 4 without revealing any subsequent outcomes. Ask for observations, interpretations, contradictions and missing evidence as separate fields. Repeat with the same input. Check every factual claim against the chart, and compare the interpretations. Don't use its output as a trade recommendation. This is a test of interpretation, not prediction.

### LLM as a judge: can AI help evaluate AI?

If we use an LLM to read evidence for hundreds of stocks, reviewing every response manually becomes difficult. One approach is to use another model as an evaluator. This is often called **LLM-as-a-judge**. It can compare two interpretations, check whether an explanation follows a rubric, or identify claims that are not supported by the supplied evidence.

There are also specialised decision models such as Jev. Instead of generating a written assessment, a Jev-style model answers a question using specified choices or a rubric and returns probabilities over the allowed labels. This is a useful option when the evaluation needs a structured output rather than another long explanation. See [Jev versus LLM-as-a-judge](https://openrouter.ai/blog/tutorials/jev-vs-llm-as-a-judge/) and the [JEV model documentation](https://huggingface.co/docs/transformers/model_doc/jev). The probabilities concern the evaluator's answer to a particular question. They are not probabilities that a stock will rise, and their calibration cannot be assumed for our task.

#### A worked example: evaluating an interpretation

Imagine that at 3:25 PM the frozen evidence tells us that a stock is 0.8% below its session high, above its VWAP, has lost 0.4% in the last 30 minutes, and has traded 1.4 times the volume observed during the comparable period. There is no aggressor-side order-flow data. These are hypothetical measurements, not a trade recommendation.

An LLM concludes: "The stock is near its high, buyers are aggressively accumulating shares, and the price has continued to rise over the last 30 minutes."

How should we evaluate this answer?

| Evaluation question | Reference judgement | How to evaluate |
| --- | --- | --- |
| Does the report correctly describe the location relative to the high? | Supported | Compare numeric values with the frozen input |
| Did the price rise during the last 30 minutes? | Contradicted | Deterministic check of the signed return |
| Does the evidence establish aggressive accumulation? | Not established | No aggressor-side data; separate inference from observation |
| Does the explanation acknowledge the recent decline? | No | Check whether a material contradiction is omitted |
| Will this stock reach a 3% target? | Unknown at decision time | Separate outcome study on subsequently revealed data |

For the interpretation questions, we could ask a judge to choose among **supported**, **contradicted**, **insufficient evidence** and **not applicable**, with a source reference or short justification if the evaluator supports it. A typed evaluator may instead return a probability distribution over these choices. Objective arithmetic should still be checked in code. A judge should not be allowed to excuse a numerical error because the rest of the explanation sounds good.

#### Who judges the judge?

A second model is not automatically an independent source of truth. It may share the first model's assumptions, prefer longer explanations, overlook a missing fact or agree with a confident but incorrect answer. It may also behave differently when the order of two responses changes. The same applies to a specialised decision model.

Build a small set of reference cases with independently checked observations. Include correct answers, subtle mistakes, missing evidence, contradictions and cases on which knowledgeable reviewers disagree. Keep the eventual trading outcome hidden during interpretation evaluation. Freeze the rubric and versions, then compare judge decisions against references on a held-out set. Measure false acceptance of unsupported claims, false rejection of valid claims, performance on contradictory cases, repeatability, latency and cost. If using judge probabilities to route cases to a human, test their calibration and measure the errors that remain among accepted cases. Review a sample of confident passes as well as failures. Record disagreements instead of manufacturing certainty.

Finally, keep three separate questions in the evaluation report:

* Did the model describe the available information correctly?
* Did it make a reasonable, appropriately qualified interpretation?
* Did using that interpretation improve trading decisions on independent evidence, after costs and risk?

The first can often be checked objectively. The second may involve judgement. The third needs a trading evaluation, not another language model's approval. I see LLM judges and decision models as ways to improve the efficiency of evaluation, not to transfer responsibility for trading decisions to another AI system. I have not established that Jev or another judge improves our trading results.

**Try it:** Write three deliberately different interpretations of the hypothetical case above. Ask a judge to classify each factual claim and inference using the four labels. Check the decisions manually, reverse the order of the examples and compare results. Keep a separate record of what remains uncertain.

## 11. Thinking about risk: what happens when we are wrong?

The objective isn't to win every trade. It is to survive the losses, costs and uncertainty of a process that may not work. Risk management is a discipline across the entire system, not an exit rule added at the end.

### The mathematics of becoming a profitable trader

Imagine you are comparing two traders. One is right seven times out of ten. The other is right only four times out of ten. Who would you rather be?

When we start learning to trade, it is natural to spend most of our time trying to find stocks that will go up. We want to be right more often. But being right and making money are two different things.

Suppose the first trader makes ₹100 when right and loses ₹300 when wrong. Over ten trades with seven winners, that is ₹700 made and ₹900 lost. The second trader makes ₹300 when right and loses ₹100 when wrong. Four wins and six losses produce ₹1,200 made and ₹600 lost. Before costs, the first trader loses ₹200 and the second makes ₹600.

Five numbers help us understand why this happens. They are not independent of one another.

| Metric | The question it helps us answer |
| --- | --- |
| Win rate | How often do my trades make money? |
| Risk and reward | How much do I stand to gain compared with what I risk, and what do I actually gain or lose? |
| Expectancy | On average, how much do I make or lose per trade? |
| Profit factor | How much gross profit do I make for every rupee of gross loss? |
| Drawdown | How far does my capital fall from a previous peak along the way? |

Win rate and realised gains and losses help determine expectancy and profit factor. Drawdown tells us something different: how those outcomes are experienced over time. Position size, the order of wins and losses and overlapping positions all matter.

The idea of bringing these numbers together was inspired by the illustrated *Mathematics of Trading* by @Jtrader. The examples here are our own. The original post URL has not been verified.

### Expected value: why win rate is not enough

Two hypothetical strategies use equal-sized trades. Gains and losses are simple percentage returns per trade, not compounded portfolio returns.

|  | Strategy A | Strategy B |
| --- | --- | --- |
| Winning fraction | 70% | 45% |
| Average winning return | +2% | +6% |
| Average losing return | −6% | −2% |
| Expected gross return per trade | −0.4% | +1.6% |
| Expected net return if each round trip costs 0.2% | −0.6% | +1.4% |

Expected return = probability of a win × average win − probability of a loss × average loss magnitude − costs. Actual returns can have a distribution far more complicated than two outcomes. If trades differ in size, costs vary or there are breakeven trades, account for them. Expected value is an estimate, not a promise. A small sample may give unreliable estimates of rare losses.

### Risk and reward: what does 1R actually mean?

Suppose I buy a share at ₹100 and plan to exit if it reaches ₹98. My planned risk is ₹2 per share. If my target is ₹104, my planned reward is ₹4 per share. In risk-to-reward notation, that is 1:2.

Traders often express outcomes in units of risk, called **R**. If the planned risk on a position is ₹1,000, a ₹2,000 profit is +2R and a ₹500 loss is −0.5R. It becomes easier to compare outcomes across trades of different sizes.

But a target is not a realised gain, and a stop is not a guaranteed fill. I may exit before the target, or a stock may gap below my stop. When evaluating a strategy, use actual gains and losses (or a realistic execution model), not just the planned risk-reward ratio. The actual loss can be greater than 1R.

### How win rate and reward work together

Let p be the fraction of winning trades, W the average winning amount, L the average losing amount (expressed as a positive number), and C the average round-trip cost. For a simple model with only wins and losses:

- Gross expectancy = p × W − (1 − p) × L
- Net expectancy = gross expectancy − C
- Break-even win rate = (L + C) / (W + L), provided W + L is positive.

Use the same units throughout: rupees, percentage returns on equal-sized positions, or R. If there are breakeven trades, differing costs or different position sizes, account for them explicitly.

The table below assumes that the average realised loss is 1R, with no trading costs. The column headings are the realised loss-to-win ratios, not promised targets.

| Win rate | 1:1 | 1:1.5 | 1:2 | 1:3 |
| --- | ---: | ---: | ---: | ---: |
| 30% | −0.40R | −0.25R | −0.10R | +0.20R |
| 40% | −0.20R | 0.00R | +0.20R | +0.60R |
| 50% | 0.00R | +0.25R | +0.50R | +1.00R |
| 60% | +0.20R | +0.50R | +0.80R | +1.40R |
| 70% | +0.40R | +0.75R | +1.10R | +1.80R |

Before costs, the break-even win rates for these ratios are 50%, 40%, about 33.3% and 25% respectively. Costs increase the required win rate. Notice how a 40% win rate with an average win twice the average loss is profitable in this simplified model, while a 60% win rate can still lose money if the average loss becomes large enough.

### Profit factor: another way to look at the same trades

Expectancy tells us what the average trade earns. Profit factor compares the total positive P&L with the absolute total negative P&L. A gross profit factor of 1.5 means that for every ₹100 lost on losing trades, the winning trades made ₹150, before costs.

Gross profit factor = sum of gross winning P&L / absolute sum of gross losing P&L.

Below 1, the gross losses exceed the gross profits; at 1, they balance; above 1, the gross trading result is positive. That does not necessarily mean the strategy is profitable after costs. For net profit factor, subtract costs from each trade first, then group the positive and negative net outcomes. If there are no losing trades the ratio is undefined or conventionally infinite when profits are positive; it is not evidence of a perfect strategy.

For example, imagine 100 equal-risk trades with 60 wins and 40 losses, each of +₹1,000 or −₹1,000. Gross profits are ₹60,000; gross losses are ₹40,000. Expectancy is +₹200 per trade and gross profit factor is 1.5. If the average round-trip cost is ₹100, net expectancy falls to ₹100 per trade, and total net profit is ₹10,000. The net profit factor in this two-outcome example is ₹54,000 / ₹44,000 ≈ 1.23.

If starting capital is ₹1,00,000 and we keep risk fixed at ₹1,000 per trade, that simplified example ends at ₹1,10,000 after costs. This is arithmetic under assumed outcomes, not a forecast. It assumes capital remains available for each trade, no compounding and no larger-than-modelled losses.

#### How do winners and losers add up?

Try the interactive exercise on the website. Change the starting capital, number of trades, fixed rupee risk (1R), win rate, average win and loss in R, and round-trip cost in R. Compare gross and net expectancy, profit factor, break-even win rate, expected total costs and expected ending equity. The model is illustrative, with fixed risk and two possible outcomes. It does not simulate a sequence of trades, portfolio exposure, compounding, capital constraints or tail risk. Drawdown cannot be calculated from these inputs alone.

### Drawdown, concentration and liquidity

Drawdown is the percentage decline from a previous portfolio peak. If equity moves from ₹100,000 to ₹110,000 to ₹88,000, drawdown from the peak is 20%, even though the loss from initial capital is 12%. Recovery to the peak requires 25%. Maximum drawdown is the worst such peak-to-trough loss in the measured history; it isn't a bound on future loss.

#### Same result, very different experience

Imagine two traders who start with ₹1,00,000. Both take ten trades, winning six and losing four. Each win makes ₹2,000 and each loss costs ₹2,000. Ignore costs and use a fixed rupee amount rather than compounding. Both end up with ₹1,04,000.

But look at what happens along the way.

![Two equity paths with the same ending value and different drawdowns](../images/risk-equity-paths.svg)

| Metric | Trader A | Trader B |
| --- | ---: | ---: |
| Win rate | 60% | 60% |
| Gross expectancy per trade | ₹400 | ₹400 |
| Gross profit factor | 1.50 | 1.50 |
| Gross profit | ₹4,000 | ₹4,000 |
| Maximum drawdown | 1.96% | 8.00% |

Trader A alternates wins and losses for the first eight trades, then wins twice. Trader B loses the first four trades before winning the next six. The maximum drawdown is calculated against each trader's own running peak, including starting equity. The curves are sampled after each trade; actual intratrade losses could be larger.

Imagine being Trader B after the fourth trade. Would you still take the fifth trade? Would you question your strategy? Would you change your position size? There is a difference between knowing mathematically that a sequence of losses is possible and experiencing it with your own money.

This connects directly to [the human side of trading](../../chapters/13-human-side.html#probability-learning-to-live-with-uncertainty). Learning to live with uncertainty, recognising progress beyond individual outcomes and developing trust in a tested process are part of managing risk. None of this means we should ignore evidence that a strategy has stopped working.

Buying three companies in the same sector may give less diversification than buying three different sources of risk. Correlation measures linear co-movement, not causation; it can change during market stress. Portfolio risk depends on weights, individual volatility, covariances and nonlinear exposures. A portfolio can face a liquidity shock even if its historical return correlations were low.

Slippage is the difference between an execution and a chosen reference price; it depends on spread, size, liquidity, timing and market impact. Stops limit exposure only to the extent they can be executed; a gap, halt or unavailable liquidity can produce a much larger loss. Trading costs include applicable brokerage, exchange charges, taxes and other fees, which differ by instrument, broker and jurisdiction. Verify actual charges before using them. Leverage amplifies both gains and losses and can force sales at bad times.

### Position sizing is a separate decision

Imagine an educational example with ₹100,000 capital, a planned risk budget of ₹500, a possible entry at ₹100 and a hypothetical stop trigger at ₹96. The planned loss per share is ₹4, so the simple risk-budget calculation gives 125 shares before costs, exposure limits and gap risk. A fill at ₹90 instead of ₹96 would lose ₹1,250 before costs. This example is not a recommended risk percentage. Position size must consider available cash, liquidity, concentration, leverage, instrument rules and the loss if assumptions fail. No position size formula makes a bad strategy profitable.

### Risk has more than one dimension

| Type | A failure scenario | A possible control or measurement |
| --- | --- | --- |
| Market | All holdings decline with the index | Exposure and stress scenarios |
| Trade | A stock gaps below a planned stop | Position sizing and gap-loss scenarios |
| Portfolio | Several correlated stocks fall together | Sector limits, covariance and stress tests |
| Liquidity | A large order cannot be filled | Turnover, spread, depth and impact models |
| Model | A relationship disappears or was spurious | Independent testing, drift and baseline comparison |
| Operational | Bad data or failed order handling | Freshness checks, reconciliation, safe failure |
| Behavioural | I override rules after a loss | Journal, limits and predeclared review process |
| Funding / counterparty | Margin requirements rise or a venue fails | Funding buffers, counterparty controls, exposure limits |

### Beyond the basics: useful concepts from quantitative finance

| Concept | In plain English | Limitation or use |
| --- | --- | --- |
| Volatility | Dispersion of returns over a specified horizon | Measures variability, not direction; depends on window and model |
| Sharpe ratio | Mean excess return per unit of return volatility | Sensitive to estimation, non-normal returns and serial dependence; annualisation assumptions matter |
| Value at Risk (VaR) | A loss quantile at a stated horizon and confidence | Does not say how severe losses beyond that quantile may be |
| Expected Shortfall (ES) | Average loss in the worst tail of the distribution (with appropriate quantile treatment) | Sensitive to tail estimates and data; not the worst possible loss |
| Stress test | What if a specified adverse scenario occurs? | Scenarios are not probabilities; include events absent from history |
| Duration | Approximate sensitivity of a bond price to a yield change | A local approximation, especially for larger moves |
| Convexity | Curvature of the price-yield relationship | Improves approximation; depends on instrument and embedded options |
| Greeks | Local option sensitivities: delta, gamma, vega, theta, rho | Change as markets move; not constant or sufficient for tail risk |
| Volatility smile / skew | Implied volatility varies by strike and maturity | Reflects pricing and model conventions; not a direct forecast of physical probability |
| Liquidity spiral | Falling prices and funding pressure can reinforce forced selling | A possible feedback mechanism, not inevitable |

For example, if 99% one-day VaR is ₹10,000 under a particular model, it means the model's 99th percentile loss is ₹10,000; it does not mean losses cannot exceed that. Expected Shortfall asks how severe losses are in the tail. A risk model needs a specified horizon, data, assumptions, and validation. The [BIS market-risk terminology](https://www.bis.org/committees/bcbs/basel-framework/standard/mar/10/inforce/2023-01-01/published/2020-03-27) gives formal context for VaR and ES. In options, delta measures price sensitivity to the underlying, gamma measures how delta changes, vega measures sensitivity to implied volatility, theta to time passage under a convention, rho to interest rates. These concepts are important for derivatives specialists; they are not necessarily needed for a first daily equity research project.

As context for Indian readers, SEBI reported in its [July 2024 study](https://www.sebi.gov.in/media-and-notifications/press-releases/jul-2024/sebi-study-finds-that-7-out-of-10-individual-intraday-traders-in-equity-cash-segment-make-losses_84948.html) that seven out of ten individual equity-cash intraday traders lost money in the studied population. Its [September 2024 study](https://www.sebi.gov.in/media-and-notifications/press-releases/sep-2024/updated-sebi-study-reveals-93-of-individual-traders-incurred-losses-in-equity-fando-between-fy22-and-fy24-aggregate-losses-exceed-1-8-lakh-crores-over-three-years_86906.html) reported losses for 93% of individual equity F&O traders over FY22–FY24. These are specific studies, not estimates of the probability of loss for every trader, instrument or swing strategy. They are a useful reminder of the difficulty and risk of real trading.

**Try it:** Calculate expected net return for a 55% win rate, average win 3%, average loss 4% and round-trip cost 0.2%. Answer: −0.35% per trade. Next imagine losses are correlated across three positions. Which portfolio-level scenario could the per-trade calculation miss?

### What should we try to improve?

Suppose our strategy is profitable on 60% of trades, but we are not satisfied with the returns. Should we try to improve the win rate? Increase the average gain? Reduce the average loss? Or perhaps trade less often and reduce costs?

These changes are not independent. Tightening a stop might reduce the average loss but also reduce the win rate. Increasing a target might increase the average win but reduce the number of trades that reach it. Taking more trades may increase costs or mean accepting weaker opportunities. Reducing a cost by using a different order type can introduce execution risk.

This is where we return to [creating strategies](../../chapters/05-creating-strategies.html), [research](../../chapters/06-science-of-research.html), [testing and evaluations](../../chapters/07-testing-and-evaluations.html) and [observability](../../chapters/09-observability.html). Define the change, test it against a baseline with realistic costs and point-in-time data, and monitor how it behaves in live trading. Examine the sample size, different market conditions, the distribution of losses and whether a few unusually large winners explain most of the result. Compare performance outside the data used to design the strategy.

There is no universally correct win rate, risk-reward ratio, profit factor or drawdown limit. Numbers such as a 40–60% win rate, a profit factor above 1.5, a drawdown below 10–15%, or risking 1% of capital on a trade can be useful examples, but they are not universal standards or recommendations. A suitable risk budget depends on the strategy, capital, liquidity, exposure and the losses you can afford. A historical positive expectancy is not proof of a future edge.

If you are new to these concepts, revisit [the mathematics and finance foundations](../../chapters/02-foundations.html#probability-is-more-than-win-rate). The important question is not how many times we were right this week, but whether our entire process has a repeatable advantage after costs, with risk we can withstand.

**Try it:** Start with 60% wins, a 1R average gain, a 1R average loss and costs of 0.1R per trade. Net expectancy is +0.1R. Now reduce the win rate to 40% and increase the average gain to 2R. Net expectancy is also +0.1R. Which would you prefer? What else would you need to know about losing streaks, drawdown, liquidity and the reliability of the estimates before deciding?

## 12. From research to trading: building a repeatable process

A researcher can evaluate an idea on thousands of historical observations. A trader has to choose from the opportunities that exist now, with the money, time and information available now. That distinction became real for me when I started taking actual trades.

### The SEE framework

I have started looking at my trading decisions as three related problems: **Select, Execute and Exit (SEE)**. This is my own working framework for organising research and decisions, not an industry standard or a validated trading strategy. It doesn't replace portfolio management or risk controls.

![Select, Execute, Exit, review and learn](../images/see-framework.svg)

Figure 12.Select, Execute, Exit, review and learn

**Select.** Which opportunities should I consider? I need to define an eligible universe, compare candidates, examine the market context, and understand why a particular stock is preferable to alternatives. If I have three portfolio slots and only one is available, I cannot buy every stock that qualifies. Ranking matters. A candidate may qualify statistically yet have weak, contradictory or incomplete current evidence.

**Execute.** Having selected a stock, should I buy it now, and at what price? This is a separate problem. A stock can show strong daily momentum while losing strength late in the session. A price close to the high could reflect retained demand or a late surge that is difficult to sustain. A limit order may not fill. An order placed when liquidity disappears can lead to a very different price from a simulated one. My current process makes decisions near the end of the Indian cash-equity session, so every observation must be available before the actual decision time. A promising stock is not an obligation to trade.

**Exit.** When should I get out? A fixed target, time limit, trailing mechanism, invalidated thesis or risk limit can all be part of an exit policy. Each needs precise definitions and execution assumptions. A stock might rise after I sell it or fall before eventually reaching my target. Neither tells me by itself whether the exit decision was good. I am currently concentrating on selection and execution rather than optimising exits. That does not mean holding positions without basic exit or risk controls; those are necessary throughout live trading.

### Explainability: why this stock, why now, and why not the alternatives?

Before I make a decision, I want to understand the evidence behind it. It is not enough for my system to tell me that a stock has a score of 82 or that an LLM thinks it is a good opportunity. I need to know what the score means, how it was calculated, what evidence supports the interpretation, what contradicts it and what information is missing.

Suppose I have one available portfolio slot and two hypothetical candidates at the same decision cutoff. Both show strong daily momentum. Stock A has a steady advance and small corrections; Stock B has just surged and given back a considerable part of that move. The measurements show the two sequences, but do not establish which stock will perform better tomorrow. A useful explanation describes that difference, acknowledges uncertainty, records any risk or entry constraint and makes clear why the actual decision rule prefers one, neither, or requires further review. It should not invent motives for buyers or sellers.

My decision record should answer these questions before any future outcome is known:

* What was the objective, and what was the information cutoff?
* Which alternatives qualified and which were rejected, and for what reasons?
* What were the measured facts, their sources and their quality flags?
* How did those facts relate to each other over time? What evidence supported or contradicted my interpretation?
* What rule or model produced the ranking or recommendation? Which version was used?
* What risk, execution and capital constraints applied? What would make me not take the trade?
* What decision did I actually make, including a decision to abstain?

For a deterministic rule, expose its inputs and the conditions that passed or failed. For a statistical or machine learning model, techniques such as feature attribution and sensitivity analysis can help investigate what influenced its output; these depend on the model and the chosen reference, and do not establish causation. For an LLM interpretation, require claims to reference the measurements and distinguish facts from inferences. A fluent explanation generated after a model has produced a score may not faithfully describe why the score was produced. Test whether explanations remain faithful when the relevant evidence changes, and keep the actual decision path recorded.

After the trade, attach the real fills, costs and outcomes as a separate record. Don't rewrite the original explanation once you know what happened. This helps distinguish a bad calculation, a bad interpretation, a poor execution and an unfavourable outcome from a reasonable decision. A good explanation is not a guarantee of a good outcome; a repeatable and auditable decision is something we can investigate and improve.

**Try it:** Use the [decision journal](decision-journal.csv) to record an outcome-blind decision on two hypothetical candidates, including rejected alternatives and contradictory evidence. Revisit it only after the outcome is available. What could you verify about the original decision without using hindsight?

### What changes when the market is open?

Imagine a stock rises from ₹100 to ₹105 by 3:20 PM. Your historical signal uses a 5% daily gain and the final close. If you make your decision at 3:25 PM, the final close is still unknown. Price, volume and closing location can all change between that time and the close. If you use the final daily data in historical research, label that as an end-of-day study and do not pretend it reproduces your live 3:25 decision.

A portfolio backtest also needs to simulate the sequence of orders. Suppose a signal appears for A, B and C while all available capital is committed. Only after an existing position is actually sold and funds are available may another entry be possible under your cash rules. It is easy for a retrospective study to count a profitable hypothetical trade that the real portfolio could not take.

### What time of the day should we trade?

There is no single best time to trade. This is another question where I think we should start with the strategy rather than start with a rule someone else follows.

A person trading an opening-range breakout may need to be present shortly after the market opens. Someone looking for a stock to continue moving over the next few days may prefer to observe how the stock behaves through most of the session before making a decision. A long-term investor may be far more concerned about valuation, liquidity and execution costs than about whether the order is placed in the morning or afternoon.

All three can have good reasons for trading at different times. None of those reasons establishes that a particular window will be profitable.

#### Why time of day can matter

Markets do not necessarily behave in the same way throughout a trading session. Overnight announcements may affect prices at the open. Later in the session, more information becomes available about the day's trading activity. Near the close, some market participants may adjust positions or execute orders tied to benchmarks or the end of a session.

A 2020 study, [Intraday Variability and Trading Volume: Evidence from National Stock Exchange](https://doi.org/10.1177/0972652720930586), reported higher volume, volatility and trade counts around the opening and closing minutes in its NSE sample. Research on [US equity intraday seasonality](https://doi.org/10.1371/journal.pone.0165057) also found that intraday volume profiles changed over time. These are observations about particular markets and periods, not trading rules. Higher activity is not the same as a better opportunity, a smaller spread or a guaranteed fill. The pattern can vary by instrument, event, venue and market regime.

| Trading window | What may be happening | Examples of ideas to investigate | What can go wrong |
| --- | --- | --- | --- |
| Opening period | Overnight information enters prices; gaps and rapid price discovery | Opening-range breakouts, gap continuation or gap reversal | Price moves quickly; spreads and execution uncertainty can be high |
| After the initial opening period | Some early moves persist while others reverse; more intraday evidence is available | Trend continuation, failed breakout, pullback or recovery | Waiting may mean missing the initial move; apparent confirmation can fail |
| Middle of the session | Participation may be lower on some days; ranges may form or break | Mean reversion, consolidation, event-driven opportunities | Low liquidity, weak follow-through or an unexpected news event |
| Late session | More of the day's price and volume behaviour is observable; closing-related flows may emerge | Late-session continuation, closing strength, next-session hypotheses, rebalancing | Less time to enter or correct mistakes; overnight gap risk if holding |
| Outside regular trading hours, where available | Different participants, news and market structure | Event responses or other session-specific strategies | Different liquidity, spreads, order rules and data coverage |

The windows are relative to the relevant exchange session, not universal clock times. Not every market has a conventional opening or closing period. Check the exchange calendar, trading segment, auctions, special sessions, order rules and broker cutoffs before implementing a time-based rule. An auction or official closing price must not be treated as a price that was necessarily attainable by an earlier order.

#### The time of a signal is not necessarily the time to trade

It helps to separate four times: when a signal becomes observable, when we make the decision, when we submit the order, and when the trade actually fills. The intended exit time is another separate decision. A strategy may generate a signal at the end of one session but execute in the next, for example. If the strategy needs a completed daily candle, we cannot assume its final values were available five minutes before the close.

For the short-term equity continuation ideas I am investigating, I prefer to review candidates towards the end of the session. I can observe the sequence of advances, pullbacks, recoveries and participation during much of the day. That gives me more evidence than I have near the open. But it comes with a trade-off: the stock may already have moved too far, and there is less time to execute. If I hold overnight, the next opening price can be very different from the preceding close. This is a preference and a research hypothesis, not evidence that late-session entry is superior.

Someone investigating a different strategy may reasonably choose a different window. And if the required evidence is missing, the order cannot be executed sensibly or no opportunity meets the rules, there is no need to trade that day.

#### How would we find out which window works for a strategy?

Suppose we want to investigate whether buying a stock earlier or later in a session gives us a better chance of achieving a further 3% return. First define what 3% means: a target touched after entry, a return at a fixed exit time, or a realised return under actual target and stop rules. These are not interchangeable.

| Step | What to do |
| --- | --- |
| 1. Define the question | Choose the eligible universe, hypothesis, target, stop, holding horizon and allowable order types before testing. |
| 2. Define the windows | For example, 30 minutes after open, mid-session and 15 minutes before the relevant session closes. Treat these as examples, not recommended times. |
| 3. Freeze the available evidence | Use only completed observations and data that were actually available at each decision time. Compare accumulated volume with earlier sessions at the same elapsed time, not with full-day volume. |
| 4. Make the comparison fair | Keep the objective, holding-time definition, costs and risk constraints comparable. For a fixed elapsed-time horizon, later entries may encounter different overnight exposure; for a common exit, the holding lengths differ. Report those differences. |
| 5. Separate selection from timing | First compare alternative feasible entry times for a common cohort identified before the earliest tested entry. Then, separately, compare complete strategies that may select different stocks at each window. Do not build the common cohort using stocks chosen at the latest window. |
| 6. Simulate execution | Model the next attainable entry, spreads, slippage, partial fills, order expiry, available capital and exit constraints. If reliable data is missing, say so. |
| 7. Compare outcomes and uncertainty | Examine opportunity count, fill rate, net expectancy, downside, drawdown, time in position, missed trades and risk exposure, not just target-hit rate. |
| 8. Challenge and validate | Record every window tested, use chronological holdouts, examine different market regimes and account for the dependence of repeated observations on the same stock or day. |
| 9. Observe in real time | Freeze the chosen policy before forward testing. Record missed or delayed decisions and actual operational constraints. Paper trading is an option; real-money testing is not a requirement. |

Here is a simple invented example of why the hit rate is not enough. Suppose the same predefined exit policy, position sizing and costs give the following average outcomes for filled trades. All quantities are hypothetical. Costs are round-trip percentages of entry capital; averages are arithmetic, not compounded portfolio returns.

| Entry window | Filled trades | Winning trades | Mean gain | Mean loss (magnitude) | Cost per trade | Net average return |
| --- | --- | --- | --- | --- | --- | --- |
| Early | 200 | 55% | 2.0% | 2.5% | 0.20% | -0.225% |
| Middle | 160 | 45% | 3.0% | 1.5% | 0.20% | +0.325% |
| Late | 100 | 60% | 2.0% | 3.0% | 0.20% | -0.20% |

The late window wins most frequently, but its average return is negative. The middle window has a positive average in this illustration despite winning less frequently. We still cannot conclude it is better: we need to examine uncertainty, unfilled orders, opportunities per session, portfolio constraints, drawdowns, overnight exposure and independent test results. These numbers are not observed trading performance and do not establish an optimal time of day.

The example also shows why testing every minute of the day and then selecting the best-looking result is dangerous. The more windows we try, the easier it becomes to discover a favourable-looking result by chance. Decide which windows have a plausible reason to work, and reserve data you have not used to choose them.

#### What works for you is part of the strategy

A strategy must fit the way we can actually trade. Can I consistently review the evidence at the required time? Is my data fresh enough? Can I respond to an order rejection? Can I monitor positions, or do I have predefined controls? Am I comfortable with the holding period and the risks it involves? A strategy that requires continuous attention may be a poor fit for someone who can only review the market twice a day. That does not mean the strategy itself is bad.

**Try it:** Choose a strategy that interests you. Write down why you think its entry window matters, what information must be available at the time, and what would persuade you to reject that window. Compare two or three predefined alternatives using the same objective and documented assumptions. Keep a decision journal, including days when you do not trade. This is how we turn a preference into a question we can investigate.

Knowing when to trade, like knowing when to combine notes in music, is a skill developed through observation, practice and evidence. We don't need to find a time that works for everyone. We need to understand why a particular time may work for a particular strategy, and whether that process is repeatable for us.

### Paper trading versus real trading: what do we actually learn?

Paper trading allows us to make decisions as a market unfolds without putting real money at risk. In a historical backtest, the full history already exists, although the simulator must hide information not yet available. In forward observation or paper trading, future outcomes have not yet happened. That makes it useful for learning how a process behaves in real time. But the orders and fills are still simulated.

| Stage | What it teaches | What it cannot establish |
| --- | --- | --- |
| Historical backtest | How a frozen strategy would have behaved under historical assumptions | Whether those conditions will continue or simulated fills are attainable |
| Forward observation / shadow mode | Whether signals arrive on time, data is fresh, decisions are consistent and real-time workflow is manageable | Whether actual orders will fill |
| Paper trading | Whether a simulated portfolio and order process behave as intended on incoming data | Actual fills, real losses, market impact and the psychology of risking capital |
| Controlled live trading | Actual order handling, costs, slippage and our behaviour when money is involved | Long-run profitability from a few trades, or safety at a larger position size |

For example, a simulator might fill 100 shares at ₹100 when that price appears. In the real market only 30 shares may be available at ₹100 and the next 70 at ₹101. A market buy that reaches those displayed orders would cost ₹100.70 per share on average, assuming no change in the book while the order executes. A buy limit at ₹100 could instead receive only 30 shares or fewer, depending on available liquidity and queue priority. If the intended exit is ₹103, the simulated gain is 3%, while the gross gain on the ₹100.70 average entry is about 2.28%, before other costs. This is an invented example, not an estimate of typical slippage. It shows how a small difference in execution can matter.

Paper simulators differ in how they model fees, latency, order-book depth, partial fills and orders resting in a queue. Some are quite sophisticated; others use much simpler assumptions. Read the documentation. For examples of the distinction between replay and forward simulation, see [TradingView's demo documentation](https://in.tradingview.com/support/solutions/43000754966-demo-features-on-tradingview/) and [QuantConnect's paper trading documentation](https://www.quantconnect.com/docs/v2/cloud-platform/live-trading/brokerages/quantconnect-paper-trading). Check availability and market-data permissions for the intended exchange and use.

The other difference is human. I can tell myself I will follow the rules when there is no money involved. When a real position moves against me, or a stock I rejected rises sharply, my reaction may be different. Paper trading is an opportunity to practise recording decisions and following rules, but it cannot fully recreate the feeling of losing one's own money. Live trading reveals things a simulator cannot, while also carrying the possibility of real financial loss.

I do not think anyone needs to risk money just to learn quantitative research. Paper trading, shadow decisions and replay are useful and can remain the right choice indefinitely. If I choose to trade live, I need a risk budget, predefined exit and exposure controls, a way to stop trading, and capital whose loss I can afford. Position size should not increase simply because I had a good week in a simulator or a few profitable trades. Even a small successful live test does not establish that a larger order will behave the same way.

**Try it:** Record the same signal in a historical simulation, a real-time shadow journal and, if you have one, a paper account. Compare decision timestamps, intended and simulated prices, assumptions, missed signals and reasons for not trading. You need not place a real order to do this exercise.

### Winning a trade is not the same as making a good decision

![Decision quality and outcome are separate](../images/decision-quality.svg)

Figure 13.Decision quality and outcome are separate

Suppose I buy a stock and make 3% the next day. I am happy. But what have I learned? Did I select the stock for reasons supported by evidence? Was the entry consistent with my plan? Or did an unexpected event happen overnight that made me money anyway?

If I take another trade using the same process and lose money, it doesn't automatically mean the approach has failed. A good decision, made with the information available, can have an unfavourable outcome. A poor decision can make money. That last combination is especially dangerous because it can reinforce behaviour I should be correcting.

Quality of decision is not determined by whether the decision conformed to a rule alone. The rule itself must be justified, evaluated and monitored. If a well-followed process has persistently poor outcomes or unexpected losses, investigate it. Consistency is useful because it makes the process testable, not because it guarantees success.

### What repeatability actually means

| At the time of a decision | After the outcome is known |
| --- | --- |
| Use the same definitions, data cutoff and version of rules | Compare outcomes using the predeclared definitions |
| Record the eligible candidates and rejected alternatives | Examine whether rejected opportunities reveal a problem |
| Record the reasons for selecting, buying, not buying and exiting | Separate process failures, model failures and normal uncertainty |
| Record constraints, available capital and what is unknown | Investigate slippage, errors, risk and changed market conditions |
| Freeze the evidence and decision before observing outcomes | Propose changes; validate them independently before adoption |

A repeatable process is not the same as repeatedly buying similar charts. It means there is a traceable decision procedure that can be reproduced or reviewed. For a discretionary step, record the evidence and the interpretation, test agreement across repeated readings, and preserve uncertainty. For an automated step, test deterministic code and exact input versions.

### Review failures, rejected opportunities and missed trades

For a selected stock that failed to move, reconstruct the decision using only the information available then. Compare it with selected stocks that succeeded and with similar stocks you rejected. Were the observations actually different? Did the explanation apply equally well to both? Was there a selection failure, entry failure, portfolio constraint, exit problem, or ordinary randomness? You may not be able to identify the cause from the available information. Write that down instead of inventing a narrative.

This is one of the reasons I am not adding new trading capital at present. I want to understand and improve selection and execution with the capital already allocated. Increasing the number of trades does not automatically increase learning. A carefully reviewed trade, or a properly investigated decision not to trade, can be more valuable than several poorly documented trades.

**Try it:** Use the [decision journal template](decision-journal.csv) to document an observation without trading. Record what you knew, your hypothesis, the evidence against it, your planned action and when you would review the outcome. Leave the outcome columns blank until the horizon has passed. Review the decision before you review the profit.

## 13. The human side of trading

Think about something you wanted to learn at some point in your life. Playing a musical instrument, learning a new language, running a marathon or perhaps learning to program.

You started with a lot of enthusiasm. You bought books, watched videos, spoke to people who were good at it and spent considerable time learning.

How many of those things did you actually continue doing?

I think this is an important question when we talk about learning Quant.

There is no shortage of material telling us what to learn, which indicators to use, how to build trading strategies or how to backtest them. But there is very little discussion about what it takes to sustain this journey.

How do we keep ourselves motivated? How do we deal with disappointments? How do we know we are getting better? What happens when we put in a lot of effort and have very little to show for it?

And unlike many other things we learn in life, trading has an additional complication. We can lose money in the process of learning.

### The Progress Principle: we all need small wins

I have always liked the idea of the Progress Principle, something Tomasz Tunguz has written about in his article [The Antidote to Burnout is Progress](https://tomtunguz.com/burnout/).

The concept comes from the work of Teresa Amabile and Steven Kramer, who studied people's experiences at work. Their research found that a sense of advancement in work people cared about had a significant influence on their motivation.

It doesn't always have to be a big achievement. Small wins matter.

Think about your own experiences at work. There are days when you work for ten hours and go home feeling frustrated. There are other days when you solve one problem that has been bothering you for a week, and you go home feeling good.

What makes the difference? Often, it is the feeling that you have moved forward.

I think learning Quant is no different.

Imagine spending weeks learning technical indicators, reading books, collecting data, building a trading system and running hundreds of experiments. At the end of it, you are still not sure which stock to buy tomorrow.

It can be quite frustrating.

This is one of the reasons I chose to explore short-cycle trading. I wanted a relatively short feedback loop. I wanted to make a decision, observe what happened over the next few days, understand what I got right or wrong and go back to learning.

I needed those small wins to keep myself going.

But there is a danger here. What happens if the only win we recognise is making money?

We may start trading because we need that feeling of progress. We may take a trade even when we are not convinced about the opportunity. A day without a trade starts feeling like a wasted day.

Over time, I have come to appreciate that there are different kinds of wins.

Understanding why a stock did not move as I expected is a win. Discovering that something I believed for weeks was wrong is a win. Finding a mistake in my research is a win. Being able to look at a chart today and see something I would not have noticed a month ago is a win.

Even deciding not to trade can be a win.

Of course, the objective of trading is eventually to make money. We cannot keep losing money and tell ourselves that we are learning. But during the learning process, we need ways of recognising progress beyond our profit and loss statement.

### Are we getting better?

This is a surprisingly difficult question to answer.

Suppose you made money on eight out of ten trades last month. This month, you made money on only five out of ten.

Have you become a worse trader?

Maybe. Maybe not.

What if you took unnecessary risks last month and happened to be lucky? What if your decisions this month were better, but the market conditions were less favourable?

Imagine two people learning to trade.

One makes money buying a stock based on a recommendation from a friend. The other spends time researching a stock, understands the opportunity, manages the risk and still ends up losing money.

Who has made more progress in learning to trade?

The problem with financial markets is that the quality of a decision and the outcome of that decision do not always agree.

This is something we need to get comfortable with.

We should certainly measure financial performance. But we should also ask whether we are becoming better at identifying opportunities, interpreting evidence, recognising risks and making decisions.

Otherwise, we may end up rewarding ourselves for bad decisions and punishing ourselves for good ones.

### The things we don't normally associate with trading

I came across an interesting post that discussed some of the things traders should study: Stoicism, probability, game theory, behavioural psychology, market microstructure, journaling and selective aggression.

It made me think about how narrow our understanding of learning to trade can sometimes be.

We spend hours trying to understand RSI, MACD, moving averages and volume. How much time do we spend trying to understand ourselves and the other people participating in the market?

#### Stoicism: not everything is in our control

You spend two hours researching a stock. You look at its price movements, volume, financial information and market conditions. You are reasonably convinced about the opportunity and decide to buy.

The following morning, it opens 4% lower.

How do you react?

Do you get angry? Do you start questioning everything you have learned? Do you immediately look for another stock to recover the money?

One of the ideas I find useful in Stoicism is the distinction between what is within our control and what is not.

I can control the research I do. I can decide which opportunities I participate in, how much capital I risk and how I respond when things change.

I cannot control what the market does tomorrow.

That does not mean I should simply accept every loss without questioning it. There may be something wrong with my research or my decision. I need to investigate that.

But there is little value in spending my energy being upset about something I cannot change.

This is much easier to understand when reading a book than when watching your own portfolio lose value.

#### Probability: learning to live with uncertainty

Most of us like certainty.

We want to know whether a stock will go up tomorrow. We want to know whether the strategy we have spent months building will work. We want someone to tell us that we are making the right decision.

Unfortunately, markets don't offer us that certainty.

Even if we have researched a strategy with a historical win rate of 70%, the next five trades could all result in losses.

Imagine experiencing those five losses after spending months building the strategy.

Would you still believe in it? Would you change the parameters? Would you abandon it and start looking for a new strategy?

Understanding probability mathematically is one thing. Developing the ability to make decisions under uncertainty is another.

We need both.

#### Game theory: there are other people playing this game

When we look at a stock, we usually look at it from our own perspective.

I think the stock will go up. I want to buy it at this price. I want to make a certain percentage of profit.

But who is selling the stock to me?

Why might someone be willing to sell when I am convinced that it is a good opportunity?

Perhaps they bought it a month ago and are happy with their returns. Perhaps they need to reduce their exposure to a particular sector. Perhaps they have a completely different view of the company. Perhaps they operate on a different timeframe.

We are all looking at the same stock, but we are not necessarily playing the same game.

Game theory is an interesting subject to explore because it encourages us to think about situations where our outcomes depend partly on the decisions of others.

We cannot know what everyone else is thinking. But recognising that other participants have different objectives, constraints and timeframes changes the way we look at markets.

#### Behavioural psychology: we have patterns too

As Quant traders, we spend a considerable amount of time looking for patterns in data.

What about the patterns in our own behaviour?

Have you ever decided not to buy a stock, watched it go up the following day and regretted your decision?

What did you do the next time you encountered a similar opportunity? Were you a little less patient? Did you ignore something that would normally have stopped you from buying?

Or consider what happens after a few successful trades. Suddenly, the strategy seems better than it did a week ago. We become more confident. We may even start increasing our position sizes.

Nothing about the quality of our research may have changed. Our recent experience has changed.

There are names for many of these behaviours: recency bias, confirmation bias, loss aversion, overconfidence and fear of missing out.

Knowing their names is useful. Recognising when we are doing these things is far more useful.

Perhaps, alongside studying stock behaviour, we should spend some time studying our own trading behaviour.

#### Market microstructure: what is happening behind the chart?

A green candle. A red candle. A sudden increase in volume.

It is easy to forget that these are the results of decisions being made by different market participants, including automated systems.

Why are some buyers willing to pay higher prices? Why does a stock sometimes stop falling even when there is considerable selling? Why does a relatively small amount of trading sometimes move the price significantly?

Understanding liquidity, order flow, spreads and how trades take place helps us look beyond the visual patterns on a chart.

We begin to ask different questions.

Instead of simply noticing that a stock has gone up by 3%, we start wondering what happened during that movement. What does the available evidence tell us? What are we assuming?

We may not always find an answer. But we become more aware of the difference between what we observe and what we think is happening.

#### Journaling: have a conversation with your past self

Imagine going back to a trade you took three months ago.

You know the stock, the entry price, the exit price and how much money you made or lost.

But do you remember why you bought it?

What were the other stocks you were considering? What did you see in this particular stock? Were there things you were concerned about but chose to ignore?

A trading journal is an opportunity to capture what we were thinking when we made a decision.

Not what we think we were thinking after we know the outcome.

I find the second part particularly important. Once we know that a stock has gone up, we can usually find several convincing reasons why it went up. Would we have identified those same reasons before it happened?

We should also record some of the opportunities we decided not to pursue. There is much to learn from those decisions.

Imagine having a year's worth of such observations. We would have a rather interesting dataset about ourselves, not just about the markets.

#### Selective aggression: sitting on your hands

Imagine spending several hours analysing the market and coming to the conclusion that there is nothing worth buying today.

What do you do?

Close your laptop?

It sounds simple, but there is something uncomfortable about putting in all that effort and doing nothing.

We like to act. We like to feel productive. We want something to show for the time we have spent.

Markets have no obligation to provide us with a good trading opportunity every day.

The idea of selective aggression is interesting because it involves developing two seemingly opposite abilities. The patience to wait for the right opportunity and the confidence to act when it presents itself.

Acting does not mean taking excessive risk. It means being prepared to make a decision when the evidence supports it, within the limits we have set for ourselves.

Sometimes the best trading decision for the day is not to trade at all.

We should be comfortable with that.

### Reading books does not make us traders

I enjoy reading. One of the pleasures of learning Quant has been discovering books on subjects I had never explored before.

But there is a difference between understanding something when an author explains it and being able to recognise it ourselves.

Take accumulation and distribution, for example.

An author shows us a chart, explains the price and volume movements and tells us how the stock subsequently behaved. It all makes sense. We turn the page feeling that we have understood the concept.

The following day, we look at a stock that is actually trading. Is it undergoing accumulation? Is it distribution? Is it just moving sideways?

Suddenly, things are not so obvious.

Think about learning to swim. You can read about breathing techniques, watch videos and understand the mechanics of swimming. At some point, you need to get into the water.

We need to create similar opportunities to practise what we are learning about markets.

Replay historical charts without looking at what happened next. Observe stocks as they move through the trading session. Compare stocks that behaved similarly but produced different outcomes. Write down your interpretation and revisit it later.

Much of this practice can be done without risking money.

And when something we thought we understood turns out to be more complicated, that is not wasted effort. We have discovered something we need to learn better.

Another small win.

### Building trust in ourselves

Coming from a technology background, I initially thought that having better data, more sophisticated systems and access to AI would give me a significant advantage.

I still believe these things are useful. But I am beginning to appreciate another problem.

Imagine that your trading system recommends a stock. You have spent months developing it. You have access to historical research, technical indicators and a detailed explanation of the opportunity.

Are you comfortable putting your own money behind that decision?

What happens after three consecutive losses?

Building a system and developing trust in that system are different things.

I think trust develops gradually, as we understand why the system behaves the way it does, where it fails, what we have tested and what we have not.

It also comes from learning to recognise when the evidence is insufficient.

There is a difference between blindly trusting a system and having enough understanding to decide when to trust it.

No amount of confidence in ourselves or our technology should prevent us from questioning our approach when the evidence changes.

### Give yourself time

I started this journey at the age of 50, after spending more than 25 years in technology.

One of the interesting things about starting something new at this stage of life is that you go from being someone with considerable experience in one field to being a beginner in another.

There is something enjoyable about that. There is also something uncomfortable about it.

You want to learn faster. You want to connect the dots. You want to use everything you already know to accelerate the journey.

But some things take time.

Understanding how markets behave across different conditions takes time. Developing judgement takes time. Experiencing the consequences of our decisions and learning from them takes time.

We should not put ourselves under unnecessary pressure to become profitable within a particular number of months. Nor should we risk more capital simply because we want to learn faster.

There is value in slowing down, revisiting something we read a few months ago and discovering that we understand it differently today.

That is progress too.

### Something to try

At the end of every week, alongside reviewing your trading performance, spend a few minutes asking yourself these questions.

- What did I learn this week that I didn't know last week?
- Did I change my mind about anything?
- Which decision am I most satisfied with, irrespective of its outcome?
- Did I take any trades simply because I wanted to trade?
- Is there something I am repeatedly getting wrong?
- What is one thing I want to understand better next week?

Keep a record of your answers.

Come back to them after a few months. You may discover that you have made considerably more progress than you thought.

### Some interesting reading

There are several subjects here that are worth exploring independently of trading.

- [The Antidote to Burnout is Progress](https://tomtunguz.com/burnout/) by Tomasz Tunguz
- [The Power of Small Wins](https://hbr.org/2011/05/the-power-of-small-wins) by Teresa Amabile and Steven Kramer
- The Progress Principle by Teresa Amabile and Steven Kramer
- Thinking in Bets by Annie Duke
- Trading in the Zone by Mark Douglas
- The Mental Game of Trading by Jared Tendler
- The Daily Trading Coach by Brett Steenbarger
- Meditations by Marcus Aurelius
- The Psychology of Money by Morgan Housel
- Peak by Anders Ericsson and Robert Pool

You don't need to read all of these before you start trading. Pick something that addresses a difficulty you are currently experiencing.

Sometimes, the next book we need to read may have very little to do with financial markets.

## 14. How to learn Quant: different paths, shared questions

There isn't a universal syllabus or a fixed number of months after which someone becomes a profitable trader. A learning path should start from the background and problem of the learner. You can revisit earlier chapters many times. The more you learn about markets, the better your questions about statistics, tools and modelling become.

![A non-linear learning loop connecting market knowledge, research, engineering, risk and trading](../images/learning-loop.svg)

Figure 14.A non-linear learning loop connecting market knowledge, research, engineering, risk and trading

| Starting point | Initial focus | First practical milestone |
| --- | --- | --- |
| Software / data engineering | Market mechanics, finance, statistics, research design | A reproducible event study with honest timing and data checks |
| Discretionary trading | Programming, explicit definitions, measurement and validation | Translate one familiar setup into a testable specification |
| Mathematics / statistics | Instruments, market data, microstructure, implementation constraints | Simulate a realistic decision and explain its economic motivation |
| Finance / investment analysis | Programming, systematic comparisons, point-in-time data | Test a fundamental or factor hypothesis without leakage |
| Starting from scratch | Basic markets, returns, probability and a little programming | Calculate and explain simple returns and a baseline comparison |

### Which skills matter for the role you want to pursue?

A common mistake is to learn a collection of tools without knowing which problem you want to solve. There is no reason for every Quant to learn every technique or programming language in the same depth.

| If you want to focus on... | Build depth in... | A practical exercise |
| --- | --- | --- |
| Research | Probability, statistics, time-series analysis, experimental design and market knowledge | Compare an idea with a baseline, then test it on a period not used for development |
| Model development | Mathematics, econometrics, feature design, model evaluation and uncertainty | Compare a simple rule and a predictive model using the same decision-time information |
| Engineering and execution systems | Data quality, programming, APIs, testing, latency and recovery from failures | Build a small replayable calculation or simulate a partially filled order |
| Trading | Instrument behaviour, liquidity, risk, decision-making and actual execution constraints | Record timestamped paper decisions, including the reasons for not trading |
| Risk and portfolio management | Exposure, correlation, position sizing, scenarios and capital constraints | Calculate the impact of simultaneous adverse moves across hypothetical positions |

If you are an independent learner, choose a manageable project that exposes you to these responsibilities without requiring you to become an expert in all of them at once. The capability map in [Chapter 1](#what-does-it-take-to-practise-quantitative-trading) helps you identify which area needs attention next.

### A practical curriculum to work through

| Exercise | What to produce | How to know you learnt something |
| --- | --- | --- |
| 1. Returns and data | A small table of daily returns with verified dates and instruments | Reproduce a calculation manually and explain a corporate-action issue |
| 2. Market mechanics | A worked order book and trade example | Explain the difference between a quote, trade, delta and OHLCV |
| 3. Indicator literacy | Formula, context and limitations for three measurements | Explain when they disagree and when they are redundant |
| 4. Strategy composition | A one-page hypothesis and complete strategy specification | State what would disprove the idea and what data is needed |
| 5. Research experiment | A baseline, counts, outcomes, costs and time split | Reproduce the result and identify potential biases |
| 6. Risk and portfolio | A hypothetical equity curve, risk budget and adverse scenarios | Explain why a high win rate can still lose money |
| 7. Paper / shadow decisions | Timestamped decisions without capital | Compare planned decisions with observed outcomes; log missing information |
| 8. Review and learning | Case comparisons and revised hypotheses | Identify what changed, what didn't and what remains unknown |

These are exercises rather than requirements to progress to live trading. You can learn a great deal without risking any money. Before considering live use of any strategy, establish a risk policy, verify legal and operational requirements, test independently, understand realistic costs and monitor failures. There is no mandatory sample count or duration that proves readiness. A longer test may still be inadequate if it has only seen one market condition.

### A strategy research worksheet

Use this before writing the first line of a backtest. A [Markdown worksheet](strategy-worksheet.md) is included for copying into your own repository.

| Field | What to write |
| --- | --- |
| Question | What phenomenon am I investigating? |
| Mechanism | Why might the opportunity exist? What else could explain it? |
| Universe and timeframe | What is tradable, and at what times? |
| Information boundary | Exactly what is known when the decision is made? |
| Measurements | Definitions, units, history, source and missing-data policy |
| Baseline | What is the meaningful alternative? |
| Entry / exit | Orders, fill assumptions, target, stop, time horizon |
| Risk | Allocation, costs, liquidity, concentration and failure handling |
| Validation | Development, independent test, uncertainty and regime checks |
| Rejection | What result or operational limitation would make me abandon the idea? |

Do the exercise for two unrelated ideas. This prevents you from thinking that the first kind of trading you learnt is the entire field.

## 15. Learning from books and resources

I started by reading about quantitative trading, then moved towards books explaining price and volume behaviour. I found that knowing how a measurement is calculated and knowing how experienced traders interpret it were two different things. Below is a learning library, with the question each book can help you explore. The takeaways are my learning themes, not claims that every technique in a book is empirically validated. Read the source, reproduce examples where possible and test independently.

### Quantitative thinking and research

| Book / resource | How to use it |
| --- | --- |
| Rishi K. Narang, [Inside the Black Box](https://onlinelibrary.wiley.com/doi/book/10.1002/9781118662717) | Understand how alpha, risk, portfolio construction and execution fit into a systematic investment process. Draw the responsibilities separately. |
| Ernest P. Chan, [Quantitative Trading](https://www.wiley.com/en-in/quantitative-trading-how-to-build-your-own-algorithmic-trading-business-2nd-edition-p-9781394378043) | Study practical strategy development, data and backtesting. Ask how costs and biases affect a simple historical result. |
| Stefan Jansen, [Machine Learning for Trading](https://github.com/stefan-jansen/machine-learning-for-trading) | Work through reproducible modelling examples. Compare a simple baseline and a model with an ordered test split. The [book site](https://ml4trading.io/) offers further material. |
| Bailey, Borwein, López de Prado and Zhu, [The Probability of Backtest Overfitting](https://scholarworks.wmich.edu/math_pubs/42/) | Understand why the best of many backtests may fail. Keep a record of all experiments and research choices. |
| Moskowitz, Ooi and Pedersen, [Time Series Momentum](https://www.aqr.com/insights/research/journal-article/time-series-momentum) | Distinguish an instrument's own past returns from relative momentum across instruments. Study the actual horizons, instruments and assumptions before applying conclusions elsewhere. |

### Learning to interpret market behaviour

| Book / resource | What I took away, and a way to explore it |
| --- | --- |
| Anna Coulling, [A Complete Guide to Volume Price Analysis](https://www.annacoulling.com/a-complete-guide-to-volume-price-analysis-by-anna-coulling/) | Effort versus result. Compare trading activity with price progress and retention. Examine high-volume moves that fail and low-volume moves that continue. Treat participant intent as an inference. |
| Rayner Teo, *The Ultimate Guide to Price Action Trading* | Read advances, corrections, ranges, breakouts and failures in sequence. Study cases in which accumulation-like behaviour does not lead to a rally. |
| Harry Boxer, [Profitable Day and Swing Trading: Using Price/Volume Surges and Pattern Recognition to Catch Big Moves in the Stock Market](https://onlinelibrary.wiley.com/doi/book/10.1002/9781118835081) | Look at participation during surges and pullbacks, rather than evaluating an isolated volume spike. Reconstruct a surge, a pullback and the subsequent attempt to continue without revealing outcomes first. |
| Brian Shannon, [Maximum Trading Gains with Anchored VWAP](https://books.google.com/books/about/Maximum_Trading_Gains_with_Anchored_VWAP.html?id=Krgo0AEACAAJ) | Study the volume-weighted cost reference from significant events. Record why each anchor was selected and when the event could first be recognised. A hindsight-selected anchor invalidates a point-in-time comparison. |
| Steve Woods, *Float Analysis: Powerful Technical Indicators Using Price and Volume* | Consider activity relative to the available float. Distinguish share turnover from unique shares changing hands; the same shares can trade repeatedly. Verify float definitions and historical accuracy. |

My interpretation of these books is that they have helped me connect pieces of evidence that I previously studied in isolation. The research task is to establish whether those connections improve my decisions, rather than just make my descriptions more convincing. I still need to investigate contrasting cases, including ones that contradict the authors' illustrative patterns.

### Additional subjects to explore

For order flow and microstructure, start with exchange documentation and the mechanics of orders. Larry Harris's [Trading and Exchanges: Market Microstructure for Practitioners](https://academic.oup.com/book/52292) is a more structured starting point than short clips promising a secret footprint signal. For uncertainty and decision-making, study introductory probability and behavioural economics before applying labels to yourself or other market participants. For derivatives and fixed income, John C. Hull's *Options, Futures, and Other Derivatives* provides a deeper route into pricing and hedging. These are suggested further readings, not books I am claiming to have completed.

### Data, documentation and exercises

* [NSE daily reports](https://www.nseindia.in/all-reports), [historical reports](https://www.nseindia.in/static/resources/historical-reports-capital-market-daily-monthly-archives) and [market data subscription information](https://www.nse.in/static/market-data/real-time-data-subscription): examine source definitions, coverage and licensing.
* [Investor.gov order types](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders) and [stop-order risks](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15): general concepts; these are US educational resources, not instructions about Indian broker rules.
* [Kenneth French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html): explore factor returns and methodology, not a substitute for NSE equity data.
* [Python tutorial](https://docs.python.org/3/tutorial/), [NumPy documentation](https://numpy.org/doc/), [pandas documentation](https://pandas.pydata.org/docs/) and [scikit-learn documentation](https://scikit-learn.org/stable/): learn what is needed for a particular experiment.
* [Learning lab](README.md): synthetic prices, a tested Python example, a strategy specification and a decision journal. No live data or trade execution.

## 16. My learning journey so far

When I started, I thought I was learning a subject that combined mathematics, programming and finance. I am beginning to appreciate how much of it involves understanding markets, asking good questions, learning to interpret evidence, protecting capital and understanding my own behaviour.

My advantage in building technology is real. But the ability to build a scanner does not tell me which measurements belong in that scanner. The ability to test a million combinations does not tell me which combinations are meaningful. LLMs help me learn and build faster, but outsourcing domain understanding to them was a mistake.

For now, I have deliberately kept my trading capital constrained and am concentrating on improving selection and execution. The objective is to learn why certain decisions worked, why others did not and whether the process is genuinely becoming better. I haven't established a consistently profitable strategy, and I don't want to confuse the progress in building a platform with that goal.

### What I want to understand better next

The areas below are an honest learning agenda, not a promise of what a system will do.

* Read price, volume, turnover, corrections and recovery in chronological context; challenge interpretations using contrasting cases.
* Learn market microstructure and actual order flow, including data requirements and limitations in Indian cash equities.
* Improve statistical research, including uncertainty, dependence, multiple testing, independent validation and changes in market conditions.
* Understand capital allocation, portfolio risk, execution and exits in more depth.
* Develop the ability to evaluate LLM-assisted interpretations and decisions using frozen evidence, comparison groups, cost and latency.
* Study my own decision-making through journals and controlled feedback rather than judging myself by the outcome of one trade.
* Explore strategy families outside short-term equity momentum, including relative value, factors and other markets, before assuming one approach is universal.

Over the last several months, my routine has been fairly simple. Eat. Sleep. Learn. Code. Backtest. Trade. Repeat. Often twelve hours a day, seven days a week. This is a description of how deeply I got drawn into the problem, not advice on how many hours someone should work.

In many ways, I feel as though I am starting my career all over again, back in 1998. Except this time, I have an extraordinary set of tools to help me learn.

Perhaps that is the real advantage of AI. Not that it knows which stock will rise tomorrow, but that it allows someone willing to put in the effort to explore a new domain, learn, experiment and build at a pace that would have been difficult to imagine a few years ago.

Knowing the notes is a beginning. Learning to put them together takes practice. Finding out whether the composition works takes evidence. And there is still a great deal of music to learn.

## Glossary: a quick reference

| Term | Meaning |
| --- | --- |
| Alpha / beta | Model-dependent unexplained return / sensitivity to market exposure |
| Ask / bid | Quoted selling price / quoted buying price |
| Backtest | Simulation of a historical decision process under specified assumptions |
| Baseline | A comparator against which evidence or performance is assessed |
| Bhavcopy | Exchange end-of-session report; not an intraday data feed |
| Calibration | Agreement between predicted probabilities and observed frequencies |
| Carry | Expected holding return related to yield, funding or roll under stated assumptions |
| Corporate action | Event such as a split, dividend, merger or bonus issue affecting security data |
| CVD | Cumulative signed aggressor volume from a chosen anchor |
| Drawdown | Decline in portfolio value from a preceding peak |
| Edge | Evidence-supported advantage under specified conditions, after relevant costs and risks |
| Expectancy | Expected gain or loss per trade under a defined distribution |
| Factor | A characteristic or systematic return driver used in research or risk models |
| Feature / label | Information available to a model at decision time / subsequent outcome being predicted |
| Fill | Actual executed quantity and price of an order |
| Float | Shares considered available for public trading under a stated definition |
| Footprint | Display of executed trading activity by price within a period |
| Information cutoff | Latest time from which information is permitted in a decision |
| Liquidity | Ability to trade a quantity promptly without large adverse price impact |
| Look-ahead bias | Using information not available at the decision time |
| Market impact | Price effect associated with executing an order |
| Microstructure | Mechanics of how orders, trades, liquidity and prices are formed |
| OHLCV | Open, high, low, close and volume for a period |
| Observability | Ability to inspect system behaviour using recorded measurements, events and connected traces |
| Explainability | Understanding and verifying the evidence, rules or model contributions behind an output |
| LLM-as-a-judge | Using a language model to evaluate an output against a defined rubric, with independently checked reference cases |
| Overfitting | Learning historical noise or specifics that fail to generalise |
| Regime | A defined market state, e.g. trending or volatile; not necessarily known in real time |
| Risk budget | Planned allocation of tolerated risk; actual losses may exceed it |
| Slippage | Difference between execution and a specified reference price |
| Spread | Difference between bid and ask, or another explicitly defined price relationship |
| Survivorship bias | Distortion from excluding entities that disappeared during the study period |
| Turnover | Traded monetary value (or portfolio trading activity, depending on context) |
| VWAP / AVWAP | Volume-weighted average price over a period / from an explicit anchor |
| Walk-forward | Sequential training and evaluation using only earlier available data |

---

*About this resource:* It is a work in progress, intended for education and continued learning. The reference infographics shared during planning inspired the scope, but their career stages, library rankings and strategy groupings are not treated as authoritative. Illustrations are original or adapted educational visuals; hypothetical data and examples are not actual trading performance. External sources are linked in context. Corrections and new evidence belong in future revisions, rather than being silently folded into past claims.