# Esco business kit

Every website Esco sells comes with a kit: one PDF, written with the client's
own data, that the client receives over WhatsApp together with the site.

It holds five parts, all in Spanish:

1. Ready-made WhatsApp replies (greeting, hours, prices, how to order, payment,
   delivery, follow-up, out of hours, asking for a review).
2. Instructions to paste into an AI assistant such as ChatGPT, Claude or
   Gemini, with the business already described.
3. A month of posts: thirty ideas with the text written and the photo to take.
4. A one-page guide to appear on Google Maps.
5. Two printable QR codes: one opens the WhatsApp chat, one opens the website.

## Building a kit

```sh
pnpm install
cp clients/example.json clients/<client>.json   # then fill it in
pnpm build clients/<client>.json
```

The build writes `out/<client>/kit.html` and, when Chrome is installed,
`out/<client>/kit.pdf`. The PDF is the file to send. Set `CHROME_PATH` if Chrome
lives somewhere unusual.

`clients/` (except the example) and `out/` are ignored by git: client data and
generated kits stay on the machine that builds them.

## The client file

Every field is required. The answers come from the four questions asked over
WhatsApp before quoting.

| Field            | What to write                                                    |
| :--------------- | :--------------------------------------------------------------- |
| `businessName`   | Name as on the sign.                                             |
| `businessType`   | Lowercase noun: `panadería`, `peluquería`.                       |
| `description`    | One sentence ending with a full stop.                            |
| `location`       | Address as the client would say it.                              |
| `hours`          | Starts lowercase; it is used mid-sentence ("Atendemos ...").     |
| `whatsappNumber` | Digits only, international format.                               |
| `websiteUrl`     | Full URL of the site Esco built.                                 |
| `paymentMethods` | Lowercase list: `efectivo, transferencia y tarjeta`.             |
| `delivery`       | One or two full sentences; it is sent as a message on its own.   |
| `tone`           | How the business talks, in a few words.                          |
| `products`       | One to any number of `{ name, price, description }`. The first three are featured in the month of posts. Each description is a full sentence. |

The build refuses a file with missing fields and lists them.

## Changing the content

- `template/sections/*.md`: one Markdown file per part, in reading order.
  Placeholders use Mustache (`{{businessName}}`, `{{#products}}…{{/products}}`).
  A fenced block is text meant to be copied.
- `template/kit.css`: print styles. Colours and type follow
  `website/DESIGN.md`; the fonts are the ones vendored in
  `website/scripts/fonts`.
- The QR page and the cover are assembled in `build.mjs`.

Read the built PDF after any change: the text is customer-facing.
