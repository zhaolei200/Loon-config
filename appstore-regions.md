# App Store 商店换区（链接跳转）

在 Safari 打开对应区链接，会跳转到 App Store 对应区页面。可跨区浏览、看价格、更新已装应用；付费购买仍需对应区账号。

| 地区 | 链接 |
| --- | --- |
| 美国 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143441&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=US&urlDesc= |
| 中国 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143465&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=CN&urlDesc= |
| 日本 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143462&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=JP&urlDesc= |
| 新加坡 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143464&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=SG&urlDesc= |
| 英国 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143444&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=GB&urlDesc= |
| 土耳其 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143480&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=TR&urlDesc= |
| 香港 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143463&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=HK&urlDesc= |
| 台湾 | https://itunes.apple.com/WebObjects/MZStore.woa/wa/resetAndRedirect?dsf=143470&mt=8&url=/WebObjects/MZStore.woa/wa/viewSoftware?mt=8&id=1108187390&cc=TW&urlDesc= |

原理：`resetAndRedirect` 接口带地区标识 `dsf`（商店区 ID），系统把链接交给 App Store 并重置到对应区。不改请求、不 MITM，所以不会无法访问。
