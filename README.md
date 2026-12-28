# Loon remote rule and plugin mirror

Personal mirror of the Loon remote rule subscriptions I use, so my setup keeps working if an upstream source disappears. Rule contents belong to their original authors; each file header records its source URL.

Exported from Loon's cached rules on 2026-12-28.

| File | Rules | Policy | Upstream source |
| --- | ---: | --- | --- |
| Amazon.lsr | 204 | Amazon | https://rule.kelee.one/Loon/Amazon.lsr |
| BiliBili.lsr | 127 | China | https://rule.kelee.one/Loon/BiliBili.lsr |
| Google.lsr | 711 | Google | https://rule.kelee.one/Loon/Google.lsr |
| YouTube.lsr | 193 | YouTube | https://rule.kelee.one/Loon/YouTube.lsr |
| PayPal.lsr | 248 | Paypal | https://rule.kelee.one/Loon/PayPal.lsr |
| Twitter.lsr | 33 | Twitter | https://rule.kelee.one/Loon/Twitter.lsr |
| Apple.lsr | 1865 | China | https://rule.kelee.one/Loon/Apple.lsr |
| Baidu.lsr | 251 | China | https://rule.kelee.one/Loon/Baidu.lsr |
| JingDong.lsr | 249 | China | https://rule.kelee.one/Loon/JingDong.lsr |
| Tencent.lsr | 2523 | China | https://rule.kelee.one/Loon/Tencent.lsr |
| Telegram.lsr | 40 | Telegram | https://rule.kelee.one/Loon/Telegram.lsr |
| 12306.lsr | 15 | China | https://rule.kelee.one/Loon/12306.lsr |
| AI.lsr | 239 | OpenAI | https://kelee.one/Tool/Loon/Lsr/AI.lsr |
| Muse.lsr | 27 | OpenAI | split out from AI.lsr |
| LAN_SPLITTER.lsr | 9 | China | https://kelee.one/Tool/Loon/Lsr/LAN_SPLITTER.lsr |
| REGION_SPLITTER.lsr | 1 | China | https://kelee.one/Tool/Loon/Lsr/REGION_SPLITTER.lsr |

## Use in Loon

Replace the `[Remote Rule]` section with:

```ini
[Remote Rule]
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Amazon.lsr, policy=Amazon, tag=Amazon.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/BiliBili.lsr, policy=China, tag=BiliBili.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Google.lsr, policy=Google, tag=Google.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/YouTube.lsr, policy=YouTube, tag=YouTube.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/PayPal.lsr, policy=Paypal, tag=PayPal.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Twitter.lsr, policy=Twitter, tag=Twitter.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Apple.lsr, policy=China, tag=Apple.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Baidu.lsr, policy=China, tag=Baidu.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/JingDong.lsr, policy=China, tag=JingDong.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Tencent.lsr, policy=China, tag=Tencent.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Telegram.lsr, policy=Telegram, tag=Telegram.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/12306.lsr, policy=China, tag=12306.lsr, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/AI.lsr, policy=OpenAI, tag=AI, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/Muse.lsr, policy=OpenAI, tag=Muse, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/LAN_SPLITTER.lsr, policy=China, tag=LAN, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/REGION_SPLITTER.lsr, policy=China, tag=CN REGION, enabled=true
```

## Plugins

Mirrored on 2026-12-28. Plugins that were installed through Script Hub conversion were converted locally with Script Hub's Rewrite-Parser and mirrored as ready-to-install files in `plugins/converted/` (upstream sources in `plugins/upstream/`), except Q-Search, whose converted output fails current Loon validation and stays on its Script Hub URL. Script files referenced inside plugins still load from their original hosts.

