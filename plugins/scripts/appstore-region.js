// App Store region switch: rewrite X-Apple-Store-Front header.
const regions = {
  "US": "143441-1,29", "美国": "143441-1,29",
  "CN": "143465-19,29", "中国": "143465-19,29",
  "JP": "143462-1,29", "日本": "143462-1,29",
  "SG": "143464-1,29", "新加坡": "143464-1,29",
  "GB": "143444-1,29", "英国": "143444-1,29",
  "TR": "143480-1,29", "土耳其": "143480-1,29",
  "HK": "143463-1,29", "香港": "143463-1,29",
  "TW": "143470-1,29", "台湾": "143470-1,29"
};
let raw = (typeof $argument !== "undefined" && $argument) ? $argument : "";
if (typeof raw === "object") raw = raw.region || Object.values(raw)[0] || "";
raw = String(raw).replace(/["'{}]/g, "").trim();
const front = regions[raw] || regions[raw.split("=")[1]] || "143441-1,29";
if ($request && $request.headers) {
  const headers = Object.assign({}, $request.headers);
  for (const k of Object.keys(headers)) {
    if (k.toLowerCase() === "x-apple-store-front") delete headers[k];
  }
  headers["X-Apple-Store-Front"] = front;
  $done({ headers });
} else {
  $done({});
}
