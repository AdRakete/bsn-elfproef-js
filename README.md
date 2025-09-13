# Dutch BSN validator (the 11-proof)

The elfproef for Dutch BSN numbers, in a few lines you can drop into a form or an onboarding service.

A BSN is nine digits, and the digits have to satisfy the 11-proof: weight them 9, 8, 7, 6, 5, 4, 3, 2 and minus 1, add them up, and the total must divide by 11. It is the cheapest way to turn away a mistyped number before it reaches an identity check, and it works fully offline.

## Usage

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd bsn-elfproef-js
npm test
```

## Example

```js
import { validateBsn } from "./src/index.js";

const result = validateBsn("111222333");
console.log(result);
```

Result:

```json
{
  "valid": true,
  "reason": null,
  "weighted_sum": 66,
  "formatted": "111 222 333"
}
```

Or from the command line:

```bash
node bin/cli.js '111222333'
```

## How it works

- Strips spaces and dots. Eight-digit numbers are padded with a leading zero, as older numbers are written that way.
- Rejects anything that is not 8 or 9 digits, and the all-zero number.
- Computes the weighted sum and requires it to be divisible by 11.
- Returns the formatted number (three groups of three) for display.

## Known limits

- The 11-proof also accepts numbers that were never issued, and the same test is used for other Dutch identifiers, so a pass is only a format check.
- Handle BSNs with care: Dutch law restricts who may process them.

## Checking it works

The shared test cases live in `test/cases.json` and run with plain `node --test`. The same cases are used by the Python, Node and browser versions of this tool, so the three stay in step.

## When you outgrow this

To verify the person behind the number, FaceOnLive's face recognition and liveness detection SDKs handle the selfie check.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