| File | Upstream source |
| --- | --- |
| BiliBiliAds.conf (via Script Hub) | https://ddgksf2013.top/rewrite/BiliBiliAds.conf |
| GoofishAds.conf (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Rewrite/refs/heads/master/AdBlock/GoofishAds.conf |
| hgdj.lpx | https://raw.githubusercontent.com/Tartarus2014/Loon-Script/refs/heads/master/Plugin/Block/hgdj.lpx |
| Applet.conf (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Rewrite/refs/heads/master/AdBlock/Applet.conf |
| 12306.js (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Scripts/master/12306.js |
| XiaoHongShuAds.conf (via Script Hub) | https://ddgksf2013.top/rewrite/XiaoHongShuAds.conf |
| StartUpAds.conf (via Script Hub) | https://ddgksf2013.top/rewrite/StartUpAds.conf |
| XiaoHongShuBlockVideo.conf (via Script Hub) | https://ddgksf2013.top/rewrite/XiaoHongShuBlockVideo.conf |
| Q-Search.conf (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Rewrite/master/Html/Q-Search.conf |
| UnblockURLinWeChat.conf (via Script Hub) | https://raw.githubusercontent.com/ddgksf2013/Rewrite/master/Function/UnblockURLinWeChat.conf |
| ScriptHub.Loon.plugin | https://ddgksf2013.top/module/ScriptHub.Loon.plugin |
| script-hub.loon.plugin | https://raw.githubusercontent.com/Script-Hub-Org/Script-Hub/main/modules/script-hub.loon.plugin |
| Loon-parser.plugin | https://raw.githubusercontent.com/sub-store-org/Sub-Store/master/config/Loon-parser.plugin |
| boxjs.rewrite.loon.plugin | https://github.com/chavyleung/scripts/raw/master/box/rewrite/boxjs.rewrite.loon.plugin |
| iRingo.MapKit.Rewrite.lpx | https://github.com/NSRingo/MapKit/raw/main/modules/iRingo.MapKit.Rewrite.lpx |
| iRingo.WeatherKit.Rewrite.lpx | https://github.com/NSRingo/WeatherKit/raw/main/modules/iRingo.WeatherKit.Rewrite.lpx |
| Prevent_DNS_Leaks.lpx | https://kelee.one/Tool/Loon/Lpx/Prevent_DNS_Leaks.lpx |
| Node_detection_tool.lpx | https://kelee.one/Tool/Loon/Lpx/Node_detection_tool.lpx |

### Use in Loon

Replace the `[Plugin]` section with:

```ini
[Plugin]
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/BiliBiliAds.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/GoofishAds.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/hgdj.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/Applet.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/12306.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/XiaoHongShuAds.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/StartUpAds.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/XiaoHongShuBlockVideo.lpx, enabled=true
http://script.hub/file/_start_/https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/upstream/Q-Search.conf/_end_/Q-Search.sgmodule?type=qx-rewrite&n=Safari%E8%B6%85%E7%BA%A7%E6%90%9C%E7%B4%A2%E5%8A%9F%E8%83%BD%E5%A2%9E%E5%BC%BA%40ddgksf2013+%E7%BF%BB%E8%AF%91%C2%B7%E7%A4%BE%E5%8C%BA%C2%B7%E8%B4%AD%E7%89%A9%C2%B7%E6%8D%A2%E5%8C%BA%C2%B7%E8%A7%86%E9%A2%91%C2%B7%E5%BC%95%E6%93%8E&headers=User-Agent:surge&del=true&jqEnabled=true&target=loon-plugin&category=ddgksf2013, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/converted/UnblockURLinWeChat.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/ScriptHub.Loon.plugin, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/script-hub.loon.plugin, policy=兜底策略, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/Loon-parser.plugin, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/boxjs.rewrite.loon.plugin, policy=兜底策略, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/iRingo.MapKit.Rewrite.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/iRingo.WeatherKit.Rewrite.lpx, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/Prevent_DNS_Leaks.lpx, policy=兜底策略, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/Node_detection_tool.lpx, enabled=true
```

## GeoData 镜像

- GeoIP 数据库改用上游 Masaiki/GeoIP2-CN 的原始地址（二进制文件无法通过当前工具推送到本仓库）
- IP-ASN 数据库改用上游 P3TERX/GeoLite.mmdb 的原始地址

[General] 中对应设置：

```ini
geoip-url = https://raw.githubusercontent.com/Masaiki/GeoIP2-CN/release/Country.mmdb
ipasn-url = https://github.com/P3TERX/GeoLite.mmdb/releases/latest/download/GeoLite2-ASN.mmdb
resource-parser = https://raw.githubusercontent.com/zhaolei200/Loon-config/main/plugins/scripts/sub-store-parser.loon.min.js
```
