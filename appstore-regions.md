# App Store 商店换区（链接跳转）

在 Safari 打开对应区链接，会跳转到 App Store 对应区页面。可跨区浏览、看价格、更新已装应用；付费购买仍需对应区账号。

| 地区 | 链接 |
| --- | --- |
| 美国 | https://apps.apple.com/us/app/id375380948 |
| 中国 | https://apps.apple.com/cn/app/id375380948 |
| 日本 | https://apps.apple.com/jp/app/id375380948 |
| 新加坡 | https://apps.apple.com/sg/app/id375380948 |
| 英国 | https://apps.apple.com/gb/app/id375380948 |
| 土耳其 | https://apps.apple.com/tr/app/id375380948 |
| 香港 | https://apps.apple.com/hk/app/id375380948 |
| 台湾 | https://apps.apple.com/tw/app/id375380948 |

原理：链接里带地区代码（us/cn/jp...），系统把链接交给 App Store，商店按地区打开页面。不改请求、不 MITM，所以不会无法访问。把 `id375380948` 换成任意应用 ID 即可打开该应用在对应区的页面。
