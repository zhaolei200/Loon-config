# 🌍 App Store 商店换区

在 Safari 点对应地区，跳转到 App Store 对应区页面。可跨区浏览、看价格、更新已装应用；付费购买仍需对应区账号。

| 地区 | Region | 入口 |
| --- | --- | --- |
| **🇺🇸 美国** | United States | [打开美国区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143441&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=US&urlDesc=) |
| **🇨🇳 中国** | China | [打开中国区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143465&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=CN&urlDesc=) |
| **🇯🇵 日本** | Japan | [打开日本区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143462&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=JP&urlDesc=) |
| **🇸🇬 新加坡** | Singapore | [打开新加坡区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143464&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=SG&urlDesc=) |
| **🇬🇧 英国** | United Kingdom | [打开英国区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143444&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=GB&urlDesc=) |
| **🇹🇷 土耳其** | Turkey | [打开土耳其区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143480&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=TR&urlDesc=) |
| **🇭🇰 香港** | Hong Kong | [打开香港区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143463&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=HK&urlDesc=) |
| **🇹🇼 台湾** | Taiwan | [打开台湾区商店](https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143470&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=TW&urlDesc=) |

> 原理：`resetAndRedirect` 接口带地区标识 `dsf`（商店区 ID），系统把链接交给 App Store 并重置到对应区。不改请求、不 MITM，所以不会无法访问。
