import assert from "node:assert/strict";
import { discountPercent, formatINR } from "./formatters.js";

assert.equal(formatINR(124999), "₹1,24,999");
assert.equal(formatINR(3499), "₹3,499");
assert.equal(discountPercent(9000, 10000), 10);
assert.equal(discountPercent(10000, 10000), 0);
assert.equal(discountPercent(10000, null), 0);

console.log("All frontend formatter tests passed!");
