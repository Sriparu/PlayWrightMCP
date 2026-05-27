Title: Publix Search and Add-to-Cart Prompt

Purpose:
  Navigate to Publix, set store ZIP to 33559, search for "Organic Milk", locate
  "Organic Valley Grassmilk Whole" in results, add it to cart without signing in,
  and return a JSON summary of actions and selectors used.

Inputs:
  - website: https://www.publix.com/
  - zip: 33559
  - search_query: Organic Milk
  - product_name: Organic Valley Grassmilk Whole
  - sign_in: false

Prompt:
  Navigate to {{website}}. If prompted to select a store, set ZIP to {{zip}}.
  Do not sign in. Use the site's search to look for "{{search_query}}" and
  locate the product whose visible name matches "{{product_name}}". Add it to
  the cart (single quantity). Dismiss any popups or modals that block interaction.
  Return a JSON object documenting each action (navigate, set-store, search,
  select-product, add-to-cart) with selectors used and step results.

Example output format:
{
  "ok": true,
  "actions": [
    {"step":"navigate","selector":null,"result":"ok"},
    {"step":"set-store","selector":"button[data-qa=store-selector]","result":"ok"},
    {"step":"search","selector":"input[type=search]","result":"ok"},
    {"step":"select-product","selector":".product-title >> text=Organic Valley Grassmilk Whole","result":"ok"},
    {"step":"add-to-cart","selector":"button:has-text(\"Add to Cart\")","result":"ok"}
  ],
  "errors": []
}
