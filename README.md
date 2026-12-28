# Ask the work

A page where hiring teams ask about my case studies. Each answer comes with the sentence it is based on and the caveat that goes with it. Built with [AI Connect](https://github.com/tensorpass/aiconnect), so answers run on the visitor's own AI account.

## The problem

A chat on a portfolio is easy to distrust. The model can round a number up, drop the caveat, or guess at a skill. A hiring manager has no quick way to check.

## The decisions

1. **The page owns the facts, the model only picks them.** The model passes record ids to `show_receipts`. The number, the quote and the caveat are drawn from `work.js`, so the model cannot reword them on a card.
2. **Caveats travel with numbers.** A small sample or an uncontrolled comparison is shown in the receipt and asked for in the answer.
3. **The bad numbers are in.** "What went wrong, and what changed?" is the first suggested question.
4. **A missing topic gets a plain no.** An empty search tells the model to say the portfolio does not show it.
5. **It works with no AI.** Every record is listed under the chat.

## How it works

`work.js` holds 20 records, `tools.js` gives the model three read-only tools that run in the page, and `page.js` draws the receipts. There is no server and no provider key.

Receipts sit in the proof panel because `renderToolResults` on the web component is in the AI Connect README but not in the released 0.1.27. Once it is released they can move under each answer.

## Run it

```bash
npm test
npm start
```

## Not measured yet

Whether people open a receipt, and whether it changes how much they trust the answer. That is the first thing to test with five hiring managers.
