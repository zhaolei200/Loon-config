// JD splash ad blocker: functionId is in POST body, not URL query.
const body = ($request && $request.body) || "";
if (/functionId=(start|startup|strategy|queryMaterialAdverts|home_launchConfig)/.test(body) ||
    /"functionId"\s*:\s*"(start|startup|strategy|queryMaterialAdverts|home_launchConfig)"/.test(body)) {
  $done({ response: { status: 200, headers: { "Content-Type": "application/json" }, body: "{}" } });
} else {
  $done({});
}
