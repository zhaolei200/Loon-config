# 🎈 Loon 配置镜像 · Loon-config

> 个人 Loon 远程规则与插件镜像，上游作者删库也不怕。规则内容归原作者所有，
>
> 🌍 [App Store 商店换区](https://zhaolei200.github.io/Loon-config/) · 📄 [换区链接表](appstore-regions.md)

Exported from Loon's cached rules on 2026-12-28.

## 📏 远程规则

点规则名称即可一键导入 Loon。

| 规则（点名称导入 Loon） | 规则数 | 策略 |
| --- | ---: | --- |
| [**Amazon.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FAmazon.lsr) | 204 | Amazon |
| [**BiliBili.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FBiliBili.lsr) | 127 | China |
| [**Google.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FGoogle.lsr) | 711 | Google |
| [**YouTube.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FYouTube.lsr) | 193 | YouTube |
| [**PayPal.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FPayPal.lsr) | 248 | Paypal |
| [**Twitter.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FTwitter.lsr) | 33 | Twitter |
| [**Apple.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FApple.lsr) | 1865 | China |
| [**Baidu.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FBaidu.lsr) | 251 | China |
| [**JingDong.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FJingDong.lsr) | 249 | China |
| [**Tencent.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FTencent.lsr) | 2523 | China |
| [**Telegram.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FTelegram.lsr) | 40 | Telegram |
| [**12306.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2F12306.lsr) | 15 | China |
| [**AI.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FAI.lsr) | 239 | OpenAI |
| [**Muse.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FMuse.lsr) | 27 | Muse |
| [**LAN_SPLITTER.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FLAN_SPLITTER.lsr) | 9 | China |
| [**REGION_SPLITTER.lsr**](https://www.nsloon.com/openloon/import?rules=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Frules%2FREGION_SPLITTER.lsr) | 1 | China |


## 🧩 插件

Mirrored on 2026-12-28. Plugins that were installed through Script Hub conversion were converted locally with Script Hub's Rewrite-Parser and mirrored as ready-to-install files in `plugins/converted/` (upstream sources in `plugins/upstream/`).

Current state (2026-12-30 evening): 14 plugins are installed. The two WeChat plugins were merged into `plugins/converted/WeChat.lpx` （微信合集） and the two Xiaohongshu plugins into `plugins/converted/XiaoHongShu.lpx` （小红书合集） on 2026-12-30, old files deleted. App Store region switching is done via link page `appstore-regions.md` / GitHub Pages `docs/index.html` (resetAndRedirect links); a MITM-based region plugin was tried and removed on 2026-12-30 because modern App Store endpoints are cert-pinned. ddgksf2013's BiliBiliAds （哔哩哔哩去广告全面净化） was reinstalled on 2026-12-30 and mirrored as `plugins/converted/BiliBiliAds.lpx`, with its two scripts mirrored as `plugins/scripts/bilibili.ads.js` and `plugins/scripts/bili-response.bundle.js` (BiliUniverse response bundle); Loon loads the mirrored copy, not the Script Hub conversion. bilibiliEx was tried and removed on 2026-12-29, from Loon and this repository, and the 12306 ads and Q-Search plugins remain removed. The Loon subscription parser still uses Sub-Store's official address, because installing the mirrored copy failed with a 302 resource-download error; the mirrored `Loon-parser.plugin` and its script are kept as backup. The other 13 installed plugins load from this repository.

Local patch (2026-12-29): `plugins/converted/StartUpAds.lpx` adds splash-ad blocking the upstream file lacked — JD `api.m.jd.com/client.action?functionId=(start|queryMaterialAdverts)` and Taobao `acs.m.taobao.com/gw/mtop.taobao.wireless.home.splash`, both rejected. JD later moved `functionId` into the POST body, so the plugin also loads `plugins/scripts/jd-splash.js` on `api.m.jd.com/client.action`: it returns an empty response when the body carries `functionId` `start`, `startup`, `strategy`, `queryMaterialAdverts` or `home_launchConfig` (`startup` and `strategy` were found in a packet capture on 2026-12-30, after the ad reappeared; the plugin loads the script as `jd-splash.js?v=2` to force Loon past its cached copy), and lets other requests through. Re-apply these rules and the script hook if the plugin is ever re-converted from upstream. A cached splash may still show once after updating; force-quit and reopen the app to confirm. Loon's 保留请求记录 stays on and packet capture stays off, so a future splash ad can be located from request records.

| 文件 | 说明 |
| --- | --- |
| GoofishAds.conf (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Rewrite/refs/heads/master/AdBlock/GoofishAds.conf |
| hgdj.lpx | https://raw.githubusercontent.com/Tartarus2014/Loon-Script/refs/heads/master/Plugin/Block/hgdj.lpx |
| Applet.conf (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Rewrite/refs/heads/master/AdBlock/Applet.conf |
| XiaoHongShuAds.conf (via Script Hub) | https://ddgksf2013.top/rewrite/XiaoHongShuAds.conf |
| StartUpAds.conf (via Script Hub) | https://ddgksf2013.top/rewrite/StartUpAds.conf |
| XiaoHongShuBlockVideo.conf (via Script Hub) | https://ddgksf2013.top/rewrite/XiaoHongShuBlockVideo.conf |
| UnblockURLinWeChat.conf (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Rewrite/master/Function/UnblockURLinWeChat.conf |
| Cuttlefish.loon.plugin | https://ddgksf2013.top/module/Cuttlefish.loon.plugin |
| script-hub.loon.plugin | https://raw.githubusercontent.com/Script-Hub-Org/Script-Hub/main/modules/script-hub.loon.plugin |
| Loon-parser.plugin | https://raw.githubusercontent.com/sub-store-org/Sub-Store/master/config/Loon-parser.plugin |
| boxjs.rewrite.loon.plugin | https://github.com/chavyleung/scripts/raw/master/box/rewrite/boxjs.rewrite.loon.plugin |
| iRingo.MapKit.Rewrite.lpx | https://github.com/NSRingo/MapKit/raw/main/modules/iRingo.MapKit.Rewrite.lpx |
| iRingo.WeatherKit.Rewrite.lpx | https://github.com/NSRingo/WeatherKit/raw/main/modules/iRingo.WeatherKit.Rewrite.lpx |
| Prevent_DNS_Leaks.lpx | https://kelee.one/Tool/Loon/Lpx/Prevent_DNS_Leaks.lpx |
| Node_detection_tool.lpx | https://kelee.one/Tool/Loon/Lpx/Node_detection_tool.lpx |
| BiliBiliAds.conf (via Script Hub, reinstalled 2026-12-30) | ddgksf2013 哔哩哔哩去广告全面净化； mirrored scripts `bilibili.ads.js` and `bili-response.bundle.js` |

### 在 Loon 中使用

把 `[Plugin]` 段替换为：

```ini
[Plugin]
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/GoofishAds.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/hgdj.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/XiaoHongShu.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/StartUpAds.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/WeChat.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/Cuttlefish.loon.plugin, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/script-hub.loon.plugin, policy=兜底策略, enabled=true
https://raw.githubusercontent.com/sub-store-org/Sub-Store/master/config/Loon-parser.plugin, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/boxjs.rewrite.loon.plugin, policy=兜底策略, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/iRingo.MapKit.Rewrite.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/iRingo.WeatherKit.Rewrite.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/Prevent_DNS_Leaks.lpx, policy=兜底策略, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/Node_detection_tool.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/BiliBiliAds.lpx, enabled=true
```

### 一键导入插件

| 插件（点名称导入 Loon） |
| --- |
| [**GoofishAds.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fconverted%2FGoofishAds.lpx) |
| [**hgdj.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fhgdj.lpx) |
| [**XiaoHongShu.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fconverted%2FXiaoHongShu.lpx) |
| [**StartUpAds.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fconverted%2FStartUpAds.lpx) |
| [**WeChat.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fconverted%2FWeChat.lpx) |
| [**Cuttlefish.loon.plugin**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2FCuttlefish.loon.plugin) |
| [**script-hub.loon.plugin**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fscript-hub.loon.plugin) |
| [**boxjs.rewrite.loon.plugin**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fboxjs.rewrite.loon.plugin) |
| [**iRingo.MapKit.Rewrite.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2FiRingo.MapKit.Rewrite.lpx) |
| [**iRingo.WeatherKit.Rewrite.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2FiRingo.WeatherKit.Rewrite.lpx) |
| [**Prevent_DNS_Leaks.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2FPrevent_DNS_Leaks.lpx) |
| [**Node_detection_tool.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2FNode_detection_tool.lpx) |
| [**Loon-parser.plugin（官方）**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fsub-store-org%2FSub-Store%2Fmaster%2Fconfig%2FLoon-parser.plugin) |
| [**BiliBiliAds.lpx**](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fzhaolei200%2FLoon-config%2Fmain%2Fplugins%2Fconverted%2FBiliBiliAds.lpx) |

## 🌐 GeoData 镜像

- GeoIP 数据库改用上游 Masaiki/GeoIP2-CN 的原始地址（二进制文件无法通过当前工具推送到本仓库）
- IP-ASN 数据库改用上游 P3TERX/GeoLite.mmdb 的原始地址

[General] 中对应设置：

```ini
geoip-url = https://raw.githubusercontent.com/Masaiki/GeoIP2-CN/release/Country.mmdb
ipasn-url = https://github.com/P3TERX/GeoLite.mmdb/releases/latest/download/GeoLite2-ASN.mmdb
resource-parser = https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/scripts/sub-store-parser.loon.min.js
```

## 🎨 策略组图标

All 17 policy-group icons load from forks under this account, so an upstream deletion does not break them:

- 15 hand-painted icons: `https://raw.githubusercontent.com/zhaolei200/Hand-Painted-icon/...` (fork of Semporia/Hand-Painted-icon)
- OpenAI icon: `https://raw.githubusercontent.com/zhaolei200/pxy-icon/...` (fork of gfw-list/pxy-icon)
- Muse icon (added 2026-12-29, hand-painted blue background, white M, transparent outside the black frame): `https://raw.githubusercontent.com/zhaolei200/Hand-Painted-icon/master/AI/Muse.PNG` — note the uppercase `.PNG`; Loon's `img-url` only renders PNG, not SVG.

Icon-set subscription in Loon must point at the fork's list, or newly added icons (such as Muse) never appear:

```text
https://raw.githubusercontent.com/zhaolei200/Hand-Painted-icon/master/Semporia.json
```

The fork's `Semporia.json` lists Muse first and points all 380 icon URLs at the fork.

## ♻️ 恢复说明

Settings verified on 2026-12-28, worth keeping when rebuilding the profile:

- Both node subscriptions use `skip-cert-verify=false`; refresh each subscription once after changing this to confirm nodes still load.
- `DIRECT` sits last in the 全球手动 group, so a stray tap does not send its traffic direct; check the group's selected region after editing the group definition.
- All six latency groups (台湾/香港/日本/新加坡/英国/美国时延优选) match: speed-test URL `http://1.0.0.1`, 60s interval, tolerance 50. The UK group was aligned on 2026-12-29.
- The redundant local rule `IP-CIDR,198.18.0.1/16,DIRECT` was removed (covered by `198.18.0.0/15`).
- Dedicated `Muse` policy group (added 2026-12-29): options 香港时延优选, 美国时延优选, 新加坡时延优选 (as currently set in Loon, 2026-12-29), with the Muse icon above; `Muse.lsr` points at this group, not OpenAI, so Muse traffic can switch region independently.
- 保留请求记录 (retain request records) is on and packet capture is off, so a future splash-ad or interface problem can be diagnosed from request records without enabling capture.

Profile review applied 2026-12-29 evening (the "complete" configuration; verified in Loon that night):

- `OpenAI` group options: 美国时延优选, 日本时延优选, 新加坡时延优选 (fallback regions if US nodes fail).
- `Telegram` options: 全球手动, 香港时延优选, 日本时延优选, 新加坡时延优选. `YouTube`, `Twitter` and `Google` options: 全球手动, 香港时延优选, 日本时延优选, 美国时延优选.
- `Amazon` options: 香港时延优选, 日本时延优选, 美国时延优选, `China` last. Selecting `China` manually sends Amazon China (amazon.cn / 海外购) direct; do not remove it as redundant.
- `dns-server = 223.5.5.5,119.29.29.29` (not `system`), and `disconnect-on-policy-change = true` so switching region drops old connections instead of leaving apps on the old exit.
- All 34 remote node filters are kept in full, even though only 6 feed the latency groups; completeness is intentional, do not prune them as unused.
- Intentional, do not "fix": the `China` group has only `DIRECT`, the 19 iOS OTA `REJECT` rules stay, and plugin order stays as-is.
