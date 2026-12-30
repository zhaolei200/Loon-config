// App Store region switch: rewrite X-Apple-Store-Front header.
const regions = {
  "美国": "143441-1,29",
  "中国": "143465-19,29",
  "日本": "143462-1,29",
  "新加坡": "143464-1,29",
  "英国": "143444-1,29",
  "土耳其": "143480-1,29",
  "香港": "143463-1,29",
  "台湾": "143470-1,29"
};
const arg = (typeof $argument !== "undefined" && $argument) ? $argument : {};
const region = (typeof arg === "string" ? arg : arg.region) || "美国";
const front = regions[region];
if (front && $request && $request.headers) {
  const headers = Object.assign({}, $request.headers);
  for (const k of Object.keys(headers)) {
    if (k.toLowerCase() === "x-apple-store-front") delete headers[k];
  }
  headers["X-Apple-Store-Front"] = front;
  $done({ headers });
} else {
  $done({});
}
