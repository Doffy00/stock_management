# Stockwise demo

A front-end-only inventory and invoicing demo served by Deno. It includes a fake sign-in, an overview dashboard, product catalog, stock receipts, a customer directory with unique required phone numbers, editable company details, and invoices that reduce available stock and can be printed. Demo data is stored in this browser using `localStorage`.

## Run

Install Deno, open this folder in a terminal, and run:

```sh
deno task start
```

Then open [http://localhost:8000](http://localhost:8000). Any email and password will sign in. Use the browser's local storage to keep the demo state between visits; clear the `stockwise-demo` item to reset to the sample data.

No backend, database, or third-party JavaScript packages are used.

