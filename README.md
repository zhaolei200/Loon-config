# Loon remote rule mirror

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
| AI.lsr | 245 | OpenAI | https://kelee.one/Tool/Loon/Lsr/AI.lsr |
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
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/LAN_SPLITTER.lsr, policy=China, tag=LAN, enabled=true
https://raw.githubusercontent.com/zhaolei200/Loon-config/main/rules/REGION_SPLITTER.lsr, policy=China, tag=CN REGION, enabled=true
```
