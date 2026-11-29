# Learning Quant at the age of 50

A living resource by [Prakash Jothiramalingam](https://prodllmsignals.substack.com/about).

## Why this project?

I started learning quantitative trading in April 2026, at the age of 50, after spending more than 25 years building software products and technology platforms.

There was no shortage of learning material. What I struggled with was understanding how everything fits together. Mathematics, statistics, financial markets, technical indicators, trading strategies, research, technology, AI and risk management.

At some point, I asked myself a simple question: if my son wanted to learn Quant trading, how would I teach him?

That is how this project started.

This is an attempt to build the kind of learning resource I would have liked to find when I started. Something that explains concepts in simple English, connects different areas of knowledge and encourages learning through examples, experiments and practice.

I am still learning. As I read more, conduct experiments, make mistakes and understand things better, I will continue to revisit and update this resource.

## Read online

[Learning Quant at the age of 50](https://learningquant-ten.vercel.app/)

## What does it cover?

- The world of quantitative finance and trading
- Mathematics, statistics and financial foundations
- Understanding how markets work
- Connecting technical indicators and market behaviour
- Designing trading strategies
- Research and experimentation
- Testing and evaluations
- Technology, platforms and tools
- Observability
- AI, machine learning and LLMs
- Risk management
- Moving from research to actual trading
- The human side of trading
- Learning paths, books and resources
- Notes from my own learning journey

The resource also includes diagrams, interactive exercises, worksheets, sample datasets and code examples.

You don't need to be a programmer or a mathematician to get started. But as the questions become more interesting, you will find yourself wanting to learn both.

## How the website is organised

The website is intentionally simple. It uses HTML, CSS and JavaScript without any runtime frameworks, npm dependencies or build tools.

Each chapter is maintained as a separate HTML file. This makes it easier to read, update and extend individual chapters without having to work with one large document.

```text
.
├── index.html
├── chapters/
├── assets/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── downloads/
│   └── data/
├── tests/
└── README.md
```

| File or folder | Purpose |
|---|---|
| `index.html` | Introduction and navigation container |
| `chapters/` | Individual chapters and glossary |
| `assets/css/` | Shared styles |
| `assets/js/site.js` | Navigation, search and reading mode |
| `assets/js/labs.js` | Interactive learning exercises |
| `assets/images/` | Diagrams and illustrations |
| `assets/downloads/` | Worksheets, datasets, code examples and Markdown source |
| `assets/data/` | Search index and section references |
| `tests/` | Tests for interactive exercises |

Each chapter has its own URL and can be read or shared independently. The navigation also works without JavaScript, although features such as search and dynamic chapter loading require it.

Images and other resources are stored separately and loaded when needed.

## Running locally

Clone the repository:

```bash
git clone https://github.com/polyglotpro/learningQuantattheageof50.git

cd learningQuantattheageof50
```

Start a local HTTP server:

```bash
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

Use a local HTTP server rather than opening `index.html` directly. Some browsers restrict the loading of chapter content and search data when using local file URLs.

## Deployment

The website is hosted on Vercel as a static website.

There are no dependencies to install or build commands to run. The repository root contains everything needed to serve the website.

When deploying changes, make sure the chapter files and their associated assets are included.

## Maintaining the resource

The content will continue to evolve. A few things to keep in mind when making changes:

- Edit the relevant chapter rather than adding everything to `index.html`.
- Keep existing section IDs stable so previously shared links continue to work.
- Update the navigation, chapter links, route mappings and search index when adding or reorganising chapters.
- Keep images, datasets and downloadable resources in the appropriate asset folders.
- Keep the downloadable Markdown version in sync with the website.

The focus is on keeping the content easy to maintain and the website easy to use.

## Testing

The local links, section references, assets, search index and JavaScript have been checked. The logic behind the three interactive exercises is also covered by automated tests.

To run the existing JavaScript checks and tests:

```bash
node --check assets/js/site.js
node --check assets/js/labs.js
node tests/labs.test.cjs
```

Full browser testing could not be completed in the environment used for the initial refactoring. Chapter navigation, search, reading mode, mobile layout, downloads and interactive exercises still need to be verified in a browser.

External resource links have not all been independently verified.

## A note on trading

This is a learning resource, not a collection of trading recommendations or a guide to making quick money.

Where I discuss my own experiments, observations and trading experience, they should be read in that context. An observation is not necessarily evidence of a repeatable trading opportunity.

Learning how to ask the right questions, conduct research, challenge our assumptions and understand why something works or does not work is an important part of this journey.

## Feedback

If you find something that is incorrect, incomplete or could be explained better, please feel free to raise an issue in this repository.

I am learning too.

## Author

**Prakash Jothiramalingam**

Technology professional. Student of quantitative trading.

[About me](https://prodllmsignals.substack.com/about)
