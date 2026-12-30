A test repository for devboxes: a small command-line invoice-total tool and a web page that adds two numbers.

# devboxes-integration-fixture

`bin/total.js` is a command-line script that prints an invoice total from amounts in whole cents.

## Usage

Print an invoice total from one or more amounts in whole cents:

```sh
node bin/total.js 150            # prints 1.50
node bin/total.js -150           # prints -1.50
node bin/total.js 123456789      # prints 1,234,567.89
node bin/total.js 150 200 50     # prints 4.00
node bin/total.js 1000 999 --tax 19  # prints 23.79
node bin/total.js 123456789 --german  # prints 1.234.567,89
node bin/total.js --file amounts.txt  # reads one amount per line from amounts.txt
node bin/total.js 100 --file amounts.txt --tax 19  # file amounts mix with typed ones
```

Amounts must be whole cents. With several amounts, the tool adds them up and prints their total. Add a tax rate with `--tax` and a whole, non-negative percent: the rate is added to the sum of the amounts and the total is rounded to the cent, with half a cent rounding away from zero. Add `--german` to print the total the German way, with a period as the thousands separator and a comma as the decimal separator. Add `--file` and a path to read more amounts from a text file that holds one amount in cents per line: blank lines are skipped, the option can be given more than once, and its amounts are added to any typed on the command line. A file that cannot be read, or a line that is not a whole number of cents, fails with a message naming the file and line rather than being miscounted. Run it without an amount, or with something that is not a whole number — including a fractional amount such as `1.5` — or with a missing or invalid `--tax` rate, and it prints how to use it and exits with a non-zero status.

## Sum page

Start a small local web page and open the printed URL:

```sh
npm start        # prints http://localhost:3000
```

Open the printed URL, such as `http://localhost:3000`, in a browser — the page works in any modern browser.

Type a number into each field and the sum appears below them as you type. Decimals and negative numbers work, such as `2.5` and `-1`. Select Reset to empty both fields and the sum and put the cursor back in the first field, or Swap to exchange the two numbers. Select Subtract to see the first number minus the second, Multiply to see the first number times the second, Divide to see the first number divided by the second, Modulo to see the remainder of the first number divided by the second, or Power to see the first number raised to the power of the second. Set `PORT` to use another port, such as `PORT=8080 npm start`.

## Tests and lint

Install the development dependencies with `npm install`, then run the tests from the repository root with `npm test` and check the code with `npm run lint`.

## Browser check

Check that the page works in a real browser with:

```sh
npx playwright install --with-deps chromium   # once; needs root or sudo on Linux
npm run check:browser
```

It starts the page, types several pairs of numbers into the fields, and checks the sum, difference, product, quotient, remainder and power shown for each. On Linux, `--with-deps` also installs the system libraries the browser needs. If you cannot install them that way, install them yourself or set `PLAYWRIGHT_CHROMIUM_PATH` to use a Chromium binary that Playwright did not download.
