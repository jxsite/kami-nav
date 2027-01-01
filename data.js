/* 卡密导航站点数据 — 每日自动验证更新。字段：
   name: 网站名, url: 首页地址, category: faka|kami|ai-account|game-topup,
   desc: 一句话简介, score: 可靠度0-100, signals: 加分依据[], risks: 风险点[],
   verified: 验证日期, status: ok|down, down_days: 连续无法访问天数 */
const UPDATED_AT = "2027-01-02";
const SITES = [
  {
    "category": "kami",
    "desc": "英国官方授权数字游戏零售商，直接从1500多家发行商拿货，游戏激活码即时交付。",
    "down_days": 0,
    "name": "Green Man Gaming",
    "products": [
      {
        "buy_url": "https://www.greenmangaming.com/games/elden-ring-pc/",
        "currency": "USD",
        "name": "Elden Ring（PC Steam Key）",
        "pid": "steam-key",
        "price": 33.92,
        "pverified": "2027-01-02",
        "spec": "标准版",
        "stock": false
      }
    ],
    "risks": [
      "退款政策较严格（预购/已激活不退）"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2010年成立）",
      "官方授权零售商（索尼PS官方合作）",
      "支持主流信用卡/PayPal",
      "24/7 客服团队",
      "Trustpilot 企业认证页面与大量测评",
      "7天未激活退款政策"
    ],
    "status": "ok",
    "url": "https://greenmangaming.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "马来西亚老牌数字商品商城，主营游戏点卡、礼品卡与手游直充，卡密秒发。",
    "down_days": 0,
    "name": "SEAGM",
    "risks": [],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2007年成立）",
      "支持信用卡/借记卡及多种电子钱包",
      "24/7 在线客服",
      "站内商品评价量巨大（如Apple礼品卡17.8万条评价4.99分）"
    ],
    "status": "ok",
    "url": "https://seagm.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "新加坡背景的全球数字游戏商店，礼品卡/游戏点卡/CDKey 即时交付，官网自称20年以上运营记录。",
    "down_days": 0,
    "name": "OffGamers",
    "products": [
      {
        "buy_url": "https://www.offgamers.com/ID/buynow/15000yen-itunes-gift-card-jp.html",
        "currency": "JPY",
        "name": "iTunes Gift Card JPY 15,000 (JP)",
        "pid": "apple-gift",
        "price": 16302.09,
        "pverified": "2027-01-02",
        "spec": "15000日元/日区",
        "stock": true
      }
    ],
    "risks": [],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（官网自称20年以上记录）",
      "支持200多种本地化支付方式",
      "24/7 客服",
      "第三方公司档案与行业媒体多次提及"
    ],
    "status": "ok",
    "url": "https://offgamers.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "全球最大数字娱乐品市场之一，游戏激活码、软件、订阅由认证商家上架自动发卡。",
    "down_days": 0,
    "name": "G2A",
    "products": [
      {
        "buy_url": "https://www.g2a.com/elden-ring-pc-steam-key-europe-i10000273674006?adid=news_gaming.guides_119208_read.more.button&id=119",
        "currency": "USD",
        "name": "Elden Ring (PC) - Steam Key - EUROPE",
        "pid": "steam-key",
        "price": 36.41,
        "pverified": "2027-01-02",
        "spec": "标准版/欧区",
        "stock": true
      },
      {
        "buy_url": "https://www.g2a.com/netflix-account-basic-1-month-netflix-account-global-i10000337248004",
        "currency": "USD",
        "name": "Netflix Account Basic 1 Month - GLOBAL",
        "pid": "netflix",
        "price": 4.57,
        "pverified": "2027-01-02",
        "spec": "Basic 1个月/成品账号直登",
        "stock": true
      },
      {
        "buy_url": "https://www.g2a.com/spotify-premium-subscription-card-individual-12-months-spotify-account-account-global-i10000000243117?mosaic2=",
        "currency": "USD",
        "name": "Spotify Premium Subscription Card Individual 12 Months",
        "pid": "spotify",
        "price": 29.17,
        "pverified": "2027-01-02",
        "spec": "个人版12个月",
        "stock": false
      }
    ],
    "risks": [
      "灰市属性：曾卷入盗刷key争议（如2016年tinyBuild事件），key来源依赖卖家，存在被撤销风险"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2010年成立）",
      "支持PayPal/信用卡/加密货币（G2A Pay）",
      "客服与买家保护（G2A Shield）",
      "Trustpilot 4.0+ 大量评价，多家科技媒体测评"
    ],
    "status": "ok",
    "url": "https://www.g2a.com",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "总部香港的数字商品市场，游戏key、软件授权、订阅码由审核商家上架销售。",
    "down_days": 0,
    "name": "Kinguin",
    "products": [
      {
        "buy_url": "https://www.kinguin.net/category/111448/elden-ring-eu-steam-cd-key",
        "currency": "EUR",
        "name": "Elden Ring EU Steam CD Key",
        "pid": "steam-key",
        "price": 31.99,
        "pverified": "2027-01-02",
        "spec": "标准版/欧区",
        "stock": true
      }
    ],
    "risks": [
      "灰市属性：key多为区域低价转售，非发行商直接授权，偶有区域锁问题"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2013年成立）",
      "支持信用卡/PayPal/加密货币及银行转账",
      "卖家多级审核与买家保护",
      "Trustpilot 4万+评价，多家比价站介绍"
    ],
    "status": "ok",
    "url": "https://www.kinguin.net",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "立陶宛的高速增长型玩家市场，游戏key、礼品卡、点券即时交付，有官方App。",
    "down_days": 0,
    "name": "Eneba",
    "products": [
      {
        "buy_url": "https://www.eneba.com/ms-my/steam-elden-ring-pc-steam-key-north-america",
        "currency": "USD",
        "name": "Elden Ring (PC) Steam Key NORTH AMERICA",
        "pid": "steam-key",
        "price": 36.21,
        "pverified": "2027-01-02",
        "spec": "标准版/北美区",
        "stock": true
      }
    ],
    "risks": [
      "市场模式：体验取决于具体卖家，需留意商品区域锁说明"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2018年成立）",
      "支持主流信用卡/PayPal",
      "客服与纠纷处理机制",
      "Google Play官方App上架，多家媒体测评"
    ],
    "status": "ok",
    "url": "https://www.eneba.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "德国老牌虚拟商品中介平台，游戏key、点卡、游戏币5分钟邮件交付，自称1300万客户。",
    "down_days": 0,
    "name": "MMOGA",
    "products": [
      {
        "buy_url": "https://www.mmoga.com/Steam-Games/Elden-Ring.html?ref=59257&Partner=thebadbeard",
        "currency": "USD",
        "name": "Elden Ring（Steam Key）",
        "pid": "steam-key",
        "price": 35.81,
        "pverified": "2027-01-02",
        "spec": "标准版/欧区",
        "stock": true
      }
    ],
    "risks": [
      "以德语/英语为主，中文支持弱",
      "客服响应情况本次未验证"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超3年（官网自称19年经验）",
      "支持PayPal等即时支付",
      "第三方比价站（saashub等）正面测评",
      "老客户忠诚折扣体系"
    ],
    "status": "ok",
    "url": "https://mmoga.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "捷克背景的数字key商店，Steam游戏与软件授权低价即时交付，带站内积分系统。",
    "down_days": 0,
    "name": "HRKGame",
    "products": [
      {
        "buy_url": "https://www.hrkgame.com/en/games/product/elden-ring/",
        "currency": "USD",
        "name": "Elden Ring（Steam PC Key）",
        "pid": "steam-key",
        "price": 181.88,
        "pverified": "2027-01-02",
        "spec": "标准版",
        "stock": false
      }
    ],
    "risks": [
      "key来源不明（第三方测评亦指出可能为灰色渠道）",
      "首页未明确展示全部支付方式"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2016年上线）",
      "第三方测评称客服响应快、月访问约百万",
      "第三方测评称运营以来无重大负面反馈",
      "卡密即时交付"
    ],
    "status": "ok",
    "url": "https://hrkgame.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "阿里巴巴灵犀互娱旗下游戏交易平台，手游/端游账号、道具、代充全品类，业内唯一全场永久包赔。",
    "down_days": 0,
    "name": "交易猫",
    "products": [
      {
        "buy_url": "https://jiaoyimao.com/",
        "currency": "CNY",
        "name": "游戏账号（C2C议价）",
        "pid": "game-account",
        "price": null,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "游戏账号找回是品类固有风险",
      "平台以个人卖家/商家为主，需自行甄别商品描述"
    ],
    "score": 90,
    "signals": [
      "HTTPS有效",
      "域名2012年注册、公司2014年成立（>3年）",
      "ICP备案：粤ICP备14053110号-1",
      "阿里巴巴灵犀互娱旗下",
      "支持支付宝",
      "千人客服团队",
      "中关村在线等媒体横向测评推荐",
      "全场永久包赔售后"
    ],
    "status": "ok",
    "url": "https://jiaoyimao.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "海外数字账号一站式商城，含ChatGPT/Claude/Midjourney等AI工具账号、代充与合租，自称2019年成立。",
    "down_days": 0,
    "name": "账号星球（AccountBoy）",
    "products": [
      {
        "buy_url": "https://www.accountboy.com/zh-cn-cny/buy-Gmail",
        "currency": "CNY",
        "name": "谷歌邮箱",
        "pid": "gmail",
        "price": 30.8,
        "pverified": "2026-11-14",
        "spec": "各地区统一价/成品号",
        "stock": true
      },
      {
        "buy_url": "https://www.accountboy.com/zh-cn-cny/buy-chatai",
        "currency": "CNY",
        "name": "ChatGPT账号",
        "pid": "gpt-account",
        "price": 48.8,
        "pverified": "2026-11-14",
        "spec": "成品号（Free版）",
        "stock": true
      },
      {
        "buy_url": "https://www.accountboy.com/zh-cn-cny/buy-chatai",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 228,
        "pverified": "2026-11-14",
        "spec": "独享会员账号/月（卡片标¥198起，实际可选30天¥228）",
        "stock": true
      },
      {
        "buy_url": "https://www.accountboy.com/zh-cn-cny/buy-claude",
        "currency": "CNY",
        "name": "Claude Pro",
        "pid": "claude",
        "price": 188,
        "pverified": "2026-11-14",
        "spec": "直充/月（188起，Max规格至1880）",
        "stock": true
      },
      {
        "buy_url": "https://www.accountboy.com/zh-cn-cny/buy-midjourney",
        "currency": "CNY",
        "name": "Midjourney（30 Standard高级版）独享会员账号",
        "pid": "midjourney",
        "price": 299,
        "pverified": "2026-11-06",
        "spec": "独享/月",
        "stock": true
      },
      {
        "buy_url": "https://www.accountboy.com/zh-cn-cny/buy-Netflix",
        "currency": "CNY",
        "name": "奈飞Netflix 30天会员（Premium）",
        "pid": "netflix",
        "price": 39.8,
        "pverified": "2026-11-14",
        "spec": "共享/30天（页面注明实际有效期26天）",
        "stock": true
      },
      {
        "buy_url": "https://www.accountboy.com/zh-cn-cny/buy-Spotify",
        "currency": "CNY",
        "name": "Spotify",
        "pid": "spotify",
        "price": 299,
        "pverified": "2026-11-14",
        "spec": "会员账号/12个月",
        "stock": true
      }
    ],
    "risks": [
      "站内提示警惕仿冒网站，谨防钓鱼",
      "合租/成品账号模式可能违反各平台ToS",
      "未见ICP备案公示"
    ],
    "score": 75,
    "signals": [
      "HTTPS有效",
      "2019年成立（>3年）",
      "支持微信/支付宝/银联",
      "24小时在线客服",
      "YouTube/GitHub多方测评提及",
      "站内提及退换货政策",
      "自称全球超一百万用户"
    ],
    "status": "ok",
    "url": "https://accountboy.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "英国伦敦的全球数字订阅合租平台，AI工具、流媒体、游戏代充一站式，自称运营7年、1000万用户。",
    "down_days": 0,
    "name": "GamsGo",
    "products": [
      {
        "buy_url": "https://www.gamsgo.com/",
        "currency": "USD",
        "name": "GPT-6 ChatGPT",
        "pid": "gpt-plus",
        "price": 4.83,
        "pverified": "2027-01-02",
        "spec": "合租/月",
        "stock": true
      },
      {
        "buy_url": "https://www.gamsgo.com/",
        "currency": "USD",
        "name": "Spotify",
        "pid": "spotify",
        "price": 3.17,
        "pverified": "2027-01-02",
        "spec": "合租/月",
        "stock": true
      },
      {
        "buy_url": "https://www.gamsgo.com/accounts/netflix",
        "currency": "USD",
        "name": "Netflix",
        "pid": "netflix",
        "price": 3.49,
        "pverified": "2027-01-02",
        "spec": "合租起/月",
        "stock": true
      },
      {
        "buy_url": "https://www.gamsgo.com/accounts/midjourney",
        "currency": "USD",
        "name": "Midjourney Standard",
        "pid": "midjourney",
        "price": 9.99,
        "pverified": "2027-01-02",
        "spec": "共享/1个月（4.9分卖家款$13）",
        "stock": true
      }
    ],
    "risks": [
      "账号合租模式可能违反各平台服务条款",
      "平台兼营集市模式，卖家质量需自行甄别"
    ],
    "score": 75,
    "signals": [
      "HTTPS有效",
      "自称运营7年、1000万用户",
      "支持Visa/Mastercard/PayPal",
      "24/7人工客服",
      "第三方评测与媒体报道多",
      "DealShield买家保护：1-24小时退款"
    ],
    "status": "ok",
    "url": "https://www.gamsgo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国内老牌游戏交易平台，游戏账号、装备、游戏币全品类交易，实名认证+资金担保。",
    "down_days": 0,
    "name": "5173",
    "products": [
      {
        "buy_url": "https://www.5173.com/",
        "currency": "CNY",
        "name": "游戏账号（C2C议价）",
        "pid": "game-account",
        "price": null,
        "pverified": "2027-01-01",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "成立年份各方说法不一（2001/2002/2005）",
      "未在站内显著位置查到ICP备案公示"
    ],
    "score": 75,
    "signals": [
      "HTTPS有效",
      "2001年前后成立（>3年）",
      "支持支付宝/微信/银行转账",
      "24小时客服团队",
      "老牌头部平台、多家媒体提及",
      "实名认证+资金担保+纠纷仲裁"
    ],
    "status": "ok",
    "url": "https://5173.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国际知名数字商品交易市场，游戏账号、游戏币、道具、代练，escrow资金托管。",
    "down_days": 0,
    "name": "G2G",
    "products": [
      {
        "buy_url": "https://g2g.com/",
        "currency": "USD",
        "name": "游戏账号（C2C议价）",
        "pid": "game-account",
        "price": null,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "C2C集市，卖家质量参差，需看卖家评分",
      "英文站为主"
    ],
    "score": 75,
    "signals": [
      "HTTPS有效",
      "国际知名老牌游戏交易市场（>3年）",
      "支持200+支付方式（含PayPal/Visa）",
      "24/7客服",
      "多家第三方游戏指南提及",
      "escrow资金托管、买家确认后放款"
    ],
    "status": "ok",
    "url": "https://g2g.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "1999年开始运营的国际玩家对玩家游戏资产交易平台，300+游戏，PlayerGuardian交易保护。",
    "down_days": 0,
    "name": "PlayerAuctions",
    "products": [
      {
        "buy_url": "https://www.playerauctions.com/",
        "currency": "USD",
        "name": "游戏账号（C2C议价）",
        "pid": "game-account",
        "price": null,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "英文站，无中文客服"
    ],
    "score": 75,
    "signals": [
      "HTTPS有效",
      "1999年开始交易（>20年）",
      "支持PayPal/Skrill/信用卡",
      "24/7支持团队",
      "210万用户、多家媒体曝光",
      "PlayerGuardian未交付全额退款"
    ],
    "status": "ok",
    "url": "https://www.playerauctions.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "老牌综合游戏交易平台（新乡市嘟嘟网络技术有限公司），游戏币、账号、装备、手游充值，寄售/担保/求购多种模式。",
    "down_days": 0,
    "name": "DD373（嘟嘟网络游戏交易平台）",
    "products": [
      {
        "buy_url": "https://www.dd373.com/",
        "currency": "CNY",
        "name": "游戏账号（C2C议价）",
        "pid": "game-account",
        "price": null,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "未公示ICP备案号",
      "支付方式未在首页确认"
    ],
    "score": 65,
    "signals": [
      "HTTPS有效",
      "老牌综合交易平台（>3年）",
      "7×24小时客服热线0373-5805373",
      "中关村在线横向测评提及",
      "站内公示赔付案例"
    ],
    "status": "ok",
    "url": "https://dd373.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Grok订阅代充商城，国内支付、全自动充值，Plus 120元/月起、30天质保。",
    "down_days": 0,
    "name": "糖果（Tangguo）",
    "products": [
      {
        "buy_url": "https://tangguo.app/",
        "currency": "CNY",
        "name": "Plus",
        "pid": "gpt-plus",
        "price": 128,
        "pverified": "2026-11-25",
        "spec": "订单直充/30天（30天质保）",
        "stock": true
      },
      {
        "buy_url": "https://tangguo.app/store/business",
        "currency": "CNY",
        "name": "Claude Pro 月卡｜iOS 充值卡",
        "pid": "claude",
        "price": 199,
        "pverified": "2027-01-02",
        "spec": "iOS充值卡/月",
        "stock": false
      }
    ],
    "risks": [
      "新站，运营主体不明",
      "代充需提交AuthSession/sessionKey登录凭据，有账号安全风险",
      "无ICP备案公示",
      "Claude Pro iOS 充值卡已下架（2026-12-01 实测），现售美虚拟卡·自行支付 ¥249.90"
    ],
    "score": 55,
    "signals": [
      "HTTPS有效",
      "支持国内支付、无需海外信用卡",
      "订单售后可查",
      "V2EX社区提及",
      "站内有售后/退款政策说明",
      "Plus 30天质保"
    ],
    "status": "ok",
    "url": "https://tangguo.app/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro、Claude Pro/Max国内订阅代充，微信/支付宝付款，承诺失败全额退款。",
    "down_days": 0,
    "name": "HuiAI",
    "products": [
      {
        "buy_url": "https://www.huiai.shop/",
        "currency": "CNY",
        "name": "ChatGPT Plus/Pro",
        "pid": "gpt-plus",
        "price": 138,
        "pverified": "2027-01-02",
        "spec": "人工代充起/月",
        "stock": true
      },
      {
        "buy_url": "https://www.huiai.shop/",
        "currency": "CNY",
        "name": "Claude Pro/Max",
        "pid": "claude",
        "price": 179,
        "pverified": "2026-12-23",
        "spec": "人工代充起/月",
        "stock": true
      }
    ],
    "risks": [
      "新站，运营主体不明",
      "人工代充需账号配合",
      "无ICP备案公示"
    ],
    "score": 55,
    "signals": [
      "HTTPS有效",
      "支持微信/支付宝",
      "人工履约、订单可追踪",
      "V2EX社区提及",
      "失败全额退款承诺"
    ],
    "status": "ok",
    "url": "https://www.huiai.shop/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "知名电子礼品卡商城，App Store/Google Play/PS/Netflix等各区礼品卡，支付宝小程序可购。",
    "down_days": 0,
    "name": "Pockyt Shop",
    "risks": [
      "V2EX有用户报告买到黑卡",
      "客服与退款政策未在公开页确认",
      "成立年份未单独核验"
    ],
    "score": 55,
    "signals": [
      "HTTPS有效",
      "老牌礼品卡平台（多年运营）",
      "支付宝小程序/官网支持支付宝、银联",
      "V2EX/GitHub教程多推荐为礼品卡正规渠道"
    ],
    "status": "ok",
    "url": "https://shop.pockyt.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude成品账号购买与套餐代充平台，支持菲区/美区/日区多区域选择，订单进度可查。",
    "down_days": 0,
    "name": "SUKAI（速开AI）",
    "products": [
      {
        "buy_url": "https://sukai.ai/account",
        "currency": "USD",
        "name": "GPT Plus 成品号（菲区）",
        "pid": "gpt-plus",
        "price": 20,
        "pverified": "2026-12-24",
        "spec": "成品号",
        "stock": false
      },
      {
        "buy_url": "https://sukai.ai/account",
        "currency": "USD",
        "name": "GPT Pro 100（5x）成品号（菲区）",
        "pid": "gpt-pro100",
        "price": 108,
        "pverified": "2026-12-24",
        "spec": "成品号",
        "stock": false
      },
      {
        "buy_url": "https://sukai.ai/account",
        "currency": "USD",
        "name": "GPT Pro 200（20x）成品号（菲区）",
        "pid": "gpt-pro",
        "price": 155,
        "pverified": "2026-12-24",
        "spec": "成品号",
        "stock": false
      }
    ],
    "risks": [
      "新站，运营时间短",
      "仅支持USDT/钱包余额支付",
      "代充需提交账号资料",
      "推广含邀请返佣",
      "首页已改版为 B2B 批发平台，零售商品页均返回 404（2026-12-23 复核，零售商品已下架）"
    ],
    "score": 35,
    "signals": [
      "HTTPS有效",
      "ChatGPT/Claude成品号+代充",
      "订单进度可查",
      "YouTube科技博主实测推荐"
    ],
    "status": "ok",
    "url": "https://sukai.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude/GPT订阅代充小店，微信客服对接，自称合法经营、可看营业执照。",
    "down_days": 0,
    "name": "五五AI（55ai.net）",
    "risks": [
      "疑似个人/小团队运营（微信客服即V2EX发帖人）",
      "'可开正规企业发票'与营业执照自称未核验",
      "无ICP备案公示",
      "支付方式未在公开页确认"
    ],
    "score": 35,
    "signals": [
      "HTTPS有效",
      "微信客服big825（9:00-23:00）",
      "V2EX多帖提及",
      "站内公示营业执照链接"
    ],
    "status": "ok",
    "url": "https://55ai.net/",
    "verified": "2027-01-02",
    "products": [
      {
        "buy_url": "https://55ai.net/",
        "currency": "CNY",
        "name": "ChatGPT Plus 正版订阅一个月激活码",
        "pid": "gpt-plus",
        "price": 135,
        "pverified": "2026-11-04",
        "spec": "一个月激活码",
        "stock": true
      },
      {
        "buy_url": "https://55ai.net/",
        "currency": "CNY",
        "name": "ChatGPT Pro5X 正版订阅一个月激活码",
        "pid": "gpt-pro5x",
        "price": 690,
        "pverified": "2026-11-04",
        "spec": "一个月激活码",
        "stock": true
      },
      {
        "buy_url": "https://55ai.net/",
        "currency": "CNY",
        "name": "Claude Pro 正版订阅一个月激活码",
        "pid": "claude",
        "price": 158,
        "pverified": "2026-11-04",
        "spec": "一个月激活码",
        "stock": true
      }
    ]
  },
  {
    "category": "kami",
    "desc": "英国官方授权游戏 key 商城（前身 Bundle Stars），与约 1000 家发行商直接合作，主营 Steam key 与超值捆绑包。",
    "down_days": 0,
    "name": "Fanatical",
    "risks": [
      "一家测评站称其无退款政策，退款条款以官网 ToS 为准",
      "主要面向海外用户，无中文/ICP 备案"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（前身 Bundle Stars 可追溯至 2012）",
      "官方授权零售商（约1000家发行商直接合作）",
      "支持 PayPal/主流信用卡等多种支付",
      "Trustpilot 近期评价多为 4-5 星、客服逐条回复",
      "Steam 社区确认 100% 正规渠道"
    ],
    "status": "ok",
    "url": "https://www.fanatical.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "原 CDKeys（2025 年 9 月更名 Loaded），运营十余年的自营数字游戏密钥零售商，主营游戏 key、礼品卡与订阅。",
    "down_days": 0,
    "name": "Loaded（原 CDKeys）",
    "risks": [
      "自营转售密钥、非官方授权经销商，灰市属性存争议",
      "无 ICP 备案"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "运营 10 余年（2014 年前成立）",
      "支持信用卡/PayPal 等主流支付",
      "在线客服与帮助中心",
      "Trustpilot 4.8 分/20 万+评价、Google 4.9 分",
      "主流媒体（Windows Central/PC Gamer）列为可信渠道",
      "7 天内未拆码可退"
    ],
    "status": "ok",
    "url": "https://www.cdkeys.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字礼品卡与游戏充值平台，主营 Amazon/PSN/Xbox 礼品卡兑换码即时发货与手游代充，官网公开香港公司地址。",
    "down_days": 0,
    "name": "BitTopup",
    "risks": [
      "成立年份查不到，运营时长无法验证",
      "无 ICP 备案",
      "无第三方独立测评/社区口碑",
      "退款政策未在公开页面确认"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持多种支付（含加密货币）",
      "宣称 7×24 多语言客服",
      "官网公开香港公司地址"
    ],
    "status": "ok",
    "url": "https://bittopup.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "杭州公司运营的流媒体与 AI 订阅账号合租/代充平台（Netflix、ChatGPT Plus、Claude 等），自称 2019 年起运营。",
    "down_days": 0,
    "name": "银河录像局",
    "risks": [
      "账号合租模式违反 Netflix/OpenAI 等官方 ToS，存在封号致售后纠纷的固有风险",
      "信息主要来自一篇带推广优惠码的软文，独立第三方测评少",
      "ICP 备案为自称，未独立核验"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "主体为杭州崇宇信息科技有限公司，自称 2019 年起运营（>3 年）",
      "自称累计 1000 万+ 笔交易、100 万+ 用户",
      "第三方介绍文章列出客服渠道与退款承诺"
    ],
    "status": "ok",
    "url": "https://nf.video",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "全球数字商品交易市集（游戏账号/游戏币/代充/游戏密钥/礼品卡），自称服务 1800 万+ 用户、2008 年起运营。",
    "down_days": 0,
    "name": "Z2U",
    "risks": [
      "开放卖家市集模式，商品质量依卖家而异",
      "有个别卖家提款纠纷报道",
      "无 ICP 备案"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "自称 2008 年起运营（>3 年）",
      "支持 PayPal/Skrill/信用卡",
      "24/7 在线客服",
      "多家评测与 YouTube 实测博主提及",
      "GamerProtect 资金托管与买家保护"
    ],
    "status": "ok",
    "url": "https://www.z2u.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "拼团共享订阅平台，ChatGPT Plus 共享访问约 $5/月，另含 90+ SEO/AI 工具拼团。",
    "down_days": 0,
    "name": "GroupbuySEO",
    "risks": [
      "共享账号模式违反 OpenAI 等官方 ToS，存在封号风险",
      "非官方授权渠道",
      "成立年份无法独立验证"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "7 种支付路线（含加密货币/UPI）",
      "24/7 客服",
      "Trustpilot 5 星评价",
      "激活失败 14 天内可退"
    ],
    "status": "ok",
    "url": "https://groupbuyseo.org",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 订阅代充站，覆盖 ChatGPT/Claude/Gemini/Grok/X，售充值卡密与成品号。",
    "down_days": 0,
    "name": "aishop.homes",
    "risks": [
      "新站，成立年份不明",
      "代充需提交账号密码，有隐私风险",
      "虚拟产品售后限制多（卡密数据仅保留 7 天）",
      "无 ICP 备案"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "TG 客服 + 微信客服",
      "V2EX 用户留言推荐",
      "站内有服务规则与质保条款"
    ],
    "status": "ok",
    "url": "https://aishop.homes/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "面向海外华人的充值/代充平台（抖音/小红书/Q币/游戏点卡等），支持 VISA/Master/PayPal。",
    "down_days": 0,
    "name": "KACN 海外充值",
    "risks": [
      "口碑证据多为自营 Medium 软文，第三方独立口碑不足",
      "运营年份无法独立验证",
      "落地页模板与 cardmvp.com 高度一致，疑似同一运营方",
      "无 ICP 备案"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持 VISA/MasterCard/PayPal 等国际支付",
      "宣称 24 小时客服"
    ],
    "status": "ok",
    "url": "https://ka-cn.vip",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外手游充值代充（原神/明日方舟/阴阳师/和平精英等），白卡直充，宣称 7×24 客服。",
    "down_days": 0,
    "name": "CARDMVP",
    "risks": [
      "口碑证据多为自营 Medium 软文，第三方独立口碑不足",
      "成立年份不明",
      "与 ka-cn.vip 模板高度一致，疑似同一运营方",
      "无 ICP 备案"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持 PayPal/Visa/MasterCard/超商支付",
      "宣称 7×24 小时客服"
    ],
    "status": "ok",
    "url": "https://www.cardmvp.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "流媒体账号合租平台（\"奈飞站\"：Netflix/Spotify/YouTube/Disney+ 等），宣称自动化交付、售后无忧。",
    "down_days": 0,
    "name": "环球巴士",
    "risks": [
      "成立年份不明",
      "无第三方独立口碑",
      "无 ICP 备案公示",
      "账号合租模式违反流媒体官方 ToS，存在封号风险",
      "V2EX 用户反馈其\"借个号\"业务体验差（账号可用性/退款条款/客服响应慢）"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "官网宣称自动化交付与售后保障",
      "2026-12-16 复核：已迁移新域名 cn.goingbus.com（VPS 200，Netflix/GPT Plus 合租在售）"
    ],
    "status": "ok",
    "url": "https://cn.goingbus.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 代充与账号小店，主营 ChatGPT Plus/Pro 代充、Gemini Pro、Muse 成品号、X Premium 与 X 老号，自动发货、支持游客购买。",
    "down_days": 0,
    "name": "William",
    "products": [
      {
        "buy_url": "https://willam.ka8.ai/products/ChatGPT-Plus",
        "currency": "CNY",
        "name": "ChatGPT-Plus官方充值-自助卡密充值-菲区",
        "pid": "gpt-plus",
        "price": 155.4,
        "pverified": "2027-01-01",
        "spec": "官方充值·自助卡密充值·菲区",
        "stock": false
      },
      {
        "buy_url": "https://willam.ka8.ai/products/ChatGPT-Pro-5x",
        "currency": "CNY",
        "name": "ChatGPT-Pro 100官方充值-自助卡密充值-智利区",
        "pid": "gpt-pro",
        "price": 882,
        "pverified": "2026-12-30",
        "spec": "官方充值·自助卡密充值·智利区",
        "stock": false
      },
      {
        "buy_url": "https://willam.ka8.ai/products/ChatGPT-Pro-20x",
        "currency": "CNY",
        "name": "ChatGPT-Pro 200官方充值-自助卡密充值-菲区",
        "pid": "gpt-pro",
        "price": 1313,
        "pverified": "2026-12-31",
        "spec": "官方充值·自助卡密充值·菲区",
        "stock": false
      },
      {
        "buy_url": "https://willam.ka8.ai/products/ChatGPT-Pro-50x",
        "currency": "CNY",
        "name": "ChatGPT-Pro 500官方充值-自助卡密充值-智利区（购买联系客服）",
        "pid": "gpt-pro",
        "price": 3075,
        "pverified": "2027-01-01",
        "spec": "官方充值·自助卡密充值·智利区",
        "stock": false
      },
      {
        "buy_url": "https://willam.ka8.ai/products/gemini-pro-18m",
        "currency": "CNY",
        "name": "Jio · Gemini Pro 18个月｜官方活动·直充自己账号",
        "pid": "gemini-pro",
        "price": 8.4,
        "pverified": "2027-01-01",
        "spec": "官方活动·直充自己账号·18个月",
        "stock": false
      },
      {
        "buy_url": "https://willam.ka8.ai/products/muse-account",
        "currency": "CNY",
        "name": "Muse 成品号（微软邮箱·验证码登录）",
        "pid": "claude",
        "price": 7.8,
        "pverified": "2026-12-31",
        "spec": "微软邮箱·验证码登录",
        "stock": false
      }
    ],
    "risks": [
      "运营时长无从考证",
      "无 ICP 备案公示",
      "退款政策未在公开页明确",
      "第三方口碑未独立核验",
      "该站无 Claude 订阅代充商品，仅有 Muse 成品号",
      "2026-10-12 起全站暂停销售（站方公告），所有商品已下架；站方称 10 月底前发布恢复/清仓公告（浏览器实地核验）",
      "部分商品页下线（ChatGPT Plus/Pro 系列、Gemini Pro、Muse 成品号），2026-10-19 起无货",
      "2026-11-11 起全部 6 个商品页均显示 Product not found，整站商品已下架（此前 10 月公告暂停销售）",
      "商品目录已清空，全部商品下架（2026-11-22 实测 0 件在售）"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信/USDT-BSC/USDT-Polygon",
      "Telegram/WhatsApp/在线客服",
      "自动发货、游客可购"
    ],
    "status": "ok",
    "url": "https://willam.ka8.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "综合数字账号小店，主营美区 Apple ID、Gmail/Google Voice、ChatGPT/Gemini 账号、Telegram 账号与 Netflix 等流媒体账号，自动秒发。",
    "down_days": 0,
    "name": "WanWuEXC",
    "products": [],
    "risks": [
      "运营时长无从考证",
      "支付方式未在首页确认",
      "无 ICP 备案公示",
      "第三方口碑未独立核验"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "自动发货、游客可购",
      "站内公告提及在线客服",
      "商品带库存状态展示"
    ],
    "status": "ok",
    "url": "https://shop.moct.cloud",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏 DMA 作弊卡密小店，主营 OW2/CS2/ARC Raiders 等作弊软件月卡与 PUBG 硬件 ID 重置，自动发卡。",
    "down_days": 37,
    "name": "dma小店",
    "products": [],
    "risks": [
      "作弊软件违反各游戏 ToS，封号风险极高",
      "运营主体不明",
      "无客服与退款政策公示",
      "SSL 证书已过期（2026-09-11），访问时浏览器会显示安全警告",
      "连续37天无法访问（URLError: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate ）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "自动发货、游客可购"
    ],
    "status": "down",
    "url": "https://dmakk.top",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Telegram 账号小店，主营各国 TG 账号（尼日利亚/印尼/泰国等）与群组频道僵尸粉，自动发货。",
    "down_days": 0,
    "name": "木木商店",
    "products": [],
    "risks": [
      "运营主体不明",
      "支付方式与退款政策未公示",
      "账号封禁风险"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "自动发货、游客可购",
      "有购买须知公告"
    ],
    "status": "ok",
    "url": "https://feifeivip.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro、Claude、Cursor、Gemini 代充平台，卡密自助充值，支付宝/微信支付，自称服务 2.4 万+用户。",
    "down_days": 0,
    "name": "GETGPT Pro",
    "products": [
      {
        "buy_url": "https://getgpt.pro/purchase",
        "currency": "CNY",
        "name": "ChatGPT Plus 充值",
        "pid": "gpt-plus",
        "price": 179,
        "pverified": "2026-11-14",
        "spec": "每月·续费制",
        "stock": true
      }
    ],
    "risks": [
      "用户数、成功率等为站方自述，未独立验证",
      "代充需提交账号 Session，有账号安全风险"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "上线一年多（>1年）",
      "支持支付宝/微信",
      "真人客服",
      "GitHub 第三方代充指南引用",
      "充值失败 100% 全额退款"
    ],
    "status": "ok",
    "url": "https://getgpt.pro",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus（¥179/月起）、Pro、Claude Pro（¥189/月起）代充，美区 Apple iOS 渠道卡密自助激活，自称服务 10000+用户。",
    "down_days": 0,
    "name": "PayAI.Plus",
    "products": [
      {
        "buy_url": "https://payai.plus/chatgpt?product=chatgpt-plus",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 169,
        "pverified": "2027-01-02",
        "spec": "账号续费·1个月",
        "stock": true
      },
      {
        "buy_url": "https://payai.plus/claude",
        "currency": "CNY",
        "name": "Claude Pro 充值",
        "pid": "claude",
        "price": 189,
        "pverified": "2027-01-02",
        "spec": "账号续费·1个月",
        "stock": false
      }
    ],
    "risks": [
      "运营时长无明确说法",
      "用户数、成功率为站方自述",
      "Claude Pro 自助充值已暂停（2026-12-01 实测：频繁触发身份核验与付款后未到账）",
      "Claude Pro 自助充值已暂停（2026-12-02 实测：频繁触发身份核验与付款后未到账）"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝",
      "客服响应",
      "GitHub 第三方代充指南引用",
      "充值失败当天全额退款",
      "可开企业发票"
    ],
    "status": "ok",
    "url": "https://payai.plus",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Go/Plus/Pro 代充，自称 2025 年起运营、服务 1.5 万+用户，承诺 30 天不掉订阅，支付宝/微信支付。",
    "down_days": 0,
    "name": "PlusGO",
    "products": [
      {
        "buy_url": "https://plusgo.pro/purchase?sku=plus",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 169,
        "pverified": "2026-11-15",
        "spec": "原账号升级 Plus·按月充值",
        "stock": true
      }
    ],
    "risks": [
      "用户数为站方自述",
      "代充需提交一次性登录凭证"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "2025 年起运营（>1年）",
      "支持支付宝/微信",
      "7×16 小时真人客服",
      "GitHub 第三方代充指南引用",
      "失败 100% 当天原路退款",
      "30 天不掉订阅承诺"
    ],
    "status": "ok",
    "url": "https://plusgo.pro",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro、Claude Pro/Max、Grok Super 代充，自称累计 8000+订单，微信/支付宝支付，卡密自助或人工交付。",
    "down_days": 0,
    "name": "GoPlus",
    "products": [
      {
        "buy_url": "https://qfcc99.com/shop/panghu",
        "currency": "CNY",
        "name": "ChatGPT Plus 充值",
        "pid": "gpt-plus",
        "price": 172,
        "pverified": "2026-10-21",
        "spec": "官方充值·微信支付宝开通（活动特价 ¥163）",
        "stock": true
      },
      {
        "buy_url": "https://qfcc99.com/shop/panghu",
        "currency": "CNY",
        "name": "Claude Pro 充值",
        "pid": "claude",
        "price": 185,
        "pverified": "2026-10-21",
        "spec": "185元/月",
        "stock": true
      }
    ],
    "risks": [
      "运营时长无明确说法",
      "代充需提交 Session/Organization ID 等凭证",
      "封号不在质保范围",
      "经第三方小店下单（购买链接跳转至第三方小店）"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝",
      "微信客服",
      "GitHub 第三方代充指南引用",
      "全程质保不掉订阅"
    ],
    "status": "ok",
    "url": "https://goplus.pro",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus（¥199/月起）、Pro 代充，微信/支付宝/Stripe 支付，自称服务 10000+用户、可开 PDF Invoice。",
    "down_days": 0,
    "name": "PayForChat",
    "products": [
      {
        "buy_url": "https://www.payforchat.com/plans",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 184,
        "pverified": "2027-01-02",
        "spec": "自有账号充值·官方订阅同等权益",
        "stock": true
      }
    ],
    "risks": [
      "运营时长仅自称 365 天持续服务，未满明确 >1 年口径",
      "代充需提交 Session 凭证",
      "套餐页购买按钮需登录后可用"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝/Stripe",
      "客服跟进",
      "GitHub 第三方代充指南引用",
      "充值失败全额退款",
      "可开 PDF 发票"
    ],
    "status": "ok",
    "url": "https://payforchat.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus（¥165 起）、Claude Pro（¥185 起）代充小站，只给本人账号开通，微信/支付宝支付，自称服务 110+位用户。",
    "down_days": 0,
    "name": "星桥订阅",
    "products": [
      {
        "buy_url": "https://xingqiaosub.com/services/chatgpt-plus",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 165,
        "pverified": "2027-01-02",
        "spec": "165元起·按阶梯时长定价",
        "stock": true
      },
      {
        "buy_url": "https://xingqiaosub.com/services/claude-pro",
        "currency": "CNY",
        "name": "Claude Pro",
        "pid": "claude",
        "price": 299,
        "pverified": "2027-01-02",
        "spec": "185元起·按阶梯时长定价",
        "stock": true
      }
    ],
    "risks": [
      "规模小（自称 110+用户）",
      "GitHub 指南引用方为利益相关（仓库维护者自营）",
      "代充需提交 Session"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝",
      "微信客服",
      "开通失败全额退款",
      "可开电子普通发票"
    ],
    "status": "ok",
    "url": "https://xingqiaosub.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 账号代充与成品号商城，主营 ChatGPT/Claude/Grok 代充、成品账号、API 中转与 Gmail 批发，附带大量使用教程博客。",
    "down_days": 0,
    "name": "数字严选",
    "products": [],
    "risks": [
      "未见 ICP 备案公示",
      "支付方式/客服/售后政策未在首页公示",
      "第三方口碑待查"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "博客自 2024-05 持续更新，运营超 1 年",
      "商品目录完整（代充/成品号/API/邮箱批发）"
    ],
    "status": "ok",
    "url": "https://digitalchose.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "香港老牌游戏点卡商城（2003 年门市、2008 年开网店），主营 Steam/PSN/Xbox/Netflix 等礼品卡与游戏点卡。",
    "down_days": 0,
    "name": "2000Fun商城",
    "products": [],
    "risks": [
      "香港公司，无 ICP 备案",
      "首页客服与售后政策信息未充分公示",
      "中文第三方口碑待查"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "2003 年门市、2008 年网店，运营超 15 年",
      "支持信用卡/PayPal/支付宝"
    ],
    "status": "ok",
    "url": "https://openshop.com.hk",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "落地页式发卡批发商铺，24 小时自助服务通过 Telegram（@tg999topp）完成，宣称每 12 小时分配安全入口。",
    "down_days": 0,
    "name": "八马批发商铺",
    "products": [],
    "risks": [
      "仅落地页，实际交易走 Telegram，透明度低",
      "运营时长/备案/支付方式未知",
      "频繁更换入口域名的模式需警惕",
      "首页内容已变为“异次元店铺”个人店铺系统（原八马批发商铺内容不再，2026-12-05 复核）",
      "源站超时（VPS 超时 + live browser 先拦截后 Cloudflare 522，2026-12-07；“异次元店铺”首页内容未再见到）",
      "请求被拦截（VPS 超时 + live browser 显示 Your request was blocked，2026-12-08）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "提供 Telegram 客服 @tg999topp"
    ],
    "status": "ok",
    "url": "https://tg999.top",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "TikTok 账号商城，主营白号/千粉号/带作品号，面向跨境电商与社媒运营人群。",
    "down_days": 0,
    "name": "兮颜出海",
    "products": [],
    "risks": [
      "运营时长与备案未知",
      "支付与售后政策未公示",
      "社媒账号交易本身有封号风险"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "Threads 官方账号 @xiyanhaoshang 宣称 24h 自助发卡"
    ],
    "status": "ok",
    "url": "https://xiyanchuhai.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 账号自助卡密代充站，主营 ChatGPT Plus/Pro、Claude、Grok 代充，支持微信/支付宝/USDT，页面公示销量 3607。",
    "down_days": 0,
    "name": "AI账号空投站",
    "products": [
      {
        "buy_url": "https://ai-airdrop.com/products/chatgpt-plus-two",
        "currency": "CNY",
        "name": "ChatGPT Plus 月卡｜菲区官方正规卡充",
        "pid": "gpt-plus",
        "price": 125,
        "pverified": "2027-01-02",
        "spec": "月卡·菲区官方正规卡充",
        "stock": true
      },
      {
        "buy_url": "https://ai-airdrop.com/products/4",
        "currency": "CNY",
        "name": "ChatGPT Plus 月卡｜iOS 官方正规充值",
        "pid": "gpt-plus",
        "price": 150,
        "pverified": "2027-01-02",
        "spec": "月卡·iOS官方正规充值",
        "stock": true
      },
      {
        "buy_url": "https://ai-airdrop.com/products/Claudeproka",
        "currency": "CNY",
        "name": "Claude Pro 月卡｜IOS官方正规充值",
        "pid": "claude",
        "price": 159,
        "pverified": "2027-01-02",
        "spec": "月卡·IOS官方正规充值",
        "stock": false
      }
    ],
    "risks": [
      "运营时长与 ICP 备案未知",
      "销量为站方自述",
      "退款政策未明确公示"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝/USDT",
      "QQ 售后群 799054957",
      "页面公示销量 3607、上架 17 件商品"
    ],
    "status": "ok",
    "url": "https://ai-airdrop.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Gmail 账号批发平台，主营全新号、2010–2024 各年份老号与多国 IP 注册号，明码标价 ¥5–33，库存/已售公示完整。",
    "down_days": 0,
    "name": "旧Gmail邮箱批发平台",
    "products": [],
    "risks": [
      "运营时长与备案未知",
      "支付方式未在站内公示",
      "售后政策未在站内公示"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "微信客服",
      "商品/价格/库存/已售数量公示完整"
    ],
    "status": "ok",
    "url": "https://oldgmailbuy.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "2023 年 12 月成立的 AI 代充杂货铺，主营 ChatGPT/Claude 等代充卡密，7×24 自动发货，带分销返利与分站加盟体系。",
    "down_days": 5,
    "name": "AI杂货铺",
    "products": [],
    "risks": [
      "ICP 备案未见",
      "退款售后政策未明确",
      "第三方口碑待查",
      "连续5天无法访问（URLError: <urlopen error timed out>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "2023-12-02 成立，运营超 1 年",
      "QQ 1402709211 / 微信 gracereview618 双客服",
      "7×24 自动发货",
      "提现支持支付宝/微信"
    ],
    "status": "down",
    "url": "https://store.ai-headshot.net",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "个人运营的 AI 代充页，主营 GPT/Claude/Gemini/Perplexity/Grok/X Premium 代充，微信客服一对一服务。",
    "down_days": 0,
    "name": "AI服务代充值服务（littlemagic8）",
    "products": [],
    "risks": [
      "个人运营，无公司主体与备案",
      "支付与售后政策未公示",
      "GitHub Pages 托管，域名可随时更换"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "自 2025 年初运营超 1 年",
      "微信客服 aicygg888",
      "配套图文教程站"
    ],
    "status": "ok",
    "url": "https://littlemagic8.github.io/gptplus/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "新加坡公司（SEA WHALE TECHNOLOGY PTE.LTD.）运营的游戏充值与礼品卡平台，主营手游/直播充值、Apple/Google 礼品卡与 CD-KEY，公示退款与配送政策。",
    "down_days": 0,
    "name": "TOPUPlive",
    "products": [],
    "risks": [
      "面向海外用户，中文支持弱",
      "运营时长未知",
      "中文第三方口碑少"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "新加坡公司主体",
      "公示 Refund/Shipping/Transaction Security 政策",
      "PCI 合规标识"
    ],
    "status": "ok",
    "url": "https://www.topuplive.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "主营 Telegram 会员/电报成品号、AI 软件与海外社媒代充，自称 5 年老平台，在线秒充 8:00–24:00，TG+QQ 双客服。",
    "down_days": 0,
    "name": "远方充值",
    "products": [],
    "risks": [
      "5 年为站方自述",
      "ICP 备案与支付方式未公示",
      "售后政策未明确"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "自称 5 年安全稳定运营",
      "TG @ttsss / QQ 353513246 双客服",
      "在线秒充时间公示"
    ],
    "status": "ok",
    "url": "https://tgcz.cc",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Threads 中文卖家直链的 AI 订阅小店，主营 ChatGPT Plus/Pro、Gemini、Duolingo、X Premium 代充与 Gmail 账号，人民币明码标价。",
    "down_days": 0,
    "name": "Tibo AI",
    "products": [
      {
        "buy_url": "https://gptibo.com/product/chatgpt",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 169,
        "pverified": "2026-12-15",
        "spec": "日常之选·自有账号充值·月",
        "stock": false
      }
    ],
    "risks": [
      "个人小店，运营时长/备案未知",
      "支付方式未公示",
      "质保承诺仅见于社媒帖子",
      "2026-10-15 V2EX 实名举报：购买的会员几天后失效、网站关停且无售后（t/1248869）",
      "ChatGPT Plus 商品页已替换为 Muse AI 账号（2026-11-15）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "人民币明码标价（Plus ¥169/月起）",
      "微信客服（社媒帖子披露）",
      "社媒宣称带质保"
    ],
    "status": "ok",
    "url": "https://gptibo.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro 代充到自己账号，Plus ¥135/月，微信/支付宝支付",
    "down_days": 0,
    "name": "12GPT",
    "products": [
      {
        "buy_url": "https://12gpt.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 133,
        "pverified": "2027-01-02",
        "spec": "月付·135元/月·人工充值",
        "stock": true
      }
    ],
    "risks": [
      "运营时长与用户规模为自称未独立验证"
    ],
    "score": 70,
    "signals": [
      "HTTPS有效",
      "自称专注跨境订阅3年半",
      "支持微信/支付宝",
      "微信人工客服",
      "详细售后规则（失败退款/掉订阅赔付）",
      "GitHub代充指南推荐"
    ],
    "status": "ok",
    "url": "https://12gpt.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Steam/PSN/Xbox/Apple/Netflix 礼品卡与游戏币，即时邮件发货",
    "down_days": 0,
    "name": "CODS.IO",
    "products": [],
    "risks": [
      "纯俄语站，无中文与支付宝/微信",
      "主要服务俄罗斯用户",
      "自称数据未独立验证"
    ],
    "score": 55,
    "signals": [
      "HTTPS有效",
      "支持俄罗斯银行卡/MIR/SBP",
      "24/7客服",
      "自称评分4.8",
      "官方码保证（激活失败替换）"
    ],
    "status": "ok",
    "url": "https://cods.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏充值/礼品卡/500+运营商话费充值，App 50万+下载",
    "down_days": 0,
    "name": "Hablax",
    "products": [],
    "risks": [
      "英文站为主",
      "无支付宝/微信",
      "退款政策未在首页确认"
    ],
    "score": 45,
    "signals": [
      "HTTPS有效",
      "支持Visa/MC/PayPal/Apple Pay/加密货币",
      "在线聊天+邮件+24/7电话预约客服",
      "App Store评分4.8"
    ],
    "status": "ok",
    "url": "https://www.hablax.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外代充：抖音/Q币/苹果礼品卡/话费充值，24h客服",
    "down_days": 0,
    "name": "ANTNUM 蚂蚁充值",
    "products": [],
    "risks": [
      "自称老牌未独立验证"
    ],
    "score": 45,
    "signals": [
      "HTTPS有效",
      "支持多种支付",
      "24h客服"
    ],
    "status": "ok",
    "url": "https://antnum.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏与礼品卡 C2C 交易市场，Gameflip Guarantee 买家保护",
    "down_days": 0,
    "name": "Gameflip",
    "products": [],
    "risks": [
      "C2C卖家质量参差",
      "支付方式未在首页确认",
      "运营时长本次未独立核验"
    ],
    "score": 40,
    "signals": [
      "HTTPS有效",
      "客服支持团队",
      "Gameflip Guarantee 100%现金返还买家保护",
      "知名老牌C2C市场"
    ],
    "status": "ok",
    "url": "https://gameflip.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude/Codex 大模型 API 中转站，支付宝支付，最低$1起充",
    "down_days": 0,
    "name": "PatewayAI",
    "products": [],
    "risks": [
      "API中转非官方直充",
      "运营时长未核验"
    ],
    "score": 40,
    "signals": [
      "HTTPS有效",
      "支持支付宝跨境支付",
      "邮箱+微信群/QQ群客服",
      "GitHub项目README推荐",
      "注册赠体验额度"
    ],
    "status": "ok",
    "url": "https://pateway.ai/?ch=1tsfr51",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏币/礼品卡/游戏Key，24/7在线客服，自称100万+客户",
    "down_days": 0,
    "name": "MMOPIXEL",
    "products": [],
    "risks": [
      "运营时长未核验",
      "支付方式未在首页确认",
      "自称数据未独立验证"
    ],
    "score": 30,
    "signals": [
      "HTTPS有效",
      "24/7在线客服",
      "自称5K+好评"
    ],
    "status": "ok",
    "url": "https://mmopixel.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "加密货币礼品卡商城（5000品牌），英文站",
    "down_days": 0,
    "name": "Jour Cards",
    "products": [],
    "risks": [
      "运营时长未核验",
      "纯英文站"
    ],
    "score": 30,
    "signals": [
      "HTTPS有效"
    ],
    "status": "ok",
    "url": "https://jour-cards.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "GPT/Claude Max/Gemini Pro/Grok 代充，TG客服对接",
    "down_days": 28,
    "name": "笔墨小铺 BmoPlus",
    "products": [],
    "risks": [
      "个人小店性质",
      "运营时长未知",
      "售后政策未明确",
      "支付方式未在首页明示",
      "域名无法访问（DNS 失效 NXDOMAIN，2026-12-06；证书验证失败，2026-12-07 VPS 复核）",
      "连续28天无法访问（URLError: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate ）"
    ],
    "score": 0,
    "signals": [
      "HTTPS有效",
      "Telegram客服",
      "GitHub sub2api项目README推荐"
    ],
    "status": "down",
    "url": "https://shop.bmoplus.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI开发者工作台/模型额度订阅，按量或订阅付费",
    "down_days": 0,
    "name": "AIGoCode",
    "products": [],
    "risks": [
      "API中转/工作台非官方直充",
      "运营时长未核验",
      "自称数据未独立验证"
    ],
    "score": 30,
    "signals": [
      "HTTPS有效",
      "1v1工程师客服",
      "自称10000+开发者"
    ],
    "status": "ok",
    "url": "https://aigocode.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "欧洲老牌游戏折扣直营商，批量采购压价，Trustpilot 70万+评价4.6分，支持加密货币支付。",
    "down_days": 0,
    "name": "Instant Gaming",
    "products": [],
    "risks": [
      "非官方授权经销商（地区套利货源争议）"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "运营超10年（2005年成立）",
      "主流信用卡/PayPal/加密货币支付",
      "24/7 客服支持",
      "Trustpilot 70万+评价4.6/5",
      "未激活密钥可申请退款"
    ],
    "status": "ok",
    "url": "https://www.instant-gaming.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "游戏CD Key第三方卖家集市，多卖家同品竞价，2017年成立，带返现计划。",
    "down_days": 0,
    "name": "Gamivo",
    "products": [],
    "risks": [
      "第三方卖家模式，个别密钥可能被撤销",
      "结账页有附加保险/订阅勾选，需注意"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2017年成立）",
      "PayPal/信用卡等主流支付",
      "客服支持",
      "allkeyshop等多家测评列为G2A可靠替代",
      "密钥未展示可退"
    ],
    "status": "ok",
    "url": "https://www.gamivo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "法国官方授权数字游戏零售商，2004年成立，PC/主机游戏即时交付。",
    "down_days": 0,
    "name": "DLGamer",
    "products": [],
    "risks": [
      "欧美站点，中文支持弱"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超20年（2004年成立，自称官方授权经销商）",
      "主流信用卡/PayPal支付",
      "客服支持",
      "OzBargain/比价站等多家第三方收录"
    ],
    "status": "ok",
    "url": "https://www.dlgamer.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏币/装备/代练与CD Key综合卖场，自称12年运营、100万+注册用户。",
    "down_days": 0,
    "name": "GVGMall",
    "products": [
      {
        "buy_url": "https://uk.gvgmall.com/pc-games-cdkey/google-ai-gemini-pro-18-months.html",
        "currency": "GBP",
        "name": "Google AI Gemini Pro",
        "pid": "gemini-pro",
        "price": 14.88,
        "pverified": "2026-10-21",
        "spec": "18个月激活",
        "stock": true
      }
    ],
    "risks": [
      "第三方独立口碑少，多为站方自述",
      "部分商品为预售，发货时效波动"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营超10年（自称12年，100万+注册用户）",
      "PayPal认证商家/PaymentWall合作",
      "7×24 在线客服"
    ],
    "status": "ok",
    "url": "https://www.gvgmall.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "立陶宛公司运营的游戏资产 P2P 市场，覆盖数百款游戏的账号/金币/道具/代练，托管交易+Trustpilot 28万条评价4.4分。",
    "down_days": 0,
    "name": "Eldorado",
    "risks": [
      "P2P 市场，卖家质量参差，第三方测评有买家保护纠纷案例",
      "游戏账号交易本身存在被官方封号风险"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2018年起活跃）",
      "支持信用卡/Apple Pay/加密货币",
      "24/7 在线客服",
      "Trustpilot 28.4万条评价4.4分",
      "TradeShield 托管+纠纷仲裁"
    ],
    "status": "ok",
    "url": "https://www.eldorado.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "运营超10年的加密货币礼品卡 P2P 市场，支持70余种加密货币买卖 Apple/Steam/PSN 等礼品卡，资金托管+卖家评级。",
    "down_days": 0,
    "name": "BuySellVouchers",
    "risks": [
      "第三方检测站点结论不一（ScamAdviser/scam-detector 算法标记可疑，另两家给高分）",
      "P2P 市场，需选择高信誉卖家"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营超3年（域名2012年注册，自称10年以上）",
      "支持70余种加密货币+银行卡",
      "托管交易+24小时纠纷窗口"
    ],
    "status": "ok",
    "url": "https://buysellvouchers.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "源自 Path of Exile 的游戏币/账号/代练自营商家，自称超100万订单、99.2%好评，同时在 G2G/Eldorado 以 CNL Team 名义经营。",
    "down_days": 0,
    "name": "CNLGaming",
    "risks": [
      "自营商家非平台，纠纷依赖商家自身解决",
      "口碑数据（Trustpilot 1000+条）为官网自述，未独立核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营超1年（官网展示2020年起客户评价）",
      "经主流支付商收款",
      "live chat 实时客服"
    ],
    "status": "ok",
    "url": "https://cnlgaming.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "欧洲数字礼品卡直营店，PSN/Xbox/Steam/任天堂礼品卡及 Netflix/Spotify 会员即时屏幕+邮件发货。",
    "down_days": 0,
    "name": "Startselect",
    "risks": [
      "运营年限等背景信息未公开核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持信用卡/Apple Pay/PayPal/Klarna",
      "客服团队每周7天在线（邮件/WhatsApp/社媒）"
    ],
    "status": "ok",
    "url": "https://www.startselect.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "软件密钥与 AI 订阅直营店，主营 ChatGPT Plus 独享账号、Gemini、Adobe 等，全程质保+24/7客服。",
    "down_days": 0,
    "name": "DigitalLicense",
    "products": [
      {
        "buy_url": "https://digitallicense.net/product/chatgpt-plus-3-months",
        "currency": "USD",
        "name": "ChatGPT Plus 独享账号 3个月",
        "pid": "gpt-plus",
        "price": 51.47,
        "pverified": "2027-01-02",
        "spec": "独享/自动发货",
        "stock": true
      }
    ],
    "risks": [
      "2026年新站，运营年限短",
      "第三方独立评价少"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "24/7 客服",
      "全程 replacement 质保"
    ],
    "status": "ok",
    "url": "https://digitallicense.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "台湾手游代储值平台，覆盖百款热门手游官方储值，LINE 24小时客服，3~12分钟到账。",
    "down_days": 0,
    "name": "泡泡手游代储",
    "risks": [
      "代储需提供游戏账号密码，存在账号安全风险",
      "具体价格需加LINE询客服，页面多为 NT$10 起引流价"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "24小时 LINE 真人客服"
    ],
    "status": "ok",
    "url": "https://ppgame.tw/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "荷兰数字礼品卡网店，游戏卡/礼品卡邮件秒发，电话邮件在线客服。",
    "down_days": 0,
    "name": "Gamecardsdirect",
    "risks": [
      "荷兰小公司，第三方评价（Kiyoh）未核实分数",
      "运营年限未知"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "电话/邮件/在线聊天客服"
    ],
    "status": "ok",
    "url": "https://www.gamecardsdirect.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "老牌数字卡直营小站，iTunes/Xbox/PSN/任天堂点卡邮件即时发货，支持多种本地支付。",
    "down_days": 0,
    "name": "MaximusCards",
    "risks": [
      "网站信息极简，无公司/客服/退款政策说明",
      "第三方评价难找"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "支持多种本地化支付方式（iDEAL/SafetyPay/boleto等）"
    ],
    "status": "ok",
    "url": "https://maximuscards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "香港直营 key 店（Shopify 自营），主打 Windows/Office 激活码与游戏订阅，低加价模式，付款后自动邮件发货；TrustPilot 累计数千条评价。",
    "down_days": 0,
    "name": "RoyalCDKeys",
    "products": [
      {
        "buy_url": "https://royalcdkeys.com/products/windows-11-pro-retail-cd-key",
        "currency": "USD",
        "name": "Windows 11 Pro Retail CD Key",
        "pid": "windows-key",
        "price": 8.23,
        "pverified": "2027-01-02",
        "spec": "Retail 25位激活码/邮件即时发货",
        "stock": true
      }
    ],
    "risks": [
      "灰市属性：key 为区域折扣转售，存在被撤销风险",
      "运营成立年份未独立核验"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营>1年（TrustPilot 累计数千条评价，持续运营多年）",
      "支持信用卡/电子钱包（FAQ 明确）",
      "订单客服与激活报错处理流程",
      "TrustPilot 4.5/400+ 条近期评价，allkeyshop 聚合 3268 条 TrustPilot 评论",
      "60 天退款承诺，激活失败可换新或退款"
    ],
    "status": "ok",
    "url": "https://royalcdkeys.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "欧洲 key 市场平台，Steam/Origin/PSN/Xbox 激活码与礼品卡，主播大使计划与慈善捐赠（累计捐赠 15,712 欧元）。",
    "down_days": 0,
    "name": "K4G.com",
    "risks": [
      "灰市属性：第三方转售市场，key 来源依赖卖家",
      "第三方评测（YouTube 2026）指出部分用户遇到区域锁 key、退款慢、仅退钱包余额",
      "运营时长未独立核验；结算页支付方式未展示"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "持续运营多年（慈善计划累计捐赠 €15,712.79、大使计划活跃）",
      "主页宣称客服支持，多语种站点"
    ],
    "status": "ok",
    "url": "https://k4g.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "三角洲行动租号平台（原悠悠游戏服务网），哈夫币与物资打包出租，扫码/账密上号。",
    "down_days": 26,
    "name": "UU898（悠悠游戏服务网）",
    "risks": [
      "公开页面信息有限，客服/退款/第三方口碑未独立核验",
      "首页连接超时（VPS 超时 + live browser ERR_TIMED_OUT，2026-12-08 复核）",
      "连续26天无法访问（URLError: <urlopen error timed out>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "运营>3年（成立于 2008 年）"
    ],
    "status": "down",
    "url": "https://uu898.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "印尼头部游戏充值/数字商品市场，Mobile Legends、Free Fire 等代充，托管（rekber）交易，24 小时客服，100% 退款承诺。",
    "down_days": 0,
    "name": "VCGamers",
    "risks": [
      "主要面向印尼用户（印尼语/印尼支付为主），海外购买便利性一般",
      "游戏代充受游戏公司封号政策影响"
    ],
    "score": 60,
    "signals": [
      "HTTPS 有效",
      "运营>1年（印尼本地大平台）",
      "支付齐全：QRIS/DANA/GoPay/OVO/信用卡/银行虚拟账户等",
      "24 小时 WhatsApp 客服+邮件",
      "100% 退款承诺，托管（rekber）交易"
    ],
    "status": "ok",
    "url": "https://vcgamers.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "LDPlayer旗下游戏代充站，原神UID直充折扣。",
    "down_days": 0,
    "name": "LDShop",
    "products": [
      {
        "buy_url": "https://www.ldshop.gg/top-up/genshin-impact.html",
        "currency": "USD",
        "name": "原神 6480+1600 创世结晶",
        "pid": "genshin-6480",
        "price": 67.99,
        "pverified": "2026-10-21",
        "spec": "UID 直充",
        "stock": null
      },
      {
        "buy_url": "https://www.ldshop.gg/top-up/genshin-impact.html",
        "currency": "USD",
        "name": "原神 空月祝福（月卡）",
        "pid": "welkin-moon",
        "price": 1,
        "pverified": "2026-10-21",
        "spec": "UID 直充",
        "stock": null
      }
    ],
    "risks": [
      "首页文本抓取偶发失败（疑反爬），商品页可正常打开、站点确存活",
      "第三方代充非官方渠道，存在封号风险争议",
      "交付后严格无退款政策",
      "Trustpilot 个别联盟佣金与客服投诉"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "域名注册2023-12（运营超1年）",
      "主流支付（Visa/MasterCard/PayPal）",
      "24/7 在线客服按钮",
      "Trustpilot 4.1/5（公司自称LDPlayer旗下）"
    ],
    "status": "ok",
    "url": "https://www.ldshop.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "香港公司运营的手游代充平台，原神UID直充。",
    "down_days": 0,
    "name": "ManaBuy",
    "products": [],
    "risks": [
      "退款政策不明：直充交付后通常不可撤销",
      "页面JSON-LD仅展示价格区间0.99–99.99 USD，未抓到分规格SKU价格，故不收录商品比价"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超1年（2025-07新闻稿至今）",
      "主流支付（Visa/MasterCard/PayPal/Apple Pay/Google Pay）",
      "24/7 在线客服",
      "Trustpilot 4.2/5，ScamAdviser评为Very Likely Safe，香港公司FUTURE OUTLOOK TECHNOLOGY LIMITED"
    ],
    "status": "ok",
    "url": "https://manabuy.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2022年创立的全球游戏代充平台，覆盖100+游戏。",
    "down_days": 0,
    "name": "LootBar",
    "products": [],
    "risks": [
      "第三方代充可能违反部分游戏官方条款（Reddit封号争议，非诈骗举报）",
      "个别chargeback延迟投诉"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "2022年创立（PR Newswire多家转载证实）",
      "60+支付方式（PayPal/Visa/Mastercard/地区钱包）",
      "24/7 多语言客服",
      "Trustpilot 4.9/5（2.8万+评价）",
      "未发货/不可用承诺退款"
    ],
    "status": "ok",
    "url": "https://www.lootbar.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "新加坡Coda Payments旗下，游戏厂商官方合作代充。",
    "down_days": 0,
    "name": "Codashop",
    "products": [
      {
        "buy_url": "https://www.codashop.com/en-my/mobile-legends",
        "currency": "MYR",
        "name": "MLBB 钻石",
        "pid": "mlbb-14-diamond",
        "price": 1.09,
        "pverified": "2027-01-02",
        "spec": "14钻石 UID+ZoneID直充",
        "stock": true
      },
      {
        "buy_url": "https://www.codashop.com/en-my/mobile-legends",
        "currency": "MYR",
        "name": "MLBB 每周钻石通行证",
        "pid": "mlbb-weekly-pass",
        "price": 9.3,
        "pverified": "2027-01-02",
        "spec": "80钻石即时+每日20钻石×7天",
        "stock": true
      },
      {
        "buy_url": "https://www.codashop.com/en-my/mobile-legends",
        "currency": "MYR",
        "name": "MLBB 暮光通行证",
        "pid": "mlbb-twilight-pass",
        "price": 46.7,
        "pverified": "2027-01-02",
        "spec": "UID直充",
        "stock": true
      }
    ],
    "risks": [
      "无明确公开退款政策细则",
      "价格按地区站点区分，此次采集为马来西亚站点MYR价格"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "Coda Payments 2011年成立（超3年）",
      "250+支付方式（卡/电子钱包/运营商话费/便利店）",
      "客服团队（支持交易单号申诉）",
      "与Moonton/Garena/腾讯/动视暴雪等厂商官方合作，FT亚太高增长金融科技、WEF技术先锋",
      "扣费未到账可联系客服处理"
    ],
    "status": "ok",
    "url": "https://www.codashop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "瑞典老牌 PC 游戏官方授权数字发行商（2006 年起运营），密钥全部来自发行商直供，非灰市，Steam/Epic/Rockstar 均可激活。",
    "down_days": 0,
    "name": "GamersGate",
    "products": [],
    "risks": [
      "VPS 复核 HTTP 200 确认在营（browser.open 直连曾超时，疑传输层问题）"
    ],
    "score": 75,
    "signals": [
      "2006 年运营，瑞典 GamersGate AB，维基有条目",
      "发行商官方授权直供正版密钥，非灰市",
      "多轮第三方测评列为可信 CD Key 站"
    ],
    "status": "ok",
    "url": "https://www.gamersgate.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字商品交易市场（俄语区用户为主），卖家入驻制，平台提供交易保护与纠纷处理，Steam 充值、礼品卡、游戏密钥、AI 订阅均有售，支持 PayPal 与加密货币。",
    "down_days": 0,
    "name": "GGSel",
    "products": [
      {
        "buy_url": "https://ggsel.net/en/catalog/last-epoch-keys",
        "currency": "USD",
        "name": "Last Epoch 游戏密钥",
        "pid": "last-epoch-key",
        "price": 5.4,
        "pverified": "2027-01-02",
        "spec": "Steam 激活（目录页起价）",
        "stock": true
      },
      {
        "buy_url": "https://ggsel.net/en/catalog/sea-of-thieves-dlc-ps",
        "currency": "USD",
        "name": "Sea of Thieves 远古金币 150",
        "pid": "sea-of-thieves-coins-150",
        "price": 16,
        "pverified": "2027-01-02",
        "spec": "PSN 充值码",
        "stock": true
      },
      {
        "buy_url": "https://ggsel.net/en/catalog/warframe-accounts",
        "currency": "USD",
        "name": "Warframe 白金 1400",
        "pid": "warframe-platinum-1400",
        "price": 37,
        "pverified": "2026-10-21",
        "spec": "PC 平台",
        "stock": false
      }
    ],
    "risks": [
      "第三方独立口碑较少，站内评论为主",
      "俄语界面为主，英语目录页可用"
    ],
    "score": 55,
    "signals": [
      "卖家验证+交易保护+纠纷处理机制",
      "24/7 在线客服",
      "支持信用卡/PayPal/加密货币",
      "单品页销售量大（Steam 充值 610 万+成交）"
    ],
    "status": "ok",
    "url": "https://ggsel.net",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "香港官方授权数字零售商（2014 年运营），发行商直供正版游戏密钥，即时发货，支持支付宝与 PayPal，24/7 在线客服。",
    "down_days": 0,
    "name": "2Game",
    "products": [
      {
        "buy_url": "https://www.2game.com/products/itunes-gift-card-jp-itunes-gift-card-500-jpy",
        "currency": "USD",
        "name": "iTunes Gift Card JP",
        "pid": "apple-gift-jp-500",
        "price": 4.24,
        "pverified": "2027-01-02",
        "spec": "500 JPY 日区",
        "stock": false
      },
      {
        "buy_url": "https://www.2game.com/products/itunes-gift-card-jp-itunes-gift-card-1000-jpy",
        "currency": "USD",
        "name": "iTunes Gift Card JP",
        "pid": "apple-gift-jp-1000",
        "price": 8.48,
        "pverified": "2027-01-02",
        "spec": "1000 JPY 日区",
        "stock": false
      }
    ],
    "risks": [],
    "score": 75,
    "signals": [
      "2014 年运营，香港 2Game Digital",
      "发行商官方授权，密钥来源正规",
      "24/7 在线客服",
      "支持支付宝/PayPal/信用卡",
      "第三方比价站 allkeyshop 认证为官方零售商"
    ],
    "status": "ok",
    "url": "https://2game.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "知名\"按需付费\"游戏慈善包平台（2010 年运营），月度 Humble Choice 订阅与单品商店，全部为 Steam 密钥，部分收入捐慈善。",
    "down_days": 0,
    "name": "Humble Bundle",
    "products": [],
    "risks": [
      "本轮首页文本稀疏，仅验证可打开，未提取到商品价格"
    ],
    "score": 75,
    "signals": [
      "2010 年运营，IGN 旗下全球知名平台",
      "慈善包模式+单品商店双线",
      "支持信用卡/PayPal/Amazon Pay/支付宝",
      "主流媒体长期报道，口碑广泛"
    ],
    "status": "ok",
    "url": "https://www.humblebundle.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "土耳其数字游戏商店，游戏礼品卡/直充/充值卡全球即时邮件发货，700+ 本地支付方式，支持支付宝与微信支付。",
    "down_days": 0,
    "name": "MTCGAME",
    "products": [],
    "risks": [
      "运营年限未核实到权威来源，未计年限分"
    ],
    "score": 55,
    "signals": [
      "24/7 客服",
      "700+ 支付方式含支付宝/微信",
      "买家保护与退款保证",
      "V2EX 用户 2026-09 真实讨论帖推荐"
    ],
    "status": "ok",
    "url": "https://www.mtcgame.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "土耳其最大游戏 E-pin 平台（2006 年成立，MGM Bilgi 旗下），Steam/Xbox/PSN 礼品卡与游戏密钥，与 85+ 发行商官方合作。",
    "down_days": 0,
    "name": "Oyunfor",
    "products": [],
    "risks": [
      "土耳其语为主，英语支持有限"
    ],
    "score": 75,
    "signals": [
      "2006 年成立，土耳其 MGM Bilgi Teknolojileri A.S.",
      "85+ 发行商官方合作（Animoca 公告佐证）",
      "V2EX 用户 2026-09 真实推荐、Xbox Store Checker 有购买教程",
      "7/24 在线客服+客服电话 444 00 69"
    ],
    "status": "ok",
    "url": "https://www.oyunfor.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "专注 Claude Pro 代充的国内平台，卡密核销模式、充值无需提供账号密码，支持支付宝/微信，页面明示 Claude 代充存在风控封号风险。",
    "down_days": 0,
    "name": "UpClaude",
    "products": [
      {
        "buy_url": "https://upclaude.com/",
        "currency": "CNY",
        "name": "Claude Pro 月充",
        "pid": "claude-pro",
        "price": 189,
        "pverified": "2027-01-02",
        "spec": "Claude Pro 月度套餐充值卡密",
        "stock": true
      }
    ],
    "risks": [
      "未展示ICP备案信息",
      "Claude 代充本身有风控封号风险，站方声明风险自担",
      "运营时长不明"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信支付",
      "微信客服 9:00-24:00",
      "充值失败支持退款",
      "GitHub 独立教程站推荐"
    ],
    "status": "ok",
    "url": "https://upclaude.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "多模型聚合订阅平台，一个账号可用 GPT/Claude/Gemini/Midjourney 等百余模型与图像视频工具，按积分计费，订阅起价 $5.75/月（年付）。",
    "down_days": 0,
    "name": "GlobalGPT",
    "products": [
      {
        "buy_url": "https://www.glbgpt.com/",
        "currency": "USD",
        "name": "GlobalGPT 订阅",
        "pid": "globalgpt-subscription",
        "price": 5.75,
        "pverified": "2027-01-02",
        "spec": "起步价，年付",
        "stock": true
      }
    ],
    "risks": [
      "新兴聚合平台，运营时长不明",
      "退款/客服政策页面未明示",
      "是服务聚合而非官方账号转售，模型可用性依平台而定"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "多篇独立博客/购买指南讨论该平台"
    ],
    "status": "ok",
    "url": "https://www.glbgpt.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "老牌多模型聚合平台，GPT/Claude/Gemini/文生图/视频/音频全覆盖，按积分计费，免费档可用；Macworld 与 StackSocial 曾报道其终身套餐优惠。",
    "down_days": 0,
    "name": "1min.AI",
    "products": [
      {
        "buy_url": "https://1min.ai/",
        "currency": "USD",
        "name": "1min.AI PRO",
        "pid": "1minai-pro",
        "price": 6.5,
        "pverified": "2027-01-02",
        "spec": "PRO 档，月付",
        "stock": true
      }
    ],
    "risks": [
      "是服务聚合而非官方账号转售",
      "客服/退款政策页面未明示"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "Macworld/StackSocial 媒体报道",
      "站内展示 GDPR/HIPAA/SOC2 合规标识",
      "全平台客户端（Web/iOS/安卓/桌面/插件）"
    ],
    "status": "ok",
    "url": "https://1min.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "SEAGM 孵化的全球 C2C 游戏数字商品集市，玩家间买卖游戏币、代充与装备，UID 直充类商品丰富，SEAGM 官网在售 KALEOZ 礼品卡。",
    "down_days": 0,
    "name": "KALEOZ",
    "products": [],
    "risks": [
      "C2C 市场，单个卖家发货速度与价格差异大，买前看卖家评分"
    ],
    "score": 85,
    "signals": [
      "HTTPS 有效",
      "运营超3年（SEAGM 孵化，SEAGM 自 2007 年运营）",
      "支持信用卡/PayPal/电子钱包",
      "专业客服团队（8:00-24:00 GMT+8，多渠道）",
      "SEAGM 官方在售 KALEOZ 礼品卡",
      "站内有 Refund & Return 政策"
    ],
    "status": "ok",
    "url": "https://www.kaleoz.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "新兴游戏直充站，覆盖原神/星铁/MLBB/Valorant 等 28+ 游戏与主流礼品卡，主打 UID 直充免登录，宣称 24/7 客服与全额退款保障。",
    "down_days": 0,
    "name": "KeyGold",
    "products": [],
    "risks": [
      "新域名（2026 年内容指向新站），运营历史不明",
      "第三方口碑暂无",
      "客服/退款均为站方自述"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "宣称 24/7 客服",
      "宣称 Full Refund Guarantee"
    ],
    "status": "ok",
    "url": "https://keygold.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "香港公司运营的游戏直充商店，覆盖 181+ 款手游与端游，支持支付宝/微信与多本地支付，Trustpilot 4.2/5（2,238 条，站方展示）。",
    "down_days": 0,
    "name": "Elitedias",
    "products": [],
    "risks": [
      "运营时长与 Trustpilot 数据为站方自述，需独立核验",
      "退款政策偏严格（已充值无法退款，只有无法交付才退）"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（页脚 ©2016-2026 自述）",
      "PCI DSS 支付网关+多本地支付",
      "WhatsApp/Telegram 客服",
      "Trustpilot 4.2/5 共 2,238 条评价（站方展示）"
    ],
    "status": "ok",
    "url": "https://elitedias.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "菲律宾本土游戏代充站（自称 2018 年成立），主打 MLBB/王者荣耀/原神等 UID 直充，支持 GCash/Maya/GrabPay/USDT，有实体公司与公开地址。",
    "down_days": 0,
    "name": "GPDS Game Shop",
    "products": [],
    "risks": [
      "运营时长与口碑为站方自述，需独立核验",
      "主要面向菲律宾市场，国际用户支付以 PayPal/卡/USDT 为主"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（自述 2018 年成立）",
      "支持多本地支付+USDT/信用卡",
      "WhatsApp/Facebook 客服+帮助中心",
      "FAQ 称 Trustpilot 有独立反馈可查"
    ],
    "status": "ok",
    "url": "https://gpdsgameshop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "2021年成立的数字游戏市集，认证卖家销售Steam游戏Key、礼品卡与游戏点卡，覆盖100多个国家本地支付。",
    "down_days": 0,
    "name": "Driffle",
    "risks": [
      "卖家制市集，个别密钥可能存在区域锁，购买前需核对版本"
    ],
    "score": 75,
    "signals": [
      "2021年成立（美国特拉华/印度班加罗尔），获BEENEXT领投340万美元种子轮",
      "支持信用卡、PayPal、Neosurf及多地区本地支付",
      "24/7客服，未拆封密钥14天无理由退款",
      "Trustpilot真实买家评价，Entrepreneur/YourStory/Inc42等多家媒体报道"
    ],
    "status": "ok",
    "url": "https://driffle.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "意大利老牌游戏商店（2011年起），以低价Steam Key捆绑包、独立游戏促销和免费赠送活动见长。",
    "down_days": 0,
    "name": "IndieGala",
    "products": [
      {
        "buy_url": "https://www.indiegala.com/",
        "currency": "USD",
        "name": "IndieGala 限时游戏捆绑包",
        "pid": "game-bundle",
        "price": 3.49,
        "pverified": "2027-01-02",
        "spec": "多款游戏Steam Key合集（如17 Key合集），价格随捆绑包浮动",
        "stock": true
      }
    ],
    "risks": [
      "数字商品退款政策相对严格，购买前建议确认区域版本"
    ],
    "score": 75,
    "signals": [
      "2011年成立，意大利罗马公司，持续运营14年",
      "r/GameDeals认证商店，Wikipedia收录，Steam官方社区近10万在线",
      "支持信用卡、PayPal、加密货币支付",
      "Steam社区置顶客服FAQ，Discord客服渠道"
    ],
    "status": "ok",
    "url": "https://www.indiegala.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "面向中文用户的 AI 订阅代充站，只做官方会员代充（不卖成品号），覆盖 ChatGPT、Grok、Claude、Gemini、Perplexity。",
    "down_days": 0,
    "name": "ChongGrok",
    "products": [
      {
        "buy_url": "https://chonggrok.com",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 175,
        "pverified": "2027-01-02",
        "spec": "自有账号，按页面指引自助兑换",
        "stock": true
      },
      {
        "buy_url": "https://chonggrok.com",
        "currency": "CNY",
        "name": "Claude Pro 代充",
        "pid": "claude-pro",
        "price": 179,
        "pverified": "2027-01-01",
        "spec": "自有账号，人工开通",
        "stock": false
      },
      {
        "buy_url": "https://chonggrok.com",
        "currency": "CNY",
        "name": "Gemini Pro",
        "pid": "gemini-pro",
        "price": 199,
        "pverified": "2027-01-02",
        "spec": "家庭组/自有账号多档，会员权益质保一个月",
        "stock": true
      }
    ],
    "risks": [
      "运营时长无公开证据",
      "第三方代充非官方，账号风控风险需自担"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/微信主流支付",
      "人工客服协助",
      "公开退款与售后规则，明确声明非官方服务"
    ],
    "status": "ok",
    "url": "https://chonggrok.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "国内 ChatGPT Plus/Pro 订阅充值平台（曾名明月GPT），美区 iOS 订阅通道一卡一充，全程无需提供账号密码。",
    "down_days": 0,
    "name": "明月Plus",
    "risks": [
      "双域名并行运营（mingyue188.com 已无法解析，现用 aicz123.com）",
      "用户数等数字为平台自述未独立验证"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "微信/支付宝付款，支持正规公司发票",
      "QQ 客服+邮箱+订单可查",
      "完整退款售后政策（充值失败全额退款、掉订阅按天退赔）",
      "V2EX/GitHub 第三方教程交叉提及"
    ],
    "status": "ok",
    "url": "https://aicz123.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "俄罗斯 AI 订阅代充服务商，以激活码形式自助开通 ChatGPT Plus，卢布支付，博客持续更新教程与价格。",
    "down_days": 0,
    "name": "Aifory Pro",
    "risks": [
      "纯俄语站点，仅支持卢布支付，对中文用户门槛高",
      "第三方口碑与运营年限无公开证据"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "СБП/银行卡卢布支付",
      "邮箱/TG/电话客服联系方式齐全",
      "博客 2026-10 仍在更新，内容真实"
    ],
    "status": "ok",
    "url": "https://aifory.pro/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "All-in-One AI 聚合订阅平台，单订阅多模型并排对比对话（GPT/Claude/Gemini/Grok 等），含免费档。",
    "down_days": 0,
    "name": "AiZolo",
    "products": [
      {
        "buy_url": "https://aizolo.com",
        "currency": "USD",
        "name": "AiZolo Pro 全能 AI 订阅",
        "pid": "all-in-one",
        "price": 9.9,
        "pverified": "2027-01-02",
        "spec": "多模型并排对话，300 万 tokens/月",
        "stock": true
      }
    ],
    "risks": [
      "新站（自述活跃用户 1000+，运营年限无证据）",
      "聚合器非官方直售，第三方口碑缺失"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "邮件客服+优先支持",
      "7 天未使用退款政策公开"
    ],
    "status": "ok",
    "url": "https://aizolo.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号交易市场，主打 Steam 账号买卖（新号/单游戏/捆绑包/高等级号），卖家实名认证+买家托管担保。",
    "down_days": 0,
    "name": "U7BUY",
    "products": [
      {
        "buy_url": "https://www.u7buy.com/steam/steam-accounts",
        "currency": "USD",
        "name": "Steam 游戏账号",
        "pid": "game-account",
        "price": 1.2,
        "pverified": "2027-01-02",
        "spec": "新号/单游戏/捆绑包多档，成品号 1.20 美元起",
        "stock": true
      }
    ],
    "risks": [
      "账号买卖为非官方授权的灰色地带",
      "15 万+交易为平台自述"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "40+ 支付方式（含 PayPal、信用卡、支付宝）",
      "买家托管担保+售后支持",
      "卖家实名认证与评分机制"
    ],
    "status": "ok",
    "url": "https://www.u7buy.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "2013 年创立的美国游戏/软件密钥零售商，Steam/Xbox/微软软件密钥即时邮件交付，支持 PayPal 等多支付方式。",
    "down_days": 0,
    "name": "Gamers Outlet",
    "products": [
      {
        "buy_url": "https://www.gamers-outlet.net/en/buy-windows-11-pro-cd-key-oem-microsoft-global-1",
        "currency": "USD",
        "name": "Windows 11 Pro 终身密钥（全球版）",
        "pid": "windows-key",
        "price": 6.6,
        "pverified": "2027-01-02",
        "spec": "OEM, Global, 即时交付",
        "stock": true
      },
      {
        "buy_url": "https://www.gamers-outlet.net/en/phantom-blade-zero-standard-edition-pc-steam-key-global",
        "currency": "USD",
        "name": "Phantom Blade Zero 标准版 Steam 密钥",
        "pid": "steam-key",
        "price": 55.09,
        "pverified": "2027-01-02",
        "spec": "PC Steam Key, Global",
        "stock": true
      }
    ],
    "risks": [
      "未经授权的密钥渠道（keyshop 性质，货源非发行商直接授权）",
      "部分商品为区域版本（如 Middle-East 版），购买前需确认区服"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超 10 年（2013 年 11 月创立，马萨诸塞）",
      "支持 PayPal / Apple Pay / Google Pay / Klarna 主流支付",
      "24/7 英文客服，订单自动生成发票",
      "Trustpilot / GoCDKeys / CDKeyWatch 第三方徽章展示"
    ],
    "status": "ok",
    "url": "https://www.gamers-outlet.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "国内 AI 会员自助代充站，主营 ChatGPT Plus/Pro、Claude Pro、Cursor 等代充，支持支付宝/微信支付，明确承诺充值失败当天全额退款。",
    "down_days": 0,
    "name": "小羊 Plus",
    "risks": [
      "运营年限未知，无可验证的公司主体信息",
      "未展示 ICP 备案号",
      "第三方口碑不足（仅一篇 V2EX 帖子提及）",
      "代充行为本身存在 OpenAI 官方风控风险",
      "Cloudflare 521 Web server is down（VPS + live browser 双确认，2026-12-09 复核）"
    ],
    "score": 15,
    "signals": [
      "HTTPS 有效",
      "支持支付宝 / 微信主流支付",
      "明确退款政策：充值失败当天全额退款",
      "自助充值流程，无需将账号密码交给客服",
      "站内 FAQ 与售后联系通道完善"
    ],
    "status": "ok",
    "url": "https://xiaoyangplus.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "腾讯旗下 PUBG Mobile 等手游官方充值中心，凭玩家 ID 直充到账、零封号风险",
    "down_days": 0,
    "name": "Midasbuy",
    "products": [],
    "risks": [
      "官方直充按官方定价，通常无第三方代充折扣",
      "首页 JS 单页渲染，未采集到具体商品价格"
    ],
    "score": 65,
    "signals": [
      "HTTPS 可访问（2026-10-19 browser.open 验证）",
      "域名 2018-06 注册、运营 8 年以上",
      "多家独立第三方确认为官方充值渠道",
      "外部声誉检查无异常、无诈骗举报",
      "多国本地支付方式、客服与隐私政策齐全"
    ],
    "status": "ok",
    "url": "https://www.midasbuy.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 账号小店，主营 ChatGPT Plus 1/3/6/12 个月订阅，$4.99/月起，含 Replacement Warranty。",
    "down_days": 0,
    "name": "AccountBot",
    "products": [
      {
        "buy_url": "https://accountbot.org/product/chatgpt-plus/",
        "currency": "USD",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 4.99,
        "pverified": "2027-01-02",
        "spec": "1 个月",
        "stock": true
      }
    ],
    "risks": [
      "运营时长未知",
      "第三方口碑待查",
      "独立第三方网站，非官方授权（官网自述）",
      "低价账号存在被 OpenAI 封禁风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "ChatGPT Plus 1 个月仅 $4.99（官方 $20/月）",
      "提供 Replacement Warranty",
      "支持客服团队联系"
    ],
    "status": "ok",
    "url": "https://accountbot.org/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "原神/多游戏 UID 直充站，原神 6480 结晶 $86（官方 $99.99），支持信用卡与东南亚电子钱包。",
    "down_days": 0,
    "name": "Treabar",
    "products": [
      {
        "buy_url": "https://treabar.com/en/gameZone/genshin-impact-top-up",
        "currency": "USD",
        "name": "原神 6480+1600 创世结晶",
        "pid": "genshin-6480",
        "price": 85.39,
        "pverified": "2027-01-02",
        "spec": "UID 直充",
        "stock": true
      },
      {
        "buy_url": "https://treabar.com/en/gameZone/genshin-impact-top-up",
        "currency": "USD",
        "name": "原神 空月祝福（月卡）",
        "pid": "welkin-moon",
        "price": 4.45,
        "pverified": "2026-12-29",
        "spec": "UID 直充",
        "stock": true
      }
    ],
    "risks": [
      "自称持有互联网经营许可，未独立核实",
      "第三方代充非官方渠道",
      "2 年口碑为网站自述，无独立第三方测评"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "UID 直充（无需密码）",
      "原神 6480 结晶 $86（官方 $99.99）",
      "主流信用卡与东南亚电子钱包",
      "24/7 在线客服"
    ],
    "status": "ok",
    "url": "https://treabar.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "原神/多游戏 UID 直充站，原神 6480+1600 结晶 $68.92（约 31% off），60+ 支付方式，24/7 客服。",
    "down_days": 0,
    "name": "EnjoyGM",
    "products": [
      {
        "buy_url": "https://www.enjoygm.com/top-up/genshin-impact",
        "currency": "USD",
        "name": "原神 6480+1600 创世结晶",
        "pid": "genshin-6480",
        "price": 68.92,
        "pverified": "2026-11-24",
        "spec": "UID 直充",
        "stock": true
      }
    ],
    "risks": [
      "网站自称 4.98/5（12,726 条评价），无独立第三方测评",
      "运营时长未知",
      "第三方代充非官方渠道"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "UID 直充（无需密码）",
      "原神 6480+1600 结晶 $68.92（官方 $99.99，约 31% off）",
      "60+ 支付方式（含 PayPal/GCash/加密货币）",
      "24/7 客服（网站自称 2 分钟内响应）"
    ],
    "status": "ok",
    "url": "https://www.enjoygm.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "全球加密礼品卡商（2014 年成立），5000+ 礼品卡/eSIM/话费充值，用 BTC/Lightning/USDT 等加密货币支付，Trustpilot 4.6/5。",
    "down_days": 0,
    "name": "Bitrefill",
    "products": [],
    "risks": [
      "仅支持加密货币支付",
      "数字礼品卡售出后一般不退"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超 3 年（2014 年成立）",
      "5000+ 礼品卡/eSIM/话费充值",
      "BTC/Lightning/ETH/USDC/USDT 等加密支付",
      "客服 Help Center",
      "Trustpilot 4.6/5"
    ],
    "status": "ok",
    "url": "https://www.bitrefill.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏 Key 与礼品卡直销商（非市场集市），8万+ 数字商品，结算价透明无隐藏费用。",
    "down_days": 0,
    "name": "Gameseal",
    "products": [],
    "risks": [
      "密钥来源非官方授权渠道（灰市批发）",
      "偶有黑键/区域锁/发货失败投诉",
      "运营时长与公司主体信息不明"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "Trustpilot 4.2/5（约1.85万条测评）",
      "支持 PayPal/主流信用卡/Apple Pay/Google Pay",
      "24/7 人工客服",
      "自称15秒即时交付",
      "价格透明、无隐藏结算费（第三方测评）"
    ],
    "status": "ok",
    "url": "https://gameseal.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外华人游戏充值与数字点卡平台，自称2008年开站；Q币/抖音/Apple ID/原神扫码代付直充，支持 PayPal 付款。",
    "down_days": 0,
    "name": "158card",
    "products": [
      {
        "buy_url": "https://www.158card.com/card/015/402.html",
        "currency": "USD",
        "name": "中国区 Apple ID 充值（人工直充）",
        "pid": "apple-gift",
        "price": 9.16,
        "pverified": "2027-01-02",
        "spec": "50元起，50/100/300/500/1000+元面额",
        "stock": true
      }
    ],
    "risks": [
      "成立年份为自称，未经独立核验",
      "第三方代充非官方渠道，存在封号/充值追回风险",
      "Apple ID 直充需提交账号密码（建议用临时密码）"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "自称2008年开站（站内商品素材可追溯至2019年）",
      "支持 PayPal/Visa/Mastercard/Google Pay/Apple Pay 多币种",
      "7×24小时在线客服（QQ/电话/微信）",
      "5500+ 商品在售，超时赔付承诺"
    ],
    "status": "ok",
    "url": "https://www.158card.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "综合游戏虚拟商品交易平台（克罗地亚公司，2018年运营至今）：游戏账号、代练、游戏货币、Top-Up充值、道具、礼品卡与游戏Key，覆盖原神/堡垒之夜/Valorant等。",
    "down_days": 0,
    "name": "GameBoost",
    "products": [],
    "risks": [
      "第三方代充/代练为非官方渠道，存在封号风险",
      "部分商品为玩家卖家C2C，服务质量参差"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2018年成立，克罗地亚注册公司 Global Gaming Services d.o.o.）",
      "支持 PaysafeCard/Apple Pay 等多种支付",
      "24/7 真人客服（Live Chat/Discord）",
      "Trustpilot 4.9/5（首页自称）",
      "自称72万+用户、210万+订单"
    ],
    "status": "ok",
    "url": "https://gameboost.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "越南正版游戏 Key 商店，主打 Steam 官方激活码与 Steam 离线共享版，越南盾结算。",
    "down_days": 0,
    "name": "KAMIKEY",
    "products": [
      {
        "buy_url": "https://kamikey.com/products/helldivers-2-steam-key/",
        "currency": "VND",
        "name": "HELLDIVERS 2 Steam Key Global（标准版）",
        "pid": "steam-key",
        "price": 680000,
        "pverified": "2027-01-02",
        "spec": "Steam 全球激活码，永久入库",
        "stock": true
      },
      {
        "buy_url": "https://kamikey.com/products/helldivers-2-steam-key/",
        "currency": "VND",
        "name": "HELLDIVERS 2 Steam Key Global（Super Citizen 版）",
        "pid": "steam-key",
        "price": 950000,
        "pverified": "2027-01-02",
        "spec": "Steam 全球激活码，永久入库",
        "stock": true
      }
    ],
    "risks": [
      "2026年1月上线，运营不足1年",
      "主打 Steam Offline 共享版（灰色模式）",
      "-96% 式夸张折扣展示",
      "越南语站点，中文用户门槛高"
    ],
    "score": 35,
    "signals": [
      "HTTPS 有效",
      "站内商品问答由管理员真实回复、有评分体系",
      "多家越南游戏媒体将其列为正版 Steam Key 商店、Google 持续收录更新"
    ],
    "status": "ok",
    "url": "https://kamikey.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "面向全球的手游代充平台，覆盖原神/MLBB/PUBG 等 250+ 游戏，号称直充到 UID。",
    "down_days": 0,
    "name": "BuffBuff",
    "products": [],
    "risks": [
      "2025年成立的新平台，运营不足1年",
      "新闻稿为付费通稿性质",
      "首页 JS 渲染，商品具体价格未实采"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "宣称 24/7/365 客服",
      "GlobeNewswire 新闻稿披露主体（香港 VGAMEPOP LIMITED）"
    ],
    "status": "ok",
    "url": "https://buffbuff.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "中文 AI 会员代充站：ChatGPT Plus/Pro、Claude Max、SuperGrok 代充与成品号，微信支付。",
    "down_days": 0,
    "name": "ClaudeMax",
    "products": [
      {
        "buy_url": "https://claudemax.shop/",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 185,
        "pverified": "2026-11-24",
        "spec": "充到自己账号，30天，5–30分钟到账",
        "stock": true
      },
      {
        "buy_url": "https://claudemax.shop/",
        "currency": "CNY",
        "name": "ChatGPT Plus 成品号",
        "pid": "gpt-plus",
        "price": 199,
        "pverified": "2026-11-16",
        "spec": "已开通账号，人工发货30分钟–4小时",
        "stock": true
      },
      {
        "buy_url": "https://claudemax.shop/",
        "currency": "CNY",
        "name": "Claude Max 5x 代充",
        "pid": "claude",
        "price": 999,
        "pverified": "2026-12-29",
        "spec": "充到自己账号，每月 $100 API 额度",
        "stock": true
      }
    ],
    "risks": [
      "代充/成品号模式，账号合规风险",
      "无第三方口碑",
      "运营时长未知"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "微信支付",
      "中文售后说明、支持企业对公转账与发票",
      "价格表按天更新、开通方式写明"
    ],
    "status": "ok",
    "url": "https://claudemax.shop/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "印尼 ChatGPT Plus 成品号小店，多渠道（印度/巴西/欧洲/ApplePay）低价套餐，WhatsApp 下单。",
    "down_days": 0,
    "name": "BabayShop",
    "products": [
      {
        "buy_url": "https://babay.web.id/chatgpt-global",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月 私人号（印度渠道）",
        "pid": "gpt-plus",
        "price": 3.5,
        "pverified": "2027-01-02",
        "spec": "25–28天，24小时质保，含 Codex",
        "stock": true
      },
      {
        "buy_url": "https://babay.web.id/chatgpt-global",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月（ApplePay VCC 渠道）",
        "pid": "gpt-plus",
        "price": 5.2,
        "pverified": "2027-01-02",
        "spec": "25–28天，10天质保，Gmail/iCloud 邮箱",
        "stock": true
      },
      {
        "buy_url": "https://babay.web.id/chatgpt-global",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月 私人号（巴西渠道）",
        "pid": "gpt-plus",
        "price": 3.8,
        "pverified": "2027-01-02",
        "spec": "25–28天，1小时登录质保",
        "stock": false
      }
    ],
    "risks": [
      "$3.5/月的 Plus 明显低于官方成本，漏洞/拒付单风险高",
      "质保仅 24 小时~10 天",
      "多款套餐售罄",
      "成品号模式，账号非本人注册"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持 PayPal/Binance/Wise 国际支付",
      "WhatsApp 客服下单流程",
      "质保条款与使用规则写明"
    ],
    "status": "ok",
    "url": "https://babay.web.id/chatgpt-global",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "孟加拉国数字商品店，主营 ChatGPT 共享/个人可续费账号，塔卡结算，全球即时发货。",
    "down_days": 0,
    "name": "Infinity Digital Shop",
    "products": [
      {
        "buy_url": "https://infinitydigitalshop.com/product/chatgpt-plus/",
        "currency": "BDT",
        "name": "ChatGPT Go 个人可续费",
        "pid": "gpt-go",
        "price": 799,
        "pverified": "2027-01-02",
        "spec": "同一账号每月续费，30天质保",
        "stock": true
      },
      {
        "buy_url": "https://infinitydigitalshop.com/product/chatgpt-plus/",
        "currency": "BDT",
        "name": "ChatGPT Plus 个人可续费",
        "pid": "gpt-plus",
        "price": 2699,
        "pverified": "2027-01-02",
        "spec": "同一账号每月续费，聊天记录保留",
        "stock": true
      },
      {
        "buy_url": "https://infinitydigitalshop.com/product/chatgpt-plus/",
        "currency": "BDT",
        "name": "ChatGPT Plus 共享",
        "pid": "gpt-plus",
        "price": 220,
        "pverified": "2026-11-11",
        "spec": "1设备同时在线，聊天记录不保证",
        "stock": true
      }
    ],
    "risks": [
      "孟加拉国小站，无第三方口碑",
      "\"No Ban Issue\" 宣传存疑",
      "共享账号模式"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持 Visa/Mastercard/PayPal/Binance Pay/bKash",
      "宣称 24/7 WhatsApp 客服",
      "30天质保承诺"
    ],
    "status": "ok",
    "url": "https://infinitydigitalshop.com/product/chatgpt-plus/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "中文 AI 会员代充商城（300万粉丝博主运营）：ChatGPT Plus ¥129/月、Claude Pro ¥159/月，充到自己账号。",
    "down_days": 0,
    "name": "瑶瑶 yaoyao.chat",
    "products": [
      {
        "buy_url": "https://yaoyao.chat/",
        "currency": "CNY",
        "name": "ChatGPT Plus 自动发卡密",
        "pid": "gpt-plus",
        "price": 129,
        "pverified": "2026-12-08",
        "spec": "充到自己账号，1–3分钟自助到账",
        "stock": true
      },
      {
        "buy_url": "https://yaoyao.chat/",
        "currency": "CNY",
        "name": "Claude Pro 代充",
        "pid": "claude",
        "price": 159,
        "pverified": "2026-12-08",
        "spec": "充到自己账号，人工开通",
        "stock": true
      }
    ],
    "risks": [
      "代充模式（OpenAI/Anthropic 不支持大陆直接付款）",
      "个人 IP 运营，非公司主体"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "2024年10月起运营超1年",
      "支付宝/微信支付",
      "真人微信售后",
      "300万粉丝背书、多家指南站引用、近30天301单自助开通数据公示",
      "订阅质保（中途掉订阅凭订单号处理）"
    ],
    "status": "ok",
    "url": "https://yaoyao.chat/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "欧洲老牌 PC 游戏授权经销商，官方授权 Steam Key，首页常年全场折扣。",
    "down_days": 0,
    "name": "GameBillet",
    "products": [
      {
        "buy_url": "https://www.gamebillet.com/",
        "currency": "USD",
        "name": "Dark Souls Remastered",
        "pid": "steam-key",
        "price": 27.99,
        "pverified": "2026-12-10",
        "spec": "Steam Key",
        "stock": true
      },
      {
        "buy_url": "https://www.gamebillet.com/",
        "currency": "USD",
        "name": "No Man's Sky",
        "pid": "steam-key",
        "price": 18.89,
        "pverified": "2026-12-10",
        "spec": "Steam Key，-60%",
        "stock": true
      },
      {
        "buy_url": "https://www.gamebillet.com/",
        "currency": "USD",
        "name": "Days Gone",
        "pid": "steam-key",
        "price": 19.99,
        "pverified": "2026-12-10",
        "spec": "Steam Key，-50%",
        "stock": true
      }
    ],
    "risks": [
      "欧洲小众授权商，知名度低于 GMG/Fanatical"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "多家英文测评列为老牌授权经销商，运营超3年",
      "主流支付",
      "7天客服（页面自称）",
      "多家测评推荐"
    ],
    "status": "ok",
    "url": "https://www.gamebillet.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "出售共享式 Claude Pro / Max 账号许可密钥的欧洲站，按 30 天计费，付款后在页面自动捕获官方邮箱登录链接。",
    "down_days": 31,
    "name": "CheapClaude",
    "products": [
      {
        "buy_url": "https://cheapclaude.online/",
        "currency": "EUR",
        "name": "Claude Pro（共享）",
        "pid": "claude-pro",
        "price": 4.95,
        "pverified": "2026-12-02",
        "spec": "30 天许可密钥",
        "stock": true
      },
      {
        "buy_url": "https://cheapclaude.online/",
        "currency": "EUR",
        "name": "Claude Max 5x（共享）",
        "pid": "claude-max",
        "price": 18.95,
        "pverified": "2026-12-02",
        "spec": "30 天许可密钥",
        "stock": true
      },
      {
        "buy_url": "https://cheapclaude.online/",
        "currency": "EUR",
        "name": "Claude Max 20x（共享）",
        "pid": "claude-max",
        "price": 38.95,
        "pverified": "2026-12-02",
        "spec": "30 天许可密钥",
        "stock": true
      }
    ],
    "risks": [
      "域名较新，运营时长未知",
      "第三方口碑样本未见，介于拼团合租模式",
      "连续31天无法访问（URLError: <urlopen error [Errno -3] Temporary failure in name resoluti）"
    ],
    "score": 0,
    "signals": [
      "HTTPS",
      "主流支付（Card / Apple Pay / Google Pay / Revolut Pay / BTC·LTC·ETH·USDC·USDT）",
      "Telegram 客服 @aymeva",
      "页面承诺补发或退款"
    ],
    "status": "down",
    "url": "https://cheapclaude.online/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "印度数字商品商店（2022 年起运营），卖 Windows / Office 激活码、VPN 与 ChatGPT Plus / Claude Pro 等 AI 订阅，邮件即时发货。",
    "down_days": 0,
    "name": "Keys-Shop",
    "products": [],
    "risks": [],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营>3年（自称 2022 年起，4 万+客户）",
      "主流支付（信用卡及在线支付）",
      "聊天+邮件客服",
      "4.9/5 第三方评价（1491 条验证评价）"
    ],
    "status": "ok",
    "url": "https://keys-shop.in/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "海外数字游戏激活码商城，主营 Xbox / PS / Steam 激活码与订阅卡，首页售价多为半价档，24/7 在线客服。",
    "down_days": 0,
    "name": "Electronic First",
    "products": [],
    "risks": [
      "站内评价为自有口碑系统，独立第三方验证样本不足"
    ],
    "score": 45,
    "signals": [
      "HTTPS",
      "主流支付",
      "24/7 客服",
      "第三方口碑（站内 53,801+ 条评价 4/5）"
    ],
    "status": "ok",
    "url": "https://electronicfirst.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "孟加拉本土数字商品店，卖 PUBG UC / Free Fire 钻石等手游充值、礼品卡及 ChatGPT Plus 等订阅，自动秒发。",
    "down_days": 0,
    "name": "AroraShop",
    "products": [],
    "risks": [
      "第三方评价基数小（Trustpilot 仅 8 条）",
      "主要面向孟加拉用户，国际常用支付方式不明确"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "孟加拉本地主流支付（bKash / Nagad / Rocket）",
      "24/7 客服",
      "Trustpilot 4.1/5"
    ],
    "status": "ok",
    "url": "https://arorashop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "原 Lapakgaming 更名后的手游代充与礼品卡平台，覆盖 Mobile Legends、原神、崩铁、Free Fire 等多款热门游戏。",
    "down_days": 0,
    "name": "Joytify",
    "products": [],
    "risks": [
      "站点近年更名（原名 Lapakgaming），品牌连续性待进一步观察",
      "退款保证仅限符合条件的订单，具体条款需细读"
    ],
    "score": 65,
    "signals": [
      "HTTPS 安全连接",
      "运营多年（原名 Lapakgaming 更名续营）",
      "主流支付方式：PayPal / 信用卡 / 电子钱包 / 银行转账 / 加密货币",
      "24/7 全天候客服",
      "Money-Back 退款保证政策",
      "PayShield 支付安全体系"
    ],
    "status": "ok",
    "url": "https://joytify.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Windows / Office 系统与软件激活密钥卡密商城，主营各类正版数字密钥折扣。",
    "down_days": 0,
    "name": "KeysFan",
    "products": [],
    "risks": [
      "运营年限未核实，评分保守",
      "密钥来源与授权链路未公示",
      "第三方口碑样本量有限"
    ],
    "score": 35,
    "signals": [
      "HTTPS 安全连接",
      "Trustpilot 有多条 2026 年真实好评",
      "客服响应快",
      "明码标价、价格信息清晰"
    ],
    "status": "ok",
    "url": "https://keysfan.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "手游代充与礼品卡平台，主打 Mobile Legends、原神等游戏秒发到账，24/7 客服支持。",
    "down_days": 0,
    "name": "MooGold",
    "products": [],
    "risks": [
      "第三方口碑证据不足，暂未加分",
      "运营年限未核实",
      "首页未展示明确的退款政策"
    ],
    "score": 30,
    "signals": [
      "HTTPS 安全连接",
      "主流支付方式",
      "24/7 客服支持",
      "主打秒发（Instant Delivery）"
    ],
    "status": "ok",
    "url": "https://moogold.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus 共享账号自动发卡平台，自营账号、自动 OTP 登录码，首页实采 From $3.99。",
    "down_days": 0,
    "name": "Follownic",
    "products": [
      {
        "buy_url": "https://follownic.com/ai-accounts/chatgpt/shared",
        "currency": "USD",
        "name": "ChatGPT Plus 共享账号",
        "pid": "gpt-plus",
        "price": 3.99,
        "pverified": "2027-01-02",
        "spec": "共享账号 / 自动 OTP / 3-7 人分组 / 1-12 个月",
        "stock": true
      }
    ],
    "risks": [
      "运营仅数月，历史口碑样本有限",
      "仅接受加密货币支付，无卡/法币通道",
      "共享账号模式：违反 OpenAI 账号个人使用条款，封号风险由平台换号兜底但不改变条款风险",
      "仅支持 ChatGPT Plus 共享账号"
    ],
    "score": 30,
    "signals": [
      "HTTPS 安全连接",
      "自营账号（非倒卖）、自动 OTP 发货",
      "订单实时追踪与透明的交付统计（首页公示交付数据）",
      "无法完成订单自动退款",
      "35 个买家 5.0 评分"
    ],
    "status": "ok",
    "url": "https://follownic.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "德国老牌官方授权游戏 key 零售商（多家 2026 指南列为官方授权渠道），主营 Steam/Origin/Ubisoft/GOG 密钥与折扣，首页实时报价可查。",
    "down_days": 0,
    "name": "Gamesplanet",
    "products": [],
    "risks": [
      "无 ICP 备案",
      "支付方式与退款条款未在本轮首页核验"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "多家 2026 指南列为官方授权零售商",
      "首页商品目录与实时价格可查"
    ],
    "status": "ok",
    "url": "https://www.gamesplanet.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "美国官方授权 PC 游戏零售商，主营 Steam 游戏 key 与发行商促销捆绑，首页新品与畅销榜实时更新。",
    "down_days": 0,
    "name": "WinGameStore",
    "products": [],
    "risks": [
      "无 ICP 备案",
      "支付方式与退款条款未在本轮首页核验"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "多家 2026 指南列为官方授权零售商",
      "首页商品目录与促销活动可查"
    ],
    "status": "ok",
    "url": "https://www.wingamestore.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字订阅账号集市（61 款商品），Netflix/YouTube Premium/Canva Pro/Disney+/Xbox Game Pass/GPT Plus 等订阅账号明码标价，商品带库存与保修时长展示。",
    "down_days": 0,
    "name": "HstockPlus",
    "products": [
      {
        "buy_url": "https://hstockplus.com/subscription",
        "currency": "USD",
        "name": "Netflix 4K Premium 1 Month Slot",
        "pid": "netflix",
        "price": 7.155,
        "pverified": "2026-10-25",
        "spec": "1个月/席位",
        "stock": true
      }
    ],
    "risks": [
      "集市模式，商品质量依供应商而异",
      "运营时长与备案未知",
      "第三方独立口碑未核验"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "商品明码标价、带库存与保修时长展示",
      "多品类订阅账号集市"
    ],
    "status": "ok",
    "url": "https://hstockplus.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "订阅账号小店，主营 Netflix/Spotify/Amazon Prime 等高级订阅账号，宣称自动交付、有效期内失效免费换号，支持 Razorpay/Stripe/UPI 支付。",
    "down_days": 0,
    "name": "GPTPro",
    "products": [
      {
        "buy_url": "https://www.gptpro.uk/",
        "currency": "USD",
        "name": "Netflix Premium 4K",
        "pid": "netflix",
        "price": 3.59,
        "pverified": "2026-10-25",
        "spec": "每账号",
        "stock": false
      }
    ],
    "risks": [
      "运营时长与备案未知",
      "首页热销款当前均显示缺货，实际可购性以商品页为准",
      "第三方独立口碑未核验"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "站内宣称失效免费换号与安全支付",
      "多品类订阅账号"
    ],
    "status": "ok",
    "url": "https://www.gptpro.uk/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "菲律宾手游充值站，主营 Mobile Legends PH/GLOBAL 钻石与周卡/精英包，支持 GCash/Maya/QRPH/银行转账/加密货币，明码标价。",
    "down_days": 0,
    "name": "NEXONE",
    "products": [
      {
        "buy_url": "https://nexone.ph/games/global",
        "currency": "PHP",
        "name": "Weekly Diamond Pass",
        "pid": "mlbb-diamonds",
        "price": 124.04,
        "pverified": "2026-12-22",
        "spec": "一次性购买/周卡",
        "stock": true
      }
    ],
    "risks": [
      "面向菲律宾用户，中文支持弱",
      "销量与评分多为站方自述",
      "无 ICP 备案"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "商品明码标价、支持多种本地支付",
      "PH/GLOBAL 地区可切换"
    ],
    "status": "ok",
    "url": "https://nexone.ph",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "手游钻石直充站，主营 Mobile Legends 钻石与周卡类商品，UID+服务器直充、即时交付，支持银行卡与加密货币，失败可退。",
    "down_days": 0,
    "name": "GamesDrop",
    "products": [
      {
        "buy_url": "https://gamesdrop.io/en/product/mobile-legends",
        "currency": "USD",
        "name": "55 Diamonds",
        "pid": "mlbb-diamonds",
        "price": 0.82,
        "pverified": "2026-12-29",
        "spec": "直充/55钻",
        "stock": false
      }
    ],
    "risks": [
      "运营时长与备案未知",
      "页面标注激活地区受限，购买前需确认地区",
      "第三方独立口碑未核验"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "商品明码标价、UID 直充无需密码",
      "站内宣称失败退款"
    ],
    "status": "ok",
    "url": "https://gamesdrop.io",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏 key、礼品卡与订阅实时比价直售平台，Verified sellers 供货，邮箱秒发，支持多币种支付。",
    "down_days": 0,
    "name": "Digidang",
    "products": [
      {
        "buy_url": "https://www.digidang.com/en",
        "currency": "USD",
        "name": "Elden Ring（Steam Key Global）",
        "pid": "steam-key",
        "price": 25.32,
        "pverified": "2027-01-02",
        "spec": "标准版/全球区",
        "stock": true
      }
    ],
    "risks": [
      "新站，成立年份不明",
      "第三方独立口碑待查",
      "无 ICP 备案"
    ],
    "score": 35,
    "signals": [
      "HTTPS 有效",
      "支持 Visa/Mastercard/PayPal/加密货币/本地电子钱包",
      "站内有购买与退款机制说明（Is Digidang Safe）",
      "实时库存与价格展示（308 个在售商品）"
    ],
    "status": "ok",
    "url": "https://www.digidang.com/en",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus 订阅开通协助服务，自称 5 分钟自动激活，多语言在线客服，服务流程与条款透明公示。",
    "down_days": 0,
    "name": "FastAccess AI",
    "products": [
      {
        "buy_url": "https://fastgptplus.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 198,
        "pverified": "2027-01-02",
        "spec": "月付/自动激活",
        "stock": false
      }
    ],
    "risks": [
      "新站，运营时长不明",
      "第三方口碑未核验",
      "无 ICP 备案",
      "其推广文章所称 158 元/月与首页 20 美元/月标价不一致"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "在线客服与多语言支持",
      "服务流程与条款透明公示",
      "自称 5 分钟自动激活"
    ],
    "status": "ok",
    "url": "https://fastgptplus.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "2023年起的数字账号超市，自营+供应商混合供货，X账号按注册年份、邮箱、2FA、Token分档标价，自动发货。",
    "down_days": 0,
    "name": "AccsZone",
    "products": [
      {
        "buy_url": "https://accszone.com/ad_details/twitter-accounts-2013-hotmail-sms",
        "currency": "USD",
        "name": "X账号 2021年注册老号",
        "pid": "x-account",
        "price": 150,
        "pverified": "2027-01-02",
        "spec": "150-300粉、含邮箱/2FA/Token",
        "stock": true
      },
      {
        "buy_url": "https://accszone.com/ad_details/twitter-accounts-032023-hotmail-multicountry",
        "currency": "USD",
        "name": "X账号 2023年3月注册",
        "pid": "x-account",
        "price": 0.99,
        "pverified": "2027-01-01",
        "spec": "Hotmail/Outlook邮箱验证、邮箱含在内、带头像、多国IP注册",
        "stock": false
      }
    ],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "加密货币-only支付，无卡/ PayPal",
      "首登可能需自备手机号做短信验证"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营自2023年（>1年）",
      "加密货币支付（Cryptomus）",
      "24/7在线客服",
      "多家第三方评测收录",
      "首登前更换保障"
    ],
    "status": "ok",
    "url": "https://accszone.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "2012年创立的数字资产交易社区，会员审核制，X账号以论坛帖形式议价交易，含高粉丝与认证号。",
    "down_days": 0,
    "name": "SWAPD",
    "products": [
      {
        "buy_url": "https://swapd.co/c/social-media/buy-sell-twitter-accounts/37",
        "currency": "USD",
        "name": "X账号 160k粉丝",
        "pid": "x-account",
        "price": 150000,
        "pverified": "2027-01-02",
        "spec": "160k粉丝、可议价",
        "stock": true
      }
    ],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "需会员审核才能浏览交易",
      "价格为卖家议价、无固定标价"
    ],
    "score": 75,
    "signals": [
      "HTTPS",
      "运营自2012年（>3年）",
      "中间人托管交易",
      "会员审核制",
      "多家第三方评测高口碑"
    ],
    "status": "ok",
    "url": "https://swapd.co/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "老牌社媒账号交易市场，主打带真实粉丝的个人/品牌号，平台托管交易，X账号为其覆盖品类之一。",
    "down_days": 0,
    "name": "FameSwap",
    "products": [],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "首页抓取以TikTok/YouTube为主，X库存以第三方评测为准",
      "X listing价格需登录后查看"
    ],
    "score": 75,
    "signals": [
      "HTTPS",
      "老牌市场（>3年）",
      "平台托管交易",
      "站内买卖双方消息系统",
      "多家第三方评测收录"
    ],
    "status": "ok",
    "url": "https://fameswap.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "运营超10年的数字账号交易论坛（现域名middleman.net），Twitter/X分类有4.6万帖，免费中间人托管是其招牌。",
    "down_days": 0,
    "name": "PlayerUp",
    "products": [],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "第三方评价两极（约2.9-3星，有延迟打款投诉）",
      "论坛议价式交易、无固定标价"
    ],
    "score": 60,
    "signals": [
      "HTTPS",
      "运营超10年（>3年）",
      "免费中间人托管",
      "纠纷处理机制",
      "Twitter/X分类46000+帖"
    ],
    "status": "ok",
    "url": "https://www.middleman.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "2019年起自营慢养X账号的卖家，强调真实粉丝与原始邮箱交接，500+已售，交易走PlayerSells等平台托管。",
    "down_days": 16,
    "name": "Mexaccs",
    "products": [],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "无固定标价，需按预算询价",
      "连续16天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS",
      "运营自2019年（>3年）",
      "500+账号已售",
      "EpicNPC/Fameswap/PlayerSells KYC认证卖家",
      "PlayerSells托管交易",
      "原始邮箱交接+售后指导"
    ],
    "status": "down",
    "url": "https://mexaccs.com/buy-twitter-accounts/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AccsZone的批发姊妹站，同一运营方、同一目录，面向批量采购的X等社媒账号。",
    "down_days": 0,
    "name": "AccsBulk",
    "products": [],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "与AccsZone同源，并非独立供应商",
      "批发定位，不适合单买",
      "价格需进目录查看"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "与AccsZone同一运营方（2023年起，>1年）",
      "加密货币支付",
      "客服支持"
    ],
    "status": "ok",
    "url": "https://accsbulk.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "专卖X PVA账号的单页店，新号与1个月-5年老号按批量套餐标价，需经WhatsApp/Telegram/邮件下单。",
    "down_days": 0,
    "name": "AccountProvide",
    "products": [
      {
        "buy_url": "https://www.accountprovide.com/x-pva-accounts",
        "currency": "USD",
        "name": "X PVA新号 100个装",
        "pid": "x-account",
        "price": 75,
        "pverified": "2026-11-20",
        "spec": "100个装，合$0.75/个",
        "stock": true
      },
      {
        "buy_url": "https://www.accountprovide.com/x-pva-accounts",
        "currency": "USD",
        "name": "X老号PVA 10个装",
        "pid": "x-account",
        "price": 10,
        "pverified": "2026-11-20",
        "spec": "10个装，合$1.00/个",
        "stock": true
      },
      {
        "buy_url": "https://www.accountprovide.com/x-pva-accounts",
        "currency": "USD",
        "name": "X老号PVA 10个装（高档）",
        "pid": "x-account",
        "price": 35,
        "pverified": "2026-11-20",
        "spec": "10个装，合$3.50/个",
        "stock": true
      }
    ],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "需经WhatsApp/Telegram/邮件下单，无公开支付与售后条款",
      "单页站、无第三方口碑"
    ],
    "score": 20,
    "signals": [
      "HTTPS",
      "直连客服下单",
      "新号与老号分档标价"
    ],
    "status": "ok",
    "url": "https://www.accountprovide.com/x-pva-accounts",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "批量账号商店，X老号50个起购，仪表盘交付，48小时更换保障。",
    "down_days": 0,
    "name": "BulkAccounts",
    "products": [
      {
        "buy_url": "https://bulkaccounts.com/product/buy-aged-twitter-accounts",
        "currency": "USD",
        "name": "X老号",
        "pid": "x-account",
        "price": 2,
        "pverified": "2027-01-02",
        "spec": "50个起购，套餐价$100",
        "stock": false
      }
    ],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "仅站内好评、无第三方口碑",
      "50个起购，不适合单买"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "安全支付",
      "24/7客服",
      "48小时更换保障"
    ],
    "status": "ok",
    "url": "https://bulkaccounts.com/product/buy-aged-twitter-accounts",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "专卖X账号的商店，按搜索可见性、老号年份（2006-2020）、PVA分档，秒级自动发货，4小时首登更换保障。",
    "down_days": 0,
    "name": "BuyTwitter",
    "products": [],
    "risks": [
      "买卖X账号违反X服务条款，账号有被封禁风险",
      "价格仅在商品卡片上，文本抓取未渲染出具体价",
      "无公开支付方式与第三方口碑"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "4小时首登更换保障",
      "秒级自动发货",
      "分档详细（年份/2FA/Token/搜索可见性）"
    ],
    "status": "ok",
    "url": "https://buytwitter.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "大型玩家对玩家交易市场，Claude Pro/Max 成品号与代充挂单量大，货款由平台托管、买家确认后才放款给卖家。",
    "down_days": 0,
    "name": "FunPay",
    "products": [
      {
        "buy_url": "https://funpay.com/en/lots/3172/",
        "currency": "EUR",
        "name": "Claude Pro 1个月",
        "pid": "claude",
        "price": 43.95,
        "pverified": "2026-12-29",
        "spec": "独享成品号，多卖家挂单最低价",
        "stock": true
      },
      {
        "buy_url": "https://funpay.com/en/lots/3172/",
        "currency": "EUR",
        "name": "Claude Max 5x 1个月",
        "pid": "claude",
        "price": 154.02,
        "pverified": "2026-12-31",
        "spec": "成品号，多卖家挂单最低价",
        "stock": true
      },
      {
        "buy_url": "https://funpay.com/en/lots/3172/",
        "currency": "EUR",
        "name": "Claude Max 20x 1个月",
        "pid": "claude",
        "price": 311.44,
        "pverified": "2026-12-31",
        "spec": "成品号，多卖家挂单最低价",
        "stock": true
      }
    ],
    "risks": [
      "卖家制，价格与账号质量因卖家而异，下单前需核对卖家评分与年限",
      "部分为共享/租赁号；Anthropic 不允许账号转售，存在封号风险",
      "价格为多卖家挂单价，随卖家变动"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "运营超3年（平台规模大，卖家账号年限最高7年）",
      "货款托管、买家确认后放款"
    ],
    "status": "ok",
    "url": "https://funpay.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "团购营销工具市场，自称运营10年、5万+客户；Claude Pro/Max 提供共享与独享两种，支持邮件与 Messenger 客服，问题可换可退。",
    "down_days": 0,
    "name": "RankMarket",
    "products": [
      {
        "buy_url": "https://www.rankmarket.org/claude-ai/",
        "currency": "USD",
        "name": "Claude Pro/Max",
        "pid": "claude",
        "price": 10,
        "pverified": "2026-12-08",
        "spec": "共享或独享，页面标价区间 $10–$147，具体套餐价选规格后显示",
        "stock": true
      }
    ],
    "risks": [
      "团购模式：部分商品需凑单等待，非全部现货",
      "Claude 具体套餐价需选规格后才显示，页面仅给 $10–$147 区间",
      "共享号存在封号风险；仅保订阅问题，不保违规封号"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "自称运营10年（站内素材可追溯至2018年）",
      "邮件+Messenger客服（工作日9:00-18:00）",
      "问题换货或退款政策"
    ],
    "status": "ok",
    "url": "https://www.rankmarket.org/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "老牌数字密钥商店，自称十年经验，自动发货；Claude AI Pro 1个月全球代充（Top-Up 到自有账号）在售。",
    "down_days": 0,
    "name": "CDKoffers",
    "products": [
      {
        "buy_url": "https://kr.cdkoffers.com/claude-ai-pro-1-month-global-account.html",
        "currency": "USD",
        "name": "Claude AI Pro 1个月全球代充",
        "pid": "claude",
        "price": 36.49,
        "pverified": "2026-10-26",
        "spec": "Top-Up 到自有账号",
        "stock": true
      }
    ],
    "risks": [
      "Claude 商品为代充（Top-Up 到自有账号），不是成品号",
      "页面价为促销价（原价 $71.84，售价 $36.49）",
      "注意与此前因诈骗举报被排除的 SCDKey 是两家不同网站"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "自称十年经验",
      "自动发货、客服优先"
    ],
    "status": "ok",
    "url": "https://cdkoffers.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude 共享号专卖，Pro/Max 三档明码标价，承诺固定席位上限、最闲账号分配与全程保修，站内展示 215 条评价中 210 条五星。",
    "down_days": 0,
    "name": "wasdlab",
    "products": [
      {
        "buy_url": "https://wasdlab.eu/",
        "currency": "EUR",
        "name": "Claude Pro 共享号 30天",
        "pid": "claude",
        "price": 11.99,
        "pverified": "2027-01-02",
        "spec": "含 Claude Code，全程保修",
        "stock": true
      },
      {
        "buy_url": "https://wasdlab.eu/",
        "currency": "EUR",
        "name": "Claude Max 5x 共享号 30天",
        "pid": "claude",
        "price": 39.99,
        "pverified": "2027-01-02",
        "spec": "含 Claude Code，全程保修",
        "stock": true
      },
      {
        "buy_url": "https://wasdlab.eu/",
        "currency": "EUR",
        "name": "Claude Max 20x 共享号 30天",
        "pid": "claude",
        "price": 109.99,
        "pverified": "2027-01-02",
        "spec": "含 Claude Code，全程保修",
        "stock": true
      }
    ],
    "risks": [
      "全部为共享号，非独享，聊天记录不私密、额度共用",
      "首页宣传“€5.99 起”与实际 Pro 价 €11.99 不一致",
      "新站背景不明，评价为站内自有展示"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "全程保修、账号过载可要求迁移",
      "客服响应（站内评价称售后响应快）"
    ],
    "status": "ok",
    "url": "https://wasdlab.eu/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 数字托管交易市场，买卖双方资金由平台托管，48 小时买家验货保护，纠纷由人工调解；今日 Claude 分类暂无现货。",
    "down_days": 0,
    "name": "Escrozon",
    "products": [],
    "risks": [
      "2026-10-26 实查：Claude 分类显示“No stock right now”，当前无货",
      "仅支持加密货币支付",
      "Anthropic 不允许账号转让，托管只保交易本身、不保账号长期可用",
      "新站，卖家与成交记录尚少"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "资金托管+48小时验货保护",
      "24/7 AI 聊天监控+人工纠纷调解"
    ],
    "status": "ok",
    "url": "https://escrozon.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "伊朗 AI 账号商店，卖 Claude Pro/Max 订阅，在线支付与电话、在线聊天、工单客服齐全；页面未显示明码价，需下单或咨询客服确认。",
    "down_days": 0,
    "name": "NOSAM AI",
    "products": [],
    "risks": [
      "波斯语站点，主要面向伊朗用户（里亚尔支付）",
      "商品页未显示明码价，最终价需咨询客服",
      "Claude 订阅不含 API 额度"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "站内在线支付",
      "售前售后客服（在线聊天/工单/电话）"
    ],
    "status": "ok",
    "url": "https://nosamai.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "伊朗账号商店，Claude 官方 Pro/Max 代充到自有账号（24小时内激活），另有自营非官方 Zarin AI 面板；自称累计 1 万+成功订单，Telegram 客服 10:00–20:00。",
    "down_days": 0,
    "name": "ZarinAcc",
    "products": [],
    "risks": [
      "波斯语站点，主要面向伊朗用户",
      "实际售价以商品卡片为准，页面文本未显示（仅列官方价 $20/$100/$200）",
      "非官方 Zarin AI 面板与官方订阅是两种不同商品，无 Claude Code 与官方 App，需区分",
      "面板套餐激活后不退款"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "银行网关/钱包/卡对卡支付",
      "Telegram 客服（10:00–20:00）",
      "激活失败免费修正或退款"
    ],
    "status": "ok",
    "url": "https://zarinacc.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "专卖 6 个月至 15 年 Gmail 老号，按号龄 $1–$6 定价，Telegram 即时交付、48 小时包换。",
    "down_days": 0,
    "name": "OldGmb",
    "products": [
      {
        "buy_url": "https://oldgmb.com/",
        "currency": "USD",
        "name": "Gmail 老号（6个月）",
        "pid": "gmail",
        "price": 1,
        "pverified": "2027-01-02",
        "spec": "6个月老号",
        "stock": true
      },
      {
        "buy_url": "https://oldgmb.com/",
        "currency": "USD",
        "name": "Gmail 老号（1-2年）",
        "pid": "gmail",
        "price": 2,
        "pverified": "2027-01-02",
        "spec": "1-2年老号",
        "stock": true
      },
      {
        "buy_url": "https://oldgmb.com/",
        "currency": "USD",
        "name": "Gmail 老号（9-11年）",
        "pid": "gmail",
        "price": 5,
        "pverified": "2027-01-02",
        "spec": "9-11年老号（最受欢迎）",
        "stock": true
      }
    ],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "站内评价为自有宣传，无第三方口碑佐证",
      "交付走 Telegram，无平台担保"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "PayPal/加密货币支付",
      "24/7 客服",
      "48小时包换"
    ],
    "status": "ok",
    "url": "https://oldgmb.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "卖老号 Gmail 账号，JSON-LD 标价 $2 起，支持 1–1000 个批量规格，24/7 客服。",
    "down_days": 0,
    "name": "GetPVATop",
    "products": [
      {
        "buy_url": "https://getpvatop.com/product/buy-old-gmail-accounts/",
        "currency": "USD",
        "name": "Gmail 老号",
        "pid": "gmail",
        "price": 2,
        "pverified": "2027-01-02",
        "spec": "老号 PVA",
        "stock": true
      }
    ],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "支付方式页面未明示",
      "无第三方口碑佐证"
    ],
    "score": 20,
    "signals": [
      "HTTPS",
      "24/7 客服",
      "批量规格 1–1000 个"
    ],
    "status": "ok",
    "url": "https://getpvatop.com/product/buy-old-gmail-accounts/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "卖 PVA 与老号 Gmail 账号，提供 1–5 年+号龄与 5–100 个批量套餐，宣称 24/7 客服与包换。",
    "down_days": 0,
    "name": "GetUSASMM",
    "products": [],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "商品页未明示价格，需选规格/联系卖家确认",
      "站内评分 5.0/5 为自有宣传，无第三方口碑佐证"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "24/7 客服",
      "包换承诺"
    ],
    "status": "ok",
    "url": "https://getusasmm.com/product/buy-old-gmail-accounts/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "卖全新与老号 Gmail 账号，分 5/10/50 个批量规格，即时交付。",
    "down_days": 0,
    "name": "USABuyService",
    "products": [],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "商品页未明示价格，需选规格/联系卖家确认",
      "无第三方口碑佐证"
    ],
    "score": 20,
    "signals": [
      "HTTPS",
      "即时交付"
    ],
    "status": "ok",
    "url": "https://usabuyservice.com/product/buy-old-gmail-accounts/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "卖全新、PVA 与老号 Gmail 账号，宣称即时交付与客服保障。",
    "down_days": 0,
    "name": "BuyVccUsa",
    "products": [],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "商品页未明示价格，需选规格/联系卖家确认",
      "无第三方口碑佐证"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "即时交付",
      "客服保障承诺"
    ],
    "status": "ok",
    "url": "https://buyvccusa.com/product/buy-gmail-accounts/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "卖 Gmail 等 PVA 账号与银行账号，2024 年上线，宣称登录问题 100% 包换。",
    "down_days": 0,
    "name": "USShopIT",
    "products": [],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "首页未明示 Gmail 单价",
      "无第三方口碑佐证"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "运营>1年（2024-09 上线）",
      "100%包换承诺"
    ],
    "status": "ok",
    "url": "https://usshopit.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "卖 PVA 与各月龄 Gmail 账号，批量最高 1000 个，宣称全额退款与 24 小时在线客服。",
    "down_days": 0,
    "name": "XoMails",
    "products": [],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "商品页未明示价格，需选规格/联系卖家确认",
      "自认“买卖账号不合法”但仍出售，合规风险高"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "24小时在线客服",
      "全额退款承诺"
    ],
    "status": "ok",
    "url": "https://xomails.com/product/buy-gmail-accounts",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "卖多国老号 Gmail 账号，2023 年上线，另售谷歌评价与 Facebook 广告账号。",
    "down_days": 0,
    "name": "DigitalShopUSA",
    "products": [],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "首页未明示 Gmail 单价",
      "站内评价为自有宣传，无第三方口碑佐证"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "运营>3年（2023-01 上线）"
    ],
    "status": "ok",
    "url": "https://digitalshopusa.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字账号综合服务商，含邮箱账号类目，2026 年 6 月上线，另售银行/加密/社媒账号。",
    "down_days": 0,
    "name": "TrustSmmBiz",
    "products": [],
    "risks": [
      "买卖 Gmail 账号违反 Google 服务条款，账号可能被封禁或找回",
      "未见 Gmail 单品页与单价，邮箱类目较泛",
      "2026-06 才上线，运营不足 1 年",
      "无第三方口碑佐证",
      "2026-11-12 复核：域名内容恢复为原 SMM 业务（11-11 曾短暂显示为孟加拉有机芒果网店，内容不稳定）"
    ],
    "score": 0,
    "signals": [
      "HTTPS",
      "专属客服支持"
    ],
    "status": "ok",
    "url": "https://trustsmmbiz.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：180+国家50万+虚拟号，按次收短信验证码，起价$0.008/次。",
    "down_days": 0,
    "name": "5SIM",
    "products": [
      {
        "buy_url": "https://5sim.net/",
        "currency": "USD",
        "name": "一次性短信接码",
        "pid": "sms-verify",
        "price": 0.008,
        "pverified": "2027-01-02",
        "spec": "按次计费",
        "stock": true
      }
    ],
    "risks": [
      "支付方式需注册后确认",
      "虚拟号可能被部分平台风控"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "180+国家、50万+号码",
      "24/7客服",
      "多家第三方测评推荐",
      "未收到码自动退款",
      "起价$0.008/次"
    ],
    "status": "ok",
    "url": "https://5sim.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：200+国家、1000+服务的一次性与租赁号码收码服务，起价$0.05/次。",
    "down_days": 0,
    "name": "SMS-MAN",
    "products": [
      {
        "buy_url": "https://sms-man.com/",
        "currency": "USD",
        "name": "一次性短信接码",
        "pid": "sms-verify",
        "price": 0.05,
        "pverified": "2027-01-02",
        "spec": "按次计费，20分钟有效",
        "stock": true
      }
    ],
    "risks": [
      "退款政策首页未明示",
      "虚拟号可能被部分平台风控"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "200+国家、1000+服务",
      "24/7客服",
      "多家测评推荐",
      "支持次租与最长90天租号"
    ],
    "status": "ok",
    "url": "https://sms-man.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：美国非VoIP实体SIM号收码，2019年起运营，起价$0.10/次验证。",
    "down_days": 0,
    "name": "TextVerified",
    "products": [
      {
        "buy_url": "https://www.textverified.com/",
        "currency": "USD",
        "name": "短信验证",
        "pid": "sms-verify",
        "price": 0.1,
        "pverified": "2027-01-02",
        "spec": "按次计费，美国非VoIP号",
        "stock": true
      },
      {
        "buy_url": "https://www.textverified.com/",
        "currency": "USD",
        "name": "短期租号",
        "pid": "sms-rent",
        "price": 1.2,
        "pverified": "2027-01-02",
        "spec": "1-14天租期，不限次收码",
        "stock": true
      }
    ],
    "risks": [
      "仅美国号码",
      "价格高于纯虚拟号平台"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "自2019年运营",
      "美国非VoIP实体SIM号",
      "银行卡（Stripe）+加密货币支付",
      "客服团队",
      "多家测评推荐"
    ],
    "status": "ok",
    "url": "https://www.textverified.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：美国非VoIP实体SIM号按条收码，$0.09/条，另有日租/周租。",
    "down_days": 0,
    "name": "RCVSMS",
    "products": [
      {
        "buy_url": "https://rcvsms.com/",
        "currency": "USD",
        "name": "按条收码",
        "pid": "sms-verify",
        "price": 0.09,
        "pverified": "2027-01-02",
        "spec": "按条计费，美国非VoIP号",
        "stock": true
      },
      {
        "buy_url": "https://rcvsms.com/",
        "currency": "USD",
        "name": "日租号码",
        "pid": "sms-rent-day",
        "price": 1,
        "pverified": "2027-01-02",
        "spec": "24小时租期，不限次收码",
        "stock": true
      },
      {
        "buy_url": "https://rcvsms.com/",
        "currency": "USD",
        "name": "周租号码",
        "pid": "sms-rent-week",
        "price": 5,
        "pverified": "2027-01-02",
        "spec": "7天租期，不限次收码",
        "stock": true
      }
    ],
    "risks": [
      "运营时长未公开",
      "自称99%成功率未经第三方验证"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "美国非VoIP实体SIM号",
      "银行卡/PayPal/加密货币支付",
      "24/7客服",
      "20分钟未收到自动退款、余额可退"
    ],
    "status": "ok",
    "url": "https://rcvsms.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：30+国家、100万+号码的中英文接码站，Telegram收码$0.33/次起。",
    "down_days": 0,
    "name": "SMS-BUS",
    "products": [
      {
        "buy_url": "https://sms-bus.com/",
        "currency": "USD",
        "name": "Telegram短信接码",
        "pid": "sms-verify",
        "price": 0.33,
        "pverified": "2026-10-26",
        "spec": "按次计费",
        "stock": true
      },
      {
        "buy_url": "https://sms-bus.com/",
        "currency": "USD",
        "name": "TikTok短信接码",
        "pid": "sms-verify",
        "price": 0.14,
        "pverified": "2026-10-26",
        "spec": "按次计费",
        "stock": true
      },
      {
        "buy_url": "https://sms-bus.com/",
        "currency": "USD",
        "name": "WhatsApp短信接码",
        "pid": "sms-verify",
        "price": 0.48,
        "pverified": "2026-10-26",
        "spec": "按次计费",
        "stock": true
      }
    ],
    "risks": [
      "运营时长与主体未公开"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "30+国家、100万+号码",
      "中英文界面",
      "电子钱包/银行卡/加密货币充值",
      "未收到不收费"
    ],
    "status": "ok",
    "url": "https://sms-bus.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：204国家、56应用的一次性与租赁号码收码，价格库存实时透明。",
    "down_days": 0,
    "name": "SNSVirtual",
    "products": [
      {
        "buy_url": "https://snsvirtual.com/en",
        "currency": "USD",
        "name": "WhatsApp短信接码（美国）",
        "pid": "sms-verify",
        "price": 0.4386,
        "pverified": "2027-01-02",
        "spec": "按次计费",
        "stock": true
      },
      {
        "buy_url": "https://snsvirtual.com/en",
        "currency": "USD",
        "name": "Telegram短信接码（美国）",
        "pid": "sms-verify",
        "price": 0.2472,
        "pverified": "2027-01-02",
        "spec": "按次计费",
        "stock": true
      },
      {
        "buy_url": "https://snsvirtual.com/en",
        "currency": "USD",
        "name": "Google短信接码（美国）",
        "pid": "sms-verify",
        "price": 0.2112,
        "pverified": "2027-01-02",
        "spec": "按次计费",
        "stock": true
      }
    ],
    "risks": [
      "最低充值$20",
      "运营时长未公开",
      "客服仅限已充值用户"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "204国家、56应用",
      "实时库存与价格透明",
      "30分钟未收到自动退款",
      "API支持"
    ],
    "status": "ok",
    "url": "https://snsvirtual.com/en",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：100+国家虚拟号收码，支持最长360天长期租赁，中文界面。",
    "down_days": 0,
    "name": "LongSMS",
    "products": [],
    "risks": [
      "价格需登录查看",
      "运营时长未公开"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "100+国家虚拟号",
      "支持长期租赁（最长360天）",
      "中文界面",
      "第三方实测推荐（长期号接码率90%+）"
    ],
    "status": "ok",
    "url": "https://longsms.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：180+国家、700+服务的接码站，基于SMS-Activate技术架构。",
    "down_days": 0,
    "name": "HeroSMS",
    "products": [],
    "risks": [
      "新平台（SMS-Activate停运后出现）",
      "第三方实测接码率偏低（约30%）",
      "价格需登录查看"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "180+国家、700+服务",
      "基于SMS-Activate技术架构",
      "API支持"
    ],
    "status": "ok",
    "url": "https://hero-sms.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：13+国家免费公共临时号收码，无需注册，2024年起运营。",
    "down_days": 0,
    "name": "TempSMSS",
    "products": [],
    "risks": [
      "免费公共号、短信内容公开可见",
      "不适合重要账号与金融验证"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "13+国家免费公共号",
      "无需注册",
      "2024年起运营"
    ],
    "status": "ok",
    "url": "https://tempsmss.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：50+地区免费公共临时号收码，无需注册，每日更新号码。",
    "down_days": 0,
    "name": "7SIM",
    "products": [],
    "risks": [
      "免费公共号、短信公开",
      "大平台可能屏蔽虚拟号段"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "50+地区免费公共号",
      "无需注册",
      "第三方测评推荐",
      "每日更新号码"
    ],
    "status": "ok",
    "url": "https://7sim.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：真实SIM免费公共号收码（瑞典/芬兰/荷兰等），无需注册。",
    "down_days": 0,
    "name": "Receive-SMS-Online",
    "products": [],
    "risks": [
      "第三方实测免费号对Google/TG/WhatsApp基本收不到码",
      "短信公开",
      "仅适合低门槛场景"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "真实SIM免费公共号"
    ],
    "status": "ok",
    "url": "https://receive-sms-online.info/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：全球免费临时号收码，承诺永久免费，短信24小时内删除。",
    "down_days": 0,
    "name": "云接码",
    "products": [],
    "risks": [
      "免费公共号、短信公开",
      "主体与运营时长不明"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "免费临时号",
      "短信24小时内删除、不收集个人数据"
    ],
    "status": "ok",
    "url": "https://yunjiema.top/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：128国家免费号收码（含+86），支持ChatGPT/OpenAI注册收码。",
    "down_days": 0,
    "name": "超级云短信",
    "products": [],
    "risks": [
      "免费公共号、短信公开",
      "与云短信同模板姐妹站"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "128国家免费号（含+86）",
      "支持ChatGPT/OpenAI注册收码",
      "2024年起有更新"
    ],
    "status": "ok",
    "url": "https://www.supercloudsms.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：128国家免费号收码（含+86实时号码），多语言界面。",
    "down_days": 0,
    "name": "云短信",
    "products": [],
    "risks": [
      "免费公共号、短信公开",
      "与超级云短信同模板姐妹站"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "128国家免费号（含+86实时号码）",
      "多语言界面"
    ],
    "status": "ok",
    "url": "https://www.yunduanxin.xyz/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：英国/荷兰/芬兰等免费号收码，5-15秒刷新出码。",
    "down_days": 0,
    "name": "免费接码",
    "products": [],
    "risks": [
      "免费公共号、短信公开",
      "主体与运营时长不明"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "免费号（英国/荷兰/芬兰等）",
      "5-15秒刷新出码"
    ],
    "status": "ok",
    "url": "https://mianfeijiema.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：国内付费接码，多端客户端（Windows/安卓/iOS/Mac）+API。",
    "down_days": 0,
    "name": "D1接码",
    "products": [],
    "risks": [
      "价格需登录/下载后查看",
      "首页信息单薄、无明确退款政策"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "国内付费接码",
      "多端客户端与API文档"
    ],
    "status": "ok",
    "url": "https://www.uoomsg.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：国内付费接码，多端客户端，与D1接码同网络。",
    "down_days": 0,
    "name": "E码云",
    "products": [],
    "risks": [
      "价格需登录/下载后查看",
      "首页为关键词堆砌、无明确退款政策",
      "与D1接码同模板/同网络"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "国内付费接码",
      "多端客户端"
    ],
    "status": "ok",
    "url": "https://eomsg.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：临时号收码（现站名白鲸UltraThink），24/7服务，充值有活动价。",
    "down_days": 0,
    "name": "白鲸接码",
    "products": [],
    "risks": [
      "品牌名与推荐文章中的“千川接码”不一致（现站名白鲸）",
      "价格需登录查看"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "临时号收码",
      "24/7服务"
    ],
    "status": "ok",
    "url": "https://www.qc86.shop/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Steam CDKey 折扣店，站内 Steam 分类页在售且明码标价，含多款 Age of Empires 系列密钥。",
    "down_days": 0,
    "name": "CDKDeals",
    "products": [
      {
        "buy_url": "https://www.cdkdeals.com/steam-cdkey",
        "currency": "USD",
        "name": "Age of Empires III: Definitive Edition United States Civilization CD Key",
        "pid": "steam-key",
        "price": 4.49,
        "pverified": "2027-01-02",
        "spec": "Steam CD Key",
        "stock": true
      },
      {
        "buy_url": "https://www.cdkdeals.com/steam-cdkey",
        "currency": "USD",
        "name": "Age of Empires: Definitive Edition CD Key Global",
        "pid": "steam-key",
        "price": 4.38,
        "pverified": "2027-01-02",
        "spec": "Steam CD Key 全球版",
        "stock": true
      },
      {
        "buy_url": "https://www.cdkdeals.com/steam-cdkey",
        "currency": "USD",
        "name": "Age of Empires 4 Standard Edition Steam CD Key Global",
        "pid": "steam-key",
        "price": 42.09,
        "pverified": "2027-01-02",
        "spec": "Steam CD Key 全球版标准版",
        "stock": true
      }
    ],
    "risks": [
      "运营年限、支付方式、客服与退款政策本轮页面未核实",
      "灰市密钥存在发行商回收风险"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "Steam CDKey 分类页可打开且在售标价"
    ],
    "status": "ok",
    "url": "https://www.cdkdeals.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2006 年成立的玩家对玩家游戏商品集市，覆盖 WOW 金币、FIFA 金币、游戏账号等 400 余种商品，订单保障按 listing 设定。",
    "down_days": 0,
    "name": "iGVault（iGV）",
    "products": [],
    "risks": [
      "账号交易违反游戏厂商条款，有封号风险",
      "保障期限按 listing 而定、无统一终身保障"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超3年（自称 2006 年成立）",
      "24/7 客服",
      "第三方对比文章与多方提及"
    ],
    "status": "ok",
    "url": "https://www.igv.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2012 年起的游戏账号与虚拟物品论坛集市，约千款游戏可交易，官方中介服务收费 4.95 美元 + 6%。",
    "down_days": 0,
    "name": "EpicNPC",
    "products": [],
    "risks": [
      "论坛而非托管集市，直接付给卖家风险高",
      "付费中介不保账号找回与拒付",
      "账号交易违反游戏厂商条款，有封号风险"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2012 年成立）",
      "Trustpilot 约 11179 条评价 3.5/5",
      "官方中介服务"
    ],
    "status": "ok",
    "url": "https://www.epicnpc.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2006 年成立的游戏币、账号与代练老牌商家，支持 PayPal 与信用卡，24/7 客服，承诺退款保证。",
    "down_days": 0,
    "name": "MmoGah",
    "products": [
      {
        "buy_url": "https://www.mmogah.com/maplestory-n-neso",
        "currency": "USD",
        "name": "MapleStory N Neso",
        "pid": "game-currency",
        "price": 5.99,
        "pverified": "2027-01-02",
        "spec": "MapleStory N 游戏币",
        "stock": true
      }
    ],
    "risks": [
      "部分代充需登录游戏账号（Comfort Trade），有封号风险",
      "游戏币交易违反游戏厂商条款"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2006 年成立）",
      "支持 PayPal/信用卡等主流支付",
      "24/7 客服",
      "Sitejabber/Trustpilot 口碑",
      "退款保证"
    ],
    "status": "ok",
    "url": "https://www.mmogah.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "MMORPG 游戏商品集市，覆盖账号、金币、装备与代练，站内有 Scam Killer 卖家核查工具。",
    "down_days": 0,
    "name": "MMOAuctions",
    "products": [],
    "risks": [
      "站内明确兜售 cheats，合规性存疑",
      "运营年限、支付与退款政策本轮未核实",
      "账号交易有封号风险"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "站内有 Scam Killer 卖家核查工具"
    ],
    "status": "ok",
    "url": "https://mmoauctions.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "直营式游戏账号商店（非集市），卖家即平台自身，承诺终身找回保障：被原主找回可换号或全额退款，48 小时内处理已确认索赔。",
    "down_days": 0,
    "name": "METAMMO",
    "products": [],
    "risks": [
      "无第三方托管，依赖商店自身信誉",
      "账号交易违反游戏厂商条款，有封号风险",
      "2026 年 10 月对比文章提及的新兴商店，公开口碑有待积累"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营超3年（自称卖账号 10 年以上）",
      "Discord/邮件客服",
      "终身找回保障（换号或全额退款）"
    ],
    "status": "ok",
    "url": "https://metammo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "越南语 ChatGPT Plus 账号店，提供自有邮箱升级与共享账号两种形式，QR 支付，15-40 分钟交付。",
    "down_days": 0,
    "name": "AdShopKeys",
    "products": [
      {
        "buy_url": "https://adshopkeys.com/tai-khoan-chatgpt-plus/",
        "currency": "VND",
        "name": "ChatGPT Plus 账号",
        "pid": "gpt-plus",
        "price": 159000,
        "pverified": "2027-01-02",
        "spec": "价格区间 159000-379000 VND，含正版升级与共享两种形式",
        "stock": true
      }
    ],
    "risks": [
      "越南语站点，对中文用户不友好",
      "共享账号可互相看到聊天记录，勿用于敏感数据",
      "账号交易/共享违反 OpenAI 条款，有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持 QR 本地支付",
      "客服热线 0969 972 234"
    ],
    "status": "ok",
    "url": "https://adshopkeys.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "波斯语 AI 订阅店，ChatGPT Plus、Claude Pro、SuperGrok 均可代充到自有邮箱，另有 6 人共享 Plus 方案。",
    "down_days": 0,
    "name": "MMDGPT（ممد جی‌پی‌تی）",
    "products": [
      {
        "buy_url": "https://mmdgpt.com/",
        "currency": "USD",
        "name": "ChatGPT Plus（自有邮箱代充 1 个月）",
        "pid": "gpt-plus",
        "price": 20,
        "pverified": "2026-11-24",
        "spec": "1 个月，自有邮箱",
        "stock": true
      },
      {
        "buy_url": "https://mmdgpt.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 共享 6 人（30 天）",
        "pid": "gpt-plus",
        "price": 2,
        "pverified": "2026-11-24",
        "spec": "30 天，6 人共享",
        "stock": true
      },
      {
        "buy_url": "https://mmdgpt.com/",
        "currency": "USD",
        "name": "Claude Pro（自有邮箱代充 1 个月）",
        "pid": "claude",
        "price": 20,
        "pverified": "2026-11-19",
        "spec": "1 个月，自有邮箱",
        "stock": true
      }
    ],
    "risks": [
      "波斯语站点、仅伊朗本地银行支付，对中文用户极不友好",
      "共享账号有隐私与封号风险",
      "账号代充违反平台条款"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "支持伊朗本地银行（Parsian）支付",
      "客服电话 09025089935"
    ],
    "status": "ok",
    "url": "https://mmdgpt.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国内游戏账号交易代售平台，覆盖 200+ 游戏、百万账号，中介担保、1 对 1 专属客服，支持找回包赔与无货赔付。",
    "down_days": 0,
    "name": "盼之账号",
    "products": [
      {
        "buy_url": "https://www.pzds.com/",
        "currency": "CNY",
        "name": "鸣潮 80 级账号（官服手机）",
        "pid": "game-account",
        "price": 230,
        "pverified": "2026-11-26",
        "spec": "80级，26金角色，20金武器",
        "stock": true
      },
      {
        "buy_url": "https://www.pzds.com/",
        "currency": "CNY",
        "name": "逆水寒手游账号（逐中原/挑灯看剑）",
        "pid": "game-account",
        "price": 1400,
        "pverified": "2026-10-28",
        "spec": "12.16 素问，256套时装",
        "stock": true
      }
    ],
    "risks": [
      "运营年限、ICP 备案本轮未核实",
      "账号交易违反游戏厂商条款，有封号风险",
      "站内部分标价为展示价（如 ¥999999），实际以商品页为准"
    ],
    "score": 35,
    "signals": [
      "HTTPS 有效",
      "中介担保交易",
      "1 对 1 专属客服",
      "找回包赔、无货赔付等售后保障",
      "第三方导航与对比文章提及"
    ],
    "status": "ok",
    "url": "https://www.pzds.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2017 年上线的玩家对玩家 MMO 集市，覆盖流放之路、暗黑、魔兽等游戏币与装备，中介担保、买不到全额退款。",
    "down_days": 0,
    "name": "Odealo",
    "products": [],
    "risks": [
      "账号/游戏币交易违反游戏厂商条款，有封号风险",
      "首页价格未标注币种，本轮未录入商品价格",
      "客服渠道与支付方式本轮页面未核实"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超3年（自称 2017 年上线）",
      "中介担保、买不到全额退款",
      "SSL 与 Norton 安全标识",
      "第三方替代平台榜单提及"
    ],
    "status": "ok",
    "url": "https://odealo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "PC/PS/Xbox 游戏密钥比价店，717+ 商品，Stripe 与加密货币支付，24/7 客服，正品密钥质保 3 个月。",
    "down_days": 0,
    "name": "Savekeys",
    "products": [
      {
        "buy_url": "https://savekeys.net/product/cyberpunk-2077",
        "currency": "INR",
        "name": "Cyberpunk 2077 PC Key",
        "pid": "steam-key",
        "price": 889,
        "pverified": "2027-01-02",
        "spec": "PC 密钥，12 个卖家报价，最低价为 Epic Games 账号形式，另有 Steam 礼物/GOG 密钥",
        "stock": true
      }
    ],
    "risks": [
      "运营年限、第三方口碑本轮未核实",
      "灰市密钥存在发行商回收风险",
      "最低价形式为账号而非纯密钥，购买前需看清形式"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持 Stripe 与加密货币等 10 余种支付",
      "24/7 客服",
      "正品密钥质保与 3 个月保修",
      "商品页明码标价且有库存"
    ],
    "status": "ok",
    "url": "https://savekeys.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏礼品卡与数字订阅码商店，站内设畅销卡片区，另有游戏资讯博客；本轮首页抓取仅见博客内容，商城商品页未核实。",
    "down_days": 0,
    "name": "IGXC",
    "products": [],
    "risks": [
      "商城商品页与价格本轮未核实",
      "运营年限、支付方式、客服与退款政策本轮未核实"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "首页可打开，站名与礼品卡商店定位明确"
    ],
    "status": "ok",
    "url": "https://www.igxc.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏币与装备老店，覆盖 FIFA 金币、暗黑 4/D2R、艾尔登法环符文、魔兽金币等，自称订单量 1 亿+、用户 50 万+。",
    "down_days": 0,
    "name": "Goldah",
    "products": [],
    "risks": [
      "运营年限、支付方式、客服与退款政策本轮页面未核实",
      "游戏币交易违反游戏厂商条款，有封号风险",
      "首页未见明码标价，未录入商品价格"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "首页可打开，商品分类明确（D4/D2R/艾尔登法环/WOW/POE）"
    ],
    "status": "ok",
    "url": "https://www.goldah.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏币与装备商店，覆盖 POE2 通货、暗黑 4/D2R 装备、艾尔登法环符文、魔兽金币与 FC 金币；本轮首页抓取仅见资讯文章。",
    "down_days": 0,
    "name": "AOEAH",
    "products": [],
    "risks": [
      "商城商品页与价格本轮未核实",
      "运营年限、支付方式、客服与退款政策本轮未核实",
      "游戏币交易违反游戏厂商条款，有封号风险"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "首页可打开，站名与商店定位明确"
    ],
    "status": "ok",
    "url": "https://www.aoeah.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "孟加拉数字商品店，Steam 钱包充值、游戏 Key 与点卡即时交付，口碑以站内用户评价为主。",
    "down_days": 0,
    "name": "NitroBitz",
    "products": [],
    "risks": [
      "以孟加拉本地支付为主，国际买家支付不便",
      "站内评价为主，无第三方测评佐证"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2023年7月上线）",
      "WhatsApp 客服"
    ],
    "status": "ok",
    "url": "https://www.nitrobitz.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "Razer 官方虚拟货币与游戏充值平台，覆盖 42000+ 游戏与娱乐内容，Discord/Nintendo/PlayStation/Xbox/Roblox 等礼品卡与直充。",
    "down_days": 0,
    "name": "Razer Gold",
    "risks": [
      "Razer Gold PIN 按条款不可退换、不可转让，地区钱包锁定"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "Razer 官方平台，覆盖 42000+ 游戏与娱乐内容",
      "支持主流支付（卡/PayPal/钱包等）",
      "客服与帮助体系",
      "第三方攻略一致列为官方/可信渠道"
    ],
    "status": "ok",
    "url": "https://gold.razer.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字礼品卡与游戏币商城，Steam/PSN/手游点券现货明码标价并标注缺货状态，支持多币种支付。",
    "down_days": 0,
    "name": "Baxity",
    "risks": [
      "首页口碑为站方自展示，未独立核对 Trustpilot 原站评分"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超1年（Trustpilot 评论最早至 2024-05）",
      "支持 Visa/Mastercard/Google Pay/Apple Pay/加密货币/Skrill",
      "在线客服（评论称 1-5 分钟响应）",
      "Trustpilot Excellent、249 条评论（站内展示）"
    ],
    "status": "ok",
    "url": "https://baxity.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外游戏与直播充值平台，含王者荣耀点券、PUBG Mobile UC、Q币、抖音抖币等 500+ 款应用内购商品。",
    "down_days": 0,
    "name": "KAVIP",
    "risks": [
      "销量数字为站方自报，未经第三方验证",
      "运营年限无确切证据"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持美元/台币/加元/欧元等多币种支付",
      "自称 7×24 多语言在线客服",
      "500+ 款应用内购商品，首页展示各商品累计销量"
    ],
    "status": "ok",
    "url": "https://www.kavip.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏充值平台，自称 3000+ 游戏充值，玩家 ID 直充无需登录，Fortnite V-Bucks、Roblox Robux、PS Plus 等明码标价。",
    "down_days": 0,
    "name": "FanCube",
    "risks": [
      "运营年限与买家保护条款仅为站方自述，无第三方口碑验证"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "自称 3000+ 游戏充值、玩家 ID 直充无需登录",
      "支持卡/钱包/加密货币/本地支付",
      "买家保护自述",
      "站内会员页显示 MEMBER SINCE 2024，运营超1年"
    ],
    "status": "ok",
    "url": "https://www.fancube.org/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏与直播币充值平台，PUBG Mobile UC、Mobile Legends、Free Fire、原神、鸣潮等商品在售，支持多国支付。",
    "down_days": 0,
    "name": "VGTopup",
    "risks": [
      "全站商品统一标 -30% OFF、每商品评价数均为整齐的 20 条，疑似模板化展示，真实口碑未验证"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持卡/Apple Pay/Google Pay/支付宝系/币安支付等数十种支付",
      "自称多语言专业客服团队",
      "商品页展示销量"
    ],
    "status": "ok",
    "url": "https://vgtopup.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Go/Plus/Pro 代充小店，无需密码、一次性 session token 激活，Plus ¥125/月起，激活失败自动退码。",
    "down_days": 0,
    "name": "MonkeyKGAi（AI Subscription Top-Up）",
    "products": [
      {
        "buy_url": "https://shop.monkeykgai.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 125,
        "pverified": "2026-12-31",
        "spec": "自有账号升级·月",
        "stock": true
      }
    ],
    "risks": [
      "新站，无运营年限与第三方口碑证据",
      "代充类服务本身存在平台规则风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持 USDT/支付宝/微信",
      "页面右下支持按钮与人工支持说明",
      "激活失败自动退码、无法激活联系支持全额退款",
      "无需密码的一次性 session token 代充模式"
    ],
    "status": "ok",
    "url": "https://shop.monkeykgai.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字密钥商城，Windows/Office/Steam Key 与 AI 订阅码现货明码标价，含 Gemini Pro 18 个月 $22、ChatGPT Plus $25.84。",
    "down_days": 0,
    "name": "CDKeysales",
    "risks": [
      "Trustpilot 评分偏低且样本小，含未发货/客服响应慢的投诉",
      "与 BOBKeys/Whokeys/URCDKey 疑似同一模板系（商品图与价格高度雷同）"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "自称十年营销经验（运营超3年自述，未独立验证）",
      "站内 Live Chat 客服",
      "Trustpilot 3.1/5（仅 12 条，褒贬不一）"
    ],
    "status": "ok",
    "url": "https://www.cdkeysales.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "国内会员权益折扣充值平台，腾讯/爱奇艺/B站/网易云/京东等会员分类现货在售，微信/支付宝与小程序下单。",
    "down_days": 32,
    "name": "会优权益",
    "risks": [
      "“官方接口/官方直充”仅为站方自称，未验证",
      "首页混有 ¥0.21 分享码等超低价灰色商品",
      "第三方口碑证据仅为一篇推广软文",
      "连续32天无法访问（RemoteDisconnected: Remote end closed connection without response）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝，小程序下单",
      "微信客服、QQ 3523387191、售后群",
      "全品类会员权益现货在售"
    ],
    "status": "down",
    "url": "https://www.huiuvip.cn/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "PC/Xbox 游戏 Key 授权零售商，首页现货标价真实，即时交付。",
    "down_days": 0,
    "name": "YUPLAY",
    "products": [
      {
        "buy_url": "https://www.yuplay.com/",
        "currency": "EUR",
        "name": "Phantom Blade Zero + Pre-Order Bonus",
        "pid": "steam-key",
        "price": 47.68,
        "pverified": "2026-12-04",
        "spec": "PC/Xbox Key/预购版",
        "stock": true
      },
      {
        "buy_url": "https://www.yuplay.com/",
        "currency": "USD",
        "name": "Hunting Simulator 3",
        "pid": "steam-key",
        "price": 24.7,
        "pverified": "2026-11-05",
        "spec": "PC/Xbox Key",
        "stock": true
      }
    ],
    "risks": [
      "个别订单触发人工风控复核（最长约 45 分钟等待）",
      "Key 需注意激活区域"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营超1年（用户称自 2024 年起使用、多人多年复购）",
      "Trustpilot 大量正面评价",
      "客服邮箱 support@yuplay.com 与工单系统，退款案例有跟进"
    ],
    "status": "ok",
    "url": "https://www.yuplay.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Grok 自有账号代充，海外企业卡直充、微信/支付宝付款、1 分钟自动交付。",
    "down_days": 0,
    "name": "UPGPTs",
    "products": [
      {
        "buy_url": "https://upgpts.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充（月起）",
        "pid": "gpt-plus",
        "price": 165,
        "pverified": "2027-01-02",
        "spec": "自有账号代充/月",
        "stock": true
      },
      {
        "buy_url": "https://upgpts.com/",
        "currency": "CNY",
        "name": "Claude Pro 代充（月起）",
        "pid": "claude",
        "price": 179,
        "pverified": "2027-01-02",
        "spec": "自有账号代充/月",
        "stock": true
      }
    ],
    "risks": [
      "第三方代充，账号合规风险与其它代充站相同（违反平台条款有封号风险）",
      "“99.7% 安全率”为站方自称，无第三方佐证"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "微信/支付宝主流支付",
      "在线客服咨询入口",
      "支付失败自动退款、封号按剩余天数比例补偿"
    ],
    "status": "ok",
    "url": "https://upgpts.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "港币付款的 ChatGPT/Claude 自有账号升级与成品号店，ChatGPT 升级 1–2 分钟邮件交付，30 天服务保障。",
    "down_days": 7,
    "name": "Pricedinmodels",
    "products": [],
    "risks": [
      "首页商品卡为 Product title/$19.99 占位，商品页价格需下单前再核",
      "成品号类商品同样有平台条款封号风险",
      "连续7天无法访问（URLError: <urlopen error [Errno -5] No address associated with hostnam）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "港币付款、无需海外卡",
      "WhatsApp 客服 5116 6816",
      "30 天服务保障、激活失败按售后条款处理、可开发票（自称香港注册公司）"
    ],
    "status": "down",
    "url": "https://pricedinmodels.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT 自有账号直充站，Go/Plus/Pro 全档位，无需账号密码（提交会话资料），失败全额退款、30 天质保。",
    "down_days": 0,
    "name": "AI充值站",
    "products": [
      {
        "buy_url": "https://ai-chongzhi.com",
        "currency": "CNY",
        "name": "ChatGPT Plus 充值",
        "pid": "gpt-plus",
        "price": 148,
        "pverified": "2027-01-02",
        "spec": "自有账号直充/月",
        "stock": true
      },
      {
        "buy_url": "https://ai-chongzhi.com",
        "currency": "CNY",
        "name": "ChatGPT Pro 100 充值",
        "pid": "gpt-pro",
        "price": 790,
        "pverified": "2027-01-02",
        "spec": "自有账号直充/月",
        "stock": true
      },
      {
        "buy_url": "https://ai-chongzhi.com",
        "currency": "CNY",
        "name": "ChatGPT Pro 200 充值",
        "pid": "gpt-pro",
        "price": 1390,
        "pverified": "2027-01-02",
        "spec": "自有账号直充/月",
        "stock": true
      }
    ],
    "risks": [
      "需向站点粘贴 ChatGPT 会话 JSON（含 accessToken），存在会话资料外泄风险",
      "第三方代充，平台条款封号风险不在质保内"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支付宝/微信支付",
      "微信人工客服（9:00–12:00、14:00–23:00）",
      "充值失败全额退款、30 天质保、可开发票（加 5%）"
    ],
    "status": "ok",
    "url": "https://ai-chongzhi.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "尼泊尔手游充值店，Free Fire、PUBG Mobile、MLBB 等钻石/点卡，玩家 ID 直充。",
    "down_days": 0,
    "name": "TopupDrop",
    "products": [],
    "risks": [
      "仅限尼泊尔本地支付（eSewa/Khalti/FonePay），对国内用户基本不可用，属区域性收录",
      "退款只退钱包余额、非自动，需人工审核"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营超1年、自称 5000+ 订单",
      "WhatsApp 24/7 客服",
      "无法交付时钱包退款（需审核）"
    ],
    "status": "ok",
    "url": "https://topupdrop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro 会员代充与代开，支付宝付款，订单全程可追踪，不向客服索取账号密码或验证码，失败人工复核。",
    "down_days": 0,
    "name": "KAI GPT代充",
    "products": [
      {
        "buy_url": "https://kaigpt.ai/products/chatgpt",
        "currency": "CNY",
        "name": "ChatGPT Plus 30 天代充",
        "pid": "gpt-plus",
        "price": 166,
        "pverified": "2027-01-02",
        "spec": "30 天",
        "stock": true
      },
      {
        "buy_url": "https://kaigpt.ai/products/chatgpt",
        "currency": "CNY",
        "name": "ChatGPT Pro100 30 天代充",
        "pid": "gpt-pro100",
        "price": 788,
        "pverified": "2027-01-02",
        "spec": "30 天",
        "stock": true
      }
    ],
    "risks": [
      "新站，第三方口碑样本极小",
      "第三方代充违反 OpenAI 条款有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持支付宝等主流支付",
      "订单中心可查支付/履约/退款状态",
      "确认无法交付按规则全额退款",
      "客户主动评分 3.9/5（仅 7 条样本）"
    ],
    "status": "ok",
    "url": "https://kaigpt.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字服务站，主营 GPT 正规充值/代充套餐，支持订单查询与客服沟通，V2EX 推广帖称可开企业发票、全程质保包售后。",
    "down_days": 0,
    "name": "猫条AI",
    "products": [
      {
        "buy_url": "https://www.gptcat.vip/",
        "currency": "CNY",
        "name": "GPT Plus 正规充值月套餐",
        "pid": "gpt-plus",
        "price": 125,
        "pverified": "2026-12-01",
        "spec": "1 个月",
        "stock": true
      },
      {
        "buy_url": "https://www.gptcat.vip/",
        "currency": "CNY",
        "name": "GPT Pro 5x 正规代充 30 天",
        "pid": "gpt-pro5x",
        "price": 680,
        "pverified": "2026-12-01",
        "spec": "30 天",
        "stock": true
      }
    ],
    "risks": [
      "新站，2026-10-28 才见 V2EX 推广，第三方口碑不足",
      "第三方代充违反 OpenAI 条款有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "订单查询与客服通道齐全",
      "站方承诺全程质保、未开通成功售后",
      "可开正规企业发票（推广帖说法）"
    ],
    "status": "ok",
    "url": "https://www.gptcat.vip/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏代练/游戏币/道具/账号综合平台，资金托管至买家确认完成，承诺 100% 退款保障，首页自称累计完成 232 万+订单。",
    "down_days": 0,
    "name": "Overgear",
    "products": [],
    "risks": [
      "代练/账号交易违反游戏厂商条款有封号风险",
      "订单量与好评为站方自述"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "资金托管至买家确认完成",
      "100% 退款保障",
      "累计 232 万+订单、实名验证卖家"
    ],
    "status": "ok",
    "url": "https://overgear.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2016 年成立的游戏账号/金币/代练市场，人工核验上架商品，卖家款项完单后才结算，Trustpilot 有数百条好评自述。",
    "down_days": 0,
    "name": "AccountShark",
    "products": [],
    "risks": [
      "账号交易违反游戏厂商条款有封号风险"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超 3 年（自称 2016 年成立）",
      "人工核验商品与卖家",
      "买家保护：未交付退款、部分完成只付完成部分",
      "Trustpilot 与 EpicNPC/OwnedCore 口碑"
    ],
    "status": "ok",
    "url": "https://accountshark.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "台湾公司化经营的游戏交易中介：账号/虚拟商品代购代售，确认无误后才拨款给卖家，服务费可依法开发票。",
    "down_days": 0,
    "name": "ESCROWA",
    "products": [],
    "risks": [
      "规模较小，第三方口碑样本少",
      "账号交易违反游戏厂商条款有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "真人客服",
      "台湾公司注册（恒汇科技有限公司，统一编号 60347207）",
      "服务费可依法开发票",
      "自称累计上千笔成交"
    ],
    "status": "ok",
    "url": "https://escrowa.com.tw/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "土耳其大型数字商品集市：Steam/Xbox/EA CD Key、E-Pin 与游戏账号道具交易，付款走平台、交付有记录，纠纷可走客服申诉。",
    "down_days": 0,
    "name": "İtemSatış",
    "products": [],
    "risks": [
      "土耳其语为主，对中文用户不友好",
      "集市模式，卖家质量参差",
      "本次抓取的 CD Key 分类页未列出具体商品与价格"
    ],
    "score": 60,
    "signals": [
      "HTTPS 有效",
      "运营超 3 年（自称多年经营、数十万客户）",
      "支持主流信用卡等支付",
      "站内客服与申诉通道",
      "平台托管交付记录"
    ],
    "status": "ok",
    "url": "https://www.itemsatis.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏币/道具/CDKey 综合卖家，支持 PayPal 与信用卡，自称 18.3 万客户、4.8/5 分（34136 条评价）。",
    "down_days": 0,
    "name": "MMOexp",
    "products": [],
    "risks": [
      "评价为站方页面自述，未经第三方核验",
      "商品页为泛类目价格区间，无单品实价"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "支持 PayPal 与主流信用卡",
      "站内评价 4.8/5（34136 条）",
      "在线客服中心"
    ],
    "status": "ok",
    "url": "https://www.mmoexp.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "新上线的托管优先游戏账号集市：PayPal 结账、资金托管、按卖家信任等级延迟放款，纠纷由管理员仲裁、可全额或部分退款。",
    "down_days": 0,
    "name": "ggmarket",
    "products": [],
    "risks": [
      "新站，账号市场刚开放，代练/教练尚无公开结账",
      "第三方口碑几乎没有"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "PayPal 结账",
      "资金托管 + 纠纷仲裁退款机制"
    ],
    "status": "ok",
    "url": "https://www.playggmarket.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国内游戏账号交易平台，提供账号选购、担保中介、鉴定估值、极速回收与账号转移服务。",
    "down_days": 33,
    "name": "氪金兽",
    "risks": [
      "账号买卖违反游戏厂商服务条款，存在封号与原号主找回风险",
      "连续33天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2021年备案）",
      "ICP备案",
      "支持主流支付"
    ],
    "status": "down",
    "url": "https://www.kejinshou.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "欧盟 MiCA 持牌加密支付服务商（2014年起运营），旗下礼品卡商店可用加密货币或银行卡购买 Steam 等礼品卡，邮件秒发。",
    "down_days": 0,
    "name": "CoinGate",
    "risks": [
      "礼品卡由关联实体销售，售出后一般不退",
      "加密支付受币价波动影响"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2014年成立）",
      "支持信用卡/加密货币支付",
      "客服支持",
      "欧盟 MiCA 持牌、累计处理超700万笔支付"
    ],
    "status": "ok",
    "url": "https://coingate.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "全球多语言多币种游戏服务市场，覆盖账号、金币、代练、充值与礼品卡。",
    "down_days": 0,
    "name": "IGGM",
    "risks": [
      "P2P 市场卖家质量参差",
      "游戏账号交易存在被官方封号风险"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "全球多语言多币种游戏交易市场",
      "第三方导航收录"
    ],
    "status": "ok",
    "url": "https://www.iggm.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国内游戏账号交易代售平台，提供买号、卖号、担保中介、回收估值服务。",
    "down_days": 0,
    "name": "螃蟹账号",
    "risks": [
      "账号买卖违反游戏厂商服务条款，存在封号与原号主找回风险",
      "原域名 pangxie.com 本轮解析失败，现用域名经搜索核验为 pxb7.com"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "账号选购/担保中介/回收估值分类齐全",
      "第三方榜单提及"
    ],
    "status": "ok",
    "url": "https://www.pxb7.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号/游戏币/道具/皮肤/代练综合市场，账号挂单量 10 万+，资金托管与 24/7 客服宣称。",
    "down_days": 0,
    "name": "PlayHub",
    "products": [],
    "risks": [
      "卖家市集模式，商品质量依卖家而异",
      "Trustpilot 有账号无法访问与客服响应投诉",
      "无 ICP 备案公示",
      "账号交易有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "24/7 客服宣称",
      "Trustpilot 有评价记录",
      "商品量大（账号 10 万+挂单）"
    ],
    "status": "ok",
    "url": "https://playhub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏点卡与礼品卡商城，主营 MyCard、GASH、iTunes/Google Play/Steam Wallet/PSN 点卡与手游储值。",
    "down_days": 0,
    "name": "iGameBUY",
    "products": [],
    "risks": [
      "运营时长未核验",
      "支付方式与客服未在首页确认",
      "无 ICP 备案"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "站内公示退换货政策",
      "商品目录完整"
    ],
    "status": "ok",
    "url": "https://www.igamebuy.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字礼品卡与游戏内购/UID 充值平台，主营 Google Play、iTunes、Steam、Razer Gold 礼品卡与软件订阅，支持加密货币支付。",
    "down_days": 42,
    "name": "1topup",
    "products": [],
    "risks": [
      "运营时长未核验",
      "无 ICP 备案",
      "加密货币支付售后弱",
      "连续42天无法访问（HTTPError: HTTP Error 500: HTTP Error 500: Internal Server Error）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "支持加密货币等多种支付",
      "商品目录完整"
    ],
    "status": "down",
    "url": "https://1topup.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "面向中文用户的 ChatGPT/Claude 代充平台，卡密自助充值不用交账号密码，Plus ¥156/月、Claude Pro 直充 ¥160，支付宝/USDT 付款，30 天质保。",
    "down_days": 0,
    "name": "Agenai",
    "products": [
      {
        "buy_url": "https://www.agenai.cc/",
        "currency": "CNY",
        "name": "ChatGPT Plus 充值一个月",
        "pid": "gpt-plus",
        "price": 139,
        "pverified": "2027-01-02",
        "spec": "卡密自助充值",
        "stock": true
      },
      {
        "buy_url": "https://www.agenai.cc/",
        "currency": "CNY",
        "name": "Claude Pro 直充一个月",
        "pid": "claude",
        "price": 160,
        "pverified": "2026-11-05",
        "spec": "卡密自助充值",
        "stock": true
      }
    ],
    "risks": [
      "第三方代充，账号风控风险自担",
      "无 ICP 备案公示"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营超1年",
      "支持支付宝/USDT",
      "在线客服",
      "充值失败全额退款",
      "30 天质保"
    ],
    "status": "ok",
    "url": "https://www.agenai.cc/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "独立第三方 ChatGPT 代充店，Plus/5x/20x 卡密自助充自己账号，支付宝/微信/USDT 付款，失败全额退、质保 30 天，订单可查。",
    "down_days": 0,
    "name": "PayForGPT",
    "products": [
      {
        "buy_url": "https://payforgpt.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 月卡",
        "pid": "gpt-plus",
        "price": 160,
        "pverified": "2027-01-02",
        "spec": "国内支付宝微信充值",
        "stock": true
      },
      {
        "buy_url": "https://payforgpt.com/",
        "currency": "CNY",
        "name": "ChatGPT 5x 月卡",
        "pid": "gpt-pro5x",
        "price": 849,
        "pverified": "2027-01-02",
        "spec": "一个月",
        "stock": true
      },
      {
        "buy_url": "https://payforgpt.com/",
        "currency": "CNY",
        "name": "ChatGPT 20x 月卡",
        "pid": "gpt-pro",
        "price": 1499,
        "pverified": "2027-01-02",
        "spec": "一个月",
        "stock": true
      }
    ],
    "risks": [
      "第三方代充，账号风控风险自担",
      "运营时长未核验",
      "无 ICP 备案"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信/USDT",
      "在线客服",
      "失败全额退款",
      "30 天质保",
      "订单可查"
    ],
    "status": "ok",
    "url": "https://payforgpt.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "海外 AI 会员订阅协助平台，覆盖 ChatGPT、Claude、Gemini、Grok，支付宝/微信付款，7×16 小时客服，宣称深耕 3 年、服务 5.7 万+用户。",
    "down_days": 0,
    "name": "PAYPRM",
    "products": [],
    "risks": [
      "第三方代充，账号风控风险自担",
      "用户量为商家自称，未经第三方核验",
      "无 ICP 备案"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营超1年（宣称 3 年）",
      "支持支付宝/微信",
      "7×16 小时客服",
      "售后按订单核验"
    ],
    "status": "ok",
    "url": "https://www.payprm.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "在线短信验证与私人第二号码平台，覆盖美国、英国、荷兰、菲律宾等号码，按成功送达计费（from €0.50），复用号码后续短信可省 50%。",
    "down_days": 0,
    "name": "JuicySMS",
    "products": [],
    "risks": [
      "运营时长未核验",
      "首页未列单个服务具体价格",
      "无 ICP 备案"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "按成功送达计费",
      "多国号码覆盖"
    ],
    "status": "ok",
    "url": "https://juicysms.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "塞浦路斯注册公司运营的数字商品市集，主营 Steam/PS/Xbox 游戏 key、礼品卡与充值，托管担保、码无效全额退款，卡付经 Paddle 处理。",
    "down_days": 0,
    "name": "GamesInStock",
    "products": [],
    "risks": [
      "运营时长未核验",
      "部分商品有区域锁，购买前需核对激活地区",
      "无 ICP 备案"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持主流信用卡/加密货币",
      "客服邮箱",
      "托管担保与无效码退款政策",
      "公示公司注册信息（塞浦路斯 HE 412444）"
    ],
    "status": "ok",
    "url": "https://gamesinstock.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "国内自动发卡 SaaS 平台，商户入驻卖虚拟商品（游戏点卡、软件授权、会员充值、卡密批发），支付回调秒级自动发货。",
    "name": "卡驿自动发卡",
    "products": [],
    "risks": [
      "面向商户的发卡系统而非零售商城，无直接可比价的热门商品",
      "运营时长与第三方口碑未在首页证实，未计加分",
      "连续40天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS（+10）",
      "首页宣称 ICP/EDI/等保资质齐全、实体公司运营（+15）",
      "支持微信/支付宝/银行卡多支付通道（+10）",
      "商品订单售后结算一体化、有售后服务（+10）"
    ],
    "url": "https://www.kayifaka.com/",
    "status": "down",
    "down_days": 40,
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号、游戏点卡与直充市场：47 个账号品类、128 个点卡品类，卖家实名验证、平台托管付款、Riot 账号交割前复核。",
    "name": "GamerMarkt",
    "products": [],
    "risks": [
      "新站，运营时长与第三方口碑未证实",
      "账号交易违反多数游戏平台条款，有封号风险",
      "无固定标价热门商品，均为卖家挂单"
    ],
    "score": 30,
    "signals": [
      "HTTPS（+10）",
      "24/7 客服（+10）",
      "平台托管付款、卖家身份验证（+10，主流支付/交易保障）"
    ],
    "url": "https://gamermarkt.com/",
    "status": "ok",
    "down_days": 0,
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号买卖市场，资金托管至买家确认收货，高价值账号卖家须身份验证，48 小时内可申诉。",
    "name": "AccountShop",
    "products": [],
    "risks": [
      "仅支持加密货币充值（Coinbase Commerce），无主流法币支付",
      "新站，运营时长与第三方口碑未证实",
      "账号交易违反多数游戏平台条款，有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS（+10）",
      "托管支付+纠纷处理团队（+10，退款售后）",
      "客服/纠纷审核机制（+10）"
    ],
    "url": "https://www.accountshop.net/",
    "status": "ok",
    "down_days": 0,
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏与 AI 充值商城，自动发货，支持 Kling AI 等 AI 工具礼品卡充值与 Steam 等热门游戏。",
    "name": "ASHOP",
    "products": [
      {
        "buy_url": "https://ashop-games.com/en/catalog/kling-ai",
        "currency": "USD",
        "name": "Kling AI 65 Credits 1个月",
        "pid": "kling-ai-65",
        "price": 0.14,
        "spec": "65 Credits，1个月，全程质保，礼品卡",
        "stock": false,
        "pverified": "2027-01-01"
      },
      {
        "buy_url": "https://ashop-games.com/en/catalog/kling-ai",
        "currency": "USD",
        "name": "Kling AI Standard 1000-1300 Credits 1个月",
        "pid": "kling-ai-standard",
        "price": 9.37,
        "spec": "Standard 1000-1300 Credits，1个月，全程质保，礼品卡",
        "stock": false,
        "pverified": "2027-01-01"
      }
    ],
    "risks": [
      "仅支持加密货币支付，无主流法币支付",
      "运营时长与第三方口碑未证实",
      "首页本次因抓取限流未能直接打开，但同域商品目录页已验证可打开"
    ],
    "score": 20,
    "signals": [
      "HTTPS（+10）",
      "商品页标注自动发货与全程质保、设客服入口（+10）"
    ],
    "url": "https://ashop-games.com/",
    "status": "ok",
    "down_days": 0,
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "付费接码平台，260+ 国家号码、200+ 服务，单次验证约 0.03 美元起，支持支付宝充值，未收到码可换号。",
    "name": "Tiger SMS",
    "products": [],
    "risks": [
      "运营时长未证实",
      "接码号为共享虚拟号，注册账号有被风控/找回风险，仅宜作一次性验证"
    ],
    "score": 45,
    "signals": [
      "HTTPS（+10）",
      "24/7 客服（+10）",
      "支持银行卡、电子钱包、加密货币等多种支付，第三方文章称支持支付宝（+10）",
      "第三方接码汇总文章（w3h5）列为推荐平台（+15，第三方口碑）"
    ],
    "url": "https://tiger-sms.com/",
    "status": "ok",
    "down_days": 0,
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "印度拼单平台，170+ AI/SEO 工具共享席位，ChatGPT Plus ₹399/月、Claude ₹999/月，UPI 支付，48小时退款。",
    "down_days": 0,
    "name": "GroupAI Tools",
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus（共享席位）",
        "spec": "月付",
        "price": 399,
        "currency": "INR",
        "buy_url": "https://groupaitools.com/",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "claude",
        "name": "Claude AI（共享席位）",
        "spec": "月付",
        "price": 699,
        "currency": "INR",
        "buy_url": "https://groupaitools.com/",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "gpt-plus",
        "name": "Perplexity Pro（共享席位）",
        "spec": "月付",
        "price": 399,
        "currency": "INR",
        "buy_url": "https://groupaitools.com/",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "共享席位，违反 OpenAI/Anthropic 账号条款，有封号风险",
      "印度本地支付为主，国内用户支付不便"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "支持主流支付（UPI/银行卡）",
      "WhatsApp 客服",
      "48小时退款承诺",
      "170+ 工具在售"
    ],
    "status": "ok",
    "url": "https://groupaitools.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 聚合工作台，一个订阅用 Claude/ChatGPT/Gemini/Grok 等全部模型，$20/月起，称 15 万用户，SOC 2/ISO 27001 认证。",
    "down_days": 0,
    "name": "i10X",
    "products": [
      {
        "pid": "gpt-plus",
        "name": "i10X 订阅（全模型聚合）",
        "spec": "月付起",
        "price": 20,
        "currency": "USD",
        "buy_url": "https://i10x.ai/",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "聚合服务非官方账号，模型以平台实际提供为准"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "支持主流信用卡支付",
      "SOC 2 / ISO 27001 认证",
      "称 15 万用户",
      "在线客服/预约咨询"
    ],
    "status": "ok",
    "url": "https://i10x.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "Steam 账号自动生成器，可选 240+ 商店地区与 Steam Guard 类型，含原始邮箱，支持批量/API，$0.05 起，0% 平台费。",
    "down_days": 0,
    "name": "EZAltz",
    "products": [
      {
        "buy_url": "https://ezaltz.com/",
        "currency": "USD",
        "name": "Steam 账号（自动生成）",
        "pid": "game-account",
        "price": 0.04,
        "pverified": "2027-01-02",
        "spec": "起/个",
        "stock": true
      }
    ],
    "risks": [
      "新站，运营不足 1 年",
      "自动生成账号违反 Steam 条款，有封号风险",
      "主要收 USDC 加密货币"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持 PayPal/USDC 支付",
      "Discord 24/7 客服",
      "页脚有 Refunds 退款链接"
    ],
    "status": "ok",
    "url": "https://ezaltz.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号买卖平台（WoW、原神、LOL、宝可梦 GO 等），另有代练与游戏币，Account Shield 终身保障，自称美国公司。",
    "down_days": 0,
    "name": "AccountWarehouse",
    "products": [],
    "risks": [
      "成立年份未公开",
      "账号买卖违反游戏条款，有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "称多种全球支付方式",
      "Live Chat 与工单客服",
      "Account Shield 100% 终身保障"
    ],
    "status": "ok",
    "url": "https://accountwarehouse.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "俄语数字商品市场（自 2003 年起），卖游戏、Windows/Office 密钥、各类订阅与 VPN，1.3 万卖家、4.2 万件商品，卢布结算。",
    "down_days": 0,
    "name": "WMcentre",
    "products": [],
    "risks": [
      "俄语站，卢布结算",
      "首页未见明确退款承诺与客服渠道",
      "实际域名跳转至 wmcentre.su"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营超 3 年（©2003–2026）",
      "部分商品支持 PayPal"
    ],
    "status": "ok",
    "url": "https://wmcentre.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏代练为主平台，兼卖账号、游戏币、道具与充值，覆盖 148 个游戏，自 2020 年起，称 120 万已完成订单。",
    "down_days": 0,
    "name": "SkyCoach",
    "products": [
      {
        "buy_url": "https://skycoach.gg/",
        "currency": "EUR",
        "name": "WoW Gold",
        "pid": "game-currency",
        "price": 4.15,
        "pverified": "2026-11-07",
        "spec": "起",
        "stock": true
      }
    ],
    "risks": [
      "代练/账号买卖违反游戏条款，有封号风险",
      "首页未见明确退款比例"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营超 3 年（自 2020 年起）",
      "支持 PayPal/信用卡/Apple Pay/加密货币",
      "24/7 客服"
    ],
    "status": "ok",
    "url": "https://skycoach.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2020年3月成立的游戏资产交易市场，买卖游戏账号、道具、代充与游戏服务，托管付款+纠纷处理。",
    "down_days": 0,
    "name": "ZeusX",
    "products": [],
    "risks": [
      "买卖游戏账号违反游戏条款，有封号风险",
      "Trustpilot 仅 3.7 分，口碑褒贬不一"
    ],
    "score": 70,
    "signals": [
      "成立于2020年3月，运营超3年",
      "Trustpilot 3.7分",
      "托管付款，卖家确认收货后才放款",
      "支持 PayPal/Stripe 等主流支付",
      "纠纷处理流程"
    ],
    "status": "ok",
    "url": "https://zeusx.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "自称2015年起运营的游戏 Key 与礼品卡商店，Steam/Xbox/PS 等平台数字码即时发货，塞浦路斯公司运营。",
    "down_days": 0,
    "name": "GamerAll",
    "products": [
      {
        "buy_url": "https://gamerall.com/",
        "currency": "EUR",
        "name": "GTA V 增强版 Steam 全球 Key",
        "pid": "steam-key",
        "price": 9.79,
        "spec": "Rockstar Launcher GLOBAL",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://gamerall.com/",
        "currency": "EUR",
        "name": "赛博朋克2077 终极版 GOG 全球 Key",
        "pid": "steam-key",
        "price": 31.23,
        "spec": "GOG.com GLOBAL",
        "stock": true,
        "pverified": "2026-12-31"
      }
    ],
    "risks": [
      "第三方口碑未独立核实",
      "Key 来源为授权分销商自述"
    ],
    "score": 60,
    "signals": [
      "自称2015年起运营，超3年",
      "运营方 PixelWay Limited（塞浦路斯）",
      "24/7 客服",
      "GDPR 合规声明",
      "首页明码标价、即时发货"
    ],
    "status": "ok",
    "url": "https://gamerall.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "2009年成立的美国二手礼品卡买卖市场，覆盖1100+品牌，45天余额保障，母公司纳斯达克上市。",
    "down_days": 0,
    "name": "CardCash",
    "products": [],
    "risks": [
      "仅限美国订单",
      "BBB 提示有 45 天后余额消失相关投诉",
      "二手礼品卡转售"
    ],
    "score": 70,
    "signals": [
      "成立于2009年，运营超3年",
      "母公司 Giftify, Inc. 纳斯达克上市",
      "支持 PayPal/银行卡支付",
      "45 天余额保障",
      "Clark、FastCompany 等媒体报道"
    ],
    "status": "ok",
    "url": "https://www.cardcash.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "加密货币支付购买 ChatGPT/Claude/Gemini 等 AI 订阅新号，无 KYC，30 分钟–3 小时交付，7 种加密货币。",
    "down_days": 38,
    "name": "AI Subscription",
    "products": [
      {
        "buy_url": "https://ai-subscription.io/chatgpt",
        "currency": "USD",
        "name": "ChatGPT Plus 新号 1 个月",
        "pid": "gpt-plus",
        "price": 27,
        "spec": "新账号，30分钟–3小时交付",
        "stock": true,
        "pverified": "2026-11-25"
      },
      {
        "buy_url": "https://ai-subscription.io/",
        "currency": "USD",
        "name": "Claude Pro 新号 1 个月",
        "pid": "claude",
        "price": 27,
        "spec": "新账号，30分钟–3小时交付",
        "stock": true,
        "pverified": "2026-11-25"
      }
    ],
    "risks": [
      "仅收加密货币，无银行卡支付",
      "账号被封不退款不换号",
      "运营时间与第三方口碑未知",
      "连续38天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 0,
    "signals": [
      "7 种加密货币支付",
      "24/7 人工客服",
      "未交付全额退款",
      "首页明码标价，24 个套餐"
    ],
    "status": "down",
    "url": "https://ai-subscription.io",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "孟加拉 AI 订阅转售站，ChatGPT Plus 共享号自称运营 6 年以上，UPI 支付，WhatsApp 下单。",
    "down_days": 0,
    "name": "SubsCheap",
    "products": [
      {
        "buy_url": "https://subscheap.com/blog/india/chatgpt-plus-price",
        "currency": "INR",
        "name": "ChatGPT Plus 共享号 1 个月",
        "pid": "gpt-plus",
        "price": 255,
        "spec": "7人共享，限1台设备",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "共享账号 7 人共用，功能受限（无 Codex/语音等）",
      "封号不换不退",
      "仅 WhatsApp 下单，无公开结账"
    ],
    "score": 50,
    "signals": [
      "自称运营 6 年以上",
      "UPI 支付（Paytm/PhonePe/Google Pay）",
      "价格页明码标价并列出共享限制",
      "即时交付"
    ],
    "status": "ok",
    "url": "https://subscheap.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "巴基斯坦 AI 工具与 SaaS 订阅站，钱包充值模式，共享/私有账号即时交付，支持本地支付与 PayPal。",
    "down_days": 0,
    "name": "Stakzey Hub",
    "products": [
      {
        "buy_url": "https://hub.stakzey.com/guides/chatgpt-plus-price-in-pakistan",
        "currency": "PKR",
        "name": "ChatGPT Plus 共享位 1 个月",
        "pid": "gpt-plus",
        "price": 1600,
        "spec": "单设备共享，保修25天",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "运营时间与第三方口碑未知",
      "需 WhatsApp 注册+钱包充值"
    ],
    "score": 40,
    "signals": [
      "20+ 支付方式（EasyPaisa/JazzCash/Wise/PayPal/Binance Pay）",
      "保修+续费提醒",
      "价格表明码标价"
    ],
    "status": "ok",
    "url": "https://hub.stakzey.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "多模型 AI 聚合订阅：一个订阅内用 GPT、Claude、Gemini 等模型，Starter $15.99/月，7 天 $0.99 试用。",
    "down_days": 0,
    "name": "Whizi",
    "products": [],
    "risks": [
      "非官方账号转售，是自家聚合服务",
      "模型额度按积分消耗",
      "运营时间与第三方口碑未知"
    ],
    "score": 40,
    "signals": [
      "明码标价+7 天低价试用",
      "可随时取消",
      "站内用户评价"
    ],
    "status": "ok",
    "url": "https://whizi.io",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "批量出售手机验证的 X/Twitter 账号（新鲜号/2011–2020 老号/蓝 V 号），24 小时内交付，免费换号保修。",
    "down_days": 0,
    "name": "BulkPVA Shop",
    "products": [
      {
        "buy_url": "https://bulkpvashop.com/buy-twitter-accounts/",
        "currency": "USD",
        "name": "X(Twitter)老号 2011-2020 邮箱验证",
        "pid": "x-account",
        "price": 1.8,
        "spec": "邮箱验证，美国区，批量价",
        "stock": false,
        "pverified": "2026-12-29"
      }
    ],
    "risks": [
      "买卖账号违反 X 条款，有封号风险",
      "需私聊下单，无公开结账"
    ],
    "score": 40,
    "signals": [
      "明码标价（新鲜号 $0.4/老号 $1.8/蓝V $50）",
      "免费换号保修",
      "24 小时内交付"
    ],
    "status": "ok",
    "url": "https://bulkpvashop.com/buy-twitter-accounts/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "45 国虚拟号码接码平台，70 个服务，聚合多供应商比价，未收到短信自动退款，无订阅按次付费。",
    "down_days": 44,
    "name": "NumberVirtual",
    "products": [],
    "risks": [
      "运营时间与第三方口碑未知",
      "连续44天无法访问（HTTPError: HTTP Error 404: HTTP Error 404: Not Found）"
    ],
    "score": 0,
    "signals": [
      "45 国号码、70 个服务",
      "未收到短信自动退款",
      "多供应商聚合按价格/库存/送达率选号",
      "12 种语言后台"
    ],
    "status": "down",
    "url": "https://www.numbervirtual.com/en",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "临时虚拟号码接码平台，支持加密货币支付与开发者 REST API，未收到码自动退款。",
    "down_days": 0,
    "name": "SMSOTPS",
    "products": [],
    "risks": [
      "仅收加密货币",
      "运营时间与第三方口碑未知"
    ],
    "score": 40,
    "signals": [
      "未收到短信自动退款",
      "REST API 供开发者调用",
      "Telegram 客服",
      "号码覆盖多国"
    ],
    "status": "ok",
    "url": "https://smsotps.com",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "隐私接码与旅行 eSIM 站：190+ 国家真实手机号接码，未收到短信自动退款；接码为子页面业务，首页主营旅行 eSIM。",
    "down_days": 0,
    "name": "PikaSim",
    "products": [],
    "risks": [
      "首页主营旅行 eSIM，接码为子页面业务",
      "运营时间与第三方口碑未知"
    ],
    "score": 40,
    "signals": [
      "190+ 国家真实手机号",
      "未收到短信自动退款",
      "卡/加密货币支付（自建 BTCPay）"
    ],
    "status": "ok",
    "url": "https://pikasim.com/receive-sms-online-without-sim",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "免费公开临时号码接码站，40+ 国家，无需注册，号码每月更新。",
    "down_days": 0,
    "name": "Receive-SMS.io",
    "products": [],
    "risks": [
      "号码公开共享，短信人人可见",
      "多为 VoIP 号，部分平台拒收",
      "无客服与售后"
    ],
    "score": 30,
    "signals": [
      "免费无需注册",
      "40+ 国家号码",
      "号码每月更新"
    ],
    "status": "ok",
    "url": "https://receive-sms.io",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Steam 游戏 Key 商店，以 Altergift/礼品形式销售，商品带明码标价与购物车结账。",
    "down_days": 0,
    "name": "G4 Keys",
    "products": [
      {
        "buy_url": "https://g4keys.com/shop/",
        "currency": "USD",
        "name": "Among Us EU Steam Altergift",
        "pid": "steam-key",
        "price": 1.99,
        "spec": "EU PC Steam Altergift",
        "stock": false,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://g4keys.com/shop/",
        "currency": "USD",
        "name": "ARK: Survival Evolved EU Steam Altergift",
        "pid": "steam-key",
        "price": 12.67,
        "spec": "EU PC Steam Altergift",
        "stock": false,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "无公司主体、支付方式、客服信息可见",
      "运营时间与口碑未知",
      "域名已过期（2026-12-03 浏览器实测：首页为 Namecheap 停放页，/shop/ 返回 404）"
    ],
    "score": 0,
    "signals": [
      "商品带明码标价",
      "支持购物车结账"
    ],
    "status": "ok",
    "url": "https://g4keys.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "PC/PlayStation/Xbox 数字游戏 Key 商店，目录结构完整，但首页无任何价格、支付方式与公司信息。",
    "down_days": 0,
    "name": "GameCrate",
    "products": [],
    "risks": [
      "首页无任何价格、支付方式与公司信息",
      "疑似新建模板站，口碑为零"
    ],
    "score": 20,
    "signals": [
      "首页可打开，目录结构完整"
    ],
    "status": "ok",
    "url": "https://gamecrate.tech",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "英国软件密钥零售商，运营自2006年，Windows/Office/游戏与安全软件正版授权，350,000+ 客户，Trusted Shops 认证。",
    "down_days": 0,
    "name": "Mr Key Shop",
    "products": [
      {
        "buy_url": "https://mrkeyshop.com/",
        "currency": "USD",
        "name": "Windows 11 Pro 密钥",
        "pid": "windows-key",
        "price": 62.87,
        "spec": "正版授权/邮件即时发货",
        "stock": true,
        "pverified": "2026-12-05"
      }
    ],
    "risks": [
      "部分为二手转售许可证（欧盟判例下合法），非微软官方直接授权"
    ],
    "score": 75,
    "signals": [
      "运营自2006年，18+年",
      "Trustpilot 4.7/5，Trusted Shops 认证+买家保障",
      "支持 PayPal/Amazon Pay/主流银行卡",
      "邮件+在线客服",
      "退款保证"
    ],
    "status": "ok",
    "url": "https://mrkeyshop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "美国科技特价站（总部 Venice Beach，自2011年起），软件、课程、电子产品与礼品卡折扣，Windows 11 Pro 常年低价。",
    "down_days": 0,
    "name": "StackSocial",
    "products": [
      {
        "buy_url": "https://stacksocial.com/",
        "currency": "USD",
        "name": "Windows 11 Pro",
        "pid": "windows-key",
        "price": 9.97,
        "spec": "特价/原价 $199",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "首页未见支付方式公示",
      "特价商品多为第三方授权经销，售后以平台政策为准"
    ],
    "score": 50,
    "signals": [
      "自2011年起运营，超3年",
      "Contact Us/FAQs 客服入口",
      "Returns & Refunds 退款政策"
    ],
    "status": "ok",
    "url": "https://stacksocial.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Windows/Office 密钥与 Steam 游戏、AI 订阅折扣站，24/7 客服，95% 订单 10 分钟内交付，运营方为英国 MEDIAMZ CO., LTD。",
    "down_days": 0,
    "name": "VIP-CDKDeals",
    "products": [
      {
        "buy_url": "https://www.vip-cdkdeals.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 25.84,
        "spec": "订阅激活",
        "stock": true,
        "pverified": "2026-11-25"
      },
      {
        "buy_url": "https://www.vip-cdkdeals.com/",
        "currency": "USD",
        "name": "Gemini Pro 6个月",
        "pid": "gemini-pro",
        "price": 19.35,
        "spec": "订阅激活",
        "stock": true,
        "pverified": "2026-11-13"
      }
    ],
    "risks": [
      "OEM/批量授权密钥来源不明，存在失效风险",
      "运营年份未公示",
      "第三方口碑未独立核实"
    ],
    "score": 30,
    "signals": [
      "24/7 在线客服",
      "宣称100%退款保证、95%订单10分钟内交付",
      "运营方 MEDIAMZ CO., LTD（英国）"
    ],
    "status": "ok",
    "url": "https://www.vip-cdkdeals.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 一站式订阅应用：GPT、Claude、Gemini、Grok 等汇于一个应用，Plus 席位 $15.99/月，Stripe/Apple/Google 支付。",
    "down_days": 0,
    "name": "Zemith",
    "products": [
      {
        "buy_url": "https://zemith.com/",
        "currency": "USD",
        "name": "Zemith Plus（GPT+Claude+Gemini 等合集）",
        "pid": "all-in-one",
        "price": 15.99,
        "spec": "多 AI 合一订阅/月",
        "stock": true,
        "pverified": "2026-11-09"
      }
    ],
    "risks": [
      "聚合订阅模式，账号共享合规风险",
      "退款政策未在首页明示",
      "运营年份未公示"
    ],
    "score": 30,
    "signals": [
      "支持 Stripe/Apple/Google 支付，PCI DSS 合规",
      "Contact 入口+Discord 社区"
    ],
    "status": "ok",
    "url": "https://zemith.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外游戏充值平台，PUBG、王者荣耀等 UID/直充，24/7 客服，未送达可全额退款。",
    "down_days": 0,
    "name": "WISHGM",
    "products": [
      {
        "buy_url": "https://www.wishgm.com/",
        "currency": "USD",
        "name": "PUBG Mobile 300+25 UC",
        "pid": "game-currency",
        "price": 4.56,
        "spec": "UID 直充",
        "stock": true,
        "pverified": "2026-12-16"
      }
    ],
    "risks": [
      "部分代充需提供游戏账号密码，存在账号安全风险",
      "运营年份与支付方式未在首页公示"
    ],
    "score": 30,
    "signals": [
      "24/7 客服，support@wishgm.com",
      "宣称未送达或无法使用可全额退款，Refund Policy 链接"
    ],
    "status": "ok",
    "url": "https://www.wishgm.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "橙子 AI：ChatGPT/Claude/Grok/Gemini 官方订阅与成品号，Plus 成品号 ¥79 起，iOS 直充，30 天质保。",
    "down_days": 0,
    "name": "Orange AI",
    "products": [
      {
        "buy_url": "https://cheng-zi-ai.com/en/products/chatgpt-plus-ph-account",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月｜PH 成品号",
        "pid": "gpt-plus",
        "price": 13,
        "spec": "成品号/含2FA/30天质保",
        "stock": false,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://cheng-zi-ai.com/en/products/claude-pro-ios",
        "currency": "USD",
        "name": "Claude Pro 1个月｜iOS 官方直充",
        "pid": "claude-pro",
        "price": 24,
        "spec": "iOS直充/免密/30天质保",
        "stock": false,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://cheng-zi-ai.com/en/products/gemini-pro-18m",
        "currency": "USD",
        "name": "Gemini Pro 18个月｜2-3年老号成品号",
        "pid": "gemini-pro",
        "price": 7,
        "spec": "18个月/老Gmail成品号/质保首登",
        "stock": false,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "买卖账号违反平台条款，有封号风险",
      "新站，第三方口碑待验证",
      "成品号需固定 IP 养号 3-7 天再改密"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "邮箱客服 support@cheng-zi-ai.com",
      "30 天订阅质保"
    ],
    "status": "ok",
    "url": "https://cheng-zi-ai.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "泰国游戏代充平台：175 款游戏 ID 直充，Steam/PSN/任天堂礼品卡，泰铢结算。",
    "down_days": 0,
    "name": "PowerPay",
    "products": [],
    "risks": [
      "仅支持泰铢结算",
      "需泰国本地支付方式"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营自2021年起（站内文章可追溯至2021年）",
      "175 款游戏、2667 个充值包"
    ],
    "status": "ok",
    "url": "https://www.powerpay.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "全球预付卡与礼品卡商城：话费、游戏充值、Steam/PlayStation 等礼品卡即时邮件交付，覆盖 170+ 国家。",
    "down_days": 0,
    "name": "Recharge.com",
    "products": [],
    "risks": [
      "首页为国家选择页，需选国家后查看商品价格"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营多年（Trustpilot 多位用户称使用 5 年以上）",
      "Trustpilot 3.9/5（约 9.7 万条评价）",
      "支持主流银行卡/PayPal",
      "客服支持"
    ],
    "status": "ok",
    "url": "https://www.recharge.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 会员代充平台，主营 ChatGPT Plus/Pro、Claude Pro、Midjourney、Codex 与 OpenAI API 充值，微信下单、支持对公转账与开票。",
    "down_days": 0,
    "name": "量子智能",
    "products": [],
    "risks": [
      "新站，页面 2026-10-18 发布，运营时长无法独立验证",
      "无明码标价，需加微信询价",
      "代充需提交账号登录凭证，有账号安全风险",
      "主体仅为工商户自称，未独立核验"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝/对公转账",
      "微信客服一对一",
      "失败原路退款承诺",
      "可开正规发票/报销凭证"
    ],
    "status": "ok",
    "url": "https://www.api-dog.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字游戏商店（LUDVIA LTD 运营），主营 Steam/PS/Xbox/Nintendo 游戏 key、游戏账号与礼品卡，3.1 万+商品，游客可购、邮件发 key。",
    "down_days": 0,
    "name": "Key4Games",
    "products": [],
    "risks": [
      "市集模式：部分商品由卖家供货，key 来源依卖家而异",
      "运营时长未独立验证",
      "Trustpilot 样本仅 80 条",
      "部分低价商品为共享账号（非自有 key），下单需注意区分"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "Trustpilot 4.6/5（80 条评价）",
      "支持 9 种货币安全支付页",
      "游客结账、邮件发 key",
      "在线客服（评价提及 live chat 响应快）",
      "问题 key 包换/包退"
    ],
    "status": "ok",
    "url": "https://key4games.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "2009年上线的老牌游戏密钥与软件激活码商店，5万+商品，PayPal/信用卡/加密货币支付，自动发卡",
    "down_days": 0,
    "name": "CJS CD Keys",
    "products": [
      {
        "buy_url": "https://cjs-cdkeys.com/pages/Random-Keys-Hub.html?box=gta&via=gta_band",
        "currency": "USD",
        "name": "GTA VI Mystery Box（Xbox Series X|S）",
        "pid": "cjs-gta6-mystery-box",
        "price": 5.52,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      },
      {
        "buy_url": "https://www.cjs-cdkeys.com/",
        "currency": "GBP",
        "name": "Steam Mystery Box（随机Steam游戏）",
        "pid": "cjs-steam-mystery-box",
        "price": 1.99,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "灰市密钥来源存疑；多处用户投诉无效密钥/已兑换/退款难（Trustpilot Zendesk 评分 1.4、smartcustomer 1.9/5 且 72% 为一星）",
      "VGTimes 评为介于合法经销与灰市之间的高风险商店",
      "2026-12-14 VPS 返回 403（反爬，域名可解析），站点未确认下线"
    ],
    "score": 50,
    "signals": [
      "HTTPS 加密",
      "运营 17 年以上（2009 年成立）",
      "支持 PayPal/信用卡/加密货币等主流支付",
      "24/7 客服",
      "未激活密钥可退（官网称 100% 退款保证）",
      "Trustpilot 主站 4.0/5（13.5 万条评价）"
    ],
    "status": "ok",
    "url": "https://www.cjs-cdkeys.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "2026年11月刚上线的全球数字游戏商城，7000+游戏密钥、礼品卡与游戏直充商品，即时交付",
    "down_days": 0,
    "name": "Pandanio",
    "products": [],
    "risks": [
      "2026-11-09 才发布上线，无运营历史",
      "无第三方口碑，支付方式与退款条款未在首页验证"
    ],
    "score": 10,
    "signals": [
      "HTTPS 加密",
      "7000+ 数字商品，Steam/Xbox 密钥与原神等游戏直充，即时交付"
    ],
    "status": "ok",
    "url": "https://pandanio.com/us/en/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "野卡 WildCard 改名后的 AI 订阅代充平台，ChatGPT Plus/Pro、Claude Pro/Max 等开到自有账号，支付宝/微信支付",
    "down_days": 0,
    "name": "WildAI",
    "products": [
      {
        "buy_url": "https://bewild.ai",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 22.99,
        "spec": "1个月，开到自有账号",
        "stock": true,
        "pverified": "2026-12-30"
      }
    ],
    "risks": [
      "2025年7月曾因监管要求全面停运，9月改名 WildAI 后仅恢复 GPT 单场景订阅，虚拟卡业务已下架",
      "第三方代充，违反平台条款有封号风险"
    ],
    "score": 50,
    "signals": [
      "HTTPS 加密",
      "前身野卡 WildCard 自 2023 年运营，超 3 年",
      "支持支付宝/微信等主流支付",
      "官网称已服务超 20 万用户，专业客服团队",
      "订阅失败全额退款，售后质保"
    ],
    "status": "ok",
    "url": "https://bewild.ai",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "API 中转与 AI 代充一站式平台，ChatGPT Plus/Pro 代充 24 小时自动充值，另售多模型 API 余额",
    "down_days": 0,
    "name": "Crab-ai",
    "products": [],
    "risks": [
      "2026年11月初才在 linux.do 自推的新站，无运营历史与第三方口碑",
      "Plus 为菲律宾区代充，页面明示封号无质保",
      "首页未展示商品价格，Plus ¥115/月等价仅见于论坛帖，未在官网页面核实"
    ],
    "score": 10,
    "signals": [
      "HTTPS 加密",
      "首页商店在售，自动发货、库存充足"
    ],
    "status": "ok",
    "url": "https://crab-ai.net",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "日本最大级 RMT 游戏账号数据买卖平台，手游与 PC 游戏账号、代充与代练交易，买卖双方中介担保",
    "down_days": 0,
    "name": "GameTrade（ゲームトレード）",
    "products": [
      {
        "buy_url": "https://gametrade.jp/",
        "currency": "JPY",
        "name": "FGO 初期账号（圣晶石2800+）",
        "pid": "game-account",
        "price": 799,
        "spec": "卖家挂单价，个案价格波动",
        "stock": true,
        "pverified": "2026-12-17"
      },
      {
        "buy_url": "https://gametrade.jp/",
        "currency": "JPY",
        "name": "プロスピA 初期账号",
        "pid": "game-account",
        "price": 1700,
        "spec": "卖家挂单价，个案价格波动",
        "stock": true,
        "pverified": "2026-12-17"
      }
    ],
    "risks": [
      "首页公告多起不正アクセス（未授权访问）导致信息可能泄露事件",
      "账号买卖违反游戏条款，有封号风险",
      "日语站，价格为卖家挂单价、波动大"
    ],
    "score": 65,
    "signals": [
      "HTTPS 加密",
      "日本最大级 RMT 平台，运营 10 年以上",
      "多种支付方式可选",
      "交易中介担保、评价体系与安心补偿服务",
      "首页当日仍有新交易评价更新"
    ],
    "status": "ok",
    "url": "https://gametrade.jp/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "香港公司运营的 ChatGPT Plus/Pro 第三方代充服务，支付宝付款，激活码自助开通，30 天质保、可开发票",
    "down_days": 0,
    "name": "GetPlus",
    "products": [
      {
        "buy_url": "https://www.getplus.ai/en",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 22.14,
        "spec": "1个月，激活码自助开通",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://www.getplus.ai/en/chatgpt-pro",
        "currency": "USD",
        "name": "ChatGPT Pro 5x 1个月",
        "pid": "gpt-pro",
        "price": 119.68,
        "spec": "1个月，开到自有账号",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "2026 年新站，无长期运营记录与第三方口碑",
      "第三方代充，违反 OpenAI 条款有封号风险",
      "下单需提交账号邮箱与激活码"
    ],
    "score": 40,
    "signals": [
      "HTTPS 加密",
      "运营主体香港 HONG KONG AIGC LIMITED，官网公示注册地址与联系邮箱",
      "支付宝（Stripe 处理）与对公转账",
      "客服 8:30-24:00 在线",
      "30 天质保，充值失败全额退款"
    ],
    "status": "ok",
    "url": "https://www.getplus.ai/en",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "香港公司运营的 ChatGPT Plus/Pro 代充站，支付宝付款 1-3 分钟到账，1 个月质保、可开发票与对公签约",
    "down_days": 0,
    "name": "ChongZhen 充值站（chong-zhen.com）",
    "products": [
      {
        "buy_url": "https://www.chong-zhen.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 148,
        "spec": "1个月，支付宝付款",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "2026 年 10 月底才见于收录的新站，无长期运营记录与第三方口碑",
      "第三方代充，违反 OpenAI 条款有封号风险；反代/共享/提取 API Key 等行为不在质保内"
    ],
    "score": 40,
    "signals": [
      "HTTPS 加密",
      "运营主体香港 Hong Kong Prompt Limited",
      "支持支付宝付款",
      "客服一对一对接、订单可查状态",
      "1 个月质保，可开正规发票"
    ],
    "status": "ok",
    "url": "https://www.chong-zhen.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "官方授权 PC 游戏 key 商城，key 直采自发行商，PC Gamer 多次报道",
    "down_days": 0,
    "name": "Voidu",
    "products": [
      {
        "buy_url": "https://www.voidu.com/en/product/lords-of-the-fallen-pre-order/15528",
        "currency": "USD",
        "name": "Lords of the Fallen",
        "pid": "steam-key",
        "price": 9.9,
        "spec": "Steam Key，-67%",
        "stock": true,
        "pverified": "2026-11-13"
      },
      {
        "buy_url": "https://www.voidu.com/en/product/red-dead-redemption-2-4/15187",
        "currency": "USD",
        "name": "Red Dead Redemption 2",
        "pid": "steam-key",
        "price": 15,
        "spec": "Steam Key，-75%",
        "stock": true,
        "pverified": "2026-11-26"
      },
      {
        "buy_url": "https://www.voidu.com/en/product/arc-raiders/75214",
        "currency": "USD",
        "name": "ARC Raiders",
        "pid": "steam-key",
        "price": 39.99,
        "spec": "Steam Key",
        "stock": true,
        "pverified": "2026-11-13"
      }
    ],
    "risks": [
      "退款售后政策本轮未在首页核实"
    ],
    "score": 55,
    "signals": [
      "HTTPS",
      "运营超3年（2019 年 PC Gamer 已报道）",
      "官方授权经销商、key 直采发行商",
      "支持主流卡支付",
      "客服邮箱 support@voidu.com",
      "PC Gamer 等第三方媒体背书"
    ],
    "status": "ok",
    "url": "https://www.voidu.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "中文 AI 订阅代充站，ChatGPT Plus/Pro、Claude、Gemini、Grok 自助充值，订单可查",
    "down_days": 0,
    "name": "AIXiamo（AI夏末）",
    "products": [
      {
        "buy_url": "https://www.aixiamo.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 148.8,
        "spec": "充本人账号，自动发卡密自助激活",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://www.aixiamo.com/",
        "currency": "CNY",
        "name": "Gemini Pro 一年会员成品账号",
        "pid": "gemini-pro",
        "price": 168,
        "spec": "成品账号，自动发货",
        "stock": true,
        "pverified": "2026-11-13"
      },
      {
        "buy_url": "https://www.aixiamo.com/",
        "currency": "CNY",
        "name": "Claude Pro 一个月自助充值卡密",
        "pid": "claude",
        "price": 168,
        "spec": "自助充值卡密",
        "stock": false,
        "pverified": "2026-11-13"
      }
    ],
    "risks": [
      "价格为 2026-10-30 快照口径，Claude Pro 当时已售罄；运营不足1年（FAQ 始于 2026-06），第三方口碑未核实",
      "账号代充类服务存在平台风控风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/微信/USDT 支付",
      "7×24 中文客服与售后群",
      "充值不成功全额退款、Plus 30 天保障",
      "订单与卡密状态可查、可开发票"
    ],
    "status": "ok",
    "url": "https://www.aixiamo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "海外社媒与 AI 工具账号一站购：Telegram/X/TikTok/Facebook/Instagram/YouTube/Gmail/Apple ID 及 ChatGPT/Claude/Gemini 账号",
    "down_days": 0,
    "name": "TGX Account",
    "products": [],
    "risks": [
      "首页商品价格为 JS 动态加载，本轮未采到具体商品价",
      "买卖账号违反各平台条款，有封号风险",
      "自称自 2022 年运营，未经第三方核实"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "自称运营 2 年以上",
      "微信/USDT 支付",
      "Telegram 客服，质量问题可处理或更换",
      "自动发货、5 分钟到账"
    ],
    "status": "ok",
    "url": "https://tgxaccount.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 账号批发店，主营 Claude/ChatGPT/Gemini 等成品号与代充，号称日销 30 万",
    "down_days": 0,
    "name": "zhanghao66",
    "products": [
      {
        "buy_url": "https://zhanghao66.com/",
        "currency": "CNY",
        "name": "Gemini 5x 成品账号",
        "pid": "gemini-pro",
        "price": 185,
        "spec": "成品账号，批发价",
        "stock": true,
        "pverified": "2026-11-17"
      }
    ],
    "risks": [
      "售后严格：卡密下单 7 天后无法退卡",
      "仅微信联系站长，无主流支付信息",
      "日销 30 万等宣传数字未经核实",
      "明确暂不支持中国大陆地区用户购买"
    ],
    "score": 20,
    "signals": [
      "HTTPS",
      "微信客服在线（10:00-23:00）",
      "第三方调查文章（Vectoral/techbytes）点名的大型批发市场之一"
    ],
    "status": "ok",
    "url": "https://zhanghao66.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "托管式卡密商城 SaaS，商户几分钟开店、Stripe 收款、付款即自动发码",
    "down_days": 0,
    "name": "Kamify",
    "products": [],
    "risks": [
      "面向卖家的开店工具，非直接售卡商城，无买家可购商品",
      "运营时长未公开，第三方口碑未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "Stripe 结算",
      "客服邮箱 support@kamify.store，工作日 24h 回复",
      "退款/对账自动归档",
      "自称 2400+ 买家"
    ],
    "status": "ok",
    "url": "https://www.kamify.store/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品开店 SaaS：License key、游戏 key、礼品卡等即时发货，支持自有支付网关或 ShopFast Pay",
    "down_days": 0,
    "name": "ShopFast",
    "products": [],
    "risks": [
      "面向卖家的开店工具，非直接售卡商城，无买家可购商品",
      "运营时长未公开，第三方口碑未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "Stripe/PayPal/加密货币等多支付网关",
      "状态页与 Discord 社区客服",
      "ShopFast Pay 处理税务与 chargeback",
      "免费开店、15 天 Pro 试用"
    ],
    "status": "ok",
    "url": "https://shopfa.st/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "PVA 账号商城，主营 Facebook/Instagram/X/LinkedIn/Reddit/TikTok 老号及 Claude Pro、ChatGPT Plus 成品号",
    "down_days": 0,
    "name": "PVA ProSeller",
    "products": [],
    "risks": [
      "Claude Pro 商品页未显示价格，未采到可比价商品",
      "首页多数商品显示无货，疑似 SEO 内容站",
      "买卖账号违反平台条款，有封号风险",
      "运营主体与运营时长未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "客服团队与功能访问保障（出问题协助或更换）",
      "即时发货、部分商品有库存"
    ],
    "status": "ok",
    "url": "https://pvaproseller.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外华人充值平台：国服游戏点券、Apple 礼品卡、直播短视频与视频会员直充，支持 PayPal 与国际信用卡，付款后系统自动发卡密",
    "down_days": 0,
    "name": "小头盔",
    "products": [
      {
        "buy_url": "https://www.xiaotoukui.com/buy/73",
        "currency": "CNY",
        "name": "Apple Gift Card 美区 $10",
        "pid": "apple-gift",
        "price": 81.4,
        "pverified": "2027-01-02",
        "spec": "美区 Apple ID 礼品卡 $10，自动秒发卡密",
        "stock": false
      }
    ],
    "risks": [
      "运营时长未核实（站内资讯最早 2026-11-11），第三方口碑未核实",
      "兑换码一经兑换不退不换"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "PayPal 与国际信用卡支付",
      "人工充值客服与工单客服",
      "无效卡密经核验免费补发"
    ],
    "status": "ok",
    "url": "https://www.xiaotoukui.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外华人充值平台：抖音钻石、快手、原神国服、王者荣耀、Q币等直充，PayPal/Visa/MasterCard 付款，最快 3 分钟到账",
    "down_days": 0,
    "name": "游龙网",
    "products": [],
    "risks": [
      "自称 2004 年至今运营，第三方口碑未核实",
      "填错账号的充值无法撤回"
    ],
    "score": 60,
    "signals": [
      "HTTPS",
      "自称运营超 3 年（2004 年至今）",
      "PayPal/Visa/MasterCard/Amex/JCB",
      "7×24 小时在线客服",
      "发货超时赔付"
    ],
    "status": "ok",
    "url": "https://www.youlon.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏代练与代充服务商（WoW、ESO、Destiny 2、Diablo 4、王者荣耀代充等），2017 年起运营，Stripe/PayPal 支付，Trustpilot 五星口碑",
    "down_days": 0,
    "name": "ArmadaBoost",
    "products": [],
    "risks": [
      "主营代练服务，需提供账号信息，存在游戏官方处罚风险",
      "HoK 代充商品页为 JS 配置器，本轮未采到具体代币价格"
    ],
    "score": 75,
    "signals": [
      "HTTPS",
      "运营超 3 年（自 2017 年）",
      "Stripe/PayPal 等主流支付",
      "24/7 在线客服",
      "Trustpilot 五星口碑",
      "退款政策（不满意可全额退款）"
    ],
    "status": "ok",
    "url": "https://armadaboost.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "马来西亚游戏充值与礼品卡平台：Steam Wallet、Razer Gold、Garena Shell、PSN、Apple Gift Card 等，支持 Touch 'n Go、GrabPay 等本地支付",
    "down_days": 0,
    "name": "Blazing Games",
    "products": [
      {
        "buy_url": "https://blazing.games/en/cards/Steam-Wallet-Code-MY",
        "currency": "MYR",
        "name": "Steam Wallet Code (MYR)",
        "pid": "steam-key",
        "price": 9.87,
        "pverified": "2027-01-01",
        "spec": "Steam 钱包码（马币），即时发货",
        "stock": true
      }
    ],
    "risks": [
      "第三方口碑未核实（商品页仅 1 条站内评价）",
      "退款售后政策本轮未核实"
    ],
    "score": 0,
    "signals": [
      "HTTPS",
      "运营超 1 年（商品页发布于 2024-04）",
      "Touch 'n Go/GrabPay/FPX 等主流本地支付",
      "客服每日 8:30–2:00"
    ],
    "status": "ok",
    "url": "https://blazing.games/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "订阅拼车平台：Netflix、Spotify、ChatGPT、Claude、Canva、Adobe 等共享订阅，alucare 2026 年 10 月实测评分 4.5/5",
    "down_days": 0,
    "name": "Coosub",
    "products": [],
    "risks": [
      "首页商品名多为图片加载，本轮未采到可对应商品名的具体价格",
      "运营时长与退款政策未核实"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "第三方测评 alucare 评分 4.5/5",
      "在线客服与售后支持"
    ],
    "status": "ok",
    "url": "https://coosub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "流媒体与数字订阅账号店：Netflix 4K、Spotify、YouTube Premium、Disney+ 等官方账号与私人屏，支持全球交付",
    "down_days": 0,
    "name": "SubsVault",
    "products": [
      {
        "buy_url": "https://www.subsvault.com/",
        "currency": "PKR",
        "name": "Netflix 4K (Private Screen)",
        "pid": "netflix",
        "price": 447,
        "pverified": "2027-01-02",
        "spec": "1 个月，私人屏，月付价（页面另标 $26.00，总价口径未明）",
        "stock": true
      },
      {
        "buy_url": "https://www.subsvault.com/",
        "currency": "PKR",
        "name": "Spotify Premium (Individual)",
        "pid": "spotify",
        "price": 297,
        "pverified": "2027-01-02",
        "spec": "1 个月，个人版，月付价（页面另标 $13.00，总价口径未明）",
        "stock": true
      }
    ],
    "risks": [
      "支付为银行转账/Easypaisa/JazzCash（巴基斯坦本地渠道），无国际主流支付",
      "运营时长与第三方口碑未核实",
      "页面月付价与另标总价口径不一致，需下单前核对"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "24/7 客服",
      "不满意可更换或无条件退款"
    ],
    "status": "ok",
    "url": "https://www.subsvault.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "流媒体与 IPTV 订阅转售站：Netflix、Disney+、HBO Max、Spotify 等账号，WooCommerce 结账，Telegram 客服，全期质保",
    "down_days": 0,
    "name": "LiveTVService",
    "products": [],
    "risks": [
      "商品价均为区间价（如 Netflix $35–55），无单一成交价，未采录",
      "页面客服对话示例明确标注为设计示例、非真实对话",
      "共享账号违反流媒体平台条款，有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "WooCommerce 安全结账",
      "Telegram 客服",
      "全期质保承诺"
    ],
    "status": "ok",
    "url": "https://livetvservice.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏充值与礼品卡平台：原神、星铁、鸣潮等数百款游戏自助直充（仅需 UID，无需密码），支持 Visa、Apple Pay、Google Pay、Binance、GrabPay 等支付，App Store 评分约 4.6",
    "down_days": 0,
    "name": "Kardz",
    "products": [],
    "risks": [
      "第三方口碑为站内自述文章，未独立核实",
      "运营时长未核实",
      "首页商品目录为 JS 加载，本轮未采到具体商品价格"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "App Store 与 Google Play 均上架（自述评分 4.6）",
      "Visa/Apple Pay/Google Pay/Binance/GrabPay/TrueMoney/KakaoPay 等主流支付",
      "24/7 真人客服",
      "100% 全额退款保证"
    ],
    "status": "ok",
    "url": "https://kardz.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "巴基斯坦团购工具站：ChatGPT、Claude、Semrush、Canva 等 132+ 工具单买或拼车，支持 JazzCash、EasyPaisa、SadaPay 等本地支付",
    "down_days": 0,
    "name": "GetCheapTools",
    "products": [
      {
        "buy_url": "https://www.getcheaptools.com/",
        "currency": "PKR",
        "name": "ChatGPT Plus（共享）",
        "pid": "gpt-plus",
        "price": 700,
        "pverified": "2026-11-29",
        "spec": "Plus 共享账号 1 个月（博客口径有效期 25 天）",
        "stock": true
      },
      {
        "buy_url": "https://www.getcheaptools.com/",
        "currency": "PKR",
        "name": "Claude Pro（私人账号）",
        "pid": "claude",
        "price": 5300,
        "pverified": "2026-11-29",
        "spec": "Claude Pro 私人账号 1 个月（博客口径有效期 25 天）",
        "stock": true
      }
    ],
    "risks": [
      "仅巴基斯坦本地支付，无国际卡/PayPal",
      "退款政策未核实",
      "运营时长与第三方口碑未核实",
      "共享账号违反平台条款，有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "JazzCash/EasyPaisa/SadaPay/NayaPay/Raast/银行转账等本地支付",
      "电话+邮件+WhatsApp 客服",
      "132+ 工具在售"
    ],
    "status": "ok",
    "url": "https://www.getcheaptools.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外华人充值平台：抖音、快手、小红书、王者荣耀、原神、星铁、三角洲等游戏与直播直充，香港公司运营，多币种支付",
    "down_days": 0,
    "name": "94LIVES",
    "products": [],
    "risks": [
      "第三方口碑与退款政策未核实",
      "首页商品价格为图片形式，未采到具体价格"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "运营超 3 年（©2018-2026，香港 BRIGHT HUYU (HK) LIMITED）",
      "多币种支付",
      "在线客服",
      "Facebook/X/Instagram 官方账号"
    ],
    "status": "ok",
    "url": "https://www.94lives.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外华人游戏点卡老站：微信游戏代购、抖音钻石、京东礼品卡、淘宝代购等，PayPal 与国际信用卡付款，自称 2011 年起运营",
    "down_days": 0,
    "name": "唐朝卡",
    "products": [],
    "risks": [
      "第三方口碑与退款政策未核实",
      "无现成 pid 对应微信游戏代购等商品，未采录价格"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "自称运营超 3 年（2011 年起）",
      "PayPal/国际信用卡多币种付款",
      "帮助中心与订单查询"
    ],
    "status": "ok",
    "url": "https://www.tangchaoka.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "老牌游戏币与道具商城：暗黑 4、流放之路 2、OSRS、星铁等游戏币/装备/代练，自 2004 年运营，20 万+客户、200 万+订单，Trustpilot 1 万+评价",
    "down_days": 0,
    "name": "RPGStash",
    "products": [],
    "risks": [
      "退款政策本轮未核实",
      "游戏币交易违反部分游戏条款，有封号风险",
      "星铁商品页仅见 1.10 美元起价，未对应到具体面额，未采录价格"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营超 3 年（自 2004 年）",
      "PayPal/信用卡/paysafecard/比特币等主流支付",
      "24/7 LiveChat 客服",
      "Trustpilot 1 万+独立评价",
      "欧洲注册公司"
    ],
    "status": "ok",
    "url": "https://www.rpgstash.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国际服游戏直充站：原神、星铁、明日方舟、FGO、NIKKE 等 20+ 国际服游戏 UID 直充，无需账号密码，秒级到账，支持多币种与微信/支付宝",
    "down_days": 0,
    "name": "氪不停",
    "products": [],
    "risks": [
      "运营时长与第三方口碑未核实",
      "首页价格均为“起”价，无单一成交价，未采录"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "Visa/MasterCard/JCB/PayPal/银联/微信支付/支付宝",
      "24/7 人工客服",
      "充值失败全额退款",
      "仅需 UID、区服与角色名，无需账号密码"
    ],
    "status": "ok",
    "url": "https://www.kebuting.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "菲律宾订阅转售店：Netflix、ChatGPT Plus、CapCut、Canva、Gemini、Spotify 等，GCash/Maya 扫码付款，全程质保",
    "down_days": 0,
    "name": "PH Account Premium",
    "products": [
      {
        "buy_url": "https://phaccountpremium.com/",
        "currency": "PHP",
        "name": "Netflix Shared 1 个月",
        "pid": "netflix",
        "price": 69,
        "pverified": "2027-01-02",
        "spec": "Netflix 共享账号 1 个月，1 台设备",
        "stock": true
      },
      {
        "buy_url": "https://phaccountpremium.com/",
        "currency": "PHP",
        "name": "ChatGPT Plus Shared 1 个月",
        "pid": "gpt-plus",
        "price": 199,
        "pverified": "2027-01-02",
        "spec": "ChatGPT Plus 共享账号 1 个月",
        "stock": true
      },
      {
        "buy_url": "https://phaccountpremium.com/",
        "currency": "PHP",
        "name": "Spotify Premium 6 个月",
        "pid": "spotify",
        "price": 699,
        "pverified": "2027-01-02",
        "spec": "Spotify Premium 个人账号升级 6 个月",
        "stock": true
      }
    ],
    "risks": [
      "运营时长与第三方口碑未核实（自称 Facebook 真实评价）",
      "共享账号违反平台条款，有封号风险",
      "仅菲律宾本地支付（GCash/Maya/银行 App）"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "GCash/Maya/银行 App（菲律宾主流支付）",
      "Facebook 客服与安装指导",
      "全程质保（故障换号/修复）"
    ],
    "status": "ok",
    "url": "https://phaccountpremium.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "区域低价订阅店：Spotify、Netflix、YouTube Premium、HBO Max 等按土耳其/阿根廷等区域价购买后激活到用户自有账号，自 2022 年运营，15,017+ 订单",
    "down_days": 0,
    "name": "King Store",
    "products": [
      {
        "buy_url": "https://mykingstore.com/shop/",
        "currency": "USD",
        "name": "Spotify Premium Individual 12 个月",
        "pid": "spotify",
        "price": 30,
        "pverified": "2027-01-02",
        "spec": "个人账号升级 12 个月，非共享",
        "stock": true
      },
      {
        "buy_url": "https://mykingstore.com/shop/",
        "currency": "USD",
        "name": "Netflix 4K UHD 12 个月",
        "pid": "netflix",
        "price": 50,
        "pverified": "2027-01-02",
        "spec": "Netflix 4K 一个 profile 一年，卖家设置 profile 名与 PIN",
        "stock": true
      }
    ],
    "risks": [
      "仅接受加密货币/礼品卡付款（FAQ 口径；目录页另写 Crypto and cards，口径不一致）",
      "所有销售一经付款不退（仅无法完成订单才全额退）",
      "部分升级需提供账号密码",
      "区域低价套利有被平台清理风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "运营超 3 年（自 2022 年，15,017+ 订单）",
      "工单客服",
      "自称 2,085+ 五星公开评价",
      "个人升级全期质保"
    ],
    "status": "ok",
    "url": "https://mykingstore.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "巴基斯坦自动化数字订阅商店：ChatGPT Plus/Pro、Gemini、Claude 等 AI 订阅，支持 PKR 本地支付（Easypaisa/Binance Pay/USDT），自动验证即时交付，全计划质保。",
    "down_days": 0,
    "name": "Sasify Solutions",
    "products": [
      {
        "buy_url": "https://www.sasifysolutions.com/products/chatgpt-plus-shared-account",
        "currency": "PKR",
        "name": "ChatGPT Plus（共享）",
        "pid": "gpt-plus",
        "price": 1199,
        "pverified": "2027-01-02",
        "spec": "共享账号 1 个月（4 人共享，25 天换号质保）",
        "stock": true
      }
    ],
    "risks": [
      "共享账号违反平台条款有封号风险",
      "巴基斯坦本地店，运营年限未核实",
      "商品价格为 PKR，比价需换算"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "支持 Easypaisa/SadaPay/Binance Pay/USDT/Payoneer 等支付",
      "24/7 WhatsApp 客服",
      "Google 地图 177 条评价",
      "全计划质保，未使用部分可退款"
    ],
    "status": "ok",
    "url": "https://www.sasifysolutions.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro/Go 代充：支付宝、银行卡或 USDT 付款，会员开在用户自己的账号上（Session 方式，不要密码），开不了全额退，30 天内掉会员免费补开。",
    "down_days": 0,
    "name": "Pay2GPT",
    "products": [
      {
        "buy_url": "https://pay2gpt.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 24.93,
        "pverified": "2027-01-02",
        "spec": "代充到自己账号（Session 方式，不要密码）",
        "stock": true
      },
      {
        "buy_url": "https://pay2gpt.com/",
        "currency": "USD",
        "name": "ChatGPT Go 1个月",
        "pid": "gpt-go",
        "price": 8.9,
        "pverified": "2027-01-02",
        "spec": "代充到自己账号",
        "stock": true
      },
      {
        "buy_url": "https://pay2gpt.com/",
        "currency": "USD",
        "name": "ChatGPT Pro 100 1个月",
        "pid": "gpt-pro100",
        "price": 128.94,
        "pverified": "2027-01-02",
        "spec": "代充到自己账号",
        "stock": true
      }
    ],
    "risks": [
      "代充违反平台条款有封号风险",
      "口碑为站内自有评价（370 条），未独立核实",
      "运营时长未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/银行卡/USDT 支付",
      "Telegram 下单 + 邮件客服",
      "开不了全额退款，30 天内掉会员免费补开或按剩余天数退款",
      "企业主体 ByteCozy LLC（美国公司），可签合同开发票"
    ],
    "status": "ok",
    "url": "https://pay2gpt.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "俄罗斯 Steam 钱包与手游代充站：Steam、原神、星铁、PUBG Mobile 等充值，支持 SBP、银行卡与加密货币支付，Google Play 上架 App。",
    "down_days": 0,
    "name": "GGPay",
    "products": [],
    "risks": [
      "俄语区服务，支付方式面向俄罗斯用户",
      "口碑为自有 VK 评价，非独立平台",
      "未披露运营主体"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营 2 年（站内自述）",
      "支持 SBP/银行卡/加密货币支付",
      "Telegram/VK 客服渠道",
      "Google Play 上架 App"
    ],
    "status": "ok",
    "url": "https://ggpay.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "俄罗斯 Telegram Stars/Premium 与 Steam 钱包充值服务：Stars 1.29₽/颗起，Steam 充值手续费约 3%，通过 Telegram 机器人 @starseibot 下单，24/7 客服。",
    "down_days": 0,
    "name": "STARSEi",
    "products": [],
    "risks": [
      "俄语区服务，主要面向俄罗斯用户",
      "交易通过 Telegram 机器人完成",
      "口碑为站内自述评分 4.9/5（1247 条），未独立核实"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "2024 年起运营",
      "支持 SBP/银行卡/SberPay/TON 支付",
      "24/7 客服",
      "未到账保证退款或补发"
    ],
    "status": "ok",
    "url": "https://starsei.ru/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "荷兰老牌数字礼品卡商城，2012年起运营，Trustpilot近8万条评价",
    "down_days": 0,
    "name": "dundle",
    "products": [],
    "risks": [
      "Trustpilot评分3.8分，仅中等水平",
      "退款售后政策本轮未核实，未计分"
    ],
    "score": 55,
    "signals": [
      "HTTPS",
      "首页可打开",
      "自述2012年起运营（>3年）",
      "Trustpilot TrustScore 3.8，79,612条评价",
      "支持PayPal、Apple Pay等15+种支付方式"
    ],
    "status": "ok",
    "url": "https://dundle.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "全球游戏充值与礼品卡商城，支持USDT/PayPal，UID直充数分钟到账",
    "down_days": 0,
    "name": "TopupCheap",
    "products": [
      {
        "buy_url": "https://topupcheap.com/product/steam-gift-card",
        "currency": "USD",
        "name": "Steam 礼物卡",
        "pid": "steam-key",
        "price": 0.41,
        "pverified": "2027-01-02",
        "spec": "Steam Gift Card 自动发货，起价",
        "stock": true
      }
    ],
    "risks": [
      "39,607+订单量为站方自述，未第三方核实",
      "运营年限未核实，未计分",
      "主打加密货币支付，国内用户支付不便"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "首页可打开",
      "支持USDT、PayPal、越南银行转账",
      "首页明示无法交付可退款"
    ],
    "status": "ok",
    "url": "https://topupcheap.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "巴基斯坦AI订阅代充店，WhatsApp下单30分钟交付，卖ChatGPT Plus与Claude Pro",
    "down_days": 0,
    "name": "Unique Digital Hub",
    "products": [
      {
        "buy_url": "https://uniquedigitalhub.com/",
        "currency": "PKR",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 3499,
        "pverified": "2027-01-01",
        "spec": "私人账号，WhatsApp交付",
        "stock": true
      },
      {
        "buy_url": "https://uniquedigitalhub.com/",
        "currency": "PKR",
        "name": "Claude Pro 1个月",
        "pid": "claude",
        "price": 5500,
        "pverified": "2027-01-01",
        "spec": "私人账号，WhatsApp交付",
        "stock": true
      },
      {
        "buy_url": "https://uniquedigitalhub.com/",
        "currency": "PKR",
        "name": "Google AI Pro 18个月",
        "pid": "gemini",
        "price": 999,
        "pverified": "2026-11-29",
        "spec": "18个月套餐",
        "stock": true
      }
    ],
    "risks": [
      "仅WhatsApp下单，无在线商城结账",
      "“6年经营、1200+客户”为站方自述，未第三方核实，未计口碑分",
      "面向巴基斯坦本地用户，国内用户支付与沟通不便",
      "买卖账号违反平台条款，有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "首页可打开",
      "WhatsApp客服，30分钟交付",
      "月度订阅25天换货质保"
    ],
    "status": "ok",
    "url": "https://uniquedigitalhub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "法国老牌订阅合租平台（2019年成立），连接订阅持有者与合租用户，覆盖流媒体、音乐、游戏与AI订阅。",
    "down_days": 0,
    "name": "Spliiit",
    "products": [],
    "risks": [
      "2026年5月法国法院判决要求停止分享Netflix/Disney+/Apple订阅",
      "共享账号违反原平台服务条款，有被封停风险"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2019年成立）",
      "支持主流信用卡/借记卡",
      "客服与争议支持",
      "法国老牌合租平台、1000+在售订阅"
    ],
    "status": "ok",
    "url": "https://spliiit.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "越南AI账号与数字工具商城，主营ChatGPT Plus、Claude、Gemini、Canva与YouTube Premium账号，VietQR支付、邮件交付。",
    "down_days": 0,
    "name": "DarkMagic",
    "products": [
      {
        "buy_url": "https://dark-magic.lionet.vn/en/chatgpt",
        "currency": "VND",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 530000,
        "pverified": "2027-01-02",
        "spec": "1个月（BHF 全程质保）",
        "stock": true
      }
    ],
    "risks": [
      "仅支持越南本地银行转账VietQR支付",
      "运营年限不明",
      "无第三方口碑"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "商品页明确标注质保期",
      "订单可凭邮箱查询与工单售后"
    ],
    "status": "ok",
    "url": "https://dark-magic.lionet.vn/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "中文AI账号服务商，主营ChatGPT Plus代充、Claude、Gemini、MidJourney与Cursor等账号，支付宝/微信/USDT支付，人工交付。",
    "down_days": 0,
    "name": "买号管家",
    "products": [
      {
        "buy_url": "https://maihaoguanjia.com/buy/52",
        "currency": "CNY",
        "name": "ChatGPT Plus自动化充值服务",
        "pid": "gpt-plus",
        "price": 160,
        "pverified": "2027-01-02",
        "spec": "代充1个月（价格见分类页列表，商品页未单独显示）",
        "stock": true
      },
      {
        "buy_url": "https://maihaoguanjia.com/buy/39",
        "currency": "CNY",
        "name": "MidJourney 30美元套餐代充",
        "pid": "midjourney",
        "price": 210,
        "pverified": "2026-11-18",
        "spec": "代充1个月（价格见分类页列表，商品页未单独显示）",
        "stock": true
      }
    ],
    "risks": [
      "全部商品人工处理、无自动发货",
      "运营年限不明",
      "无第三方口碑",
      "代充服务违反OpenAI条款、有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信/USDT（TRC20）",
      "Telegram/邮件客服",
      "商品页标注质保、封号包换"
    ],
    "status": "ok",
    "url": "https://maihaoguanjia.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "拉美P2P数字账号市集，主营流媒体、音乐、AI账号与游戏充值，Binance Pay（USDT）支付，卖家评分与销量公开。",
    "down_days": 0,
    "name": "Gudfy",
    "products": [
      {
        "buy_url": "https://gudfy.com/cuentas/chatgpt-plus",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 1.15,
        "pverified": "2027-01-02",
        "spec": "共享账号1个月（站内最低价，自动交付）",
        "stock": true
      }
    ],
    "risks": [
      "平台不托管资金、不保证退款",
      "共享账号违反原平台条款",
      "主要面向拉美市场"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "支持Binance Pay/USDT及拉美本地转账",
      "争议处理流程",
      "站内4.8分/4799条评价，头部卖家90天数百单"
    ],
    "status": "ok",
    "url": "https://gudfy.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "全球手游与游戏代充平台，支持原神、崩铁、绝区零等UID直充，宣称18秒到账、多币种支付。",
    "down_days": 0,
    "name": "Buffhub",
    "products": [],
    "risks": [
      "运营年限不明",
      "无独立第三方口碑"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持多币种主流支付",
      "24/7客服",
      "全额退款保证"
    ],
    "status": "ok",
    "url": "https://buffhub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏激活码商城，主营PC、PlayStation、Xbox与Switch游戏key，银行卡支付、邮件秒发，24/7客服。",
    "down_days": 0,
    "name": "JoltKeys",
    "products": [],
    "risks": [
      "新站、运营年限不明",
      "无第三方口碑",
      "退款政策未在首页明示"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持信用卡/借记卡支付",
      "24/7客服"
    ],
    "status": "ok",
    "url": "https://joltkeys.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "折扣游戏key商城，主营Steam/Origin/Uplay游戏key与PSN礼品卡，站内折扣最高约87%（首页仅见折扣百分比、无具体价格）。",
    "down_days": 0,
    "name": "SuperCDK",
    "products": [],
    "risks": [
      "支付方式与退款政策未在首页核实",
      "灰色市场密钥来源"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "运营超3年（2021年论坛帖已提及）",
      "商品覆盖Steam/Origin/PSN礼品卡"
    ],
    "status": "ok",
    "url": "https://supercdk.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 与流媒体订阅账号商城，ChatGPT Plus/Claude Pro/Gemini 等，加密货币与银行卡支付，自称 3 分钟邮件自动发货，7–30 天质保。",
    "down_days": 0,
    "name": "SubsRoute",
    "products": [
      {
        "buy_url": "https://subsroute.com/product-category/ai-subscriptions/",
        "currency": "USD",
        "name": "ChatGPT Plus 1 M (Vietnamese Trial) (No Warranty)",
        "pid": "gpt-plus",
        "price": 14.74,
        "pverified": "2026-12-03",
        "spec": "1个月/越南试用/无质保",
        "stock": true
      },
      {
        "buy_url": "https://subsroute.com/",
        "currency": "USD",
        "name": "Gemini Plus 6 Months [No Card]",
        "pid": "gemini-pro",
        "price": 7.99,
        "pverified": "2026-12-08",
        "spec": "6个月/无需卡/当日特价",
        "stock": true
      }
    ],
    "risks": [
      "新站（2026-10 上线）",
      "运营主体未独立核验",
      "第三方口碑未独立核验",
      "越南试用号等低价款无质保",
      "仅加密货币/银行卡支付"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持加密货币/银行卡",
      "7–30 天质保",
      "Telegram 客服",
      "自称 400+ 商品即时交付"
    ],
    "status": "ok",
    "url": "https://subsroute.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "折扣游戏 key 集市，主营 Steam/Xbox/PlayStation key 与礼品卡，自称认证卖家、即时发货。",
    "down_days": 0,
    "name": "KeysKraft",
    "products": [],
    "risks": [
      "新站，运营时长不明",
      "第三方口碑未独立核验",
      "灰市属性：key 来源为第三方卖家",
      "商品详情页实测加载不稳定（首页标价与详情页不一致）"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "支持信用卡/PayPal",
      "认证卖家模式",
      "自称即时发货"
    ],
    "status": "ok",
    "url": "https://www.keyskraft.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "自称发行商授权经销商供货的 Steam key 商店，支持 Apple Pay/Google Pay/银行卡与加密货币，160+ 特价商品。",
    "down_days": 0,
    "name": "GAMES.GG",
    "products": [
      {
        "buy_url": "https://games.gg/store/?sale=1",
        "currency": "USD",
        "name": "FTL: Faster Than Light",
        "pid": "steam-key",
        "price": 3.02,
        "pverified": "2026-12-05",
        "spec": "Steam Key/特价-70%",
        "stock": true
      }
    ],
    "risks": [
      "新站",
      "授权自称未独立核验",
      "Cloudflare 人机验证拦截",
      "标价为日元",
      "第三方口碑未独立核验"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "自称发行商授权经销商供货",
      "支持 Apple Pay/Google Pay/银行卡/加密货币"
    ],
    "status": "ok",
    "url": "https://games.gg/store/?sale=1",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号交易市场，主营 Steam/Fortnite/Valorant 等游戏账号，自称即时交付与终身质保。",
    "down_days": 0,
    "name": "Fulla（FullAccounts Market）",
    "products": [],
    "risks": [
      "新站",
      "站内测评文章均为本站自营且自评第一",
      "无独立第三方口碑",
      "账号找回风险",
      "运营主体不明"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "自称即时交付",
      "24/7 客服",
      "自称账号质保"
    ],
    "status": "ok",
    "url": "https://fulla.market/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "海外 AI 订阅自助代充小站（站名 GPTibo），ChatGPT Plus/Pro 原账号直充，V2EX 新站补贴 110 元/月起。",
    "down_days": 0,
    "name": "duang.org（GPTibo）",
    "products": [
      {
        "buy_url": "https://duang.org/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 125,
        "pverified": "2026-12-13",
        "spec": "原账号直充/月",
        "stock": true
      },
      {
        "buy_url": "https://duang.org/",
        "currency": "CNY",
        "name": "ChatGPT Pro 5×",
        "pid": "gpt-pro5x",
        "price": 680,
        "pverified": "2026-12-13",
        "spec": "原账号直充/月",
        "stock": true
      },
      {
        "buy_url": "https://duang.org/",
        "currency": "CNY",
        "name": "ChatGPT Pro 10×",
        "pid": "gpt-pro",
        "price": 1360,
        "pverified": "2026-12-13",
        "spec": "原账号直充/月",
        "stock": true
      }
    ],
    "risks": [
      "新站（2026-11-18 V2EX 首发）",
      "运营主体不明",
      "无 ICP 备案公示",
      "支付方式未在首页确认",
      "代充需账号配合"
    ],
    "score": 35,
    "signals": [
      "HTTPS 有效",
      "原账号直充、无需账号密码",
      "自称掉单全赔",
      "V2EX 社区首发"
    ],
    "status": "ok",
    "url": "https://duang.org/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 代充会员卡商城（雪喵社），ChatGPT/Claude 等 AI 会员与成品号，自称英国公司、即时交付、工单客服。",
    "down_days": 0,
    "name": "Icenya（雪喵社）",
    "products": [],
    "risks": [
      "新站",
      "运营主体未独立核验",
      "V2EX 推广帖来源",
      "首页未见具体标价",
      "代充需 Session",
      "无 ICP 备案公示"
    ],
    "score": 35,
    "signals": [
      "HTTPS 有效",
      "自称英国注册公司",
      "即时交付",
      "订单可查",
      "工单客服"
    ],
    "status": "ok",
    "url": "https://icenya.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro 代充站，原账号直充、无需账号密码，支付宝/微信支付，失败全额退款。",
    "down_days": 0,
    "name": "MaxSubs",
    "products": [
      {
        "buy_url": "https://maxsubs.com/price/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 139,
        "pverified": "2027-01-02",
        "spec": "原账号升级/月",
        "stock": true
      },
      {
        "buy_url": "https://maxsubs.com/price/",
        "currency": "CNY",
        "name": "ChatGPT Pro 100（原 5x）",
        "pid": "gpt-pro5x",
        "price": 799,
        "pverified": "2027-01-02",
        "spec": "原账号升级/月",
        "stock": true
      },
      {
        "buy_url": "https://maxsubs.com/price/",
        "currency": "CNY",
        "name": "ChatGPT Pro 200（原 20x）",
        "pid": "gpt-pro",
        "price": 1379,
        "pverified": "2027-01-02",
        "spec": "原账号升级/月",
        "stock": true
      }
    ],
    "risks": [
      "新站",
      "运营主体不明",
      "无 ICP 备案公示",
      "代充需提交 Session"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信",
      "原账号直充无需账密",
      "失败全额退款承诺"
    ],
    "status": "ok",
    "url": "https://maxsubs.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "鲸软旗下数字卡密自动交易平台，面向商家提供开店、货源对接、铺货采购、分销代理与订单自动发货，ICP 备案鲁ICP备2023006472号-14。",
    "down_days": 0,
    "name": "16688",
    "products": [],
    "risks": [
      "面向商家、非直接零售",
      "首页无商品价格",
      "第三方口碑未独立核验"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "ICP 备案：鲁ICP备2023006472号-14",
      "自称鲸软旗下",
      "开店/货源/分销/API/自动发货齐全"
    ],
    "status": "ok",
    "url": "https://www.16688.com.cn/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "全球游戏与应用直充平台，自称与官方厂商合作、覆盖1万+商品、350+种支付方式，支持中文等多语言客服。",
    "down_days": 0,
    "name": "JollyMax",
    "products": [
      {
        "buy_url": "https://www.jollymax.com/au/Jujutsu-Kaisen-Phantom-Parade",
        "currency": "AUD",
        "name": "咒术回战幻影夜行 140 Paid Cube",
        "pid": "jollymax-jjk-140-cube",
        "price": 1.62,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "未在首页看到明确退款政策",
      "代充类商品存在违反游戏厂商条款的封号风险",
      "价格按地区货币浮动，需以结算页为准",
      "个别商品跳转至合作方站点（如Blood Strike跳DADAGold）"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营超3年（站内素材可追溯至2022年）",
      "主流支付：350+种全球及本地支付方式",
      "多语言客服（站方宣称10+语种专家支持）",
      "第三方口碑：多家2026年代充指南列为可信平台",
      "即时到账（UID直充）"
    ],
    "status": "ok",
    "url": "https://www.jollymax.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "面向东南亚与全球的手游/直播币直充平台，覆盖MLBB、PUBG UC、Poppo、Bigo、Chamet等，支持多地本地支付。",
    "down_days": 0,
    "name": "Cocodp",
    "products": [],
    "risks": [
      "评价为站内自有评分，无独立第三方评分可查",
      "未在首页看到明确退款政策",
      "主攻东南亚市场，对国内用户支付渠道有限",
      "代充类商品存在封号风险"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "运营超1年（多家2026年菲律宾代充指南列为前七平台之一）",
      "主流支付：多地本地支付方式",
      "多语言客服（站方宣称多语种专家服务）",
      "第三方口碑：2026年代充指南推荐；站内单品评价1.3万+条"
    ],
    "status": "ok",
    "url": "https://www.cocodp.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "社交媒体与游戏账号托管交易市场，资金由平台托管至买家确认收货，覆盖X/Instagram/TikTok/YouTube及Steam、LOL、Valorant账号。",
    "down_days": 0,
    "name": "PlayerSells",
    "products": [],
    "risks": [
      "规模极小：站方自称仅241+笔交易、托管总额2.68万美元，新站无长期口碑",
      "无独立第三方评价可查",
      "游戏账号交易违反Steam/Riot等平台条款，存在封号与卖家找回风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付：BTC、ETH、USDT、信用卡/借记卡、银行转账",
      "托管交易：资金锁定至买家确认收货，纠纷48小时内裁决",
      "卖家须验证账号所有权后才能上架"
    ],
    "status": "ok",
    "url": "https://playersells.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品自动发卡平台，卖家可开分站自定价、自动发货，买家付款后卡密即时到账，支持支付宝/微信官方直连。",
    "down_days": 27,
    "name": "真发卡",
    "products": [],
    "risks": [
      "2026年上线的新站，运营不足1年",
      "面向卖家开店的平台，非买家直接购物的商城",
      "口碑证据仅为自站博客体验文，无独立第三方评价",
      "未见ICP备案信息",
      "Cloudflare 522 源站超时（VPS 超时 + live browser 复核，2026-12-08）",
      "连续27天无法访问（HTTPError: HTTP Error 521: HTTP Error 521: <none>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS",
      "主流支付：支付宝、微信官方直连",
      "7×24客服（站方宣称）",
      "售后：买家可凭邮箱/手机号/会员中心自助查询订单卡密"
    ],
    "status": "down",
    "url": "https://www.zenfk.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "巴基斯坦AI工具代充店，ChatGPT/Gemini/Grok/Cursor等订阅可开在客户自有邮箱，WhatsApp下单、USDT或本地支付，5-30分钟开通。",
    "down_days": 0,
    "name": "MALIK DATA CENTRE",
    "products": [
      {
        "buy_url": "https://www.malikdatacentre.store/",
        "currency": "PKR",
        "name": "ChatGPT Go 6个月（共享）",
        "pid": "malik-chatgpt-go-6m",
        "price": 2200,
        "pverified": "2026-12-05",
        "spec": "",
        "stock": true
      },
      {
        "buy_url": "https://www.malikdatacentre.store/",
        "currency": "PKR",
        "name": "Gemini Pro（Google AI Pro）12个月（自有邮箱）",
        "pid": "malik-gemini-pro-12m",
        "price": 1800,
        "pverified": "2026-12-20",
        "spec": "",
        "stock": true
      },
      {
        "buy_url": "https://www.malikdatacentre.store/",
        "currency": "PKR",
        "name": "SuperGrok + X Premium+",
        "pid": "malik-supergrok-x-premium",
        "price": 3500,
        "pverified": "2026-12-05",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "仅WhatsApp下单，无站内直接结账",
      "有共享账号选项，存在隐私与封号风险",
      "主攻巴基斯坦市场，价格以PKR计价、需WhatsApp确认最终金额",
      "2026年中才有交付记录，运营不足1年"
    ],
    "score": 45,
    "signals": [
      "HTTPS",
      "主流支付：USDT（Binance）、EasyPaisa、JazzCash、银行转账",
      "WhatsApp客服，站方宣称全程质保、无法替换则全额退款",
      "退款售后：公开退款与替换承诺",
      "站内2380+条WhatsApp成交截图（自有证据）"
    ],
    "status": "ok",
    "url": "https://www.malikdatacentre.store/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "巴基斯坦AI与软件订阅小店，ChatGPT/Gemini/Claude API等按WhatsApp下单，价格极低，部分为试用号与第三方API中转。",
    "down_days": 0,
    "name": "JKDigital",
    "products": [
      {
        "buy_url": "https://www.jkdigital.store/",
        "currency": "PKR",
        "name": "ChatGPT Plus 1个月试用号",
        "pid": "jkdigital-chatgpt-plus-trial",
        "price": 200,
        "pverified": "2026-12-05",
        "spec": "",
        "stock": true
      },
      {
        "buy_url": "https://www.jkdigital.store/",
        "currency": "PKR",
        "name": "Gemini AI Plus 6个月（兑换链接）",
        "pid": "jkdigital-gemini-plus-6m",
        "price": 800,
        "pverified": "2026-12-05",
        "spec": "",
        "stock": false
      },
      {
        "buy_url": "https://www.jkdigital.store/",
        "currency": "PKR",
        "name": "Claude API 10M Token（1天）",
        "pid": "jkdigital-claude-api-10m",
        "price": 300,
        "pverified": "2026-12-05",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "部分商品明确不退款（如ChatGPT Plus试用号）",
      "试用号/共享号封号风险高，须换绑邮箱与2FA",
      "API类商品多为第三方中转（Gluapi、teamsoclo），非官方直连",
      "无站内结账、无独立第三方口碑、无运营年限证据"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付：WhatsApp下单，支持JazzCash、EasyPaisa、银行转账（博客口径）",
      "24/7 WhatsApp客服",
      "站方自称服务1万+客户"
    ],
    "status": "ok",
    "url": "https://www.jkdigital.store/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "只收加密货币的手游代充店，覆盖16款游戏UID直充与4款官方码，标价比官方低5%，明确拒绝灰市货源与不合规游戏。",
    "down_days": 0,
    "name": "CryptoGameTopUp",
    "products": [
      {
        "buy_url": "https://cryptogametopup.com/",
        "currency": "USD",
        "name": "Mobile Legends 500 Diamonds",
        "pid": "cgt-mlbb-500-diamond",
        "price": 4.74,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      },
      {
        "buy_url": "https://cryptogametopup.com/",
        "currency": "USD",
        "name": "Free Fire 钻石（起价）",
        "pid": "cgt-freefire-diamond",
        "price": 4.75,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "仅加密货币支付，无主流法币渠道",
      "2026年新站，无长期口碑与独立第三方评价",
      "未见明确退款政策；限18岁以上，多国不可用"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付：BTC、USDT、USDC、ETH、SOL、LTC共6种加密货币",
      "仅走发行商授权渠道，拒绝灰市货源与不合规游戏（站方自述）",
      "自站发布2026-10-22比价调查方法与结果"
    ],
    "status": "ok",
    "url": "https://cryptogametopup.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "非洲知名游戏充值与礼品卡平台，支持 CODM、PUBG、Free Fire 等手游直充及 PlayStation、Xbox、Apple 礼品卡，24/7 客服。",
    "down_days": 0,
    "name": "Carry1st",
    "products": [],
    "risks": [
      "数字礼品卡类商品一经售出不退款",
      "主要面向非洲市场，部分商品限指定地区使用"
    ],
    "score": 65,
    "signals": [
      "HTTPS 加密访问 +10",
      "成立于 2018 年，运营超 3 年 +20",
      "支持 PayPal、银行卡及非洲本地钱包、加密货币等主流支付 +10",
      "首页明示 24/7 客服 +10",
      "Google Play / App Store 评分 4.45，第三方口碑 +15"
    ],
    "status": "ok",
    "url": "https://shop.carry1st.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "专卖 Gmail 账号的 PVA 账号店，新鲜号 1 美元起，老号分 2014–2023 年档，Telegram 下单、4 小时内发货。",
    "down_days": 16,
    "name": "OldPVAHub",
    "products": [
      {
        "buy_url": "https://www.oldpvahub.com/products/gmail-accounts/",
        "currency": "USD",
        "name": "新鲜 PVA Gmail 账号",
        "pid": "gmail",
        "price": 1,
        "pverified": "2026-12-17",
        "spec": "单个账号，1–7 天新号",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反 Google 平台条款，有封号风险",
      "仅 Telegram 下单，无站内下单与公开支付页",
      "与 PVAVRT 文案高度雷同，疑似同一运营方或模板站",
      "站内评价为自述，无独立第三方口碑",
      "连续16天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 加密访问 +10",
      "自述自 2018 年起运营超 3 年 +20",
      "Telegram 客服 +10",
      "7 天包换售后 +10"
    ],
    "status": "down",
    "url": "https://www.oldpvahub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "批量 PVA 账号商城，Gmail、Google Voice、X、Instagram、Facebook、LinkedIn 等 30 多种账号，Gmail 1 美元起，Telegram 下单。",
    "down_days": 16,
    "name": "PVAVRT",
    "products": [
      {
        "buy_url": "https://pvavrt.com/",
        "currency": "USD",
        "name": "PVA Gmail 账号",
        "pid": "gmail",
        "price": 1,
        "pverified": "2026-12-17",
        "spec": "单个账号，5 个起购",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反各平台条款，有封号风险",
      "自家榜单自评第一，存在利益冲突",
      "与 OldPVAHub 文案高度雷同，疑似同一运营方或模板站",
      "站内评价为自述，无独立第三方口碑",
      "连续16天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 加密访问 +10",
      "自述自 2018 年起运营超 3 年 +20",
      "支持加密货币、银行转账、信用卡账单等主流支付 +10",
      "Telegram 客服，平均 2 分钟回复 +10",
      "7 天包换售后 +10"
    ],
    "status": "down",
    "url": "https://pvavrt.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "个人虚拟商品支付链接平台，支持微信、支付宝个人收款，付款确认后自动交付卡密或网盘资料。",
    "down_days": 0,
    "name": "8码分享",
    "products": [],
    "risks": [
      "运营年限与 ICP 备案未核实",
      "个人收款模式，售后依赖卖家本人"
    ],
    "score": 20,
    "signals": [
      "HTTPS 加密访问 +10",
      "支持微信、支付宝主流支付 +10"
    ],
    "status": "ok",
    "url": "https://www.8ma.co/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 账号与订阅批发站，ChatGPT/Claude/Gemini/Grok 成品号与代充，405 款在售。",
    "down_days": 0,
    "name": "很多号批发",
    "products": [
      {
        "buy_url": "https://henduohaopifa.com/hub/ai-subscriptions",
        "currency": "CNY",
        "name": "ChatGPT账号",
        "pid": "gpt-account",
        "price": 6,
        "pverified": "2027-01-02",
        "spec": "成品号",
        "stock": true
      },
      {
        "buy_url": "https://henduohaopifa.com/hub/ai-subscriptions",
        "currency": "CNY",
        "name": "ChatGPT Plus账号（共享）",
        "pid": "gpt-plus",
        "price": 70,
        "pverified": "2027-01-02",
        "spec": "共享/1个月",
        "stock": true
      },
      {
        "buy_url": "https://henduohaopifa.com/hub/ai-subscriptions",
        "currency": "CNY",
        "name": "Claude Pro订阅续费",
        "pid": "claude",
        "price": 149,
        "pverified": "2027-01-02",
        "spec": "1个月官方代充",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反平台条款，有封号风险",
      "未见主流支付方式公示",
      "运营年限未见公示"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "Telegram 客服",
      "交付与售后说明页",
      "第三方调查文章（Vectoral/techbytes）点名的 AI 账号批发市场之一"
    ],
    "status": "ok",
    "url": "https://henduohaopifa.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 成品账号与订阅小店，ChatGPT/Claude/muse/Grok 等 61 件商品，价格定时同步。",
    "down_days": 1,
    "name": "AI 优选",
    "products": [
      {
        "buy_url": "https://shop.fanxiaoqin0852.com",
        "currency": "CNY",
        "name": "ChatGPT Plus 成品号 1个月",
        "pid": "gpt-plus",
        "price": 102.9,
        "pverified": "2026-12-30",
        "spec": "成品号/全保",
        "stock": false
      },
      {
        "buy_url": "https://shop.fanxiaoqin0852.com",
        "currency": "CNY",
        "name": "Claude Pro 成品号",
        "pid": "claude",
        "price": 399,
        "pverified": "2027-01-01",
        "spec": "成品号/人工交付",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反平台条款，有封号风险",
      "个人小店，第三方口碑待验证",
      "未见主流支付方式与运营年限公示",
      "gpt-plus 2026-12-14 复核：Plus 成品号 ¥39.90 已售罄",
      "连续1天无法访问（HTTPError: HTTP Error 503: HTTP Error 503: Service Unavailable）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "联系客服与订单查询入口",
      "价格与库存定时同步"
    ],
    "status": "down",
    "url": "https://shop.fanxiaoqin0852.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字账号批发商城，Telegram/Facebook/TikTok/邮箱/苹果ID 等 1893 款在售，AI 工具账号为其中一类。",
    "down_days": 0,
    "name": "号港商城",
    "products": [
      {
        "buy_url": "https://haoshangbuy.com/post-list-110.html",
        "currency": "USD",
        "name": "ChatGPT Plus 会员代充",
        "pid": "gpt-plus",
        "price": 43.33,
        "pverified": "2027-01-02",
        "spec": "自动交付/1个月",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反平台条款，有封号风险",
      "“10年老店”为商家自述，未见第三方佐证",
      "订单以 USDT 结算"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "Telegram 客服，人工 9:00–23:00",
      "24 小时内售后",
      "多数商品自动发货"
    ],
    "status": "ok",
    "url": "https://haoshangbuy.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "手游账号 C2C 交易平台，成品号/首充号/代练/代充，贵州 673 游戏交易旗下，2013 年成立。",
    "down_days": 0,
    "name": "淘手游",
    "products": [
      {
        "buy_url": "https://www.taoshouyou.com/",
        "currency": "CNY",
        "name": "游戏账号（C2C议价）",
        "pid": "game-account",
        "price": null,
        "pverified": "2027-01-02",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "游戏账号找回是品类固有风险",
      "平台以个人卖家/商家为主，需自行甄别商品描述",
      "账号交易违反游戏平台条款有封号风险"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效",
      "2013 年成立（>3年）",
      "ICP备案：黔ICP备14000393号-1",
      "客服/仲裁/安全中心入口",
      "账号找回终身包赔",
      "多家手游交易平台榜单常客"
    ],
    "status": "ok",
    "url": "https://www.taoshouyou.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "伊朗 AI 订阅商城，卖 ChatGPT/Claude/Gemini 等成品号与订阅，支持里亚尔支付，自称伊朗最大 AI 商店",
    "down_days": 0,
    "name": "GPTYAR",
    "risks": [
      "仅波斯语界面、仅伊朗本地支付，国内用户基本无法购买",
      "运营时长与第三方口碑未查证",
      "账号类商品违反平台条款，有封号风险"
    ],
    "score": 10,
    "signals": [
      "HTTPS 正常，首页可打开",
      "首页明确标注客服支持与账号质保",
      "产品覆盖 OpenAI/Anthropic/xAI/OpenRouter 等"
    ],
    "status": "ok",
    "url": "https://www.gptyar.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏代充站，支持 Steam/Xbox/PSN 及原神、PUBG、绝区零等手游按 UID 代充，加密货币支付为主",
    "down_days": 0,
    "name": "Play Wallet",
    "risks": [
      "主要面向俄语区用户",
      "以加密货币支付为主",
      "Steam 代充需提供账号登录名",
      "第三方口碑未查证"
    ],
    "score": 30,
    "signals": [
      "HTTPS 正常，首页可打开",
      "官网标题称支持 Crypto/Fiat",
      "帮助文章明确 Steam 代充费率 6%（2026-11-22）",
      "订单带编号与收据、可联系客服"
    ],
    "status": "ok",
    "url": "https://playwallet.bot/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 会员充值站，主营 ChatGPT Plus/Pro、Claude、Gemini、Grok 卡充与成品号，微信/支付宝付款，自动发货，客服微信 8:00–24:00。",
    "down_days": 0,
    "name": "985 Store",
    "products": [
      {
        "buy_url": "https://nb985.com/products/upstream-1-76-1793062632013",
        "currency": "CNY",
        "name": "ChatGPT Plus 1个月（菲律宾卡充·全自动）",
        "pid": "gpt-plus",
        "price": 135,
        "pverified": "2027-01-02",
        "spec": "菲律宾卡充·全自动",
        "stock": true
      }
    ],
    "risks": [
      "第三方代充，账号封禁不在售后范围",
      "开站不足 1 年（2026 年 9 月），无第三方口碑"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝",
      "客服微信在线 8:00–24:00",
      "自动发货，质保订阅规则公开",
      "充值到自己账号，无需提供密码"
    ],
    "status": "ok",
    "url": "https://nb985.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT 代充站，Plus/Pro 菲区 CDK 自助充值，付款后秒级自动发卡，30 天掉订阅质保。",
    "down_days": 0,
    "name": "0xZheng",
    "products": [
      {
        "buy_url": "https://0xzheng.com/item/1",
        "currency": "CNY",
        "name": "ChatGPT Plus 月卡自助充值",
        "pid": "gpt-plus",
        "price": 118,
        "pverified": "2026-12-14",
        "spec": "菲区 CDK·月卡",
        "stock": false
      }
    ],
    "risks": [
      "第三方代充，账号封禁不在售后范围",
      "无第三方口碑",
      "库存显示所剩无几"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝/USDT",
      "30 天掉订阅包赔",
      "付款后自动发卡"
    ],
    "status": "ok",
    "url": "https://0xzheng.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "贝果科技运营的 AI 会员充值站，ChatGPT/Claude 卡密充值与短信接码，企业主体可开增值税发票。",
    "down_days": 0,
    "name": "BigoLab",
    "products": [
      {
        "buy_url": "https://bigolab.com/products/4",
        "currency": "CNY",
        "name": "ChatGPT Plus 自助充值（信用卡冲）",
        "pid": "gpt-plus",
        "price": 135,
        "pverified": "2027-01-02",
        "spec": "信用卡充值",
        "stock": true
      }
    ],
    "risks": [
      "第三方服务商，明确声明与 OpenAI/Anthropic 无隶属或授权",
      "账号封禁不在质保范围"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "企业主体：益阳市赫山区必高科技有限公司",
      "支持支付宝/微信/AlipayHK，可开增值税发票",
      "客服微信 9:00–22:00",
      "自动发货，退款与质保规则公开"
    ],
    "status": "ok",
    "url": "https://bigolab.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude Pro/Max/Ultra 充值与成品号专卖站，人民币付款，支付宝/微信，客服 9:00–24:00。",
    "down_days": 0,
    "name": "Claude 360",
    "products": [
      {
        "buy_url": "https://claude360.pro/products/claude-pro",
        "currency": "CNY",
        "name": "Claude Pro 成品号 1个月（未过KYC）",
        "pid": "claude",
        "price": 399,
        "pverified": "2027-01-01",
        "spec": "成品号·月付·保订阅",
        "stock": true
      }
    ],
    "risks": [
      "第三方代充，成品号封禁不在质保范围",
      "无第三方口碑",
      "代充档（¥159/¥189）当前均售罄"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持微信/支付宝",
      "客服 9:00–24:00",
      "30 天订阅质保规则公开，退款规则明确",
      "订单进度可查"
    ],
    "status": "ok",
    "url": "https://claude360.pro/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏 Key 与礼品卡市场，覆盖 PC/主机游戏、礼品卡与软件订阅，300 多种支付方式，买家保护与 24/7 客服。",
    "down_days": 0,
    "name": "Difmark",
    "risks": [
      "第三方卖家市场，密钥来源依赖卖家"
    ],
    "score": 75,
    "signals": [
      "HTTPS 有效",
      "运营超3年",
      "支持 300 多种支付方式",
      "24/7 客服",
      "Trustpilot 4.1/5",
      "买家保护与退款政策"
    ],
    "status": "ok",
    "url": "https://difmark.com/",
    "verified": "2027-01-02"
  },
  {
    "name": "Primingo",
    "url": "https://primingo.com/",
    "category": "ai-account",
    "desc": "共享与独享订阅商城，主营 ChatGPT Plus/Claude/Netflix 等流媒体与 AI 账号，支持卡与加密货币支付。",
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营超1年（站内商品图最早 2025-03）",
      "支持 Visa/Mastercard/Amex/Apple Pay/Google Pay/加密货币",
      "24/7 客服（商品页注明）"
    ],
    "risks": [
      "共享账号违反 OpenAI/Netflix 等平台条款，有封号风险",
      "第三方口碑未见",
      "退款政策首页未明示"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus（共享账号）",
        "spec": "共享/1个月",
        "price": 4.99,
        "currency": "USD",
        "buy_url": "https://primingo.com/accounts/chatgpt/",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "claude",
        "name": "Claude Pro",
        "spec": "Pro/1个月（共享或独享，首页标价）",
        "price": 19.99,
        "currency": "USD",
        "buy_url": "https://primingo.com/",
        "stock": true,
        "pverified": "2026-12-22"
      },
      {
        "pid": "netflix",
        "name": "Netflix",
        "spec": "1个月起（共享/独享）",
        "price": 4.99,
        "currency": "USD",
        "buy_url": "https://primingo.com/",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ]
  },
  {
    "name": "CpaTools Pro",
    "url": "https://cpatools.pro/",
    "category": "ai-account",
    "desc": "数字服务商城（146 项服务），售卖 ChatGPT Plus 等验证账号与 SEO/营销工具，只收加密货币。",
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "邮箱 info@cpatools.pro + Telegram @CpaTools_bot 真人客服"
    ],
    "risks": [
      "仅收加密货币，无主流卡支付",
      "运营时间不明，第三方口碑未见",
      "退款政策未明示",
      "主营 SEO/CPA 工具，账号销售为副业"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus（独享成品号）",
        "spec": "独享成品号/月·加密货币支付（博客标价）",
        "price": 12.9,
        "currency": "USD",
        "buy_url": "https://cpatools.pro/",
        "stock": true,
        "pverified": "2026-12-05"
      }
    ]
  },
  {
    "name": "AIwithBitcoin",
    "url": "https://aiwithbitcoin.com/",
    "category": "ai-account",
    "desc": "用比特币等 28 种加密货币为自有账号开通 ChatGPT/Claude/Gemini 等 62 项 AI 订阅，官方计划、非共享号。",
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "站内用户评分 4.3-4.9 分（各服务 5-13 条评价）",
      "24 小时未交付全额退款",
      "TechBullion 2026-10 专题报道提及"
    ],
    "risks": [
      "仅收加密货币，无主流卡支付",
      "首页起价按 3 个月计，单月价需进商品页确认",
      "运营时间未公开",
      "连续8天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "verified": "2027-01-02",
    "status": "down",
    "down_days": 8,
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus（充到自有账号）",
        "spec": "3个月·含手续费（首页起价）",
        "price": 56.1,
        "currency": "USD",
        "buy_url": "https://aiwithbitcoin.com/",
        "stock": true,
        "pverified": "2026-12-25"
      },
      {
        "pid": "claude",
        "name": "Claude Pro（充到自有账号）",
        "spec": "Pro 3个月·含手续费（首页起价）",
        "price": 56.1,
        "currency": "USD",
        "buy_url": "https://aiwithbitcoin.com/",
        "stock": true,
        "pverified": "2026-12-25"
      }
    ]
  },
  {
    "name": "PayAIwithCrypto",
    "url": "https://payaiwithcrypto.com/",
    "category": "ai-account",
    "desc": "与 AIwithBitcoin 同模板的加密货币支付 AI 订阅站：62 项服务开通到自有账号，24 小时未交付全额退款。",
    "score": 35,
    "signals": [
      "HTTPS 有效",
      "站内用户评分 4.1-5.0 分",
      "24 小时未交付全额退款",
      "TechBullion 2026-10 专题报道提及"
    ],
    "risks": [
      "仅收加密货币，无主流卡支付",
      "与 AIwithBitcoin 高度同源（同一订单示例、同一版式），疑似同一运营方",
      "首页起价按 3 个月计"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus（充到自有账号）",
        "spec": "3个月·含手续费（首页起价，黑五免服务费）",
        "price": 56.1,
        "currency": "USD",
        "buy_url": "https://payaiwithcrypto.com/",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "claude",
        "name": "Claude Pro（充到自有账号）",
        "spec": "Pro 3个月·含手续费（首页订单示例价）",
        "price": 56.1,
        "currency": "USD",
        "buy_url": "https://payaiwithcrypto.com/",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ]
  },
  {
    "name": "嘀嘀AI",
    "url": "https://didiai.cc/",
    "category": "ai-account",
    "desc": "V2EX 新站：ChatGPT 官方代充（Plus/Pro 直充自有账号）与 Codex 接码、Telegram 会员充值，30 天质保。",
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "V2EX 2026-11 官宣帖（30 天完整订阅质保）",
      "真人售后（QQ/微信群）"
    ],
    "risks": [
      "新站（2026-11 上线），运营不足 1 年",
      "商城为 JS 单页，browser.open 文本抓取未显示商品明细，价格以 V2EX 官宣帖为准",
      "在线支付对接第三方支付平台，手续费另计"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0
  },
  {
    "name": "maifj.com",
    "url": "https://maifj.com/",
    "category": "ai-account",
    "desc": "平价发卡站：Telegram 成品号、Apple ID 与 GPT 普号，库存实时显示、自动发卡。",
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "V2EX 讨论帖推荐为平价发卡站",
      "库存实时显示、自动发卡"
    ],
    "risks": [
      "买卖 Telegram/Apple/GPT 账号违反平台条款，有封号风险",
      "运营时间与客服/退款政策未明示"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": [
      {
        "pid": "gpt-account",
        "name": "GPT 普号（微软邮箱/2FA）",
        "spec": "成品号·库存 1523",
        "price": 3,
        "currency": "CNY",
        "buy_url": "https://maifj.com/",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ]
  },
  {
    "name": "AIPayCards（爱付卡）",
    "url": "https://aipaycards.com/",
    "category": "ai-account",
    "desc": "面向 AI 订阅付款的虚拟卡服务：网页开卡、支付宝/微信充值，50 个平台支付状态公开可查。",
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信充值",
      "邮箱客服（support@aipaycards.com）",
      "余额可提现（1-7 天到账）",
      "50 个平台支付状态公开可查"
    ],
    "risks": [
      "新站（2026-11 V2EX 首发），运营不足 1 年",
      "充值需人工审核、到账慢（支付宝约 1 小时，微信个别订单半天以上）",
      "虚拟卡存在平台拒付风险"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0
  },
  {
    "name": "api-sms.io",
    "url": "https://api-sms.io/en",
    "category": "jiemao",
    "desc": "虚拟号码接码平台：225 国、517 项服务，单次激活 20 分钟窗口，未收到码不扣费。",
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "未收到短信不扣费（仅按送达计费）",
      "覆盖 225 国、517 项服务，3450 组服务×市场实测数据"
    ],
    "risks": [
      "最低充值 $25",
      "部分服务可能拒收池号",
      "运营时间不明，客服渠道未明示",
      "Cloudflare 522 源站超时（VPS 超时 + live browser 复核，2026-12-08）"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0
  },
  {
    "name": "SMSXR",
    "url": "https://smsxr.com/",
    "category": "jiemao",
    "desc": "临时号码接码平台：6501+ 项服务、207 国，按码付费，10 分钟未收到自动全额退款，带 REST API。",
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持卡/PayPal/100+ 种加密货币",
      "10 分钟未收到自动全额退款",
      "REST API（查价/下单/轮询）"
    ],
    "risks": [
      "新站，运营时间不明",
      "单码起价 $2.10 偏高"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0
  },
  {
    "name": "SMS Feel",
    "url": "https://smsfeel.com/",
    "category": "jiemao",
    "desc": "虚拟号码 OTP 验证平台：230+ 国、3100+ 服务，一次性号/长期租号/临时邮箱/免费号，带 REST API。",
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "WhatsApp/Telegram/工单客服",
      "10 分钟内取消退款",
      "免费号码可试用"
    ],
    "risks": [
      "价格需登录后查看",
      "免费共享号成功率低",
      "运营时间不明"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0
  },
  {
    "name": "海外充",
    "url": "https://haiwaichong.com/",
    "category": "game-topup",
    "desc": "面向海外华人的充值代充平台：Q币、微信/支付宝代充、抖音快手直播与游戏点卡，PayPal/国际信用卡付款。",
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持 PayPal/国际信用卡",
      "电话客服（010-51065925，北京朝阳地址公开）",
      "首页当日仍有成交订单滚动"
    ],
    "risks": [
      "运营年限未公开",
      "退款政策未明示"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0
  },
  {
    "name": "Speed4Card",
    "url": "https://speed4card.com/",
    "category": "game-topup",
    "desc": "海外充值平台：苹果礼品卡、Steam、ChatGPT 代充、游戏与直播充值，自动发卡与人工代充并行。",
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营超3年（站内商品图最早 2018 年）",
      "支持 Visa/Mastercard/Amex/JCB 及支付宝/微信/银联",
      "在线客服（北京时间 8:00-22:00）"
    ],
    "risks": [
      "虚拟产品成功后不退换",
      "部分商品人工发货、到账较慢"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus 代充",
        "spec": "Plus 代充/月·礼品卡或人工代付",
        "price": 26.4,
        "currency": "USD",
        "buy_url": "https://speed4card.com/product/66047.html",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "gpt-account",
        "name": "ChatGPT 账号（OpenAI 成品号）",
        "spec": "成品号·自动发货",
        "price": 1.8,
        "currency": "USD",
        "buy_url": "https://speed4card.com/",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "spotify",
        "name": "Spotify 会员（随机区域）",
        "spec": "1个月·页面标",
        "price": 6.24,
        "currency": "USD",
        "buy_url": "https://speed4card.com/",
        "stock": false,
        "pverified": "2027-01-02"
      }
    ]
  },
  {
    "name": "卡兔卡",
    "url": "https://www.katocard.com/",
    "category": "game-topup",
    "desc": "海外游戏点卡商城：网易/盛大/金山一卡通、暴雪点数、王者荣耀与直播充值，SGD 计价、自动充值。",
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持 PayPal/信用卡/Apple Pay、多币种",
      "24 小时客服"
    ],
    "risks": [
      "运营年限未公开",
      "退款政策未明示",
      "以点卡/直播充值为 主，热销商品无热门比价类目"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0
  },
  {
    "category": "game-topup",
    "desc": "东南亚老牌官方游戏充值平台，15年以上运营，Moonton等厂商官方授权经销商，覆盖33国、2590万用户。",
    "down_days": 0,
    "name": "UniPin",
    "products": [
      {
        "buy_url": "https://www.unipin.com/id/mobile-legends",
        "currency": "IDR",
        "name": "MLBB 钻石",
        "pid": "mlbb-diamonds",
        "price": 1816,
        "pverified": "2026-11-27",
        "spec": "起售价",
        "stock": true
      }
    ],
    "risks": [
      "退款政策未在首页明确展示",
      "主站为印尼语/区域化，面向东南亚用户为主"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营15年以上",
      "厂商官方授权经销商（MLBB/Wuthering Waves等）",
      "主流支付（电子钱包/银行/便利店/信用卡）",
      "客服与FAQ完善",
      "第三方口碑：多家厂商官网列为官方充值渠道"
    ],
    "status": "ok",
    "url": "https://www.unipin.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "拉美主流游戏充值平台，鸣潮东南亚服官方授权充值渠道之一，支持Free Fire、MLBB、原神等上百款游戏。",
    "down_days": 0,
    "name": "Smile.one",
    "products": [
      {
        "buy_url": "https://www.smile.one/merchant/mobilelegends?source=other",
        "currency": "BRL",
        "name": "MLBB 钻石",
        "pid": "mlbb-diamonds",
        "price": 15,
        "pverified": "2026-11-27",
        "spec": "起售价",
        "stock": true
      }
    ],
    "risks": [
      "主站面向巴西/拉美市场，价格为雷亚尔",
      "退款政策未在首页明确展示",
      "2026-10曾有第三方记录站点一度不可读"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营多年（老牌平台）",
      "鸣潮官方授权充值渠道",
      "主流支付",
      "客服支持",
      "第三方口碑：多家厂商/评测列为官方渠道"
    ],
    "status": "ok",
    "url": "https://www.smile.one/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "新兴游戏充值与数字商品站，覆盖100+游戏与AI代充，支持Visa/Mastercard/PayPal/Apple Pay，号称秒级自动发货。",
    "down_days": 0,
    "name": "CFC Shop",
    "products": [
      {
        "buy_url": "https://cfcshop.com/games/chatgpt",
        "currency": "USD",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 18.18,
        "pverified": "2027-01-02",
        "spec": "1个月（起售价）",
        "stock": true
      }
    ],
    "risks": [
      "新站，运营年限与第三方口碑未查到",
      "ChatGPT代充为卡密兑换模式，需到第三方站兑换"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（Visa/Mastercard/PayPal/Apple Pay）",
      "24/7客服",
      "退款保障：未履约自动退款（站内承诺）",
      "2026-11-26仍在更新博客与促销"
    ],
    "status": "ok",
    "url": "https://cfcshop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "数字商品商店，覆盖游戏充值、礼品卡与话费充值，10000+商品、180+国家，支持购买保护与自动退款。",
    "down_days": 0,
    "name": "YouToGame",
    "products": [],
    "risks": [
      "新站，运营年限与第三方口碑未查到",
      "商品页为分类列表，首页未展示具体价格，本轮未采到商品价"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（Visa/Mastercard/Amex/PayPal/Apple Pay/Google Pay）",
      "24/7客服",
      "购买保护与退款政策明确",
      "14种语言/多币种"
    ],
    "status": "ok",
    "url": "https://youtogame.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 会员自助代充商城：ChatGPT Plus/Pro 卡密、Claude 礼品卡、Gemini、Cursor、Midjourney 等 9 大类 28 款商品，明码标价、自动发卡，30 天质保。",
    "down_days": 0,
    "name": "IMGPRD",
    "products": [
      {
        "buy_url": "https://imgprd.com/product/chatgpt-plus/",
        "currency": "CNY",
        "name": "ChatGPT Plus 卡密充值（菲律宾区）",
        "pid": "gpt-plus",
        "price": 148,
        "pverified": "2027-01-02",
        "spec": "月卡，30天质保",
        "stock": true
      },
      {
        "buy_url": "https://imgprd.com/product/chatgpt-pro-10x/",
        "currency": "CNY",
        "name": "ChatGPT Pro 100 卡密充值（智利区）",
        "pid": "gpt-pro",
        "price": 841,
        "pverified": "2027-01-02",
        "spec": "月卡，10x 额度",
        "stock": false
      },
      {
        "buy_url": "https://imgprd.com/product/claude-pro-gift/",
        "currency": "CNY",
        "name": "Claude Pro 礼品卡（代充）",
        "pid": "claude",
        "price": 168,
        "pverified": "2027-01-02",
        "spec": "月卡，首登质保",
        "stock": false
      },
      {
        "buy_url": "https://imgprd.com/product/gemini-pro/",
        "currency": "CNY",
        "name": "Google AI Pro（Gemini Advanced）月卡",
        "pid": "gemini-pro",
        "price": 145,
        "spec": "月卡",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://imgprd.com/product/gmail-%e8%b0%b7%e6%ad%8c%e9%82%ae%e7%ae%b1%e7%be%8e%e5%8c%ba%e6%88%90%e5%93%81%e5%8f%b7/",
        "currency": "CNY",
        "name": "Gmail 谷歌邮箱美区成品号",
        "pid": "gmail",
        "price": 20,
        "spec": "美区成品号",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "buy_url": "https://imgprd.com/product/midjourney-%e6%a0%87%e5%87%86%e7%89%88%e6%9c%88%e5%8d%a1%e4%bb%a3%e5%85%85%ef%bc%88%e4%ba%ba%e5%b7%a5%c2%b730%e5%88%86%e9%92%9f%e5%88%b0%e8%b4%a6%c2%b730%e5%a4%a9%e8%b4%a8%e4%bf%9d%ef%bc%89/",
        "currency": "CNY",
        "name": "Midjourney 标准版月卡代充",
        "pid": "midjourney",
        "price": 248,
        "spec": "人工代充/月，30天质保",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ],
    "risks": [
      "运营时间不明，第三方口碑暂无",
      "代充/成品号违反 OpenAI 与 Anthropic 平台条款，有封号风险",
      "在线支付加收 4% 手续费"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "明码标价（首页 JSON-LD 含 28 款商品价格与库存）",
      "微信支付（在线支付收 4% 通道费，加客服微信直付免手续费）",
      "微信客服 wlyx12580，自助查单",
      "30 天掉号按剩余天数比例赔付，2 小时内响应",
      "代充不需要账号密码"
    ],
    "status": "ok",
    "url": "https://imgprd.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 会员代订阅与工具安装服务商：ChatGPT Plus/Pro 代订阅（旗下 xiaoxiao.pro）及 Codex、Claude Code 等 AI 工具安装与定制，企业微信客服一对一办理。",
    "down_days": 0,
    "name": "小小AI",
    "products": [
      {
        "buy_url": "https://xiaoxiao.pro/",
        "currency": "CNY",
        "name": "ChatGPT Plus 代订阅",
        "pid": "gpt-plus",
        "price": 145,
        "pverified": "2026-11-28",
        "spec": "月卡，人工办理",
        "stock": true
      },
      {
        "buy_url": "https://xiaoxiao.pro/",
        "currency": "CNY",
        "name": "ChatGPT Pro 100 代订阅",
        "pid": "gpt-pro",
        "price": 799,
        "pverified": "2026-12-28",
        "spec": "月卡，高频开发与研究",
        "stock": true
      },
      {
        "buy_url": "https://xiaoxiao.pro/",
        "currency": "CNY",
        "name": "ChatGPT Pro 200 代订阅",
        "pid": "gpt-pro",
        "price": 1389,
        "spec": "月卡，人工办理",
        "stock": true,
        "pverified": "2026-11-28"
      },
      {
        "buy_url": "https://xiaoxiao.pro/",
        "currency": "CNY",
        "name": "ChatGPT Pro 500 代订阅",
        "pid": "gpt-pro",
        "price": 3639,
        "spec": "月卡，人工办理",
        "stock": true,
        "pverified": "2026-11-28"
      }
    ],
    "risks": [
      "无自助下单，套餐与办理方式须人工确认",
      "运营时间不明，第三方口碑暂无",
      "代订阅违反平台条款，有封号风险"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "首页明码标价（Plus ¥145、Pro 100 ¥799、Pro 200 ¥1389、Pro 500 ¥3639）",
      "企业微信客服一对一确认方案"
    ],
    "status": "ok",
    "url": "https://xiaoxiao-ai.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2021 年起的手游策略游戏代充服务（App 下单）：覆盖 150+ 款策略手游，通过官方 App Store / Google Play 代买礼包，通常比直充多 10–30% 礼包价值，宣称 0 封号记录。",
    "down_days": 0,
    "name": "Packsify",
    "products": [],
    "risks": [
      "须下载 App 下单，无网页直接购买入口",
      "代充可能违反部分游戏官方条款",
      "客服与退款政策未在首页明示",
      "首页未列固定价目表，价格在 App 内按游戏与礼包显示"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "运营超3年（自称 2021 年起）",
      "支持卡、Apple Pay、Google Pay、Revolut、USDT/USDC（后两者免手续费）",
      "Trustpilot 4.9 分",
      "宣称 0 封号记录",
      "覆盖 150+ 款手游（Evony、Last War、Rise of Kingdoms 等）"
    ],
    "status": "ok",
    "url": "https://www.packsify.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字礼品卡与游戏代充商城：游戏充值兑换码、礼品卡即时邮件交付，支持 70+ 种支付方式（含 PayPal、Visa、加密货币、Revolut）。",
    "down_days": 0,
    "name": "Skine",
    "products": [],
    "risks": [
      "Trustpilot 有延迟发货与付款后身份核查投诉",
      "小额包服务费高（$1 包附加费约 111%，$10 包约 13%）",
      "兑换码交付而非 UID 直充",
      "运营时间不明"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效",
      "70+ 种支付方式（PayPal/Visa/Mastercard/加密货币/Revolut/Apple Pay/Google Pay）",
      "Trustpilot 3.9/5（约 390 条评价）",
      "即时邮件交付兑换码，1 分钟内到账（站方自述）",
      "MLBB 钻石 56 颗 $1、571 颗 $10（Eneba 2026-11-26 实测价）"
    ],
    "status": "ok",
    "url": "https://skine.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "面向虚拟商品卖家的自动发卡服务（齐蚁数字科技）：卡密托管、下单即发、多支付通道对接，游戏点卡、话费充值、会员激活码可上架寄售；同时提供发卡源码与系统搭建服务。",
    "down_days": 0,
    "name": "叮咚发卡",
    "products": [],
    "risks": [
      "首页为企业 IT 服务商页面，无面向买家的商品商城与明码标价",
      "以 SEO 文章为主（11 月连发多篇近雷同的发卡平台解析）",
      "运营时间、第三方口碑、支付方式均未在页面证实",
      "偏 B2B 系统搭建，非典型买家发卡平台"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "自称 7×24 运维与免费咨询入口",
      "运营主体齐蚁数字科技（站方自述）"
    ],
    "status": "ok",
    "url": "https://www.ddfaka.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 订阅与 API 充值站：ChatGPT Plus / Claude Pro 代充、GPT 与 Claude 礼品卡、OpenAI / Gemini / Claude / DeepSeek API 余额充值，美元标价。",
    "down_days": 0,
    "name": "AI Bears",
    "products": [
      {
        "buy_url": "https://www.aibears.ai/pay/checkout.php?lang=zh-Hant",
        "currency": "USD",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 25,
        "pverified": "2027-01-02",
        "spec": "月卡，24小时内到账",
        "stock": true
      },
      {
        "buy_url": "https://www.aibears.ai/pay/checkout.php?lang=zh-Hant",
        "currency": "USD",
        "name": "GPT Pro 5X 会员卡",
        "pid": "gpt-pro",
        "price": 98,
        "pverified": "2027-01-02",
        "spec": "月卡，自助兑换",
        "stock": true
      },
      {
        "buy_url": "https://www.aibears.ai/pay/checkout.php?lang=zh-Hant",
        "currency": "USD",
        "name": "Claude Pro 代充",
        "pid": "claude",
        "price": 22,
        "pverified": "2027-01-02",
        "spec": "月卡，24小时内到账",
        "stock": true
      }
    ],
    "risks": [
      "证据最薄的一站：首页为 JS 空壳，仅导航链接可见",
      "支付方式、客服渠道、退款政策均未在页面明示",
      "运营时间不明，第三方口碑暂无",
      "代充违反平台条款，有封号风险",
      "建议合并前再人工复核，证据不足可剔除"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "支付页明码标价（Plus 代充 $25、Claude Pro 代充 $22、GPT Pro 5X $98、Claude Max 5X $80）",
      "代充承诺 24 小时内到账"
    ],
    "status": "ok",
    "url": "https://www.aibears.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号与代练交易市场，覆盖 GTA、原神等热门游戏账号与货币",
    "down_days": 0,
    "name": "U4N",
    "products": [],
    "risks": [
      "账号交易违反游戏平台条款，有封号/找回风险",
      "站内评分未经第三方核实",
      "GTA 6 Online 未上线，部分商品为预售"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "多家 2026 游戏交易对比文章收录推荐",
      "平台托管支付、24/7 客服",
      "站内评分 4.8/5（17,375 条评价，自报）"
    ],
    "status": "ok",
    "url": "https://www.u4n.com",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "批量社交媒体与邮箱账号市场，Gmail/X/TikTok/游戏账号均有售",
    "down_days": 0,
    "name": "AccsMarket",
    "products": [
      {
        "buy_url": "https://www.accsmarket.com/",
        "currency": "USD",
        "name": "Gmail 账号 Softreg",
        "pid": "gmail-account",
        "price": 0.278,
        "pverified": "2026-11-29",
        "spec": "首页标价 from $0.278/个",
        "stock": true
      },
      {
        "buy_url": "https://www.accsmarket.com/",
        "currency": "USD",
        "name": "X 账号 Softreg",
        "pid": "x-account",
        "price": 0.352,
        "pverified": "2026-11-29",
        "spec": "首页标价 from $0.352/个",
        "stock": true
      },
      {
        "buy_url": "https://www.accsmarket.com/",
        "currency": "USD",
        "name": "TikTok 账号 Softreg",
        "pid": "tiktok-account",
        "price": 0.089,
        "pverified": "2026-11-29",
        "spec": "首页标价 from $0.089/个",
        "stock": true
      }
    ],
    "risks": [
      "支付方式首页未披露",
      "买卖账号违反平台条款，有封号风险",
      "48 小时保障较短"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "运营多年（第三方对比文章收录）",
      "48 小时保障、卖家评分机制",
      "49 个分类、200+ 商品在售"
    ],
    "status": "ok",
    "url": "https://www.accsmarket.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "100+ 国家虚拟号接码，Telegram/WhatsApp 等一次性收码",
    "down_days": 0,
    "name": "Grizzly SMS",
    "products": [],
    "risks": [
      "虚拟号可能被部分平台风控",
      "客服与退款政策首页未明示"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "运营自 2025 年初（第三方收录）",
      "银行卡/加密货币支付",
      "多家第三方测评推荐",
      "真实 SIM 号、按次付费"
    ],
    "status": "ok",
    "url": "https://grizzlysms.com",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "荷兰注册公司运营的非 VoIP 接码平台，一次性号与长期租号",
    "down_days": 0,
    "name": "SMSPool",
    "products": [
      {
        "buy_url": "https://www.smspool.net",
        "currency": "USD",
        "name": "一次性短信接码",
        "pid": "sms-verify",
        "price": 0.02,
        "pverified": "2026-11-29",
        "spec": "按次计费，未收到自动退款",
        "stock": true
      }
    ],
    "risks": [
      "Google/Gmail 验证常被拒（用户反馈）",
      "虚拟号可能被部分平台风控"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "荷兰注册公司 SMSPool B.V.",
      "Stripe 银行卡 + 加密货币支付",
      "Trustpilot 3.2/5（409 条评价）",
      "未收到码自动退款",
      "150+ 国家、1200+ 服务"
    ],
    "status": "ok",
    "url": "https://www.smspool.net",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "立陶宛注册老牌接码平台，60+ 国家真实 SIM 与虚拟号",
    "down_days": 0,
    "name": "SmsPva",
    "products": [
      {
        "buy_url": "https://smspva.com/",
        "currency": "USD",
        "name": "一次性短信接码",
        "pid": "sms-verify",
        "price": 0.05,
        "pverified": "2027-01-02",
        "spec": "按次计费，起价 $0.05/次",
        "stock": true
      }
    ],
    "risks": [
      "虚拟号可能被部分平台风控",
      "退款政策首页未明示"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效",
      "运营自 2014 年",
      "立陶宛注册公司",
      "155 万+付费用户（自报）",
      "60+ 国家、真实 SIM 号",
      "REST API 支持"
    ],
    "status": "ok",
    "url": "https://smspva.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "按玩家 ID 直充的游戏代充站，覆盖 PUBG、Free Fire、原神、崩铁、绝区零等 30+ 游戏，无需账号密码",
    "down_days": 0,
    "name": "Serva",
    "products": [],
    "risks": [
      "充错 UID 无法纠正、不退款",
      "无银行卡支付，仅钱包充值（ShamCash/Orange Money/Binance Pay/USDT）",
      "FC Mobile 需交 EA 账号密码人工代充",
      "运营年限与第三方口碑未见"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "30+ 游戏直充，大多自动发货",
      "钱包支付（USDT/Binance Pay）",
      "站内客服支持"
    ],
    "status": "ok",
    "url": "https://serva-s.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "越南 premium 账号商店，ChatGPT Plus/Netflix/Spotify/Google AI 等成品号与代充，自动发货 24/7",
    "down_days": 0,
    "name": "CrizonShop",
    "products": [
      {
        "buy_url": "https://crizonshop.com/en/product/chatgpt-plus-bao-hanh-full",
        "currency": "USD",
        "name": "ChatGPT Plus 1 个月",
        "pid": "gpt-plus",
        "price": 7.69,
        "pverified": "2027-01-02",
        "spec": "成品号，30 天全程保修（掉 Plus 换号）",
        "stock": true
      },
      {
        "buy_url": "https://crizonshop.com/san-pham/netflix-premium",
        "currency": "VND",
        "name": "Netflix Premium 1 个月",
        "pid": "netflix",
        "price": 40000,
        "pverified": "2027-01-02",
        "spec": "共享号单人 profile（PIN 锁定），1 台设备，4K HDR",
        "stock": true
      }
    ],
    "risks": [
      "越南语站，共享账号模式",
      "买卖账号违反平台条款，有封号风险",
      "运营年限与第三方口碑未见"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效",
      "Visa/Mastercard/Stripe/USDT 支付",
      "24/7 客服，15 分钟内响应",
      "Plus 30 天保修、Netflix 保修期内补发或退剩余款"
    ],
    "status": "ok",
    "url": "https://crizonshop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "简致发卡网：号商/实卡/接码发卡站，3964 件商品，主营 Telegram、苹果ID、抖音/微信/QQ/小红书等社交账号与注册卡，自动发卡。",
    "down_days": 0,
    "name": "简致发卡网",
    "products": [],
    "risks": [
      "主营社交账号与实名注册卡，灰产属性强，封号与合规风险高",
      "卡密售出不再回收，拍错无法退换，售后仅限当天不来码",
      "运营主体、运营年份与 ICP 备案均不明",
      "支付方式未在首页确认"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "商品量 3964 件，分类与库存公示完整",
      "站内公示售后仲裁流程（先联系商家再平台仲裁）"
    ],
    "status": "ok",
    "url": "https://faka7.22gvb.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "GPT-DUO：ChatGPT/Claude/Grok/Gemini 订阅代充与成品号小店，2026 年 9 月起运营，明码标价、30 天售后保障。",
    "down_days": 0,
    "name": "GPT-DUO",
    "products": [
      {
        "buy_url": "https://gpt-duo.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 月卡充值｜菲区",
        "pid": "gpt-plus",
        "price": 128,
        "pverified": "2027-01-02",
        "spec": "自动交付·菲区/月",
        "stock": true
      },
      {
        "buy_url": "https://gpt-duo.com/",
        "currency": "CNY",
        "name": "Claude Pro 免KYC独享成品号",
        "pid": "claude",
        "price": 349,
        "pverified": "2027-01-02",
        "spec": "独享成品号/月",
        "stock": true
      },
      {
        "buy_url": "https://gpt-duo.com/",
        "currency": "CNY",
        "name": "Google AI Pro（Gemini Pro）月卡充值｜iOS",
        "pid": "gemini-pro",
        "price": 128,
        "pverified": "2027-01-02",
        "spec": "iOS/月卡",
        "stock": true
      }
    ],
    "risks": [
      "个人卖家，2026 年 9 月起运营，不足 1 年",
      "无 ICP 备案公示",
      "代充需提交账号资料"
    ],
    "score": 35,
    "signals": [
      "HTTPS 有效",
      "明码标价，21 件商品在售",
      "30 天售后保障，订单可查",
      "微信客服 + QQ 售后群",
      "LINUX SB 社区 2026-11-17 发帖介绍"
    ],
    "status": "ok",
    "url": "https://gpt-duo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "TLSFox：ChatGPT Plus/Claude Pro/Max、Gemini、Cursor 订阅代充站，支付宝/微信支付，宣称走官方订阅通道开通到本人账号。",
    "down_days": 0,
    "name": "TLSFox",
    "products": [
      {
        "buy_url": "https://www.tlsfox.com/en/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 66,
        "pverified": "2027-01-02",
        "spec": "官方订阅通道/月（落地页标价，实际以卡密商城为准）",
        "stock": true
      },
      {
        "buy_url": "https://www.tlsfox.com/en/",
        "currency": "CNY",
        "name": "Claude Pro",
        "pid": "claude",
        "price": 143,
        "pverified": "2027-01-02",
        "spec": "官方订阅通道/月（落地页标价，实际以卡密商城为准）",
        "stock": true
      },
      {
        "buy_url": "https://www.tlsfox.com/en/",
        "currency": "CNY",
        "name": "Gemini Advanced",
        "pid": "gemini-pro",
        "price": 8.8,
        "pverified": "2027-01-02",
        "spec": "官方订阅通道/月（落地页标价，实际以卡密商城为准）",
        "stock": true
      }
    ],
    "risks": [
      "Plus ¥66/月远低于官方 $20/月，低价渠道不明",
      "售后无独立承诺，一切以卡密商城政策为准",
      "运营年份与 ICP 备案不明",
      "落地页价格为 indicative 起价，实际以下单页为准"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信/USDT",
      "宣称官方通道开通到本人账号，不卖共享号",
      "FAQ 明确提示不分享登录密码与一次性验证码"
    ],
    "status": "ok",
    "url": "https://www.tlsfox.com/en/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "交易游：游戏账号交易/代售平台，账号估价、极速回收、游戏金币与中介担保，主打终身找回包赔。",
    "down_days": 0,
    "name": "交易游",
    "products": [
      {
        "buy_url": "https://www.jiaoyiyou.com/",
        "currency": "CNY",
        "name": "游戏账号（C2C议价）",
        "pid": "game-account",
        "price": null,
        "pverified": "2026-12-16",
        "spec": "",
        "stock": true
      }
    ],
    "risks": [
      "游戏账号找回是品类固有风险",
      "运营年份未在首页确认",
      "支付方式未在首页确认",
      "首页加载缓慢，售后案例区多处加载失败"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效",
      "ICP 备案：辽ICP备2022010139号、辽B2-20221152",
      "自称已安全交易 5,506,842 笔、商品 26,501,777 个",
      "终身找回包赔、充值包赔、无忧赔付",
      "在线客服与客服验证，营业执照入口"
    ],
    "status": "ok",
    "url": "https://www.jiaoyiyou.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "微信/支付宝购买 ChatGPT Plus、Claude、Grok 订阅卡密与成品号的 AI 账号店，支持自动发货。",
    "down_days": 0,
    "name": "HazeSub",
    "products": [
      {
        "buy_url": "https://www.hazesub.com/en",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 130,
        "pverified": "2027-01-02",
        "spec": "月付·卡密自动发货",
        "stock": true
      },
      {
        "buy_url": "https://www.hazesub.com/en",
        "currency": "CNY",
        "name": "ChatGPT Pro 5X",
        "pid": "gpt-pro5x",
        "price": 730,
        "pverified": "2027-01-02",
        "spec": "月付·卡密兑换",
        "stock": true
      },
      {
        "buy_url": "https://www.hazesub.com/en",
        "currency": "CNY",
        "name": "Claude Pro 成品账号租用（30天）",
        "pid": "claude",
        "price": 360,
        "pverified": "2027-01-02",
        "spec": "成品号租用·30天",
        "stock": false
      }
    ],
    "risks": [
      "运营年限未证实",
      "账号买卖违反平台条款有封号风险",
      "Claude 成品号 0 销量"
    ],
    "score": 40,
    "signals": [
      "HTTPS+10",
      "微信/支付宝主流支付+10",
      "客服与帮助文档齐全+10",
      "销量可见（ChatGPT Plus 649单、Pro 5X 197单）口碑+10"
    ],
    "status": "ok",
    "url": "https://www.hazesub.com/en",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "运营20年以上的数字礼品卡与游戏点卡老店，覆盖 PSN、Xbox、任天堂 eShop、iTunes、Steam 等多区兑换码。",
    "down_days": 0,
    "name": "Play-Asia",
    "products": [],
    "risks": [
      "日区等海外礼品卡需核对区服与适用账号",
      "本轮未采到单品价格（商品页无标价展示）"
    ],
    "score": 65,
    "signals": [
      "HTTPS+10",
      "运营20年以上+20",
      "主流支付+10",
      "24小时客服+10",
      "第三方口碑：20年老店、知名度高+15"
    ],
    "status": "ok",
    "url": "https://www.play-asia.com/zh/codes",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "B2B 数字商品批发平台，10000+ 礼品卡、游戏充值与订阅 API 供货，面向网店与机器人卖家。",
    "down_days": 0,
    "name": "FazerCards",
    "products": [],
    "risks": [
      "B2B批发平台，需付月费订阅（$9.99/月起）才可用，非个人一口价零售",
      "站内评价为自述，未独立核实",
      "退款售后条款未在首页明示"
    ],
    "score": 50,
    "signals": [
      "HTTPS+10",
      "成立于2023年、运营超1年+10",
      "加密货币+银行卡支付+10",
      "24/7客服+10",
      "站内评分4.8/5（9条评价，自述）口碑+10"
    ],
    "status": "ok",
    "url": "https://reseller.fazercards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字订阅折扣店，卖 ChatGPT Plus、Claude Pro、Netflix、Spotify 等订阅，即时发货、24/7客服、7天换货或退款。",
    "down_days": 0,
    "name": "PremiumHub Digital",
    "products": [
      {
        "buy_url": "https://premiumhub.digital/chatgpt-vs-claude-pro",
        "currency": "USD",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 13,
        "pverified": "2026-12-08",
        "spec": "月付",
        "stock": true
      },
      {
        "buy_url": "https://premiumhub.digital/chatgpt-vs-claude-pro",
        "currency": "USD",
        "name": "Claude Pro",
        "pid": "claude-pro",
        "price": 18,
        "pverified": "2026-12-08",
        "spec": "月付",
        "stock": true
      }
    ],
    "risks": [
      "运营年限未证实",
      "站内评价为自述",
      "账号类商品违反平台条款有封号风险",
      "商品深链本轮因限流未取到，buy_url暂用比价页"
    ],
    "score": 0,
    "signals": [
      "HTTPS+10",
      "Visa/Mastercard/PayPal/加密货币主流支付+10",
      "24/7客服+10",
      "7天换货或退款售后+10"
    ],
    "status": "ok",
    "url": "https://premiumhub.digital/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude、ChatGPT、Gemini、Grok 会员代充与成品号，价格表当日更新（2026-12-03），人民币计价。",
    "down_days": 0,
    "name": "Hype",
    "products": [
      {
        "buy_url": "https://hypeai.cc/prices",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充（卡充·全程质保）",
        "pid": "gpt-plus",
        "price": 117,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://hypeai.cc/prices",
        "currency": "CNY",
        "name": "Claude Pro 成品号（美区·免KYC）",
        "pid": "claude",
        "price": 299,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://hypeai.cc/prices",
        "currency": "CNY",
        "name": "Claude Max 成品号（原Max 5x·免KYC）",
        "pid": "claude",
        "price": 1399,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "新站，第三方口碑未核实",
      "支付方式与客服渠道未在首页核实",
      "账号类商品违反平台条款有封号风险"
    ],
    "score": 20,
    "signals": [
      "HTTPS+10",
      "订阅期质保+10"
    ],
    "status": "ok",
    "url": "https://hypeai.cc/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT、Gemini、Claude 会员官网代付直充：用美区实体卡在官网代付，激活邮件直达邮箱，全程不碰账号密码，USDT 支付。",
    "down_days": 0,
    "name": "AIPLUSSUB",
    "products": [
      {
        "buy_url": "https://aiplussub.com/",
        "currency": "USD",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 24,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://aiplussub.com/",
        "currency": "USD",
        "name": "Claude Pro",
        "pid": "claude",
        "price": 25,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": false
      },
      {
        "buy_url": "https://aiplussub.com/",
        "currency": "USD",
        "name": "Gemini Pro（iOS 自助 CDK）",
        "pid": "gemini-pro",
        "price": 23,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "新站，第三方口碑未核实",
      "仅支持 USDT 支付",
      "官方暂停礼品订阅通道期间 Claude 交付方式可能受限",
      "账号类商品违反平台条款有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS+10",
      "USDT（TRC20/ERC20）主流支付+10",
      "人工服务 09:00-23:00 全年无休+10",
      "超时/无法交付原路全额退款+10"
    ],
    "status": "ok",
    "url": "https://aiplussub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "综合数字商品站（AdSense、课程、PHP 脚本等），AI 工具分类在售 ChatGPT Plus、Claude Pro、Gemini Pro、Midjourney，手动付款、30 分钟至 3 小时交付。",
    "down_days": 0,
    "name": "MonetizeReady",
    "products": [
      {
        "buy_url": "https://www.monetizeready.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月",
        "pid": "gpt-plus",
        "price": 3.64,
        "pverified": "2026-12-03",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "手动付款，无自动支付网关，需截图人工确认",
      "价格异常低（Claude 0.17 美元起），疑似共享号或低价引流",
      "AI 工具仅为其众多品类之一，非专营",
      "AI 公司封号不退款",
      "第三方口碑未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS+10",
      "PayPal/USDT/Binance Pay 等主流支付+10",
      "AI 工具 7-30 天换货质保+10"
    ],
    "status": "ok",
    "url": "https://www.monetizeready.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "任务赚钱平台：做问卷/试玩赚余额，可在站内商城买 Steam、PlayStation、Xbox 游戏 Key 与礼品卡，或提现加密货币；24/7 在线客服，未使用 Key 14 天退款。",
    "down_days": 0,
    "name": "CashVers",
    "products": [],
    "risks": [
      "主业为任务赚钱平台，游戏 Key 为余额商城附带品类，非专营卡密商城",
      "部分商品需先赚取余额；加密提现需 KYC",
      "实测站（test.cashvers.com）与主站商品价目是否一致未核实，本轮未采商品价"
    ],
    "score": 30,
    "signals": [
      "HTTPS+10",
      "24/7 在线客服+10",
      "未使用 Key 14 天退款+10"
    ],
    "status": "ok",
    "url": "https://cashvers.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外华人点卡充值商城（©2005-2026）：Q币、苹果手游、抖音/快手、网易游戏、国际服手游直充，支持 PayPal 与 17 种货币，在线客服 06:30-24:00。",
    "down_days": 0,
    "name": "多游卡",
    "products": [
      {
        "buy_url": "https://www.duogamecard.com/",
        "currency": "USD",
        "name": "日本区苹果 App Store 充值卡 10000日元",
        "pid": "apple-gift",
        "price": 76.66,
        "pverified": "2027-01-02",
        "spec": "10000日元",
        "stock": true
      }
    ],
    "risks": [
      "退款售后条款未在首页核实（页脚有 Return Policy 链接，未点开）",
      "第三方口碑未核实"
    ],
    "score": 50,
    "signals": [
      "HTTPS+10",
      "运营>3年+20（©2005-2026，自称十年服务）",
      "PayPal/信用卡等主流支付+10",
      "在线客服+10"
    ],
    "status": "ok",
    "url": "https://www.duogamecard.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外点卡充值站：Q币、苹果 iTunes、抖音、原神、Steam 充值卡等，宣称 10 年行业经验、1 分钟发货、24 小时客服。",
    "down_days": 0,
    "name": "友点卡",
    "products": [],
    "risks": [
      "首页未展示商品价格，本轮未采到价格",
      "支付方式与退款售后未在首页核实",
      "第三方口碑未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS+10",
      "运营>3年+20（自称10年行业经验）",
      "24小时客服+10"
    ],
    "status": "ok",
    "url": "https://www.youdianka.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "海外充值站（始于2016年，服务超156万海外华人）：游戏、直播、App Store 充值，多货币支付，7×24 中文客服，充值失败可退款。",
    "down_days": 0,
    "name": "7-KA",
    "products": [
      {
        "buy_url": "https://7-ka.com/",
        "currency": "USD",
        "name": "App Store 充值 100元",
        "pid": "apple-gift",
        "price": 15.81,
        "pverified": "2027-01-02",
        "spec": "100元",
        "stock": true
      }
    ],
    "risks": [
      "第三方口碑未核实"
    ],
    "score": 60,
    "signals": [
      "HTTPS+10",
      "运营>3年+20（始于2016年）",
      "多货币主流支付+10",
      "7×24 在线客服+10",
      "充值失败可退款+10"
    ],
    "status": "ok",
    "url": "https://7-ka.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字商品商城，在售 4518 件商品，涵盖 Gmail、X、Telegram、流媒体账号与软件订阅，加密货币支付、即时交付。",
    "down_days": 0,
    "name": "PVA Accounts Shop",
    "products": [
      {
        "buy_url": "https://pvaaccountsshop.com/shop/email-inbox-access/disposable-leased-email/product/gmail-domain-account-temporary-access-server-14-ppnb5sbu",
        "currency": "USD",
        "name": "Gmail Domain Account, Temporary Access",
        "pid": "gmail",
        "price": 0.49,
        "pverified": "2026-12-21",
        "spec": "临时访问，随机 1 小时–5 天，登录密码交付",
        "stock": false
      },
      {
        "buy_url": "https://pvaaccountsshop.com/shop/streaming-memberships-plans/product/netflix-premium-4k-account-30-days-28-day-warranty-gnbfk7xy",
        "currency": "USD",
        "name": "Netflix Premium 4K Account, 30 Days",
        "pid": "netflix",
        "price": 9.49,
        "pverified": "2027-01-02",
        "spec": "30 天，28 天质保",
        "stock": true
      }
    ],
    "risks": [
      "仅收加密货币，无主流卡支付",
      "站内自述不提供售后支持",
      "标准质保仅 60 分钟且未使用才有效",
      "买卖账号违反平台条款，有封号风险",
      "运营年限与第三方口碑未见"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "站内客服聊天入口",
      "4518 件商品在售、87 个分区",
      "支持 USDT/BTC 等多种加密货币支付"
    ],
    "status": "ok",
    "url": "https://pvaaccountsshop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "软件密钥与 AI 订阅商城，在售 1522+ 件商品，含 AI Pro 计划、API 额度与流媒体订阅，30 秒自动交付、全程质保。",
    "down_days": 0,
    "name": "ShopKeyPri",
    "products": [
      {
        "buy_url": "https://shopkeypri.com/spotify-premium",
        "currency": "USD",
        "name": "Spotify Premium",
        "pid": "spotify",
        "price": 2.99,
        "pverified": "2027-01-02",
        "spec": "3 个月，本人邮箱升级",
        "stock": true
      },
      {
        "buy_url": "https://shopkeypri.com/netflix-premium",
        "currency": "USD",
        "name": "Netflix Premium",
        "pid": "netflix",
        "price": 11.99,
        "pverified": "2027-01-02",
        "spec": "12 个月，私有账号",
        "stock": true
      }
    ],
    "risks": [
      "仅收 USDT 加密货币，无主流卡支付",
      "共享/代充类账号违反平台条款，有封号风险",
      "运营年限与第三方口碑未见"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效",
      "24/7 客服支持（support@shopkeypri.com）",
      "全程替换质保",
      "1522+ 商品在售",
      "30 秒自动交付"
    ],
    "status": "ok",
    "url": "https://shopkeypri.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Web3 加密货币购物商城，2016年起运营，在售 ChatGPT Plus、Claude Pro 等 AI 订阅礼品卡，支持 100+ 种加密货币支付",
    "down_days": 0,
    "name": "Uquid",
    "products": [],
    "risks": [
      "加密货币支付为主，无传统法币支付",
      "AI 订阅仅为其众多品类之一，非专营",
      "账号类商品违反平台条款有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS+10",
      "运营>3年+20",
      "100+种加密货币支付+10"
    ],
    "status": "ok",
    "url": "https://uquid.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2024年成立的游戏账号与数字商品平台，在售 Valo/LoL/Minecraft 账号与 Steam 礼品卡，Trustpilot 4.8分，24/7客服，支持卡/PayPal/加密货币",
    "down_days": 0,
    "name": "FollowTurk",
    "products": [],
    "risks": [
      "Trustpilot 评价基数仅约76条，样本较小",
      "买卖游戏账号违反平台条款有封号风险",
      "退款售后政策本轮未核实，未计分"
    ],
    "score": 55,
    "signals": [
      "HTTPS+10",
      "运营>1年+10",
      "卡/PayPal/加密货币等主流支付+10",
      "24/7客服+10",
      "Trustpilot 4.8分+15"
    ],
    "status": "ok",
    "url": "https://followturk.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "Steam 礼品卡直销站，按面值出售（$10卡售$10），邮件即时交付，支持 PayPal、Apple Pay 等 15+ 种支付",
    "down_days": 0,
    "name": "ReloadHero",
    "products": [
      {
        "buy_url": "https://www.reloadhero.com/en/steam/",
        "currency": "USD",
        "name": "Steam 礼品卡 $10",
        "pid": "steam-key",
        "price": 10,
        "pverified": "2027-01-02",
        "spec": "$10 面额",
        "stock": true
      }
    ],
    "risks": [
      "运营年限与第三方口碑未核实，未计分",
      "按面值出售，无折扣"
    ],
    "score": 20,
    "signals": [
      "HTTPS+10",
      "PayPal、Apple Pay等主流支付+10"
    ],
    "status": "ok",
    "url": "https://www.reloadhero.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字商品商店，主营 ChatGPT Plus/Gemini/Claude 等 AI 订阅与 API 额度、Windows/Office 激活码与邮箱账号，即时发货、明码标价、商品页明示保修。",
    "down_days": 0,
    "name": "Digital Store",
    "products": [
      {
        "buy_url": "https://digitalstoredks.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 1个月官方充值",
        "pid": "gpt-plus",
        "price": 19.41,
        "pverified": "2027-01-02",
        "spec": "官方 CDK，个人账号充值，21 件库存",
        "stock": true
      },
      {
        "buy_url": "https://digitalstoredks.com/",
        "currency": "USD",
        "name": "Gemini Pro 3个月兑换码",
        "pid": "gemini-pro",
        "price": 2.47,
        "pverified": "2027-01-02",
        "spec": "GEMINI PRO 3M CDK，无需信用卡，364 件库存",
        "stock": false
      }
    ],
    "risks": [
      "运营时长与第三方口碑未独立核验",
      "账号/代充类商品存在官方风控封号风险",
      "退款政策未明示（仅商品页保修）"
    ],
    "score": 30,
    "score_breakdown": "HTTPS+10、主流支付+10（Binance Pay/USDT/银行卡/Telegram Stars）、退款售后+10（商品页明示 30 天订阅保修/全保）；运营时长、客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效",
      "支持 Binance Pay/USDT/银行卡/Telegram Stars 支付",
      "商品页明示保修（30 天订阅保修/全保）",
      "首页实时库存与价格透明（ChatGPT Plus $19.97/Gemini Pro 3M $2.47）"
    ],
    "status": "ok",
    "url": "https://digitalstoredks.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "2019 年起运营的流媒体合租与独享号平台，主营 Netflix 4K 独享号、YouTube/Spotify/Disney+/HBO Max 等，微信/支付宝付款、全自动发号，页脚公示 ICP 备案与经营许可证。",
    "down_days": 0,
    "name": "奈飞小铺",
    "products": [
      {
        "buy_url": "https://www.ihezu.cn/",
        "currency": "CNY",
        "name": "Netflix 4K 独享号",
        "pid": "netflix",
        "price": 69,
        "pverified": "2026-12-07",
        "spec": "4K独享、可改邮箱、可用1-30天、无售后",
        "stock": true
      },
      {
        "buy_url": "https://www.ihezu.cn/",
        "currency": "CNY",
        "name": "Spotify Premium 个人代充",
        "pid": "spotify",
        "price": 21.5,
        "pverified": "2026-12-07",
        "spec": "印度付费、个人会员、可升级自己账号",
        "stock": true
      }
    ],
    "risks": [
      "合租/成品账号模式可能违反各平台 ToS，存在封号风险",
      "Netflix 4K 独享号明确无售后、不可续费（2026-12-07 实测）",
      "第三方口碑仅单一推广评测（看奈飞），未独立核验",
      "评测文章标价（¥59/¥51.92）与实测首页标价（¥69）不一致，价格以实测为准"
    ],
    "score": 65,
    "score_breakdown": "HTTPS+10、运营>3年+20（2019 年起，页脚 © 2019-2026）、ICP备案+15（辽ICP备2021010230号、辽B2-20220360）、主流支付+10（微信/支付宝）、客服+10（页脚电话+7×24在线客服）；第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效",
      "2019 年起运营（>3 年，页脚 © 2019-2026）",
      "ICP 备案（辽ICP备2021010230号）与 ICP 经营许可证（辽B2-20220360）",
      "支持微信/支付宝付款",
      "页脚电话 0411-84796602，7×24 在线客服",
      "首页明码标价、自动发号（Netflix 4K 独享号 ¥69/月、Spotify ¥21.50/月）"
    ],
    "status": "ok",
    "url": "https://www.ihezu.cn/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "CD Projekt 旗下官方 DRM-free 游戏商店，直营销售 DRM-free PC 游戏及 DLC，不售 Steam key。",
    "down_days": 0,
    "name": "GOG",
    "products": [],
    "risks": [
      "官方 DRM-free 商店，不售 Steam key（与 key 转售商性质不同）",
      "支付方式、客服与退款政策本轮未逐项核验"
    ],
    "score": 45,
    "score_breakdown": "HTTPS+10、运营>3年+20（2008 年成立，CD Projekt 旗下）、第三方口碑+15（多家 2026 榜单列为可信官方渠道）；主流支付、客服、退款售后本轮未逐项核验未给分",
    "signals": [
      "HTTPS 有效",
      "2008 年成立（>3 年，CD Projekt 旗下官方商店）",
      "多家 2026 游戏 key 榜单列为可信官方渠道",
      "首页正常打开，DRM-free 游戏明码标价（Cronos $59.49 等）"
    ],
    "status": "ok",
    "url": "https://www.gog.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏交易市场（代练、教练、游戏账号、物品、货币、礼品卡），托管付款、保修分档，英国注册公司。",
    "down_days": 0,
    "name": "EloBoost24",
    "products": [
      {
        "buy_url": "https://eloboost24.eu/gift-cards",
        "currency": "JPY",
        "name": "Steam Wallet Code",
        "pid": "steam-key",
        "price": 187,
        "pverified": "2026-12-07",
        "spec": "礼品卡分类，334 个 offer，from ¥187",
        "stock": true
      }
    ],
    "risks": [
      "运营时长未独立核验",
      "第三方口碑未独立核验",
      "市场模式：卖家质量需自行甄别",
      "首页偶遇 Cloudflare 验证（2026-12-07 两次复核均需换环境才打开）"
    ],
    "score": 40,
    "score_breakdown": "HTTPS+10、主流支付+10（150+ 种，银行卡/Apple Pay/Klarna/银行转账/加密货币）、客服+10（Live Chat/Discord/邮箱，24/7 Support）、退款售后+10（托管付款、保修 7/14 天/Lifetime 三档、退款政策）；运营时长、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效",
      "支持 150+ 种支付方式（银行卡/Apple Pay/Klarna/银行转账/加密货币）",
      "Live Chat、Discord、邮箱客服，24/7 Support",
      "托管付款：交付后 7 天放款",
      "保修三档（Basic 7 天/Extended 14 天/Lifetime 付费）与退款政策（2026-08 更新）",
      "英国注册公司 Eloboost24 Group LTD",
      "礼品卡明码标价（Steam Wallet codes from ¥187，334 个 offer）"
    ],
    "status": "ok",
    "url": "https://eloboost24.eu/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Go/Plus/Pro 代充站，充到用户自有账号，支付宝/微信付款，付款前先核验账号，失败全额退款、30天质保。",
    "down_days": 0,
    "name": "充值猫 TopupCat",
    "products": [
      {
        "buy_url": "https://topupcat.com/zh-cn/chatgpt/plus/",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充（菲律宾区）",
        "pid": "gpt-plus",
        "price": 149,
        "pverified": "2027-01-02",
        "spec": "1个月/充到自有账号/无需密码",
        "stock": true
      },
      {
        "buy_url": "https://topupcat.com/",
        "currency": "CNY",
        "name": "ChatGPT Go 代充",
        "pid": "gpt-go",
        "price": 69,
        "pverified": "2027-01-02",
        "spec": "1个月/官方直充",
        "stock": true
      },
      {
        "buy_url": "https://topupcat.com/",
        "currency": "CNY",
        "name": "ChatGPT Pro 100 代充（菲律宾区）",
        "pid": "gpt-pro100",
        "price": 759,
        "pverified": "2027-01-02",
        "spec": "1个月/充到自有账号",
        "stock": true
      }
    ],
    "risks": [
      "代充需提交 ChatGPT 登录会话信息（session），会话等同登录凭证，勿发给客服或群聊",
      "封号不在质保范围",
      "运营时长与 ICP 备案未核验",
      "代充违反 OpenAI 服务条款，存在封号风险"
    ],
    "score": 40,
    "score_breakdown": "HTTPS+10、主流支付+10（支付宝/微信）、客服+10（订单页客服与进度查询）、退款售后+10（失败全额原路退回、30天质保）；运营时长、ICP备案、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效",
      "支持支付宝/微信扫码付款",
      "订单页客服与实时进度查询",
      "充值失败全额原路退回，30天质保（期内掉会员按剩余天数退款）",
      "付款前先核验账号，核验不通过不能付款"
    ],
    "status": "ok",
    "url": "https://topupcat.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "全球 AI 订阅代充站，ChatGPT/Claude/Gemini 等官方直充与成品号，支持支付宝与 USDT，失败自动全额退款、30天质保。",
    "down_days": 0,
    "name": "Subnio",
    "products": [
      {
        "buy_url": "https://subnio.com/products/chatgpt",
        "currency": "USD",
        "name": "ChatGPT Plus（官方直充）",
        "pid": "gpt-plus",
        "price": 23.9,
        "pverified": "2027-01-02",
        "spec": "1个月/充到自有账号/30天质保",
        "stock": true
      },
      {
        "buy_url": "https://subnio.com/products/claude",
        "currency": "USD",
        "name": "Claude Pro（官方直充）",
        "pid": "claude",
        "price": 24.9,
        "pverified": "2027-01-02",
        "spec": "Pro/Max 5x/20x/充到自有账号",
        "stock": true
      },
      {
        "buy_url": "https://subnio.com/products/gemini",
        "currency": "USD",
        "name": "Google Gemini Pro",
        "pid": "gemini-pro",
        "price": 23.9,
        "pverified": "2027-01-02",
        "spec": "1个月官充",
        "stock": true
      }
    ],
    "risks": [
      "新站，运营时长未核验",
      "站内 403 条评价为自述，未经第三方核验",
      "部分商品为成品号/共享席位，违反平台条款有封号风险",
      "价格为起价，实际按套餐浮动"
    ],
    "score": 30,
    "score_breakdown": "HTTPS+10、主流支付+10（支付宝/USDT/USDC/Visa/Mastercard/银联）、退款售后+10（失败自动全额退款、30天质保）；运营时长、客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效",
      "支持支付宝、USDT/USDC、Visa/Mastercard/银联等 8 种支付",
      "失败自动全额退款",
      "30天掉会员免费重开质保",
      "商品页明示质保边界与交付方式"
    ],
    "status": "ok",
    "url": "https://subnio.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品自动发卡建站平台（Sellix 同类），卖家开店卖游戏激活码、账号与授权码，0% 平台抽成，支持卡/加密货币等 21 种付款方式。",
    "down_days": 0,
    "name": "Sellup",
    "products": [],
    "risks": [
      "平台本身不直接售卡，须在入驻店铺购买，店铺质量参差",
      "新平台，运营时长与第三方口碑未核验",
      "买家退款保障取决于各店铺政策，平台不托管货款"
    ],
    "score": 30,
    "score_breakdown": "HTTPS+10、主流支付+10（卡/加密货币/PayPal 等 21 种）、客服+10（Discord 社群与工单支持）；运营时长、第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效",
      "支持卡、加密货币、PayPal 等 21 种付款方式",
      "Discord 社群与工单支持",
      "自称 1637 家在营店铺、12402 笔已付订单（站内自述，未经核验）"
    ],
    "status": "ok",
    "url": "https://sellup.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "真实 SIM 卡接码平台，145+ 国家、2500+ 服务，一次性验证码与长期租号，API/MCP 接入，无码自动退款。",
    "down_days": 0,
    "name": "VirtualSMS",
    "products": [],
    "risks": [
      "新站，运营时长与第三方口碑未核验",
      "接码注册违反部分平台条款，账号有被封风险",
      "卡支付最低充值 $5 且另收卡手续费"
    ],
    "score": 30,
    "score_breakdown": "HTTPS+10、主流支付+10（Visa/Mastercard/支付宝/加密货币）、退款售后+10（无短信自动退款）；运营时长、ICP备案、客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效",
      "真实运营商 SIM 卡号码（非 VoIP）",
      "支持 Visa/Mastercard、支付宝与加密货币付款",
      "收不到短信自动退款到余额",
      "145+ 国家、2500+ 服务，价格库存免登录可查"
    ],
    "status": "ok",
    "url": "https://virtualsms.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude Pro/Max 代充站，付款后发兑换码自助核销到自有账号，Pro 参考价 ¥160/月。",
    "down_days": 0,
    "name": "猫咔 CatCard",
    "products": [
      {
        "buy_url": "https://claudechongzhi.com/",
        "currency": "CNY",
        "name": "Claude Pro 代充",
        "pid": "claude",
        "price": 160,
        "pverified": "2027-01-02",
        "spec": "1个月/兑换码自助核销/参考价以商品页为准",
        "stock": false
      }
    ],
    "risks": [
      "核销需提交 Claude sessionKey（等同登录凭证，勿发给客服或群聊）",
      "运营时长、ICP备案与退款政策未核验",
      "代充违反 Anthropic 服务条款，存在封号风险"
    ],
    "score": 20,
    "score_breakdown": "HTTPS+10、客服+10（站内客服协助排查订单）；运营时长、ICP备案、主流支付、第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效",
      "付款后订单页自动发兑换码，查单可找回",
      "站内客服协助处理核销异常"
    ],
    "status": "ok",
    "url": "https://claudechongzhi.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品自动发货建站平台，0% 平台费，卡/加密货币/PayPal 收款，200+ 国家，自动交付文件。",
    "down_days": 0,
    "name": "Teleport",
    "products": [],
    "risks": [
      "新平台，运营时长与第三方口碑未核验",
      "本身不直接售卡，为卖家建站工具",
      "卡收款费率 8-11%，高于加密货币 1% 起"
    ],
    "score": 20,
    "score_breakdown": "HTTPS+10、主流支付+10（银行卡/PayPal/Apple Pay/Google Pay/加密货币）；运营时长、ICP备案、客服、第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效",
      "支持银行卡、PayPal、Apple Pay、Google Pay 与加密货币",
      "付款后自动交付数字文件",
      "以 Merchant of Record 处理 VAT/GST/销售税"
    ],
    "status": "ok",
    "url": "https://teleport.ltd/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "英国公司运营的游戏账号直售店，售 Fortnite/CS2/LoL/Valorant 等账号，订单聊天内人工交付。",
    "down_days": 0,
    "name": "BuyAccount",
    "products": [
      {
        "buy_url": "https://buyaccount.gg/valorant/bundles/prime",
        "currency": "USD",
        "name": "Valorant Prime Vandal 皮肤账号",
        "pid": "game-account",
        "price": 13.4,
        "pverified": "2027-01-02",
        "spec": "起价/在售171个",
        "stock": true
      }
    ],
    "risks": [
      "买卖游戏账号违反多数游戏厂商服务条款，有封号风险",
      "账号有被原主找回风险，保障期仅14天"
    ],
    "score": 45,
    "score_breakdown": "HTTPS+10、主流支付+10（Stripe银行卡/Apple Pay/Google Pay）、第三方口碑+15（页面引Trustpilot 4.3/5、46条评价，2026-10）、退款售后+10（14天买家保障，不符退款或换号）；运营时长、客服未核验未给分",
    "signals": [
      "HTTPS 有效，首页可打开",
      "Stripe 银行卡/Apple Pay/Google Pay 支付",
      "Trustpilot 4.3/5（46条评价）",
      "14天买家保障：不符描述退款或换号",
      "英国注册公司 BUYACCOUNT LTD"
    ],
    "status": "ok",
    "url": "https://buyaccount.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "全球数字礼品卡商城，Apple/Steam/Netflix 等数千品牌，付款后邮件秒发卡密。",
    "down_days": 0,
    "name": "Megarefill",
    "products": [],
    "risks": [
      "礼品卡有国家/地区限制，选错区无法兑换",
      "已交付的卡密不退款"
    ],
    "score": 40,
    "score_breakdown": "HTTPS+10、运营>1年+10（第三方测评称2023年上线，保守按>1年）、主流支付+10（Visa/Mastercard/Amex/Apple Pay/Google Pay）、退款售后+10（技术故障订单可退款）；客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效，礼品卡页可打开",
      "2023年上线（第三方测评）",
      "支持银行卡/Apple Pay/Google Pay 及20+加密货币",
      "技术故障订单可退款",
      "英国注册公司 Brisk Consulting Services Ltd"
    ],
    "status": "ok",
    "url": "https://megarefill.com/gift-cards-page",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "美国折扣礼品卡商城，品牌礼品卡低于面值出售，电子卡即时交付。",
    "down_days": 0,
    "name": "Card Depot",
    "products": [],
    "risks": [
      "以美国零售/餐饮品牌卡为主，适用范围有限"
    ],
    "score": 20,
    "score_breakdown": "HTTPS+10、退款售后+10（100天退款保障）；运营时长、主流支付、客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效，品牌商品页可被搜索索引（1天前抓取）",
      "100天退款保障",
      "电子礼品卡即时交付"
    ],
    "status": "ok",
    "url": "https://carddepot.com/brands/discount-your-gift-choice-gift-cards",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字礼品卡商店，售 Steam/Apple/Google Play/Razer/Netflix 等卡密，付款后邮件即时交付。",
    "down_days": 0,
    "name": "PR Motion",
    "products": [],
    "risks": [
      "礼品卡有地区限制"
    ],
    "score": 30,
    "score_breakdown": "HTTPS+10、主流支付+10（银行卡/SBP/站内余额）、客服+10（页面明示可联系客服增补商品）；运营时长、第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效，商店页可被搜索索引（1小时前抓取）",
      "银行卡支付",
      "有客服渠道",
      "卡密邮件即时交付"
    ],
    "status": "ok",
    "url": "https://prmotion.me/en/store",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI会员与数字商品商店，售 ChatGPT/Claude/Gemini 代充与成品号、Gmail 账号，比特币支付。",
    "down_days": 0,
    "name": "320.SI",
    "products": [
      {
        "buy_url": "https://320.si/products",
        "currency": "USD",
        "name": "ChatGPT Plus 成品号",
        "pid": "gpt-plus",
        "price": 30,
        "pverified": "2027-01-02",
        "spec": "1个月/含订阅与封号保障",
        "stock": true
      },
      {
        "buy_url": "https://320.si/products",
        "currency": "USD",
        "name": "Claude Pro 官方代充",
        "pid": "claude",
        "price": 37.92,
        "pverified": "2027-01-02",
        "spec": "1个月/30天订阅保障",
        "stock": true
      },
      {
        "buy_url": "https://320.si/products",
        "currency": "USD",
        "name": "高信誉 Gmail 账号",
        "pid": "gmail",
        "price": 5.56,
        "pverified": "2027-01-02",
        "spec": "成品号",
        "stock": true
      }
    ],
    "risks": [
      "仅支持比特币/闪电网络支付，无主流支付",
      "买卖AI账号违反平台条款，有封号风险"
    ],
    "score": 20,
    "score_breakdown": "HTTPS+10、退款售后+10（成品号明示订阅/封号保障、代充30天保障）；运营时长、主流支付、客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效，商品页可被搜索索引（2小时前抓取）",
      "商品明示质保条款"
    ],
    "status": "ok",
    "url": "https://320.si/products",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI订阅与账号商店，售 ChatGPT Plus/Grok 等计划、兑换码与成品号，加密货币支付自动交付。",
    "down_days": 0,
    "name": "The Token Jar",
    "products": [
      {
        "buy_url": "https://thetokenjar.com",
        "currency": "USD",
        "name": "ChatGPT Plus（Gmail账号）",
        "pid": "gpt-plus",
        "price": 8.05,
        "pverified": "2027-01-02",
        "spec": "1个月/无质保",
        "stock": true
      }
    ],
    "risks": [
      "仅支持加密货币支付",
      "低价成品号无质保，买卖账号违反平台条款有封号风险"
    ],
    "score": 20,
    "score_breakdown": "HTTPS+10、退款售后+10（页面明示不行可换可退）；运营时长、主流支付、客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效，首页可被搜索索引（2天前抓取）",
      "明示换货/退款政策",
      "自动交付"
    ],
    "status": "ok",
    "url": "https://thetokenjar.com",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏充值商城，提供直充、人工代充、礼品卡与直播充值，Stripe 支付。",
    "down_days": 0,
    "name": "JINGREN",
    "products": [],
    "risks": [
      "人工代充需授权登录账号，有账号安全与封号风险"
    ],
    "score": 20,
    "score_breakdown": "HTTPS+10、主流支付+10（Stripe银行卡）；运营时长、客服、第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效，关于页可被搜索索引（6天前抓取）",
      "Stripe 支付",
      "香港注册公司运营"
    ],
    "status": "ok",
    "url": "https://www.aiophg.top/page/about",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟手机号接码平台，18个国家真实运营商号码，12小时至12个月租期，浏览器内收短信。",
    "down_days": 0,
    "name": "1001SMS",
    "products": [],
    "risks": [
      "虚拟号码可能被部分服务拒绝，金融类服务禁用",
      "号码只能收短信，不能拨打或发送"
    ],
    "score": 30,
    "score_breakdown": "HTTPS+10、客服+10（全年无休全天候客服）、退款售后+10（120分钟内无短信自动取消全额退余额）；运营时长、主流支付、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效，虚拟号码页可打开",
      "全天候客服",
      "无短信自动退款"
    ],
    "status": "ok",
    "url": "https://www.1001sms.com/cn/virtual-numbers",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码服务商，64个国家短信号码、注册专用 non-VoIP 号与一次性接码号，短信转发邮箱/手机。",
    "down_days": 0,
    "name": "TelNum.net",
    "products": [],
    "risks": [
      "部分国家号码需身份证明材料",
      "普通VoIP号码可能被在线服务拒绝收验证码",
      "月租号码逾期未付会被回收"
    ],
    "score": 50,
    "score_breakdown": "HTTPS+10、运营>3年+20（页面明示2011年起）、主流支付+10（银行卡/PayPal/加密货币）、客服+10（24/7在线聊天与邮件）；第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效，短信号码页可打开",
      "2011年起运营",
      "银行卡/PayPal/加密货币支付",
      "24/7 客服"
    ],
    "status": "ok",
    "url": "https://new.telnum.net/zh/services/sms-numbers/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "临时手机号接码应用，150+国家一次性号码，应用内购买积分收验证码。",
    "down_days": 0,
    "name": "VerifySMS",
    "products": [],
    "risks": [
      "必须安装手机应用才能购买和使用",
      "虚拟号码可能被目标服务拒绝",
      "页面价格口径不一致（$0.10起与$0.20起并存）"
    ],
    "score": 20,
    "score_breakdown": "HTTPS+10、退款售后+10（5分钟内未收到短信自动退款）；运营时长、主流支付、客服、第三方口碑未核验未给分",
    "signals": [
      "HTTPS 有效，首页可打开",
      "未收到短信自动退款"
    ],
    "status": "ok",
    "url": "https://verifysms.app/zh-Hans/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "全球短信验证码平台，虚拟号码收 WeChat/WhatsApp/Google/Telegram 等验证码，支付宝/USDT充值。",
    "down_days": 0,
    "name": "SMS Duo",
    "products": [],
    "risks": [
      "验证码能否送达取决于目标平台政策，不保证通过"
    ],
    "score": 30,
    "score_breakdown": "HTTPS+10、主流支付+10（支付宝/USDT充值）、客服+10（技术团队全天候在线）；运营时长、第三方口碑、退款售后未核验未给分",
    "signals": [
      "HTTPS 有效，首页可被搜索索引（1天前抓取）",
      "支付宝充值",
      "全天候客服团队"
    ],
    "status": "ok",
    "url": "https://www.smsduo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国内游戏账号/金币交易平台，账号交易、中介交易、官方寄售与金币交易，资金托管换绑后放款、找回包赔。",
    "down_days": 0,
    "name": "5120游戏交易平台",
    "products": [],
    "risks": [
      "多篇榜单称运营主体为青岛万祥网络科技有限公司，与站内页脚公示的青岛鸿时网络科技有限公司不一致",
      "账号交易存在被找回风险，包赔档位与条件以下单页为准"
    ],
    "score": 70,
    "signals": [
      "HTTPS 有效",
      "运营超3年（页脚 ©2020-2026）",
      "ICP备案（鲁ICP备2026037729号-2）",
      "多家2026游戏交易榜单列为TOP1",
      "资金托管、换绑完成后放款",
      "找回包赔保障（基础/多倍/终身三档）"
    ],
    "status": "ok",
    "url": "https://www.5120.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字账号交易市场，卖 Netflix、ChatGPT 等数字账号与支付类账号，宣称7天托管与3天争议保护。",
    "down_days": 0,
    "name": "TrendDorado",
    "products": [
      {
        "buy_url": "https://trenddorado.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 30 Day Warranty",
        "pid": "gpt-plus",
        "price": 16,
        "pverified": "2027-01-02",
        "spec": "30天质保",
        "stock": true
      },
      {
        "buy_url": "https://trenddorado.com/",
        "currency": "USD",
        "name": "Netflix Private Account 4K",
        "pid": "netflix",
        "price": 14,
        "pverified": "2027-01-02",
        "spec": "4K 私人账号",
        "stock": true
      },
      {
        "buy_url": "https://trenddorado.com/",
        "currency": "USD",
        "name": "Eldorado Fresh Verified Account",
        "pid": "game-account",
        "price": 10,
        "pverified": "2027-01-02",
        "spec": "全新验证账号",
        "stock": true
      }
    ],
    "risks": [
      "未公示公司主体与注册地，托管/退款承诺未验证兑现",
      "流量极低（页脚显示总访客114）",
      "多分类0商品，部分卖家评分0.0",
      "账号转售违反平台条款，有封号/找回风险"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效",
      "宣称7天托管与3天争议保护（未验证）"
    ],
    "status": "ok",
    "url": "https://trenddorado.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "独立 AI 订阅代充商城，卖 ChatGPT Plus/Pro、Claude 等官方订阅直充与 CDK，加密支付，Telegram 客服。",
    "down_days": 14,
    "name": "CDKStore",
    "products": [
      {
        "buy_url": "https://cdkstore.com/products/chatgpt-plus/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 86,
        "pverified": "2026-12-19",
        "spec": "1 个月，本人账号直充，CDK 即时发货",
        "stock": true
      }
    ],
    "risks": [
      "仅收加密货币（USDT/USDC 等），无主流法币支付",
      "退款/售后条款未在页面明示",
      "无独立第三方口碑核实",
      "2026-12-12 VPS 复核首页 HTTP 200",
      "连续14天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "自述 2025 年末起运营、已完成 1000+ 订单",
      "Telegram 真人客服（@cdkstorebot）",
      "商品页明示非官方授权、不承诺防封，表述坦诚"
    ],
    "status": "down",
    "url": "https://cdkstore.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号交易平台，运营 8 年，覆盖 800+ 款手游端游，寄售、回收、担保交易，资金第三方托管，永久包赔。",
    "down_days": 0,
    "name": "看个号",
    "products": [],
    "risks": [
      "口碑材料为自站文章，非独立第三方测评",
      "支付方式未核实",
      "2026-12-12 VPS 复核首页 HTTP 200"
    ],
    "score": 50,
    "signals": [
      "HTTPS 有效",
      "运营 8 年（>3 年）",
      "资金第三方托管，验号换绑后才放款",
      "人工验号 + 永久包赔，自称累计包赔超 1600 万元",
      "自称有 PICC 虚拟财产保险与等保备案"
    ],
    "status": "ok",
    "url": "https://www.kangehao.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 订阅与 CDK 商城，在售 ChatGPT Plus/Codex、OpenCode 等卡密与账号类商品共 29 件。",
    "down_days": 0,
    "name": "SaysAI",
    "products": [],
    "risks": [
      "新站，运营时长、支付方式、客服、口碑、售后均未核实",
      "西语界面为主",
      "未采到商品价格（目录快照无标价）",
      "2026-12-12 VPS 复核首页 HTTP 200"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "商品目录页 1 日前被抓取，29 件商品在售，CDK 自动发货"
    ],
    "status": "ok",
    "url": "https://saysai.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "Steam 账号与钱包码批发供应商，面向转售商与账号店，57 个品类在售，按量询价，无零售标价。",
    "down_days": 0,
    "name": "WholesaleCDK",
    "products": [],
    "risks": [
      "批发商，不公布价格，需逐单询价，无零售商品可比价",
      "运营时长、支付方式、客服、口碑、售后均未核实",
      "2026-12-12 VPS 复核首页 HTTP 200"
    ],
    "score": 10,
    "signals": [
      "HTTPS 有效",
      "Steam 账号与钱包码目录页 1 小时前被抓取，57 个品类在售"
    ],
    "status": "ok",
    "url": "https://www.wholesalecdk.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "软件、AI 与礼品卡数字商城，在售 ChatGPT Plus（新号或已有账号升级）等订阅商品。",
    "down_days": 0,
    "name": "LicenseGo",
    "products": [],
    "risks": [
      "运营时长、支付方式、客服、口碑、售后均未核实",
      "未采到商品价格（商品页快照无标价）",
      "2026-12-12 VPS 复核首页 HTTP 200"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效",
      "ChatGPT Plus 商品页 1 小时前被抓取，显示有货"
    ],
    "status": "ok",
    "url": "https://licensego-digital.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 订阅代充小铺：ChatGPT Plus/Pro、Claude Pro 等代充与成品号，自动发货卡密自助激活，支持代理分站。",
    "down_days": 0,
    "name": "CCMax AI 小铺",
    "products": [],
    "risks": [
      "个人小铺，运营年限与第三方口碑无佐证",
      "首页商品目录 JS 加载，未在首页看到具体价格与支付方式",
      "代充/成品号违反平台条款，有封号与订阅被收回风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-13 复核）",
      "站内在线客服（右下角）",
      "订单页申请售后，卡密下单 7 天内可退卡",
      "自动发货商品 24 小时秒发卡密"
    ],
    "status": "ok",
    "url": "https://shop.ccmax.dev/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 会员代充站：ChatGPT、Claude、Gemini、Grok 代充与成品号，卡密自助兑换，不需提供密码。",
    "down_days": 1,
    "name": "GPT-Buy (ainovahub)",
    "products": [],
    "risks": [
      "新站，运营年限与第三方口碑无佐证",
      "首页商品 JS 加载，未看到具体价格",
      "代充/成品号违反平台条款，有封号风险",
      "连续1天无法访问（HTTPError: HTTP Error 500: HTTP Error 500: Internal Server Error）"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-13 复核）",
      "帮助页明示 30 天订阅质保，非人为掉订阅按未使用天数退差价",
      "有客服联系渠道与订单查询入口",
      "代充不需提供账号密码"
    ],
    "status": "down",
    "url": "https://www.ainovahub.store/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 特价渠道商城：GPT Plus/Pro、Claude、Gemini、Grok 成品号与直充代充，49 件商品自动交付，另有链动小铺店面。",
    "down_days": 0,
    "name": "智友社 Ai2You",
    "products": [],
    "risks": [
      "特殊渠道低价成品号，封号/掉订阅风险高，多数商品封号不质保",
      "首页未渲染价格，价格以商品页为准",
      "无 ICP 备案信息，未见第三方口碑佐证"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效，独立站首页可打开（2026-12-13 复核），49 件商品在售",
      "V2EX 长期发帖运营（第 16 波回馈帖，2026-12-06），有 QQ 客服与交流群",
      "商品标注质保（24 小时/28 天退剩余等）"
    ],
    "status": "ok",
    "url": "https://ai2youhub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "软件与游戏密钥商城：Windows/Office/杀毒软件及 Xbox、Steam 游戏 key，批量采购低价，邮件分钟级交付。",
    "down_days": 20,
    "name": "License Tom",
    "products": [],
    "risks": [
      "Microsoft Partner 宣称的授权范围未经微软页面证实，低价 key 来源为批量采购",
      "部分订单需人工审核，交付最长 24 小时",
      "有用户反映 key 失效与兼容性说明不清",
      "连续20天无法访问（RemoteDisconnected: Remote end closed connection without response）"
    ],
    "score": 0,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-13 复核）",
      "2024 年成立，运营超过 1 年",
      "Trustpilot 4.9 分、约 1629 条评价",
      "人工客服（工作日美东 9:00-18:00），终身安装激活支持",
      "未交付/无效/无法激活的 key 可换货或退款"
    ],
    "status": "down",
    "url": "https://licensetom.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品发卡/售卖平台：上传文件或卡密清单生成购买链接，买家付款后自动交付下载链接或序列号，款项直达卖家 PayPal。",
    "down_days": 0,
    "name": "Payloadz",
    "products": [],
    "risks": [
      "卖家计划 $49/月，成本高于免费发卡平台",
      "运营年限与第三方口碑未在本轮核实",
      "面向海外创作者，中文客服与支付宝/微信支付未见"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-13 复核）",
      "支持 PayPal、主流信用卡/借记卡与银行转账，190+ 国家 20+ 币种",
      "支持 license/serial key 列表自动发卡",
      "平台交易费 0%（卖家订阅制）"
    ],
    "status": "ok",
    "url": "https://www.payloadz.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品市场兼发卡平台：上架数字产品自动交付，支持 license key 与优惠券，卖家保留 80%-90% 收入，USDT/USDC 结算。",
    "down_days": 0,
    "name": "Getly",
    "products": [],
    "risks": [
      "新平台，运营年限与第三方口碑无佐证",
      "平台抽成 10%-20%，结算为稳定币",
      "客服与退款政策未在首页明示"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-13 复核）",
      "买家可银行卡或 USDT/USDC 付款，无需注册即可购买",
      "商品上架前人工审核，自动即时交付",
      "提供 REST API/MCP/SDK 与 Telegram 小程序店面"
    ],
    "status": "ok",
    "url": "https://www.getly.store/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "老号账号商店：各国 Steam 等游戏账号（1-6 个月号龄，含邮箱/2FA），库存与价格公开，加密货币付款自动交付。",
    "down_days": 0,
    "name": "Aged Accounts Store",
    "products": [
      {
        "buy_url": "https://agedaccountsstore.com/collection/video-game-accounts/",
        "currency": "USD",
        "name": "Steam 账号（中国区，含 2FA）",
        "pid": "game-account",
        "price": 0.99,
        "pverified": "2027-01-02",
        "spec": "1+ 个月号龄",
        "stock": true
      }
    ],
    "risks": [
      "明示不提供售后支持，质保仅 60 分钟且登录后失效",
      "仅支持加密货币付款（USDT/BTC 等）",
      "买卖游戏账号违反 Steam 条款，有封号/找回风险",
      "运营年限与第三方口碑无佐证"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效，分类页可打开（2026-12-13 复核），Steam 账号 $0.99 起且库存公开",
      "交付后 60 分钟质保，凭据无效或账号已封可替换"
    ],
    "status": "ok",
    "url": "https://agedaccountsstore.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码平台：50+ 国家非 VoIP 虚拟号，支持 1500+ 服务（Google/Telegram/WhatsApp/OpenAI 等），按次或长租，余额制。",
    "down_days": 0,
    "name": "GetVirtualNum",
    "products": [
      {
        "buy_url": "https://getvirtualnum.com/",
        "currency": "USD",
        "name": "一次性短信接码（美国线路起价）",
        "pid": "sms-verify",
        "price": 0.02,
        "pverified": "2027-01-02",
        "spec": "按次计费",
        "stock": true
      }
    ],
    "risks": [
      "不支持 PayPal，卡支付经尼日利亚支付伙伴",
      "未明示未收到码自动退款",
      "运营年限与第三方口碑无佐证，虚拟号可能被平台风控"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-13 复核）",
      "支持银行卡、加密货币（BTC/USDT）等充值",
      "有客服支持（未收到码可凭订单号联系）",
      "非 VoIP 运营商号码，价格公开（美国线路 $0.02 起）"
    ],
    "status": "ok",
    "url": "https://getvirtualnum.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "欧美游戏卡密商城：Steam/PS/Xbox/Nintendo 游戏key、礼品卡与游戏点数，邮件交付代码。",
    "down_days": 0,
    "name": "ONESpot.gg",
    "products": [
      {
        "buy_url": "https://onespot.gg/p/prison-architect?lang=en",
        "currency": "USD",
        "name": "Prison Architect Steam Key",
        "pid": "steam-key",
        "price": 2.68,
        "pverified": "2027-01-02",
        "spec": "GLOBAL 区服，邮件交付",
        "stock": true
      }
    ],
    "risks": [
      "2026-12 刚上线（Product Hunt 发布），运营年限短、无第三方口碑佐证",
      "礼品卡有国家/区域限制，下单前须核对账号地区"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效，商品页可打开（2026-12-14 复核）",
      "支持银行卡/PayPal 与 USDT/BTC 付款",
      "未揭码代码 7 天可退、无效码换货或退款",
      "邮件客服，页面标注区域限制"
    ],
    "status": "ok",
    "url": "https://onespot.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "流媒体与AI订阅折扣商城：Netflix、Spotify、ChatGPT Plus、Claude Pro 等低价订阅及礼品卡。",
    "down_days": 0,
    "name": "BuyOTTplus",
    "products": [
      {
        "buy_url": "https://buyottplus.com/",
        "currency": "USD",
        "name": "Netflix 私有账号",
        "pid": "netflix",
        "price": 4.45,
        "pverified": "2027-01-02",
        "spec": "新私有账号，月付起价",
        "stock": true
      },
      {
        "buy_url": "https://buyottplus.com/",
        "currency": "USD",
        "name": "Spotify Premium",
        "pid": "spotify",
        "price": 3.1,
        "pverified": "2027-01-02",
        "spec": "开通到自有账号，月付起价",
        "stock": true
      },
      {
        "buy_url": "https://buyottplus.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 5.4,
        "pverified": "2027-01-02",
        "spec": "开通到自有账号，月付起价",
        "stock": true
      }
    ],
    "risks": [
      "仅支持加密货币充值余额（最低40美元），余额不可提现",
      "运营年限与第三方口碑无佐证",
      "低价订阅/成品账号违反平台条款，有封号与订阅被收回风险"
    ],
    "score": 15,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-14 复核）",
      "首页明码标价并标注交付方式（自有账号开通/新账号/代码）",
      "订单问题可申请修复、换货或退回余额"
    ],
    "status": "ok",
    "url": "https://buyottplus.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI订阅代充与成品号：ChatGPT Plus/Pro、Claude 成品号、Midjourney、Gemini，USDT付款。",
    "down_days": 0,
    "name": "Admall",
    "products": [
      {
        "buy_url": "https://admallai.com/",
        "currency": "USD",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 16,
        "pverified": "2026-12-15",
        "spec": "自有账号开通或独享成品号，月付",
        "stock": true
      },
      {
        "buy_url": "https://admallai.com/",
        "currency": "USD",
        "name": "ChatGPT Pro 5X 代充",
        "pid": "gpt-pro",
        "price": 87,
        "pverified": "2026-12-16",
        "spec": "自有账号开通，月付",
        "stock": true
      }
    ],
    "risks": [
      "仅 USDT 付款、经 Telegram 下单，无站内担保交易",
      "运营年限与第三方口碑无佐证",
      "代充/成品号违反平台条款，有封号风险"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-14 复核）",
      "Telegram 人工客服报价交付",
      "承诺开通失败全额退 USDT"
    ],
    "status": "ok",
    "url": "https://admallai.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini 代充与成品号商城，微信支付宝付款、微信人工客服办理。",
    "down_days": 0,
    "name": "PlusDodo",
    "products": [
      {
        "buy_url": "https://plusdodo.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 169,
        "pverified": "2027-01-02",
        "spec": "原账号代充，月付，质保30天",
        "stock": true
      },
      {
        "buy_url": "https://plusdodo.com/",
        "currency": "CNY",
        "name": "Claude Pro 代充",
        "pid": "claude",
        "price": 249,
        "pverified": "2027-01-02",
        "spec": "原账号代充，月付，质保30天",
        "stock": true
      },
      {
        "buy_url": "https://plusdodo.com/",
        "currency": "CNY",
        "name": "Google AI Pro 代充",
        "pid": "gemini-pro",
        "price": 168,
        "pverified": "2027-01-02",
        "spec": "Gemini 会员月卡，充自有账号",
        "stock": true
      }
    ],
    "risks": [
      "运营年限、ICP备案与第三方口碑未核实",
      "代充/成品号违反平台条款，有封号风险（封号不在质保范围）"
    ],
    "score": 35,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-14 复核）",
      "支持支付宝/微信付款，明码标价",
      "微信一对一人工客服",
      "充值失败全额退款、订阅质保30天"
    ],
    "status": "ok",
    "url": "https://plusdodo.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI会员代充与独享成品号商城：ChatGPT、Claude、Gemini、Grok 原号直充与成品号。",
    "down_days": 0,
    "name": "AIsubOne",
    "products": [],
    "risks": [
      "首页未抓到具体商品价格（JS货架），下单前须核对商品页",
      "成品号多款显示暂时缺货",
      "代充/成品号违反平台条款，有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效，首页可打开（2026-12-14 复核）",
      "支持微信/支付宝直付、免登录下单",
      "质保规则分商品公示，原号直充30天质保"
    ],
    "status": "ok",
    "url": "https://www.aisubone.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Go/Plus/Pro 代充与成品号小站，扫码付款、客服微信售后。",
    "down_days": 0,
    "name": "知元AI直充站",
    "products": [
      {
        "buy_url": "https://zhiyuancz.com/plus",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 149,
        "pverified": "2027-01-02",
        "spec": "原账号月付，有质保版",
        "stock": true
      },
      {
        "buy_url": "https://zhiyuancz.com/plus",
        "currency": "CNY",
        "name": "ChatGPT Pro 10x 代充",
        "pid": "gpt-pro",
        "price": 780,
        "pverified": "2027-01-02",
        "spec": "原账号月付，有质保",
        "stock": true
      }
    ],
    "risks": [
      "运营年限、ICP备案与第三方口碑未核实",
      "代充/成品号违反平台条款，有封号风险"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效，商品页可打开（2026-12-14 复核）",
      "套餐明码标价，区分质保/无质保",
      "客服微信在线响应（白天时段）"
    ],
    "status": "ok",
    "url": "https://zhiyuancz.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "香港游戏代充小站：原神、星穹铁道、鸣潮等13款游戏点数代充，WhatsApp下单。",
    "down_days": 0,
    "name": "Kunru Topup 香港游戏代充",
    "products": [
      {
        "buy_url": "https://kunrutopup.com/guide/",
        "currency": "HKD",
        "name": "原神代充（国际服·港澳台）",
        "pid": "game-account",
        "price": 130,
        "pverified": "2027-01-02",
        "spec": "最高档点数，登录制代充",
        "stock": true
      },
      {
        "buy_url": "https://kunrutopup.com/guide/",
        "currency": "HKD",
        "name": "崩坏：星穹铁道代充（国际服·港澳台）",
        "pid": "game-account",
        "price": 580,
        "pverified": "2027-01-02",
        "spec": "最高档点数，登录制代充",
        "stock": true
      }
    ],
    "risks": [
      "个人小站，运营年限与第三方口碑无佐证，最低落单HK$100",
      "登录制代充需登录账号，有游戏厂商风控/封号风险"
    ],
    "score": 25,
    "signals": [
      "HTTPS 有效，价目页可打开（2026-12-14 复核）",
      "公开价目表并标注区服与交付方式",
      "支持 PayMe/FPS/AlipayHK/支付宝/微信/USDT",
      "未交付承诺原路退款"
    ],
    "status": "ok",
    "url": "https://kunrutopup.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号交易市场：Roblox、Fortnite、Minecraft、Valorant 等账号买卖，平台担保。",
    "down_days": 0,
    "name": "bl4nk Market",
    "products": [],
    "risks": [
      "运营年限与第三方口碑未核实",
      "买卖游戏账号违反游戏厂商条款，有封号与找回风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效，账号分类页可打开（2026-12-14 复核）",
      "支持银行卡/Apple Pay/Google Pay/Cash App/加密货币",
      "48小时买家保护，确认收货后才放款给卖家",
      "站内实时聊天与客服支持"
    ],
    "status": "ok",
    "url": "https://bl4nkmarket.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "中文企业级自动发卡平台，商户开店后自动交付卡密，支持资金直清与投诉中心",
    "down_days": 0,
    "name": "趣卡铺",
    "products": [],
    "risks": [
      "ICP/EDI 资质未见具体备案号佐证",
      "站内 SEO 文章较多，第三方口碑未核实",
      "商户资金与结算规则以平台条款为准"
    ],
    "score": 40,
    "signals": [
      "HTTPS 首页实测可打开",
      "首页自称拥有 ICP、EDI 等资质（未见备案号）",
      "支持微信支付等多支付通道",
      "设有投诉中心与卡密查询入口"
    ],
    "status": "ok",
    "url": "https://www.qukapu.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "用 USDT/BTC 等加密货币购买 Apple、Steam、Netflix 等品牌礼品卡的商城",
    "down_days": 0,
    "name": "GiftKoin",
    "products": [],
    "risks": [
      "仅支持加密货币付款，无主流法币支付",
      "礼品卡交付后不可退货",
      "运营年限与第三方口碑未核实",
      "注意礼品卡地区锁定"
    ],
    "score": 30,
    "signals": [
      "HTTPS 首页实测可打开",
      "页面称卡密源自官方渠道、链上确认后数分钟交付",
      "设有客服支持说明，缺陷卡可联系处理"
    ],
    "status": "ok",
    "url": "https://giftkoin.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "用 BTC/USDT 等加密货币购买 110+ 品牌礼品卡与代金券的商城，自动邮件交付",
    "down_days": 0,
    "name": "CardBix",
    "products": [],
    "risks": [
      "全站普遍标注 5%-10% OFF，折扣口径需下单时核对",
      "仅支持加密货币付款",
      "未见退款政策与第三方口碑佐证",
      "礼品卡面值区间非售价，未采集价格"
    ],
    "score": 20,
    "signals": [
      "HTTPS 商城页实测可打开",
      "在售 Apple、Steam Wallet、Netflix、Spotify 等礼品卡",
      "页面称付款确认后自动交付到邮箱"
    ],
    "status": "ok",
    "url": "https://www.cardbix.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro、Claude、Gemini Pro 等 AI 订阅代充与 CDK 激活站，支持支付宝/微信/USDT",
    "down_days": 0,
    "name": "苏哲AI",
    "products": [
      {
        "buy_url": "https://suzhe.ai/en/ai-compare",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 119,
        "pverified": "2027-01-02",
        "spec": "1个月·CDK激活",
        "stock": true
      },
      {
        "buy_url": "https://suzhe.ai/en/ai-compare",
        "currency": "CNY",
        "name": "Gemini Pro CDK",
        "pid": "gemini-pro",
        "price": 11,
        "pverified": "2027-01-02",
        "spec": "3个月",
        "stock": false
      },
      {
        "buy_url": "https://suzhe.ai/en/ai-compare",
        "currency": "CNY",
        "name": "ChatGPT Pro 10X 代充",
        "pid": "gpt-pro",
        "price": 675,
        "pverified": "2027-01-02",
        "spec": "1个月·CDK激活",
        "stock": true
      }
    ],
    "risks": [
      "代充/成品号违反平台条款，有封号风险",
      "账号封禁不在质保范围内",
      "第三方口碑未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS 首页实测可打开",
      "页面自称稳定运营 1 年",
      "支持支付宝、微信支付与 USDT (BEP20)",
      "订阅类商品质保 1 个月，掉订阅按剩余天数退差价"
    ],
    "status": "ok",
    "url": "https://suzhe.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "法国订阅合租平台，Netflix、Spotify、Disney+ 等 700+ 服务席位分摊，买家保护退款",
    "down_days": 0,
    "name": "Sharesub",
    "products": [
      {
        "buy_url": "https://www.sharesub.com/en-CA",
        "currency": "USD",
        "name": "Netflix 合租席位",
        "pid": "netflix",
        "price": 8.58,
        "pverified": "2027-01-02",
        "spec": "月付",
        "stock": true
      },
      {
        "buy_url": "https://www.sharesub.com/en-CA",
        "currency": "USD",
        "name": "Spotify 合租席位",
        "pid": "spotify",
        "price": 6.42,
        "pverified": "2027-01-02",
        "spec": "月付",
        "stock": true
      }
    ],
    "risks": [
      "合租席位违反部分流媒体平台条款，有封号/清退风险",
      "席位来自其他用户，稳定性取决于组织者",
      "欧洲市场为主，地区可用性需确认"
    ],
    "score": 55,
    "signals": [
      "HTTPS 首页实测可打开",
      "页面称 90 万+ 用户，Trustpilot/Google 评分 4.5/5（6000+ 评价）",
      "PSD2 合规支付，服务费含在标价内",
      "买家保护计划：订阅不可用可免费退款，团队 24 小时内处理纠纷"
    ],
    "status": "ok",
    "url": "https://www.sharesub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "面向经销商的游戏代充批发平台，200+ 游戏与 100+ 礼品卡品牌，USDT 余额按玩家 ID 直充",
    "down_days": 0,
    "name": "RechargeGames",
    "products": [],
    "risks": [
      "仅支持 USDT (TRC20/BEP20) 付款",
      "面向经销商批发，个人买家需自行注册下单",
      "运营年限与第三方口碑未核实",
      "第三方代充有游戏厂商风控风险"
    ],
    "score": 35,
    "signals": [
      "HTTPS 首页实测可打开",
      "页面称 2500+ 经销商、2026 年交付 19000+ 订单",
      "Telegram 客服支持",
      "交付失败全额退回余额"
    ],
    "status": "ok",
    "url": "https://rechargegame.games/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "2017 年起运营的游戏金币与代充站，EA FC 金币、PUBG UC、Free Fire 钻石等直充",
    "down_days": 0,
    "name": "WhatsGaming",
    "products": [],
    "risks": [
      "游戏金币交易违反游戏厂商条款，有封号风险",
      "Comfort Trade 需临时提供账号登录信息",
      "第三方代充有厂商风控风险"
    ],
    "score": 75,
    "signals": [
      "HTTPS 首页实测可打开",
      "页面称 2017 年运营至今，交付 408000+ 订单",
      "Trustpilot 评分 4.8/5",
      "支持 PayPal、银行卡、Apple Pay、支付宝/微信等 15 种支付",
      "24/7 在线客服与 WhatsApp",
      "72 小时保障：未到账全额退款或重发"
    ],
    "status": "ok",
    "url": "https://whatsgaming.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Windows/Office 软件激活密钥商城，邮件自动发货",
    "down_days": 0,
    "name": "Keysoff",
    "products": [
      {
        "buy_url": "https://www.keysoff.com/w-11-pro-cd-key-1pc.html",
        "currency": "USD",
        "name": "Windows 11 Pro 密钥",
        "pid": "windows-key",
        "price": 17.94,
        "pverified": "2027-01-02",
        "spec": "1 PC",
        "stock": true
      },
      {
        "buy_url": "https://www.keysoff.com/w-10-h-cd-key-32-64-bit-1-pc.html",
        "currency": "USD",
        "name": "Windows 10 Home 密钥",
        "pid": "windows-key",
        "price": 9.49,
        "pverified": "2027-01-02",
        "spec": "1 PC",
        "stock": true
      }
    ],
    "risks": [
      "低价 OEM/零售密钥来源不透明，激活失效或需电话激活的可能存在",
      "公司信息与退款条款在公开页面不完整"
    ],
    "score": 55,
    "signals": [
      "HTTPS",
      "Netcraft 记录站点 2020 年 9 月已存在，运营超 3 年",
      "Trustpilot 有该站评价页",
      "客服邮箱 service@keysoff.com（Trustpilot 公司信息页实见）",
      "商品页实见 Win 11 Pro 密钥在售"
    ],
    "status": "ok",
    "url": "https://www.keysoff.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "批量出售老 Gmail PVA 账号（3 个月至 2014 年注册）",
    "down_days": 0,
    "name": "TheSMMExpert",
    "products": [
      {
        "buy_url": "https://thesmmexpert.co/service/buy-gmail-accounts/",
        "currency": "USD",
        "name": "Gmail 老号（约12个月）",
        "pid": "gmail",
        "price": 60,
        "pverified": "2027-01-02",
        "spec": "约12个月 PVA 10个装",
        "stock": true
      },
      {
        "buy_url": "https://thesmmexpert.co/service/buy-gmail-accounts/",
        "currency": "USD",
        "name": "Gmail 老号（约3个月）",
        "pid": "gmail",
        "price": 10,
        "pverified": "2027-01-02",
        "spec": "约3个月 PVA 2个装",
        "stock": true
      }
    ],
    "risks": [
      "买卖 Gmail 账号违反 Google 条款，有封号风险",
      "更换窗口仅 24 小时，过期不受理",
      "支付方式未在商品页明示"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "页面自称从事社媒营销超 14 年",
      "24/7 真人在线客服（页面实见）",
      "24 小时内坏号免费更换",
      "价格表完整公开（按账号年龄与数量）"
    ],
    "status": "ok",
    "url": "https://thesmmexpert.co/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟手机号接码平台，按条付费收验证码",
    "down_days": 0,
    "name": "SMSPin",
    "products": [
      {
        "buy_url": "https://smspin.io/buy/beem",
        "currency": "USD",
        "name": "Beem 接码号",
        "pid": "sms-number",
        "price": 0.18,
        "pverified": "2027-01-02",
        "spec": "美国 一次性 20分钟",
        "stock": true
      }
    ],
    "risks": [
      "运营年限与第三方口碑未核实",
      "虚拟号可能被目标平台拒绝或封号，违反部分平台条款"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支持银行卡与加密货币（USDT/BTC/ETH）充值",
      "收不到码自动退款到余额",
      "工单客服（页面实见 contact support）",
      "价格表公开并标注库存国家数"
    ],
    "status": "ok",
    "url": "https://smspin.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟手机号接码平台，148 国一次性验证码号码",
    "down_days": 0,
    "name": "SMSRec",
    "products": [
      {
        "buy_url": "https://smsrec.com/services/twitter/",
        "currency": "USD",
        "name": "X/Twitter 接码号",
        "pid": "sms-number",
        "price": 0.47,
        "pverified": "2027-01-02",
        "spec": "美国 一次性",
        "stock": true
      }
    ],
    "risks": [
      "运营年限与第三方口碑未核实",
      "一次性号码之后可能被复用",
      "虚拟号可能被目标平台拒绝或封号，违反部分平台条款"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "公开目录页实见各国价格与库存（148 国）",
      "20 分钟内收不到码自动退回余额",
      "搜索实见支持银行卡与加密货币付款、最低充值 $3"
    ],
    "status": "ok",
    "url": "https://smsrec.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "批量出售 Gmail PVA 账号（新号与老号）",
    "down_days": 0,
    "name": "AccountPVA",
    "products": [
      {
        "buy_url": "http://accountpva.com/buy-gmail-accounts",
        "currency": "USD",
        "name": "Gmail PVA 账号",
        "pid": "gmail",
        "price": 24.9,
        "pverified": "2027-01-02",
        "spec": "10个装",
        "stock": true
      }
    ],
    "risks": [
      "商品页为 HTTP 非 HTTPS",
      "买卖 Gmail 账号违反 Google 条款，有封号风险",
      "销量与评分均为站方自述，未见第三方口碑",
      "运营年限未核实"
    ],
    "score": 20,
    "signals": [
      "支持银行卡/PayPal/加密货币/CashApp 付款（页面实见）",
      "72 小时坏号免费更换",
      "价格表完整公开（按数量阶梯）"
    ],
    "status": "ok",
    "url": "http://accountpva.com/buy-gmail-accounts",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini等AI会员双店实时比价与下单导航，链动小铺与16688担保交易",
    "down_days": 0,
    "name": "梦泽AI Mengze",
    "products": [
      {
        "buy_url": "https://compare.mengzeshop.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 55,
        "pverified": "2027-01-02",
        "spec": "25-30天长质保款起价",
        "stock": true
      },
      {
        "buy_url": "https://compare.mengzeshop.com/",
        "currency": "CNY",
        "name": "Claude Pro/Max",
        "pid": "claude",
        "price": 156.2,
        "pverified": "2027-01-02",
        "spec": "25-30天长质保款起价",
        "stock": true
      },
      {
        "buy_url": "https://compare.mengzeshop.com/",
        "currency": "CNY",
        "name": "海外独立邮箱",
        "pid": "gmail",
        "price": 0.65,
        "pverified": "2027-01-02",
        "spec": "长质保款起价",
        "stock": true
      }
    ],
    "risks": [
      "本站仅作选品导航不经手付款，售后以原店条款为准",
      "买卖账号/代充违反平台条款有封号风险",
      "低价款多为短质保或成品号，下单前须核对质保范围"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "双店1108款在售SKU实时比价（2026-12-17核验）",
      "下单直达链动/16688官方发卡页担保交易",
      "25-30天长质保款单独标注"
    ],
    "status": "ok",
    "url": "https://mengzeshop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Claude/Gemini直充、成品号与合租车位小店，Telegram客服",
    "down_days": 0,
    "name": "ErnestAI小店",
    "products": [
      {
        "buy_url": "https://ernestai.top/",
        "currency": "CNY",
        "name": "ChatGPT Plus直充",
        "pid": "gpt-plus",
        "price": 138,
        "pverified": "2026-12-17",
        "spec": "月付·30天质保",
        "stock": true
      },
      {
        "buy_url": "https://ernestai.top/",
        "currency": "CNY",
        "name": "Claude Pro直充",
        "pid": "claude",
        "price": 159,
        "pverified": "2026-12-17",
        "spec": "月卡",
        "stock": true
      }
    ],
    "risks": [
      "个人小店，运营时长与备案未公开",
      "买卖账号/合租车位违反平台条款有封号风险",
      "部分商品只保首登/只保开通"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "首页在售Plus直充/Claude Pro/Gemini Pro等并标库存",
      "Telegram客服（9:00-22:00）",
      "主力款30天质保"
    ],
    "status": "ok",
    "url": "https://ernestai.top/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "美国软件授权零售商，Windows/Office/Server等许可证电子交付",
    "down_days": 0,
    "name": "DirectDeals",
    "products": [],
    "risks": [
      "偏企业/IT采购，个人零售价不占优势",
      "OEM/零售/批量授权类型须下单前确认"
    ],
    "score": 75,
    "signals": [
      "HTTPS",
      "1999年运营至今（27年）",
      "自称多家厂商授权经销、仅售正版授权",
      "Visa/Mastercard/Amex/PayPal",
      "电话与邮箱客服",
      "第三方评测提及30天退款与失效key更换"
    ],
    "status": "ok",
    "url": "https://directdeals.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Windows/Office/Server软件许可证key零售，邮件交付",
    "down_days": 9,
    "name": "Official Keys Hub",
    "products": [],
    "risks": [
      "运营时长与支付方式首页未公开",
      "低价软件key多为灰色授权渠道，有失效风险",
      "连续9天无法访问（HTTPError: HTTP Error 402: HTTP Error 402: Payment Required）"
    ],
    "score": 0,
    "signals": [
      "HTTPS",
      "首页在售Windows 11 Pro/Office 2024等key",
      "30天退款保证",
      "24/7邮件客服"
    ],
    "status": "down",
    "url": "https://www.officialkeyshub.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "全球游戏充值、礼品卡与游戏key商城，UID直充与卡密交付",
    "down_days": 0,
    "name": "Lotkeys",
    "products": [],
    "risks": [
      "礼品卡有区域限制，买错区无法兑换",
      "退款政策未在本轮核验"
    ],
    "score": 55,
    "signals": [
      "HTTPS",
      "Trustpilot评价自2024-01起（运营>1年）",
      "Visa/Mastercard/PayPal及本地支付",
      "24/7客服（第三方榜单）",
      "爱尔兰都柏林公司地址与支持邮箱公开"
    ],
    "status": "ok",
    "url": "https://www.lotkeys.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "一次性与1-14天租用虚拟手机号接码，200+国家非VoIP号码",
    "down_days": 0,
    "name": "smsdex",
    "products": [
      {
        "buy_url": "https://smsdex.com/",
        "currency": "USD",
        "name": "一次性接码号码",
        "pid": "sms",
        "price": 0.2,
        "pverified": "2027-01-02",
        "spec": "单次验证码·起价",
        "stock": true
      }
    ],
    "risks": [
      "运营时长未公开",
      "租用号码预付不退款",
      "虚拟号接码可能违反目标平台条款，有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "银行卡与加密货币充值（最低$1）",
      "一次性号码未收到码自动退款到余额",
      "200+国家/1200+应用"
    ],
    "status": "ok",
    "url": "https://smsdex.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini/Grok 代充与成品号，支付宝/微信/USDT 付款，卡密自动交付，可开国内发票",
    "down_days": 0,
    "name": "365BuyGPT",
    "products": [],
    "risks": [
      "第三方代充/成品号违反平台条款有封号风险",
      "商品页未直接显示售价，下单前需核对"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/微信/USDT 主流支付",
      "客服支持",
      "代充30天质保、掉会员退未用天数"
    ],
    "status": "ok",
    "url": "https://www.365buygpt.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini/Grok 原账号代充与成品号，站内扫码付款，支持开发票与对公打款",
    "down_days": 0,
    "name": "ChatGPT直充站",
    "products": [
      {
        "buy_url": "https://www.chatgqt.pro/buy?sku=LIST-000001",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 149,
        "pverified": "2027-01-02",
        "spec": "月付·有质保（30天）",
        "stock": true
      }
    ],
    "risks": [
      "第三方代充/成品号违反平台条款有封号风险",
      "质保期内掉会员退款扣20%服务费后按天折算"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "站内扫码付款",
      "客服（每日9:00-24:00）",
      "30天质保与按天折算退款规则明示"
    ],
    "status": "ok",
    "url": "https://www.chatgqt.pro/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字礼品卡与游戏 CD Key 商城，Visa/Mastercard 付款，码在账户内即时交付",
    "down_days": 0,
    "name": "Gift Cards Heaven",
    "products": [],
    "risks": [
      "新站，运营时长与第三方口碑未核实",
      "注意卡密兑换地区限制"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "Visa/Mastercard 主流支付",
      "欧盟工作时间人工客服",
      "14天内可申请退款（站内说明）"
    ],
    "status": "ok",
    "url": "https://gift-cards-heaven.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "PC 游戏官方 Key 商城（IDLGAMES OÜ 运营），数千款 Steam 等平台激活码，分钟级交付",
    "down_days": 0,
    "name": "Gamesporium",
    "products": [],
    "risks": [
      "注意 Key 激活地区限制",
      "已揭示/已兑换的 Key 不可退款"
    ],
    "score": 45,
    "signals": [
      "HTTPS",
      "客服邮箱与联系表单",
      "14天退款政策（未揭示Key）",
      "第三方比价站收录（LootCue/SlashKeys）"
    ],
    "status": "ok",
    "url": "https://gamesporium.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "巴西游戏充值与礼品卡平台，原神/崩铁/绝区零/鸣潮等 UID 直充，Pix/银行卡/加密货币付款",
    "down_days": 0,
    "name": "RR Store",
    "products": [],
    "risks": [
      "部分游戏需提供账号密码代充，有账号安全风险",
      "以巴西市场为主，支付方式对国内用户不友好"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "Pix/信用卡/借记卡/加密货币支付",
      "客服支持",
      "站内明示退款政策与公司注册信息"
    ],
    "status": "ok",
    "url": "https://rrstore.pro/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "手游货币 UID 直充（Mobile Legends 钻石/PUBG UC/原神创世结晶等），只填玩家ID，加密货币付款",
    "down_days": 0,
    "name": "BuyGameCredits",
    "products": [
      {
        "buy_url": "https://buygamecredits.cc/",
        "currency": "USD",
        "name": "PUBG Mobile UC 直充",
        "pid": "game-currency",
        "price": 7.99,
        "pverified": "2027-01-02",
        "spec": "660 UC",
        "stock": true
      },
      {
        "buy_url": "https://buygamecredits.cc/",
        "currency": "USD",
        "name": "Mobile Legends Diamonds 直充",
        "pid": "mlbb-diamonds",
        "price": 15.99,
        "pverified": "2027-01-02",
        "spec": "1160 Diamonds",
        "stock": true
      }
    ],
    "risks": [
      "仅支持加密货币付款",
      "单笔订单最低40美元",
      "新站，运营时长与口碑未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "UID直充不需游戏密码"
    ],
    "status": "ok",
    "url": "https://buygamecredits.cc/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "临时手机号接码平台，200个应用/204个国家，收到验证码才扣费，PayPal/银行卡/加密货币充值",
    "down_days": 0,
    "name": "FreeSmsOtp",
    "products": [
      {
        "buy_url": "https://freesmsotp.com/",
        "currency": "USD",
        "name": "SMS 接码号码",
        "pid": "sms-verify",
        "price": 4.01,
        "pverified": "2027-01-02",
        "spec": "单次激活起价（收到码才扣费）",
        "stock": true
      }
    ],
    "risks": [
      "单次激活号码不可长期找回账号",
      "起价明显高于同类接码平台"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "PayPal/银行卡/加密货币主流支付",
      "账户内客服工单",
      "未收到码不扣费、未用余额可退"
    ],
    "status": "ok",
    "url": "https://freesmsotp.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码接码平台，145个国家/1255个服务，支持 API，加密货币充值，20分钟无码自动退款",
    "down_days": 0,
    "name": "SNSSIM",
    "products": [
      {
        "buy_url": "https://snssim.com/",
        "currency": "USD",
        "name": "OpenAI 接码号码",
        "pid": "sms-verify",
        "price": 0.0231,
        "pverified": "2027-01-02",
        "spec": "76个国家起价",
        "stock": true
      }
    ],
    "risks": [
      "仅支持加密货币充值且最低充值40美元",
      "号码仅20分钟有效"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "20分钟未收到码自动全额退回余额"
    ],
    "status": "ok",
    "url": "https://snssim.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Claude Pro/Spotify等订阅低价代开通，邮件交付",
    "down_days": 0,
    "name": "DIGILAX",
    "products": [
      {
        "buy_url": "https://digilax.shop/product/chatgpt-plus-1-month",
        "currency": "USD",
        "name": "ChatGPT Plus",
        "pid": "gpt-plus",
        "price": 10.99,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": false
      },
      {
        "buy_url": "https://digilax.shop/product/claude-pro-1-month",
        "currency": "EUR",
        "name": "Claude Pro",
        "pid": "claude",
        "price": 29.99,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://digilax.shop/product/spotify-premium-1-month",
        "currency": "USD",
        "name": "Spotify Premium",
        "pid": "spotify",
        "price": 4.99,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "非官方渠道，订阅开通违反平台条款有封号/掉订阅风险",
      "个人小店，无第三方口碑证据"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "银行卡支付",
      "WhatsApp/Telegram客服",
      "全程质保替换或退款"
    ],
    "status": "ok",
    "url": "https://digilax.shop/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini/Grok代充与成品号，支持支付宝/USDT",
    "down_days": 0,
    "name": "Brioi Store",
    "products": [
      {
        "buy_url": "https://shop.brioi.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus代充",
        "pid": "gpt-plus",
        "price": 128,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://shop.brioi.com/",
        "currency": "CNY",
        "name": "Claude Pro成品号",
        "pid": "claude",
        "price": 309,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://shop.brioi.com/",
        "currency": "CNY",
        "name": "ChatGPT Pro 5x代充",
        "pid": "gpt-pro",
        "price": 669,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "非官方渠道，买卖账号违反平台条款有封号风险",
      "成品号仅保首次登录"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/USDT/银行卡支付",
      "自动发卡",
      "30天订阅质保"
    ],
    "status": "ok",
    "url": "https://shop.brioi.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Netflix/Spotify/ChatGPT Plus等400+订阅折扣转售市场",
    "down_days": 0,
    "name": "AscenraSubs",
    "products": [
      {
        "buy_url": "https://ascenrasubs.com/",
        "currency": "USD",
        "name": "Netflix Premium",
        "pid": "netflix",
        "price": 4.99,
        "pverified": "2027-01-02",
        "spec": "1个月起",
        "stock": true
      },
      {
        "buy_url": "https://ascenrasubs.com/",
        "currency": "USD",
        "name": "Spotify Premium",
        "pid": "spotify",
        "price": 2.99,
        "pverified": "2027-01-02",
        "spec": "1个月起",
        "stock": true
      }
    ],
    "risks": [
      "非官方渠道，买卖账号违反平台条款有封号风险",
      "无第三方口碑证据，价格为起价"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "站内结账"
    ],
    "status": "ok",
    "url": "https://ascenrasubs.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Netflix/Spotify等流媒体订阅与各类验证账号售卖",
    "down_days": 0,
    "name": "BuyVerifiedAccounts",
    "products": [
      {
        "buy_url": "https://buyverifiedaccounts.com/category/video-music-memberships",
        "currency": "USD",
        "name": "Netflix Premium 4K账号",
        "pid": "netflix",
        "price": 7.9,
        "pverified": "2027-01-02",
        "spec": "30天/28天质保",
        "stock": true
      },
      {
        "buy_url": "https://buyverifiedaccounts.com/category/video-music-memberships",
        "currency": "USD",
        "name": "Spotify Premium激活链接",
        "pid": "spotify",
        "price": 4.9,
        "pverified": "2027-01-02",
        "spec": "3个月",
        "stock": true
      }
    ],
    "risks": [
      "非官方渠道，买卖账号违反平台条款有封号风险",
      "标准质保仅60分钟"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "数字交付",
      "28天质保商品"
    ],
    "status": "ok",
    "url": "https://buyverifiedaccounts.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "礼品卡/Steam密钥/游戏充值B2B批发平台，USDT充值自动发货",
    "down_days": 0,
    "name": "SkyZiro",
    "products": [],
    "risks": [
      "B2B批发不零售，价格需申请后可见",
      "仅USDT充值"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "自动发货",
      "Telegram客服",
      "API供货"
    ],
    "status": "ok",
    "url": "https://skyziro.shop/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "38款游戏账号交易市场，10-14天买家保护",
    "down_days": 0,
    "name": "AtlasLoot",
    "products": [],
    "risks": [
      "买卖游戏账号违反游戏条款有封号/找回风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "买家保护10-14天",
      "卖家托管放款"
    ],
    "status": "ok",
    "url": "https://atlasloot.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "Fortnite/Valorant/GTA V等游戏账号市场，自动校验即时交付",
    "down_days": 0,
    "name": "Rage Market",
    "products": [],
    "risks": [
      "买卖游戏账号违反游戏条款有封号风险",
      "退款仅退站内余额",
      "质保仅24小时"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "客服工单",
      "24小时质保",
      "凭证加密存储"
    ],
    "status": "ok",
    "url": "https://rage.market/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "150+国家虚拟号码接码，一次性OTP与长期租号",
    "down_days": 0,
    "name": "textlix",
    "products": [],
    "risks": [
      "虚拟号码可能被平台风控拦截",
      "无第三方口碑证据"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "银行卡/加密支付",
      "无码自动退款",
      "实时成功率展示"
    ],
    "status": "ok",
    "url": "https://www.textlix.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro 与 Gemini 代充站，支付宝扫码、提交 Session 自动开通到自有账号",
    "down_days": 0,
    "name": "ProdClub",
    "products": [
      {
        "buy_url": "https://prodclub.ai/offers/chatgpt-pro-10x-1m",
        "currency": "CNY",
        "name": "ChatGPT Pro 10x 代充",
        "pid": "gpt-pro",
        "price": 800,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "代充违反平台条款有封号风险，违规使用封号不售后",
      "需提交登录 Session，存在账号安全风险",
      "运营年限与第三方口碑未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/USDT 付款",
      "页面明示联系客服",
      "30 天售后条款"
    ],
    "status": "ok",
    "url": "https://prodclub.ai/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude Pro/Max 代充与成品号商店，支持支付宝和微信付款",
    "down_days": 0,
    "name": "CZGPT",
    "products": [
      {
        "buy_url": "https://www.czgptai.com/claude-checkout-selection",
        "currency": "CNY",
        "name": "Claude Pro 充值",
        "pid": "claude",
        "price": 188,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "账号买卖与代充违反平台条款有封号风险",
      "页面明示全系套餐不保封号",
      "多款商品缺货，运营年限与第三方口碑未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "支付宝/微信付款",
      "页面明示客服支持"
    ],
    "status": "ok",
    "url": "https://www.czgptai.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 订阅代充与 API 额度站，售 Cursor/Midjourney/Gemini/ChatGPT/Claude 充值，支持卡、支付宝、微信与加密货币",
    "down_days": 0,
    "name": "TokenSpark",
    "products": [],
    "risks": [
      "第三方代充违反平台条款有封号风险",
      "退款政策未在所核页面明示",
      "运营年限与第三方口碑未核实，Midjourney 商品价未在页面渲染故未采集"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "信用卡/支付宝/微信付款",
      "客服邮箱 info@tokenspark.app"
    ],
    "status": "ok",
    "url": "https://tokenspark.app/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码接码服务，单次验证租号，支持 Visa/Mastercard 与 USDT 充值",
    "down_days": 0,
    "name": "MarioSMS",
    "products": [],
    "risks": [
      "部分服务/国家需先做身份验证",
      "虚拟号码可能被目标平台拒绝，账号有被封风险",
      "运营年限未核实，评价为站内自述"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "Visa/Mastercard 付款",
      "无码自动退款",
      "站内宣称 4.8 分/1240 条评价（非第三方核实）"
    ],
    "status": "ok",
    "url": "https://mariosms.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码接码平台，宣称 206+ 国家 961+ 服务，加密货币充值、按次付费",
    "down_days": 0,
    "name": "5totp",
    "products": [],
    "risks": [
      "仅加密货币/兑换码充值，不支持银行卡",
      "客服方式与运营年限未核实",
      "虚拟号码可能被目标平台拒绝，账号有被封风险"
    ],
    "score": 20,
    "signals": [
      "HTTPS",
      "无码自动退款到余额",
      "页面明示实时价格与库存"
    ],
    "status": "ok",
    "url": "https://5totp.com/en",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "主售低价全球版Steam激活码，付款后邮件即时发码的小型卡密商城",
    "down_days": 0,
    "name": "JTG Gaming",
    "products": [
      {
        "buy_url": "https://jtggaming.com/shop/batman-arkham-knight-premium-edition-steam-key/",
        "currency": "USD",
        "name": "Batman Arkham Knight Premium Edition Steam Key",
        "pid": "steam-key",
        "price": 4.99,
        "pverified": "2027-01-02",
        "spec": "全球版 Premium Edition",
        "stock": true
      }
    ],
    "risks": [
      "小型独立站，第三方口碑证据有限",
      "抽查商品页评价为0条",
      "深折扣激活码需核对区服与来源"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "站内称运营者为2011年起的长期eBay卖家",
      "商品页明示即时发货与买家保障"
    ],
    "status": "ok",
    "url": "https://jtggaming.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "自称2017年起售卖手工练级游戏账号，主营英雄联盟排位就绪号，经G2G托管付款",
    "down_days": 0,
    "name": "AgataSmurf",
    "products": [
      {
        "buy_url": "https://agatasmurf.com/league-of-legends-account/",
        "currency": "USD",
        "name": "League of Legends Unranked BE Account",
        "pid": "game-account",
        "price": 16,
        "pverified": "2027-01-02",
        "spec": "RU区 30000+蓝色精粹起价",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反Riot服务条款，有封号风险",
      "质保仅换号不退款且条件较多",
      "实际结账跳转G2G店铺"
    ],
    "score": 60,
    "signals": [
      "HTTPS",
      "首页明示2017年起售卖游戏账号",
      "支持Visa/Mastercard/PayPal/Apple Pay/Google Pay",
      "有联系客服入口",
      "30天封号换号质保"
    ],
    "status": "ok",
    "url": "https://agatasmurf.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号交易平台，卖家经审核实名，付款托管至买家验号确认后放款",
    "down_days": 0,
    "name": "GamerArea",
    "products": [],
    "risks": [
      "未见运营年限与主流支付方式明示",
      "第三方口碑证据有限",
      "账号转让可能违反游戏厂商条款，有封号或找回风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "平台托管付款、未交付自动退款",
      "有订单争议处理与找回保障说明"
    ],
    "status": "ok",
    "url": "https://gamerarea.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "印尼Telkomsel旗下游戏充值平台，支持Garena Shell及多款手游点券充值",
    "down_days": 0,
    "name": "Dunia Games",
    "products": [],
    "risks": [
      "主要面向印尼本地支付与区服",
      "Garena Shell明示不可退款、不可转让"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "2019年已有站点内容、运营超过3年",
      "支持Telkomsel话费/OVO/QRIS等本地主流支付",
      "公开客服邮箱cs@duniagames.co.id"
    ],
    "status": "ok",
    "url": "https://duniagames.co.id/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国内游戏账号交易平台，在售穿越火线等账号，标注支持包赔与折价回购",
    "down_days": 0,
    "name": "三乐网",
    "products": [],
    "risks": [
      "未在抽查页面见ICP备案与支付方式明示",
      "第三方口碑证据有限",
      "账号交易有找回与违反游戏条款风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "账号列表实见在售且标注支持包赔/找回包赔",
      "站内文章称客服一对一跟进交易"
    ],
    "status": "ok",
    "url": "https://sanlewang.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "德国加密货币购礼品卡站，5000+品牌、195+国家，Steam/PSN/Xbox/Apple卡邮件即时发码",
    "down_days": 0,
    "name": "Coinsbee",
    "products": [],
    "risks": [
      "礼品卡售出后一般不可退款/退换",
      "卡密多为地区锁定，须核对账号地区",
      "未验证订单有额度上限"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "2019年成立于德国斯图加特，运营>3年",
      "Visa/Mastercard及200+加密货币支付",
      "客服支持（订单问题可联系support）",
      "自称50万+客户，Steam卡页评分4.6（2802条）"
    ],
    "status": "ok",
    "url": "https://www.coinsbee.com/en/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "土耳其礼品卡商城，主打土区Apple/Google Play/PSN/Xbox/Steam点卡，邮件即时发码",
    "down_days": 0,
    "name": "Turgame",
    "products": [
      {
        "buy_url": "https://www.turgame.com/apple-itunes-gift-card-100-tl-itunes-key-turkey/",
        "currency": "TRY",
        "name": "Apple iTunes Gift Card 100 TL（土耳其区）",
        "pid": "apple-gift",
        "price": 99.89,
        "pverified": "2027-01-02",
        "spec": "100 TL / 土耳其区Apple账号",
        "stock": true
      }
    ],
    "risks": [
      "主打土区卡，仅限土耳其区账号兑换",
      "大额订单偶有人工审核",
      "卡密售出后不可退款"
    ],
    "score": 55,
    "signals": [
      "HTTPS",
      "运营>1年（多款商品页持续在售）",
      "200+支付方式",
      "在线客服/工单支持",
      "被第三方出海礼品卡渠道汇总收录"
    ],
    "status": "ok",
    "url": "https://www.turgame.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "2012年起售卖美区及国际礼品卡的老牌站，Apple/Google Play/PSN/Xbox/Steam卡邮件发码",
    "down_days": 0,
    "name": "MyGiftCardSupply",
    "products": [],
    "risks": [
      "收服务费，实际到手价高于面值",
      "礼品卡地区锁定，须匹配账号地区",
      "首单可能需额外验证、发货稍慢"
    ],
    "score": 75,
    "signals": [
      "HTTPS",
      "2012年起运营，>3年",
      "PayPal/信用卡/Apple Pay/比特币支付",
      "客服支持（每日长达16小时）",
      "Trustpilot约1285条评价，美区Apple卡页评分4.9/5（4759条）",
      "卡密无效可换卡或退款"
    ],
    "status": "ok",
    "url": "https://www.mygiftcardsupply.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "2014年起专售日区礼品卡（iTunes/PSN/Google Play），邮件发码、PayPal付款",
    "down_days": 0,
    "name": "Apartment 507",
    "products": [
      {
        "buy_url": "https://www.apartment507.com/products/japan-itunes-gift-card-1000-yen",
        "currency": "USD",
        "name": "Japan iTunes Gift Card 1,000 Yen Code",
        "pid": "apple-gift",
        "price": 8,
        "pverified": "2027-01-02",
        "spec": "1000日元 / 日区Apple账号",
        "stock": false
      }
    ],
    "risks": [
      "仅限日区账号兑换",
      "首单需账号验证后才发码",
      "订单发出后不退款"
    ],
    "score": 55,
    "signals": [
      "HTTPS",
      "2014年起运营，>3年",
      "PayPal/信用卡及BTC/ETH支付",
      "可联系客服处理订单问题",
      "自称累计5万+订单"
    ],
    "status": "ok",
    "url": "https://www.apartment507.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "玩家对玩家数字商品市场，礼品卡/游戏充值/账号由认证卖家供货，平台托管付款",
    "down_days": 0,
    "name": "igitems",
    "products": [],
    "risks": [
      "C2C市场，质量取决于单个卖家",
      "部分充值需卖家登录买家账号，有封号风险",
      "礼品卡地区锁定须核对"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "信用卡/在线支付/比特币等多种支付",
      "卖家评级与认证体系",
      "平台托管、未交付或不符可全额退款",
      "站内宣称4.93/5、14万+评价"
    ],
    "status": "ok",
    "url": "https://igitems.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "面向游戏密钥/礼品卡/数字码的自动发卡建站平台，加密库存、付款确认后即时交付",
    "down_days": 0,
    "name": "Tocler",
    "products": [],
    "risks": [
      "新平台，运营年限与第三方口碑未核实",
      "卡类支付需自备支付通道",
      "退款以店铺余额等形式为主"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "Stripe/PayPal及加密货币收款",
      "卖家支持工单系统",
      "免费版可用、平台费0-3%"
    ],
    "status": "ok",
    "url": "https://www.tocler.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro 四区自助卡密代充与成品号，兼营 Gemini、Grok 代充与美区 Apple ID，支付宝/USDT 付款，卡密到 ayai666.com 自助兑换",
    "down_days": 0,
    "name": "阿杨ai源头",
    "products": [
      {
        "buy_url": "https://aiytw.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 菲区代充",
        "pid": "gpt-plus",
        "price": 125.8,
        "pverified": "2027-01-02",
        "spec": "1个月·自助卡密兑换",
        "stock": true
      },
      {
        "buy_url": "https://aiytw.com/",
        "currency": "CNY",
        "name": "ChatGPT Pro 100 菲区代充",
        "pid": "gpt-pro",
        "price": 688,
        "pverified": "2027-01-02",
        "spec": "1个月·10X档·自助卡密兑换",
        "stock": true
      }
    ],
    "risks": [
      "第三方代充/成品号违反 OpenAI 平台条款，有封号风险且不保封号",
      "无ICP备案信息，运营年限与第三方口碑未核实",
      "低价区代充存在订阅被撤销风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/USDT付款",
      "售后QQ群客服",
      "未用卡密15天可退、充值失败全额退",
      "质保订阅30天明示边界"
    ],
    "status": "ok",
    "url": "https://aiytw.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "海外会员代充与 Apple ID 成品号：ChatGPT Plus/Claude Pro/Midjourney/Netflix/Spotify 等充到自己账号，官方价折算+50元服务费，微信/支付宝/USDT 结算",
    "down_days": 0,
    "name": "老铁铺 laotie.app",
    "products": [],
    "risks": [
      "第三方代付/账号买卖违反平台条款，有封号风险",
      "部分服务可能需临时提供账号登录信息，须事后改密",
      "无ICP备案信息，第三方口碑未核实"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "2025-12已有站内文章、运营超1年",
      "微信/支付宝/USDT付款",
      "在线客服",
      "开通失败可退款（成功后不退）"
    ],
    "status": "ok",
    "url": "https://laotie.app/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "海外账号单件零售：苹果ID、Telegram、TikTok、X、Gmail 与 GPT 自助代充，USDT 付款自动发卡密，订单自助查询与补号",
    "down_days": 0,
    "name": "出号 chuhao.shop",
    "products": [],
    "risks": [
      "账号买卖违反平台条款，有封号/找回风险",
      "仅支持USDT付款，无主流支付",
      "共享号无售后、独享号质保短，运营年限未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "自动发货",
      "Telegram售后客服",
      "订单页自助补号"
    ],
    "status": "ok",
    "url": "https://chuhao.shop/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏点数与直充商城：Valorant/Roblox/原神/PUBG 等1000+充值商品，Player ID 直充或数字码交付，支持 Visa/Mastercard/Apple Pay/加密货币",
    "down_days": 0,
    "name": "R2A.COM",
    "products": [],
    "risks": [
      "充值区服/Player ID 填错一般不可退不可转移",
      "运营年限与第三方口碑未核实",
      "部分商品为预付券，支付方式受限"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（Visa/Mastercard/Apple Pay/Google Pay/加密）",
      "客服支持",
      "买家保护与退款保障条款",
      "直充不索要游戏密码"
    ],
    "status": "ok",
    "url": "https://r2a.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "全球短信接码平台：200+国家虚拟号码接收 OTP，短期号与12-90天长期实卡号，支持 API，USDT/支付宝/微信付款，OTP 起价 $0.05",
    "down_days": 0,
    "name": "NexSMS",
    "products": [],
    "risks": [
      "接码注册违反多数平台条款，有封号风险",
      "虚拟号可能被目标平台风控拦截，勿绑定重要资产账号",
      "无KYC运营，退款政策与运营年限未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "支付宝/微信/USDT付款",
      "24/7 Telegram客服",
      "API支持"
    ],
    "status": "ok",
    "url": "https://nexsms.net/en/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "name": "Remの店",
    "url": "https://wzyp.cn/shop/65EIW0K7",
    "desc": "链动小铺接码店铺，主营 Google/Gmail 短信验证（一次性/实卡长效复收），24h 自动发货",
    "score": 30,
    "status": "ok",
    "down_days": 0,
    "verified": "2027-01-02",
    "signals": [
      "HTTPS",
      "链动小铺已认证店铺、保证金300元（2026-12-21核验）",
      "支付宝/微信支付",
      "客服QQ与售后群公示"
    ],
    "risks": [
      "新店成交量小（33单），先小额试单",
      "收码成功即核销不支持退换，账号风控未放行不退款",
      "接码服务违反平台条款有封号风险"
    ],
    "products": [
      {
        "pid": "sms-verify",
        "name": "Gmail 全球一次性短信验证",
        "spec": "单次过验·未收码可换号",
        "price": 1,
        "currency": "CNY",
        "buy_url": "https://wzyp.cn/shop/65EIW0K7",
        "stock": true,
        "pverified": "2026-12-21"
      },
      {
        "pid": "sms-verify",
        "name": "Gmail 美区原卡一次性短信验证",
        "spec": "活号硬穿·未收码无限换",
        "price": 2.8,
        "currency": "CNY",
        "buy_url": "https://wzyp.cn/shop/65EIW0K7",
        "stock": true,
        "pverified": "2026-12-21"
      }
    ]
  },
  {
    "category": "ai-account",
    "name": "ZeroAi",
    "url": "https://www.16688.com.cn/shop/S679986",
    "desc": "16688 平台店铺，主营海外软件 iOS 正规充值质保 CDK、卡充 CDK 与成品号，24h 自动发货",
    "score": 30,
    "status": "ok",
    "down_days": 0,
    "verified": "2027-01-02",
    "signals": [
      "HTTPS",
      "16688平台担保交易（2026-12-21核验）",
      "支付宝/微信支付",
      "在线客服与QQ公示"
    ],
    "risks": [
      "入驻仅1个月新店，先小额试单",
      "质保期限细则与退款条款未公示，下单前先问客服",
      "代充/成品号违反平台条款有封号风险"
    ],
    "products": [
      {
        "pid": "gpt-account",
        "name": "Codex 500额度卡充CDK",
        "spec": "一个月·质保订阅",
        "price": 154,
        "currency": "CNY",
        "buy_url": "https://www.16688.com.cn/shop/S679986",
        "stock": true,
        "pverified": "2026-12-21"
      }
    ]
  },
  {
    "category": "ai-account",
    "name": "财宝AI资讯",
    "url": "https://www.aizc.club/",
    "desc": "ChatGPT/Claude/Gemini/Grok 会员直充与订阅充值，会员开在买家本人账号，可开发票",
    "score": 40,
    "status": "ok",
    "down_days": 0,
    "verified": "2027-01-02",
    "signals": [
      "HTTPS",
      "商品明码标价、可开发票（2026-12-21核验）",
      "支付宝付款",
      "客服联系方式与查单入口公示"
    ],
    "risks": [
      "运营时长与第三方口碑未核实，先小额试单",
      "代充违反平台条款有封号风险"
    ],
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus 官方直充",
        "spec": "可开发票",
        "price": 125,
        "currency": "CNY",
        "buy_url": "https://www.aizc.club/",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "claude-pro",
        "name": "Claude Pro 直充",
        "spec": "可开发票",
        "price": 177,
        "currency": "CNY",
        "buy_url": "https://www.aizc.club/",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ]
  },
  {
    "category": "faka",
    "desc": "美国礼品卡转售寄售平台（原 Raise Marketplace），卖家挂单、买家折扣购买电子礼品卡，覆盖4000+品牌，90天退款保证",
    "down_days": 0,
    "name": "GCX（原 Raise Marketplace）",
    "products": [],
    "risks": [
      "仅限美国订单与美国发行支付卡，VPN/代理被拒",
      "寄售库存与折扣实时变动，买家保护费按节省额10%-25%收取",
      "二手礼品卡余额风险，须在90天保证期内核验使用"
    ],
    "score": 75,
    "signals": [
      "HTTPS",
      "运营>3年（Raise Marketplace 应用2014年上线，2026年更名GCX）",
      "主流支付（美国发行借记/信用卡）",
      "客服（帮助中心+在线聊天）",
      "第三方口碑（多家2026年评测收录）",
      "退款售后（90 Day Money-Back Guarantee）"
    ],
    "status": "ok",
    "url": "https://gcx.app/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "美国老牌礼品卡商城，2002年创立、Blackhawk Network运营，近500品牌电子/实体礼品卡及Visa/Mastercard预付卡",
    "down_days": 0,
    "name": "Giftcards.com",
    "products": [],
    "risks": [
      "主要面向美国地址，实体卡仅寄美国",
      "Visa/Mastercard卡有2.95-6.95美元购卡费",
      "品牌电子礼品卡售出后一般不可退款，Trustpilot 3.7分有预付卡使用投诉"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营>3年（2002年创立，2016年起Blackhawk Network运营）",
      "主流支付（信用卡等）",
      "客服（Gift Safe欺诈索赔流程、负评全回复）",
      "第三方口碑（Shopper Approved 4.5万+评价、母公司BBB A+）"
    ],
    "status": "ok",
    "url": "https://www.giftcards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "美国电子礼品卡商城，2011年创立，300+品牌授权转售，即时邮件/短信交付，支持信用卡/PayPal/Apple Pay/Google Pay/加密货币",
    "down_days": 0,
    "name": "eGifter",
    "products": [],
    "risks": [
      "多数品牌卡仅限美国使用",
      "部分订单需身份验证，支付偶有被拒/延迟投诉",
      "退款政策未在已核验页面明确，未给退款分"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营>3年（2011年创立）",
      "主流支付（信用卡/PayPal/Apple Pay/Google Pay/加密货币）",
      "客服（support.egifter.com工单支持）",
      "第三方口碑（Trustpilot 4.1分、约8500条评价）"
    ],
    "status": "ok",
    "url": "https://www.egifter.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "沙特注册的数字卡密商城，售PlayStation/Xbox/Nintendo/Steam/Netflix/Spotify/Apple等预付卡与游戏充值，自动即时发码",
    "down_days": 0,
    "name": "TopyCards",
    "products": [],
    "risks": [
      "2025年才成立，运营时长不足以确认满1年",
      "第三方口碑极少（Trustpilot仅1条评价）",
      "抽查Apple卡商品显示缺货，下单前须核库存与区服"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（Visa/Mastercard/PayPal/Apple Pay/Google Pay）",
      "客服（宣称24/7在线聊天与邮件）",
      "退款售后（商品页宣称明确退款政策）"
    ],
    "status": "ok",
    "url": "https://topycards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Claude/ChatGPT/Gemini 本人直充与一人独享成品号、美区 Apple 礼品卡，微信1对1确认后付款，0合租。",
    "down_days": 0,
    "name": "BuyAI Online",
    "products": [
      {
        "buy_url": "https://www.buyaionline.com/p/chatgpt-plus",
        "currency": "CNY",
        "name": "ChatGPT Plus 本人账号直充",
        "pid": "gpt-plus",
        "price": 148,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://www.buyaionline.com/",
        "currency": "CNY",
        "name": "Claude Pro Team独立席位",
        "pid": "claude",
        "price": 195,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://www.buyaionline.com/",
        "currency": "CNY",
        "name": "美区 Apple 官方礼品卡",
        "pid": "apple-gift",
        "price": 198,
        "pverified": "2027-01-02",
        "spec": "$20面额起",
        "stock": true
      }
    ],
    "risks": [
      "买卖/代充账号违反平台条款，有封号风险",
      "运营年限、ICP备案与第三方口碑未核验",
      "下单靠微信扫码人工对接，无站内自动下单"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "微信/支付宝/USDT付款",
      "微信客服09:00-24:00",
      "未办成100%全额原路退款、质保期异常包补或按天退"
    ],
    "status": "ok",
    "url": "https://www.buyaionline.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini/Grok 代充与成品号，自动发货，可开票、公对公付款，30天质保。",
    "down_days": 0,
    "name": "GPT-Buy",
    "products": [
      {
        "buy_url": "https://www.gpt-buy.com/products/chatgpt-plus",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充/成品号",
        "pid": "gpt-plus",
        "price": 130,
        "pverified": "2027-01-02",
        "spec": "1个月起（菲区半价成品号等5规格）",
        "stock": true
      },
      {
        "buy_url": "https://www.gpt-buy.com/",
        "currency": "CNY",
        "name": "Claude Pro 代充/成品号",
        "pid": "claude",
        "price": 179,
        "pverified": "2027-01-02",
        "spec": "1个月起",
        "stock": true
      }
    ],
    "risks": [
      "买卖/代充账号违反平台条款，有封号风险",
      "运营年限、ICP备案与第三方口碑未核验",
      "菲区半价成品号等低价规格封号不在质保范围"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/微信/USDT付款",
      "7x24小时服务",
      "30天订阅质保、掉订阅按未使用天数退差价",
      "首页标注已售量（Plus已售13230，未独立核验）"
    ],
    "status": "ok",
    "url": "https://www.gpt-buy.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini/Grok 原账号直充与成品号，站内扫码付款，多数规格含30天质保，可开发票。",
    "down_days": 0,
    "name": "ChatGPT直充站（chatgqt.plus）",
    "products": [
      {
        "buy_url": "https://www.chatgqt.plus/products?brand=claude",
        "currency": "CNY",
        "name": "ChatGPT Plus 原账号月付代充",
        "pid": "gpt-plus",
        "price": 149,
        "pverified": "2027-01-02",
        "spec": "1个月含30天质保",
        "stock": true
      },
      {
        "buy_url": "https://www.chatgqt.plus/products?brand=claude",
        "currency": "CNY",
        "name": "Gemini Pro 月付",
        "pid": "gemini-pro",
        "price": 218,
        "pverified": "2027-01-02",
        "spec": "1个月含30天质保（补贴价）",
        "stock": true
      }
    ],
    "risks": [
      "买卖/代充账号违反平台条款，有封号风险",
      "扫码付款未明示具体渠道，运营年限/ICP/第三方口碑未核验",
      "商品名大量营销化改写（如Claude Fable 5.2），下单须核对真实档位",
      "部分低价规格无质保"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "页面客服入口、量大联系客服",
      "多数规格含30天质保",
      "支持开发票/大额对公打款（自称）"
    ],
    "status": "ok",
    "url": "https://www.chatgqt.plus/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "全球手游UID直充：PUBG UC、王者荣耀、原神、崩坏星穹铁道、MLBB等170款储值商品，7x24客服。",
    "down_days": 0,
    "name": "NXPGame",
    "products": [],
    "risks": [
      "付款渠道未在公开页明示具体方式",
      "运营年限与第三方口碑未核验",
      "商品页价格规格对应关系抓取不清，下单前核对面额与区服"
    ],
    "score": 20,
    "signals": [
      "HTTPS",
      "24/7在线客服、多语言本地化客服"
    ],
    "status": "ok",
    "url": "https://nxpgame.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "美/英真实运营商非VoIP号码接码：一次性验证码、3-30天租号、专属月租号，1500+服务。",
    "down_days": 0,
    "name": "VoidMob",
    "products": [
      {
        "buy_url": "https://voidmob.com/sms",
        "currency": "USD",
        "name": "非VoIP一次性短信验证码",
        "pid": "sms-verify",
        "price": 0.15,
        "pverified": "2027-01-02",
        "spec": "单次起价",
        "stock": true
      },
      {
        "buy_url": "https://voidmob.com/sms",
        "currency": "USD",
        "name": "非VoIP号码周租",
        "pid": "sms-rent-week",
        "price": 2.1,
        "pverified": "2027-01-02",
        "spec": "7天起价",
        "stock": true
      }
    ],
    "risks": [
      "接码注册违反多数平台条款，有封号风险",
      "运营年限与第三方口碑未核验",
      "部分服务标记不可退款"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "银行卡/Apple Pay/Google Pay/加密货币付款",
      "支持工单客服",
      "15分钟未收到码自动退款到余额"
    ],
    "status": "ok",
    "url": "https://voidmob.com/sms",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "美/英真实SIM非VoIP号码接码，900+服务，按次付费、无订阅，未收到码不收费。",
    "down_days": 0,
    "name": "NonVoIPZone",
    "products": [
      {
        "buy_url": "https://nonvoipzone.com/",
        "currency": "USD",
        "name": "非VoIP短信验证码",
        "pid": "sms-verify",
        "price": 0.25,
        "pverified": "2027-01-02",
        "spec": "单次起价（美/英）",
        "stock": true
      }
    ],
    "risks": [
      "接码注册违反多数平台条款，有封号风险",
      "付款渠道未在公开页明示",
      "仅美/英号码，运营年限未核验"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "支持客服联系",
      "未收到短信自动取消且不收费",
      "Product Hunt/SaaSHub收录徽章"
    ],
    "status": "ok",
    "url": "https://nonvoipzone.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "全球手机充值与各国礼品卡密商城，支持支付宝付款、卡密发邮箱",
    "down_days": 0,
    "name": "roamTone",
    "products": [
      {
        "buy_url": "https://roamtone.com/giftcards/us/apple",
        "currency": "CNY",
        "name": "美区 Apple 礼品卡",
        "pid": "apple-gift",
        "price": 208,
        "pverified": "2027-01-02",
        "spec": "15 USD",
        "stock": true
      },
      {
        "buy_url": "https://roamtone.com/giftcards/us/steam",
        "currency": "CNY",
        "name": "美区 Steam 充值卡",
        "pid": "steam-key",
        "price": 229,
        "pverified": "2027-01-02",
        "spec": "20 USD",
        "stock": true
      },
      {
        "buy_url": "https://roamtone.com/giftcards/us/netflix",
        "currency": "CNY",
        "name": "美区 Netflix 礼品卡",
        "pid": "netflix",
        "price": 297,
        "pverified": "2027-01-02",
        "spec": "30 USD",
        "stock": true
      }
    ],
    "risks": [
      "卡密非即时自动发放，付款后24小时内发邮箱",
      "卡密发出或查看后不支持退款",
      "礼品卡按地区发行，买错区无法使用",
      "运营年限为官网自述，未见第三方口碑核验"
    ],
    "score": 60,
    "signals": [
      "HTTPS",
      "官网称自2011年运营超3年",
      "支付宝/PayPal/信用卡等主流支付",
      "在线客服及Telegram/WhatsApp支持",
      "未发货可退款"
    ],
    "status": "ok",
    "url": "https://roamtone.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "用加密货币购买6600+品牌礼品卡与手机充值的海外商城，秒发卡密",
    "down_days": 0,
    "name": "Cryptorefills",
    "products": [],
    "risks": [
      "仅支持加密货币付款，无主流法币支付",
      "Trustpilot评分因违规刷评被暂停展示",
      "礼品卡地区锁定，错区卡密不可退款",
      "高额订单需KYC身份验证"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "2018年创立运营超3年（第三方公司资料）",
      "帮助中心与客服支持入口",
      "订单被拒有退款处理案例"
    ],
    "status": "ok",
    "url": "https://www.cryptorefills.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "美国数字礼品卡返现商城，500+合作商户、即时交付到账户",
    "down_days": 0,
    "name": "Fluz",
    "products": [],
    "risks": [
      "礼品卡绝大多数仅限美国商户使用",
      "礼品卡不可退款",
      "完整身份验证需美国地址与证件",
      "有用户投诉账户受限与客服响应慢"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "2018年创立运营超3年（第三方资料）",
      "信用卡/借记卡/ACH/PayPal等主流支付",
      "App内客服支持",
      "第三方评测与Trustpilot口碑记录"
    ],
    "status": "ok",
    "url": "https://fluz.app/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT、Claude、Gemini、Grok 等 AI 会员代充与成品号商店，价格表公开标注库存。",
    "down_days": 0,
    "name": "充值库",
    "products": [
      {
        "buy_url": "https://chongzhiku.com/p/catalog-51-2",
        "currency": "CNY",
        "name": "GPT Plus 代充",
        "pid": "gpt-plus",
        "price": 108.3,
        "pverified": "2027-01-02",
        "spec": "卡充·全程质保·1个月",
        "stock": true
      },
      {
        "buy_url": "https://chongzhiku.com/prices",
        "currency": "CNY",
        "name": "Claude Pro 成品号（配全套 IP 环境）",
        "pid": "claude",
        "price": 260,
        "pverified": "2027-01-02",
        "spec": "免KYC·1个月",
        "stock": true
      },
      {
        "buy_url": "https://chongzhiku.com/prices",
        "currency": "CNY",
        "name": "谷歌老邮箱",
        "pid": "gmail",
        "price": 15,
        "pverified": "2027-01-02",
        "spec": "随机国家老邮箱",
        "stock": true
      }
    ],
    "risks": [
      "代充/成品号违反平台条款有封号风险，商品页明示封号不保不退款",
      "支付宝付款另加6.8%手续费",
      "运营年限与备案信息未在页面核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/USDT付款（价格页明示）",
      "商品页有客服售后说明",
      "订阅期内全程质保、异常可补充值或按剩余天数退款"
    ],
    "status": "ok",
    "url": "https://chongzhiku.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏与社交账号买卖市场，全单托管（escrow），买家确认账号可用后才放款给卖家。",
    "down_days": 0,
    "name": "EPICSWP",
    "products": [],
    "risks": [
      "买卖账号违反游戏厂商/平台条款有封号风险，托管只保付款不保账号",
      "支付方式未在首页明示（仅称结账时提供）",
      "运营年限与第三方口碑未核实，站内在售414条"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "人工纠纷裁决（moderator）",
      "托管付款、确认收货后放款的售后机制"
    ],
    "status": "ok",
    "url": "https://www.epicswp.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏账号买卖市场，卖家身份核验、上架前审核账号，全单托管并支持即时交付。",
    "down_days": 0,
    "name": "Tesoro",
    "products": [],
    "risks": [
      "买卖账号违反游戏厂商条款有封号风险",
      "运营年限未核实（站方称苏格兰注册公司THRIVE360SELLER LIMITED）",
      "站内评价仅18条，样本小"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "PayPal与Stripe银行卡付款",
      "24/7在线客服（Discord/邮件）",
      "未交付或与描述不符可换号/店内余额/退款"
    ],
    "status": "ok",
    "url": "https://tesoro.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "国内游戏账号C2C交易平台，覆盖手游/端游/Steam，含账号回收与估值，运营商为武汉烽烟科技有限公司。",
    "down_days": 0,
    "name": "易手游",
    "products": [],
    "risks": [
      "买卖账号违反游戏厂商条款有封号/找回风险",
      "官网首页文本抓取仅见运营商与地址，在售列表未能直接核实",
      "ICP备案与运营年限未在官网页面核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/银行卡等支付（第三方介绍页明示）",
      "7×24客服（第三方介绍页明示）",
      "实人认证+合同+找回包赔（第三方介绍页明示）"
    ],
    "status": "ok",
    "url": "https://www.swcbg.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏UID直充商店，覆盖原神、崩坏星穹铁道、MLBB、PUBG Mobile、Valorant等，只需玩家ID不要密码。",
    "down_days": 0,
    "name": "XPTopup",
    "products": [],
    "risks": [
      "第三方代充存在充错区服不可逆风险，税费与支付费结账时另计",
      "运营年限与第三方口碑未核实（站方称香港注册JOYTOPUP LIMITED）",
      "商品页价格表未能文本抓取核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "银行卡/电子钱包/本地支付/加密货币",
      "官网公布客服邮箱service@xptopup.com",
      "充值失败订单原路退款（FAQ明示）"
    ],
    "status": "ok",
    "url": "https://xptopup.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品自动发卡建站平台：商户开店卖密钥/账号/文件/授权，付款秒级自动交付，0%抽成，支持Stripe/PayPal/加密货币等14种付款，带HWID授权系统",
    "down_days": 0,
    "name": "sellkeys",
    "products": [],
    "risks": [
      "新平台，运营年限未见实证",
      "商户自营店铺质量参差，平台不托管资金、纠纷需找商户"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "主流支付（Stripe/PayPal/卡/加密货币）",
      "客服工单系统（Tickets & reviews）"
    ],
    "status": "ok",
    "url": "https://sellkeys.cc/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品自动发卡建站平台：序列号/文件/服务付款即自动交付，0%交易费，19种付款方式（Stripe/PayPal/Binance Pay等）",
    "down_days": 0,
    "name": "Vendlio",
    "products": [],
    "risks": [
      "新平台，运营年限未见实证",
      "商户自营店铺质量参差"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "主流支付（Stripe/PayPal/卡/加密货币）",
      "客服（Live Chat & Support、优先支持）"
    ],
    "status": "ok",
    "url": "https://www.vendlio.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Gemini会员代充站：Plus/Pro/Ultra充到本人Google账号，网站下单微信/支付宝付款，付款后凭订单号联系企业微信客服充值，月付质保30天",
    "down_days": 0,
    "name": "小小AI（xiaoxiao.pro）",
    "products": [
      {
        "buy_url": "https://xiaoxiao.pro/gemini",
        "currency": "CNY",
        "name": "Gemini Pro 代充",
        "pid": "gemini-pro",
        "price": 165,
        "pverified": "2027-01-02",
        "spec": "1个月，充到本人Google账号，质保30天",
        "stock": true
      }
    ],
    "risks": [
      "代充非Google官方渠道，账号地区/风控可能影响开通",
      "与已收录小小AI（xiaoxiao-ai.com）域名不同，下单前认准域名",
      "无ICP备案信息实见"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（微信/支付宝）",
      "客服（企业微信客服）",
      "退款售后（按周期质保，月付30天/年付1年）"
    ],
    "status": "ok",
    "url": "https://xiaoxiao.pro/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI会员代充站（原小宝AI）：Claude Pro/ChatGPT Plus/Pro/Codex点数充到本人账号，支付宝付款、付款后出卡密自助开通，不要密码，30天质保掉会员补整月",
    "down_days": 0,
    "name": "丸子AI",
    "products": [
      {
        "buy_url": "https://xb.sharkgank.com/item/10?utm_source=guide&utm_campaign=duibi",
        "currency": "CNY",
        "name": "Claude Pro 代充",
        "pid": "claude",
        "price": 149,
        "pverified": "2027-01-02",
        "spec": "1个月，充到本人账号，30天质保",
        "stock": true
      }
    ],
    "risks": [
      "代充非官方渠道，违反平台条款有封号风险且封号不在质保范围",
      "开通需粘贴SessionKey等登录信息",
      "无ICP备案信息实见"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（支付宝）",
      "客服（在线客服/微信，8:00-24:00）",
      "退款售后（没开通成功全额退、30天质保）"
    ],
    "status": "ok",
    "url": "https://xb.sharkgank.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Mac应用授权码折扣商店：出售发行商正版license key，Stripe结账、付款后邮件即时发码，激活失败全额退款",
    "down_days": 0,
    "name": "BuyMacApp",
    "products": [],
    "risks": [
      "新站，运营年限与第三方口碑未实见（仅Trustpilot链接）",
      "除key失效外所有销售为最终销售"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（Stripe）",
      "客服（support处理激活问题）",
      "退款售后（key无法激活全额退款、失效免费换新）"
    ],
    "status": "ok",
    "url": "https://buymacapp.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "软件授权码商店：Windows/Office/Autodesk等license key折扣价出售，邮件发码，支持Visa/Mastercard/Apple Pay/Google Pay/Klarna等付款",
    "down_days": 0,
    "name": "Msckey",
    "products": [],
    "risks": [
      "低价授权码多为区域/OEM渠道，激活方式（电话激活等）需看清",
      "非微软官方渠道"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "运营>1年（站内文章2022-12-15发布）",
      "主流支付（Visa/Mastercard/Apple Pay/Google Pay/Klarna）",
      "客服（邮件support）",
      "退款售后（30天换新保修与激活保证）"
    ],
    "status": "ok",
    "url": "https://msckey.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏代充站（2023年起做游戏充值）：Robux自动代充到账、亦售Roblox礼品卡，支持银行卡/SBP/加密货币，订单聊天客服",
    "down_days": 0,
    "name": "Brawl Games",
    "products": [],
    "risks": [
      "自动代充需提供Roblox账号密码，违反Roblox条款有封号风险",
      "主要面向俄语/CIS玩家付款方式"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "运营>1年（自述2023年起做游戏代充）",
      "主流支付（银行卡/SBP/加密货币）",
      "客服（订单聊天）",
      "退款售后（未开始履约可全额退款、Passkey拒单自动退回）"
    ],
    "status": "ok",
    "url": "https://brawl.games/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "Roblox道具与Robux商店：真人卖家5-15分钟交付、只需用户名不要密码，PayPal/卡/加密货币付款，3%返现",
    "down_days": 0,
    "name": "BuyRBLX",
    "products": [
      {
        "buy_url": "https://buyrblx.com/robux",
        "currency": "USD",
        "name": "Robux 代充",
        "pid": "game-account",
        "price": 9,
        "pverified": "2027-01-02",
        "spec": "1000 Robux Instant，只需用户名",
        "stock": true
      }
    ],
    "risks": [
      "第三方Robux交易违反Roblox条款有封号风险",
      "新站，运营年限未见实证",
      "已交付数字道具不可退"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（PayPal/卡/加密货币）",
      "客服（真人客服/工单）",
      "退款售后（未到账可重发或退款）"
    ],
    "status": "ok",
    "url": "https://buyrblx.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "接码/虚拟号码租赁：非VoIP私人号码租用4小时至30天，支持WhatsApp/Telegram/Google/OpenAI等100+平台，收不到码自动退款，$0.40起",
    "down_days": 0,
    "name": "Simless",
    "products": [],
    "risks": [
      "新站，运营年限、付款方式与客服未实见",
      "接码用于注册可能违反目标平台条款、账号有被封风险"
    ],
    "score": 20,
    "signals": [
      "HTTPS",
      "退款售后（收不到验证码自动全额退回余额）"
    ],
    "status": "ok",
    "url": "https://simlessnumber.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码租赁接码平台：15+国家非VoIP私人号码按周/月/年租用、无限收短信，卡/PayPal/加密货币付款，不能用可换号或退款",
    "down_days": 0,
    "name": "Quackr",
    "products": [],
    "risks": [
      "租金明显高于按次接码（周租$12.99起）",
      "接码用于注册可能违反目标平台条款、账号有被封风险",
      "只收短信不能外呼"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "运营>1年（站内用户评价自2025年7月起）",
      "主流支付（卡/PayPal/加密货币）",
      "客服（support团队）",
      "退款售后（号码不能用换号、仍不行退款）"
    ],
    "status": "ok",
    "url": "https://quackr.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品自动交付发卡平台，支持软件授权码生成与即时发货，免费版抽成5%",
    "down_days": 0,
    "name": "Payhip",
    "products": [],
    "risks": [
      "平台本身不托管货款，退款纠纷需与卖家及支付渠道处理",
      "免费版每笔抽成5%"
    ],
    "score": 65,
    "signals": [
      "HTTPS站点+10",
      "运营超过3年（帮助中心文章约4年前、博客素材2022年）+20",
      "主流支付PayPal/Stripe等11个支付网关+10",
      "有帮助中心客服支持+10",
      "第三方口碑：多家评测提及13万+卖家、Capterra 4.5分+15"
    ],
    "status": "ok",
    "url": "https://payhip.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品开店发卡平台，支持授权码自动发放与即时交付，零交易抽成按月付费",
    "down_days": 0,
    "name": "Sellfy",
    "products": [],
    "risks": [
      "无免费版，试用后需付费订阅（起价约22美元/月）",
      "非商户记录方，税务与退款责任在卖家"
    ],
    "score": 75,
    "signals": [
      "HTTPS站点+10",
      "运营超过3年（官网用户证言称使用11年）+20",
      "主流支付PayPal/Stripe/Apple Pay/Google Pay+10",
      "24/7客服支持+10",
      "第三方口碑：Trustpilot评分展示及Forbes/Wired等媒体提及、7.5万+创作者+15",
      "30天退款保证+10"
    ],
    "status": "ok",
    "url": "https://sellfy.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "创作者数字商品店铺平台，支持授权码池自动分配与文件自动交付，零平台抽成",
    "down_days": 0,
    "name": "Prolaud",
    "products": [],
    "risks": [
      "新平台，运营年限与第三方口碑未核实",
      "货款直入卖家Stripe/Razorpay账户，平台不托管"
    ],
    "score": 20,
    "signals": [
      "HTTPS站点+10",
      "主流支付Stripe/Razorpay+10"
    ],
    "status": "ok",
    "url": "https://prolaud.com/solutions/digital-products",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "游戏密钥与礼品卡商城，售26国Steam礼品卡等，支持USDT与WebMoney自动发卡",
    "down_days": 0,
    "name": "Digistrela",
    "products": [
      {
        "buy_url": "https://digistrela.com/product/steam-wallet-code/",
        "currency": "USD",
        "name": "Steam礼品卡（钱包充值码）",
        "pid": "steam-key",
        "price": 0.38,
        "pverified": "2026-12-30",
        "spec": "26国可选，页面起价，面额下单时另选",
        "stock": true
      }
    ],
    "risks": [
      "仅支持加密货币与WebMoney付款，无主流银行卡支付",
      "礼品卡锁区，买错区域揭示后不可退",
      "运营年限与第三方口碑未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS站点+10",
      "客服联系邮箱与电话公开+10",
      "退款售后：卡密故障7天内联系可更换或退款+10"
    ],
    "status": "ok",
    "url": "https://digistrela.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "USDT购礼品卡商城，售Apple/Steam/Netflix/Spotify等各区礼品卡，人工核验后发卡",
    "down_days": 0,
    "name": "SubsPK Global",
    "products": [
      {
        "buy_url": "https://global.subspk.com/guides/usdt-to-gift-card/",
        "currency": "USD",
        "name": "Apple礼品卡（美区）",
        "pid": "apple-gift",
        "price": 5.79,
        "pverified": "2027-01-02",
        "spec": "美区卡页面起价，面额下单时另选",
        "stock": true
      }
    ],
    "risks": [
      "仅支持USDT-TRC20付款，转错网络无法找回",
      "人工交付约30-60分钟，非自动发卡",
      "礼品卡锁区，发卡后不可退",
      "运营年限与第三方口碑未核实"
    ],
    "score": 20,
    "signals": [
      "HTTPS站点+10",
      "退款售后：卡密无法使用可联系核查处理+10"
    ],
    "status": "ok",
    "url": "https://global.subspk.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "加拿大老牌加密货币礼品卡商城，2014年起运营，售Apple/Amazon等品牌礼品卡",
    "down_days": 0,
    "name": "CoinCards",
    "products": [],
    "risks": [
      "仅支持加密货币付款",
      "礼品卡售出通常不可退款",
      "以加拿大/美国区域卡为主，兑换锁区"
    ],
    "score": 55,
    "signals": [
      "HTTPS站点+10",
      "运营超过3年（官网标注Bitcoin-native since 2014）+20",
      "真人客服支持+10",
      "第三方口碑：多家2026年评测提及为加拿大默认选择+15"
    ],
    "status": "ok",
    "url": "https://coincards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini/Grok 会员代充与卡密自助开通，支付宝/微信付款，原号直充免密码",
    "down_days": 1,
    "name": "我爱买号网（Wo Ai Mai Hao）",
    "products": [
      {
        "buy_url": "https://www.woaimaihao.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus CDK 自助激活",
        "pid": "gpt-plus",
        "price": 158,
        "pverified": "2026-12-25",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://www.woaimaihao.com/",
        "currency": "CNY",
        "name": "Gemini Pro 兑换码自助代充",
        "pid": "gemini-pro",
        "price": 179,
        "pverified": "2026-12-25",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "代充/成品号违反平台条款，有封号风险，质保不含封号",
      "域名注册参考 2026-04，运营时间短",
      "需提交 Session JSON，操作不当有账号风险",
      "连续1天无法访问（URLError: <urlopen error [Errno -2] Name or service not known>）"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "支付宝/微信支付",
      "客服入口",
      "未到账全额退款/30天质保明示"
    ],
    "status": "down",
    "url": "https://www.woaimaihao.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Codex/Claude/Gemini/Grok 会员卡密代充，支付宝/微信付款，免密码自助开通",
    "down_days": 0,
    "name": "Ai66",
    "products": [
      {
        "buy_url": "https://ai66.org/",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 178,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "代充违反平台条款，有封号风险",
      "购买经外部商城完成，售后以商品说明为准",
      "域名注册参考 2025-12，运营时间短"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "支付宝/微信支付",
      "24小时客服微信明示",
      "充值失败全额退款明示"
    ],
    "status": "ok",
    "url": "https://ai66.org/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 与软件订阅折扣商店（巴基斯坦）：ChatGPT Plus/Pro、Claude、Gemini、LinkedIn Premium 等代充与成品号，PKR 标价",
    "down_days": 0,
    "name": "Tools Arsenal",
    "products": [
      {
        "buy_url": "https://toolsarsenal.com/",
        "currency": "PKR",
        "name": "ChatGPT Plus & Pro 订阅",
        "pid": "gpt-plus",
        "price": 4200,
        "pverified": "2027-01-02",
        "spec": "首页起价 From Rs.4,200 PKR",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号/代充违反平台条款，有封号/找回风险",
      "年限与 Trustpilot 口碑为页面自述，未独立核实",
      "价格以巴基斯坦卢比 PKR 标价，跨境付款与售后不便"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付（PayPal/Wise/USDT，页面明示）",
      "客服（WhatsApp）",
      "退款售后（7天按比例退款明示）"
    ],
    "status": "ok",
    "url": "https://toolsarsenal.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "手游 UID 直充（原神/PUBG/王者荣耀国际服等）与多区礼品卡，加密货币结账",
    "down_days": 0,
    "name": "TopupBaron",
    "products": [],
    "risks": [
      "代充违反游戏平台条款，有封号风险",
      "仅支持加密货币付款，退款追索难",
      "无运营年限与第三方口碑证据"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "24/7 客服邮箱明示",
      "7天换货/退款保证明示"
    ],
    "status": "ok",
    "url": "https://topupbaron.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "原神/星铁/PUBG/Valorant 等 UID 直充，USDT（BEP20/TRC20）结账",
    "down_days": 0,
    "name": "KeuPoki",
    "products": [],
    "risks": [
      "代充违反游戏平台条款，有封号风险",
      "仅支持 USDT 付款，退款追索难",
      "无运营年限与第三方口碑证据"
    ],
    "score": 30,
    "signals": [
      "HTTPS（商城页）",
      "24/7 技术支持明示",
      "全程换货质保明示"
    ],
    "status": "ok",
    "url": "https://keupoki.com/category/game-top-up",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "非 VoIP 虚拟号码接码：美国号/150+国家号/长租号，Visa/Mastercard 与 USDT 充值",
    "down_days": 0,
    "name": "ZapOTP",
    "products": [],
    "risks": [
      "接码注册违反多数平台条款，有封号风险",
      "号码成功率随平台风控变化，不保证送达"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "Visa/Mastercard 主流支付",
      "无码 100% 退款保证明示"
    ],
    "status": "ok",
    "url": "https://zapotp.com/virtual-numbers",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "非 VoIP 接码号码与开发者 API（getNumber/getSMS），150+国家，按次付费",
    "down_days": 0,
    "name": "OTP Grove",
    "products": [
      {
        "buy_url": "https://otpgrove.com/api/",
        "currency": "USD",
        "name": "非 VoIP 接码（开发者档起价）",
        "pid": "sms-verify",
        "price": 0.1,
        "pverified": "2027-01-02",
        "spec": "单次 OTP 起价",
        "stock": true
      }
    ],
    "risks": [
      "接码注册违反多数平台条款，有封号风险",
      "偏开发者/API 渠道，普通用户门槛较高"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "客服联系入口",
      "无码自动退款明示"
    ],
    "status": "ok",
    "url": "https://otpgrove.com/api/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "链动小铺 AI 账号店铺：OpenAI Team/Codex 独享席位成品号、ChatGPT Plus/Pro、Claude、Gemini 等 AI 订阅代充与成品号，支付宝/微信自动发卡",
    "down_days": 0,
    "name": "AI账号乐园",
    "products": [],
    "risks": [
      "买卖账号/代充违反平台条款有封号风险，低价成品号掉订阅风险高",
      "店铺页有阿里云 WAF 人机验证，自动化核查无法直读商品与价格",
      "成交量/保证金等为商家自述，未独立核实，先小额试单"
    ],
    "score": 30,
    "signals": [
      "HTTPS",
      "主流支付（支付宝/微信，链动小铺自动发卡）",
      "客服（站内工单+官方售后QQ群公示）"
    ],
    "status": "ok",
    "url": "https://wzyp.cn/shop/SB9T68JP",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "国内SaaS自动发卡平台，0%平台服务费，货款可直入商家自己的支付宝/微信账户",
    "down_days": 0,
    "name": "电子小铺",
    "products": [],
    "risks": [
      "2026年11月才正式上线，运营时间短、店铺与货源生态仍在起步",
      "收款需商家先接入自己的支付宝或微信支付通道，建议先小额试运行"
    ],
    "score": 35,
    "signals": [
      "HTTPS站点可访问 +10",
      "运营主体北京燕婉科技有限公司，京ICP备2026006469号-7 +15",
      "支持商家自有支付宝/微信支付收款 +10"
    ],
    "status": "ok",
    "url": "https://dzxp.me/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "海外老牌数字商品销售平台，支持文件/会员/课程与软件授权码自动交付",
    "down_days": 0,
    "name": "Gumroad",
    "products": [],
    "risks": [
      "直销费率10%+$0.50且另加卡处理费，Discover渠道30%，费率偏高",
      "提现门槛100美元且有7天持有期"
    ],
    "score": 75,
    "signals": [
      "HTTPS站点可访问 +10",
      "官方称已用十年打造端到端销售平台，运营远超3年 +20",
      "平台作为Merchant of Record处理银行卡/PayPal等主流支付与全球税费 +10",
      "有官方支持邮箱support@gumroad.com +10",
      "多家2026年数字商品平台费率对比均将其列为头部平台 +15",
      "有公开退款政策（退款时平台费处理规则明示） +10"
    ],
    "status": "ok",
    "url": "https://gumroad.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "英国公司运营的数字密钥商城，售Windows/Office授权、游戏Key与AI订阅",
    "down_days": 0,
    "name": "Whokeys",
    "products": [],
    "risks": [
      "低价OEM/批量授权来源，激活与授权合规性需自行核对版本与地区",
      "第三方口碑证据以比价站收录和优惠站为主，未见大样本评分"
    ],
    "score": 60,
    "signals": [
      "HTTPS站点可访问 +10",
      "2021年已有MakeUseOf等媒体推广其Windows密钥，运营超3年 +20",
      "PaymentWall官方合作，支持信用卡等主流支付 +10",
      "提供24/7在线客服 +10",
      "购买后180天内密钥问题可免费更换 +10"
    ],
    "status": "ok",
    "url": "https://www.whokeys.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "面向密钥/账号/文件的自动发货开店平台，主打加密货币收款与库存自动交付",
    "down_days": 0,
    "name": "Shoplio",
    "products": [],
    "risks": [
      "新平台，运营年限与第三方口碑证据不足",
      "加密货币余额由平台托管至提现，免费版提现费5%",
      "同类平台Sellix等近年被执法查封，此类加密发卡平台合规风险高，只宜小额"
    ],
    "score": 30,
    "signals": [
      "HTTPS首页可打开，明确提供自动发货开店服务 +10",
      "支持OxaPay加密货币收款，Pro/Enterprise支持Visa/Mastercard +10",
      "提供支持工单与Telegram通知/工单机器人 +10"
    ],
    "status": "ok",
    "url": "https://shopl.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "迪拜公司运营的数字商城，售游戏Key、礼品卡、Windows/Office等软件授权",
    "down_days": 0,
    "name": "Keycense",
    "products": [],
    "risks": [
      "卖方为迪拜公司、欧元支付走塞浦路斯关联公司，跨境维权成本高",
      "密钥揭示后不可退款，退款政策严格；注意激活地区限制"
    ],
    "score": 65,
    "signals": [
      "HTTPS首页可打开，标题为游戏软件与礼品卡销售 +10",
      "2023年8月在迪拜宣布上线，运营超3年 +20",
      "支持银行卡、PayPal、Apple Pay、Google Pay等主流支付 +10",
      "有support@keycense.com客服与帮助中心 +10",
      "Trustpilot约4.0/5、600余条评价（2026年10-12月多家站点记录） +15"
    ],
    "status": "ok",
    "url": "https://keycense.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "专售微软Windows/Office等授权密钥的商城，邮件0-2小时交付",
    "down_days": 0,
    "name": "SoftLicenseDeals",
    "products": [],
    "risks": [
      "低价批量/MAK/OEM授权来源，授权类型与合规性需逐单核对",
      "未见第三方大样本口碑与明确支付方式展示，证据有限"
    ],
    "score": 40,
    "signals": [
      "HTTPS首页可打开，在售Windows 11/Office 2024等密钥并标价 +10",
      "页面发布于2025年2月，运营超1年 +10",
      "有支持团队与contact@softlicensedeals.com联系方式 +10",
      "明示Money Back Guarantee，密钥无效可更换或全额退款 +10"
    ],
    "status": "ok",
    "url": "https://softlicensedeals.com",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "英国老牌游戏零售商，售Steam Key、主机数字下载与PlayStation/Xbox/Nintendo礼品卡",
    "down_days": 0,
    "name": "ShopTo",
    "products": [],
    "risks": [
      "验证时站点处于维护状态，恢复时间未明",
      "数字商品不可退货退款，代码多为英国区锁定，购买前须核对地区与平台"
    ],
    "score": 65,
    "signals": [
      "HTTPS站点可打开（验证时显示维护页） +10",
      "2006年起运营的英国游戏零售商，运营远超3年 +20",
      "支持PayPal与信用卡/借记卡等主流支付 +10",
      "有support@shopto.net与在线客服 +10",
      "Trustpilot有数千条评价、第三方记录约4.3分 +15"
    ],
    "status": "ok",
    "url": "https://www.shopto.net",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "零平台费的数字商品开店平台，支持文件/密钥/访问码自动交付",
    "down_days": 0,
    "name": "Vouched Payments",
    "products": [],
    "risks": [
      "仍处于open beta，运营年限与第三方口碑证据不足",
      "新平台资金与持续运营风险未验证，只宜小额试用"
    ],
    "score": 20,
    "signals": [
      "HTTPS站点可访问 +10",
      "支持Stripe、PayPal、NOWPayments加密货币与Coinbase Commerce收款 +10"
    ],
    "status": "ok",
    "url": "https://payments.vouched.to/",
    "verified": "2027-01-02"
  },
  {
    "name": "CardTopUp",
    "url": "https://cardtopup.cc/",
    "category": "ai-account",
    "desc": "ChatGPT Plus、Claude Pro、X Premium 代充与 Gmail 老号商店，兑换码自助开通到自己账号，支付宝/Stripe/加密货币付款",
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付：支付宝/Stripe/加密货币 +10",
      "客服：站内在线聊天+售后邮箱 +10",
      "退款售后：无法交付/激活全额退、掉订阅按比例退、Claude 30天质保 +10",
      "运营时长与第三方口碑无证据，不加分"
    ],
    "risks": [
      "买卖/代充账号违反 OpenAI、Anthropic、Google 平台条款，有封号风险，平台封禁不在质保内",
      "新站，无第三方口碑验证，先小额测试"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus 代充",
        "spec": "1个月 兑换码自助开通",
        "price": 19.4,
        "currency": "USD",
        "buy_url": "https://cardtopup.cc/product/chatgpt-plus-subscription",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "claude",
        "name": "Claude Pro 代充",
        "spec": "30天 兑换码开通到自己账号",
        "price": 24.9,
        "currency": "USD",
        "buy_url": "https://cardtopup.cc/product/claude-pro-30-days",
        "stock": true,
        "pverified": "2027-01-02"
      },
      {
        "pid": "gmail",
        "name": "Gmail 老号 2019-2020",
        "spec": "手工注册 含2FA与恢复邮箱 自动发卡",
        "price": 4.93,
        "currency": "USD",
        "buy_url": "https://cardtopup.cc/product/gmail-aged-account",
        "stock": true,
        "pverified": "2027-01-02"
      }
    ]
  },
  {
    "name": "Noble Cheats",
    "url": "https://www.noblecheats.net/",
    "category": "ai-account",
    "desc": "低价共享/独享订阅商店：ChatGPT Plus、Claude Pro、Netflix、Spotify、Disney+ 等，付款后自动发登录信息",
    "score": 25,
    "signals": [
      "HTTPS +10",
      "客服：Discord/客户面板 24/7 支持（站方宣称）+10",
      "售后：宣称终身质保但无第三方验证，酌情 +5",
      "支付方式、运营时长、第三方口碑均无证据，不加分"
    ],
    "risks": [
      "买卖共享账号违反 OpenAI、Anthropic、Netflix 等平台条款，有封号/被踢下线风险",
      "多为共享号，改密码/多设备会被锁；终身质保为站方单方宣称"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": []
  },
  {
    "name": "GAME MARKET",
    "url": "https://gamemarket.one/",
    "category": "game-topup",
    "desc": "游戏账号/金币 P2P 交易市场（托管保护）+ 商店 UID 直充与 Steam/PSN/Xbox 礼品卡，支持中文",
    "score": 35,
    "signals": [
      "HTTPS +10",
      "退款售后：托管付款，确认收货后才放款给卖家 +10",
      "在售规模：站方显示 2340+ 游戏、12.4万挂单（未第三方核实）酌情 +5",
      "客服入口可见 +10",
      "运营时长、支付方式、第三方口碑无证据，不加分"
    ],
    "risks": [
      "买卖游戏账号违反多数游戏厂商条款，有封号/找回风险",
      "P2P 卖家质量参差，挂单量为站方自报数据"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": []
  },
  {
    "name": "Octopus Cards",
    "url": "https://octopuscards.io/",
    "category": "game-topup",
    "desc": "数字礼品卡与游戏充值平台：PUBG UC、MLBB 钻石、Roblox、原神等游戏点数及话费/eSIM，2025年成立，偏分销/B2B",
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服：工作日 9-18 GMT 支持 +10",
      "运营：站方称 Since 2025，不满1年不加分",
      "支付方式、退款政策、第三方口碑无证据，不加分；品类覆盖广酌情 +10"
    ],
    "risks": [
      "新平台（2025年），零售购买路径偏分销商/企业账户，个人下单前先确认",
      "游戏代充有地区限制，充错区服难退款"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": []
  },
  {
    "name": "GameTopUp",
    "url": "https://gametopup.cc/",
    "category": "game-topup",
    "desc": "28款游戏 UID 直充（原神/崩铁/PUBG Mobile等）+ Steam 钱包登录名充值，只需玩家ID不要密码，加密货币付款",
    "score": 30,
    "signals": [
      "HTTPS +10",
      "退款售后：处理中可取消、无法交付自动退回余额 +10",
      "价格公开透明、只需ID不要密码酌情 +10",
      "仅加密货币付款（非主流支付）、运营时长与口碑无证据，不加分"
    ],
    "risks": [
      "每单最低 $40，余额不可提现，退款只回站内余额",
      "填错玩家ID充到他人账号无法追回；代充违反部分游戏厂商条款有封号风险"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": []
  },
  {
    "name": "Awbit",
    "url": "https://www.awbit.io/",
    "category": "jiemao",
    "desc": "虚拟号码接码平台，100+国家，Telegram/WhatsApp/Google/OpenAI 等数百服务，奈拉预付钱包按次付费",
    "score": 30,
    "signals": [
      "HTTPS +10",
      "退款售后：收不到码自动退回钱包、可提前取消全额退 +10",
      "客服：support 邮箱处理异常订单 +10",
      "奈拉钱包付款对国内用户不便，运营时长与口碑无证据，不加分"
    ],
    "risks": [
      "接码注册违反部分平台条款，有封号风险；号码一次性不可长期保留",
      "以奈拉计价充值，国内用户付款门槛高"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": []
  },
  {
    "name": "NumberOTP",
    "url": "https://www.numberotp.com/",
    "category": "jiemao",
    "desc": "短信验证码接码平台，190+国家、800+平台，支持号码租赁30天与开发者 API/Webhook",
    "score": 35,
    "signals": [
      "HTTPS +10",
      "退款售后：20分钟收不到码自动退款 +10",
      "开发者 API/SDK/Webhook 与新用户试用额度酌情 +5",
      "客服与支付方式页面未明确、运营时长与口碑无证据，客服酌情 +10 以文档完整度计"
    ],
    "risks": [
      "接码注册违反部分平台条款，有封号风险；临时号不适合长期账号找回",
      "号码成功率因平台/国家而异，需换池重试"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": []
  },
  {
    "category": "kami",
    "desc": "游戏礼品卡商城，售 Steam、Apple、PlayStation、Xbox、Netflix 等多地区数字卡密，邮件发码。",
    "down_days": 0,
    "name": "G2U",
    "products": [],
    "risks": [
      "新站，第三方口碑证据不足",
      "礼品卡锁区，买错地区已发码不可退",
      "页面最低价对应面值不明确，未采比价"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服邮箱 info@g2u.store 公开 +10",
      "无效卡密可换码或退款政策公开 +10"
    ],
    "status": "ok",
    "url": "https://g2u.store/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字权益卡券货源平台，影视会员、游戏点券、购物卡等支持直充、卡密提取与 API 对接。",
    "down_days": 0,
    "name": "乐辰数卡",
    "products": [],
    "risks": [
      "偏企业/渠道采购，个人零售体验未验证",
      "报价需进商城注册后查看，公开页无价格",
      "运营主体与备案主体不一致，付款前需核签约主体"
    ],
    "score": 45,
    "signals": [
      "HTTPS +10",
      "ICP备案冀ICP备2024077650号-1（页面自述） +15",
      "备案于2024年、运营超过1年 +10",
      "客服按订单号跟进售后 +10"
    ],
    "status": "ok",
    "url": "https://lcsup.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "数字礼品卡商城，售 Steam、Apple、Google Play、PS、Xbox、Netflix 等卡密，即时发码。",
    "down_days": 0,
    "name": "AR-PAY",
    "products": [],
    "risks": [
      "第三方口碑证据不足",
      "礼品卡锁区且已交付有效码一般不可退",
      "结账可能有服务费，需看最终价"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "2025年已有公开运营页面、运营超过1年 +10",
      "支持 Apple Pay 等主流支付 +10",
      "24/7 客服（商品页自述） +10"
    ],
    "status": "ok",
    "url": "https://ar-pay.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "英国数字充值卡商城，售 Steam 等游戏卡与话费充值，付款后即时发码。",
    "down_days": 0,
    "name": "Mobiletopup",
    "products": [],
    "risks": [
      "自称认证经销商，未见第三方口碑证据",
      "英镑区卡密锁区",
      "Apple Pay 结账另有小额费用"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "支持 Apple Pay、银行卡、Klarna 等主流支付 +10"
    ],
    "status": "ok",
    "url": "https://www.mobiletopup.co.uk/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品发卡建站平台，卡密、激活码、订阅与充值自动交付，支持供应商 API 与分销定价。",
    "down_days": 0,
    "name": "Dhru Fusion",
    "products": [],
    "risks": [
      "月费制建站工具，非直接零售卡密商城",
      "客户量与订单量为官网自述，未经第三方验证"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "支持多支付网关接入 +10",
      "平台内置客服与工单工作流 +10"
    ],
    "status": "ok",
    "url": "https://www.dhru.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "独立部署的虚拟物品卡密商城系统，24小时自动发卡，支持微信小程序与 H5 双端。",
    "down_days": 0,
    "name": "沃云软件卡密商城系统",
    "products": [],
    "risks": [
      "卖的是建站系统源码/部署，非平台寄售",
      "服务商家数等数据为官网自述",
      "需自备服务器与支付商户号"
    ],
    "score": 50,
    "signals": [
      "HTTPS +10",
      "系统2020年首发、运营超过3年（官网自述） +20",
      "支持微信支付与支付宝 +10",
      "一对一售后与终身免费更新 +10"
    ],
    "status": "ok",
    "url": "https://www.awoyun.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "礼品卡与 eSIM 数字商城，预付余额购买、订单页即时取码，另有企业 API。",
    "down_days": 0,
    "name": "Xegora",
    "products": [],
    "risks": [
      "仅支持 USDT/USDC 预付余额且收2%充值费，不支持银行卡/PayPal",
      "新站第三方口碑不足",
      "礼品卡锁区"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服邮箱公开 +10",
      "未交付全额退款、无效码24小时内换码或退款 +10"
    ],
    "status": "ok",
    "url": "https://xegora.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "老号/PVA/2FA等十类Gmail账号单买与批量销售，Telegram下单确认后付款",
    "down_days": 0,
    "name": "Buy Gmail Accounts",
    "products": [],
    "risks": [
      "买卖账号违反Google条款，有封号风险",
      "无公开价目表，价格需Telegram询价",
      "仅加密货币等付款方式，无主流支付证据",
      "新站无第三方口碑证据，退款政策未在首页明示"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "客服 +10：Telegram真人客服（@tannhaus_support），页面称24/7在线、付款前确认账号细节"
    ],
    "status": "ok",
    "url": "https://buygmailaccounts.org/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "X/Twitter PVA与老号批量销售，含1年/5年+老号与带推文历史号，Telegram交付",
    "down_days": 0,
    "name": "MixAcc",
    "products": [],
    "risks": [
      "买卖账号违反X条款，有封号风险",
      "最低5个起订，付款方式未在商品页明示",
      "老号来源为回收重建账号，存在找回/风控风险"
    ],
    "score": 50,
    "signals": [
      "HTTPS +10",
      "运营>3年 +20：页面称自2018年服务机构与增长团队、1500+客户",
      "客服 +10：Telegram下单与交付支持",
      "退款售后 +10：7天登录失败免费更换，拒单全额退款"
    ],
    "status": "ok",
    "url": "https://mixacc.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "东南亚游戏UID直充与点卡平台，覆盖原神、王者荣耀、Mobile Legends等200+游戏",
    "down_days": 0,
    "name": "TokoGame",
    "products": [],
    "risks": [
      "主要面向印尼/马来西亚等东南亚五国，支付与价格按国家区分",
      "UID填错到账不可转移"
    ],
    "score": 60,
    "signals": [
      "HTTPS +10",
      "运营>3年 +20：页面称自2021年运营、3000万+玩家、App下载300万+",
      "主流支付 +10：FPX、Touch 'n Go等70+本地支付渠道",
      "客服 +10：站内live chat客服",
      "退款售后 +10：订单无法处理可退回原支付方式或余额"
    ],
    "status": "ok",
    "url": "https://www.tokogame.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "美国真实号码接码服务，单次/多次短信租号与API接入，无码自动全额退款",
    "down_days": 0,
    "name": "CodySMS",
    "products": [],
    "risks": [
      "仅美国号码，覆盖范围窄",
      "新服务无第三方口碑与运营时长证据",
      "虚拟号接码可能被目标平台风控拒绝，违反部分平台条款"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服 +10：页面提供support联系渠道",
      "退款售后 +10：5分钟内无码自动全额退款，码到前可取消全额退款"
    ],
    "status": "ok",
    "url": "https://codysms.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "马来西亚注册公司运营的游戏UID直充站，主营Mobile Legends、原神、王者荣耀等",
    "down_days": 0,
    "name": "REDX Game",
    "products": [],
    "risks": [
      "主要面向马来西亚/新加坡区服账号，区服选错易失败",
      "运营时长未核实"
    ],
    "score": 55,
    "signals": [
      "HTTPS +10",
      "主流支付 +10：Touch 'n Go、Boost、GrabPay、DuitNow QR、FPX、ShopeePay",
      "客服 +10：24/7 live chat客服",
      "第三方口碑 +15：页面称800+ Google五星评价，商品页评分4.8/5",
      "退款售后 +10：未到账补发或全额退款"
    ],
    "status": "ok",
    "url": "https://redxgame.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "新加坡游戏UID直充站，Mobile Legends钻石等按SGD定价，约1分钟到账",
    "down_days": 0,
    "name": "SpeedyNinja",
    "products": [],
    "risks": [
      "主要面向新加坡/马来西亚区服账号",
      "运营时长与第三方口碑未核实，站内评价不可作第三方证据"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付 +10：PayNow、GrabPay、ShopeePay、微信支付、Apple Pay、Google Pay",
      "客服 +10：WhatsApp客服（团队11:00-23:00 SGT）",
      "退款售后 +10：Buyer Protection，未交付补发/更换/退款"
    ],
    "status": "ok",
    "url": "https://speedyninja.co/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "海外数字商品发卡平台，可建店自动交付卡密、授权码与下载文件",
    "down_days": 0,
    "name": "SellApp",
    "products": [],
    "risks": [
      "运营年限未在首页明示",
      "商家自带流量，平台不担保单个店铺商品质量"
    ],
    "score": 35,
    "signals": [
      "HTTPS +10",
      "主流支付 Stripe/PayPal/Square +10",
      "第三方口碑：有独立测评站评测其功能与费率 +15"
    ],
    "status": "ok",
    "url": "https://sell.app/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品批发 API 平台，为经销商聚合礼品卡、游戏充值与卡密货源自动发货",
    "down_days": 0,
    "name": "FoxReload",
    "products": [],
    "risks": [
      "面向 B2B 经销商，非零售商城，完整价目需注册后查看",
      "运营年限与第三方口碑未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "主流支付：余额充值支持银行卡/银行转账/USDT +10",
      "客服：专属 B2B 客户经理与技术支持 +10"
    ],
    "status": "ok",
    "url": "https://foxreload.com/en",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "尼日利亚数字支付平台，在售 Apple/Steam/Netflix/Spotify 等礼品卡即时交付",
    "down_days": 0,
    "name": "Recharge2Cash",
    "products": [],
    "risks": [
      "主要服务尼日利亚用户，需尼日利亚手机号与银行账户，国内用户可用性有限",
      "用户量与交易量为站方自述"
    ],
    "score": 75,
    "signals": [
      "HTTPS +10",
      "运营>3年：页面称 2018 年创立 +20",
      "主流支付：钱包/银行账户体系 +10",
      "客服：在线客服 +10",
      "第三方口碑：页面评分 4.5/5（2500 条）+15",
      "退款售后：钱包支付失败通常自动退款 +10"
    ],
    "status": "ok",
    "url": "https://www.recharge2cash.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "面向海外用户的 Apple/Steam 礼品卡商城，PayPal 付款、订单页交付兑换码",
    "down_days": 0,
    "name": "Xiaogouka 小狗卡",
    "products": [
      {
        "buy_url": "https://www.xiaogouka.com/en/products/us-apple-gift-card",
        "currency": "USD",
        "name": "Apple 礼品卡（美区）",
        "pid": "apple-gift",
        "price": 19.25,
        "pverified": "2027-01-02",
        "spec": "10 USD",
        "stock": true
      }
    ],
    "risks": [
      "溢价很高：美区 Apple 10 美元卡售价 19.21 美元，下单前务必比价",
      "运营年限与 ICP 备案未在页面核实，无用户评价"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付 PayPal/Visa/Mastercard/Apple Pay +10",
      "客服：24/7 支持 +10",
      "退款售后：未处理订单可全额退款 +10"
    ],
    "status": "ok",
    "url": "https://www.xiaogouka.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "全球礼品卡商城，覆盖 Steam/Apple 等上万品牌，付款后邮件秒发卡密",
    "down_days": 0,
    "name": "CardFly",
    "products": [
      {
        "buy_url": "https://cardfly.net/fr/gift-cards/steam/united-states",
        "currency": "USD",
        "name": "Steam 钱包充值卡（美区）",
        "pid": "steam-key",
        "price": 20,
        "pverified": "2027-01-02",
        "spec": "20 USD",
        "stock": true
      }
    ],
    "risks": [
      "总部在阿联酋沙迦，运营年限未核实",
      "退款政策未在商品页明示，卡密分地区、充错区不退风险自担"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "主流支付 Visa/Mastercard/PayPal/Apple Pay +10",
      "客服：支持邮箱与全球协助电话 +10"
    ],
    "status": "ok",
    "url": "https://cardfly.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "加密货币购买礼品卡商城，596 个品牌、无需注册，确认后即时出码",
    "down_days": 0,
    "name": "SolidGiftCards",
    "products": [],
    "risks": [
      "仅支持加密货币付款，无主流法币支付",
      "运营年限与第三方口碑未核实，免 KYC 模式纠纷举证弱"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服：人工回复咨询 +10",
      "退款售后：确认后 24 小时未交付全额退币 +10"
    ],
    "status": "ok",
    "url": "https://solidgiftcards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "国际数字游戏卡密商城，在售游戏 CD Key 与礼品卡，邮件即时交付",
    "down_days": 0,
    "name": "GiftCardi",
    "products": [],
    "risks": [
      "支付方式需到结账页才显示，运营年限与口碑未核实",
      "退款政策未在商品页明示"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "客服：在线支持聊天 +10"
    ],
    "status": "ok",
    "url": "https://giftcardi.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "加密货币购买 Steam 等礼品卡的商城，付款后页面与邮件即时出码",
    "down_days": 0,
    "name": "ZikCards",
    "products": [
      {
        "buy_url": "https://zikcards.com/gift-cards/steam/usd",
        "currency": "USD",
        "name": "Steam 钱包充值卡（美元）",
        "pid": "steam-key",
        "price": 22.83,
        "pverified": "2027-01-02",
        "spec": "20 USD",
        "stock": true
      }
    ],
    "risks": [
      "仅支持加密货币/站内余额付款",
      "溢价明显：Steam 20 美元卡售价 22.83 美元",
      "运营年限与第三方口碑未核实"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "客服：支持邮箱与站内工单 +10"
    ],
    "status": "ok",
    "url": "https://zikcards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "旅行 eSIM 与短信验证码虚拟号码一站式平台，107 国号码按次付费。",
    "down_days": 0,
    "name": "oSim Live",
    "products": [],
    "risks": [
      "运营时长与第三方口碑未核实",
      "接码用于注册可能违反目标平台条款，有封号风险",
      "临时号码会被回收，不适合长期找回账号"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（银行卡/Apple Pay/Google Pay）+10",
      "客服（工单/support）+10",
      "退款售后（无验证码自动退款）+10"
    ],
    "status": "ok",
    "url": "https://osim.live/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "P2P 游戏代充与游戏币交易平台，170+ 游戏，加密货币托管交易。",
    "down_days": 0,
    "name": "BitPax",
    "products": [],
    "risks": [
      "P2P 交易卖家质量参差，需核对区服与卖家信誉",
      "仅加密货币结算，无主流法币支付证据",
      "运营时长与第三方口碑未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服（纠纷调解员）+10",
      "退款售后（托管 escrow，确认收货才放款）+10"
    ],
    "status": "ok",
    "url": "https://bitpax.io/trade-hub/accounts",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏礼品卡与钱包充值商城，Steam 美区卡等自动发码。",
    "down_days": 0,
    "name": "Gamingty",
    "products": [
      {
        "buy_url": "https://gamingty.com/product/steam-gift-card-usa-25",
        "currency": "USD",
        "name": "Steam Gift Card USA",
        "pid": "steam-key",
        "price": 25.18,
        "pverified": "2027-01-02",
        "spec": "$25 美区钱包卡",
        "stock": true
      },
      {
        "buy_url": "https://gamingty.com/product/steam-gift-card-usa-25",
        "currency": "USD",
        "name": "Steam Gift Card USA",
        "pid": "steam-key",
        "price": 10.16,
        "pverified": "2027-01-02",
        "spec": "$10 美区钱包卡",
        "stock": true
      }
    ],
    "risks": [
      "商品页暂无买家评价，第三方口碑未核实",
      "Steam 卡限美区账号，跨区兑换会失败",
      "运营时长未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（加密支付网关/USDC）+10",
      "客服（support 处理无效码）+10",
      "退款售后（码无效补发/处理）+10"
    ],
    "status": "ok",
    "url": "https://gamingty.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码短信验证平台，210 国 195 个服务，支持 API 接码。",
    "down_days": 0,
    "name": "Turonay",
    "products": [],
    "risks": [
      "运营时长与第三方口碑未核实",
      "接码用于注册可能违反目标平台条款，有封号风险",
      "API 计价为土耳其里拉，汇率需留意"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（银行卡/Stripe）+10",
      "客服（支持工单系统）+10",
      "退款售后（未收到码自动释放余额）+10"
    ],
    "status": "ok",
    "url": "https://turonay.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字账号市场，Gmail/Outlook/Hotmail 等邮箱账号即时交付。",
    "down_days": 0,
    "name": "AccStora",
    "products": [
      {
        "buy_url": "https://accstora.com/product/fresh-gmail-account",
        "currency": "USD",
        "name": "Fresh Gmail Account",
        "pid": "gmail",
        "price": 0.9,
        "pverified": "2027-01-02",
        "spec": "新注册 Gmail 单个",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反平台条款，有封号/找回风险",
      "仅 USDT 钱包结算，无主流法币支付证据",
      "Gmail 为新注册号非老号，库存波动快",
      "运营时长与第三方口碑未核实"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服（纠纷处理）+10",
      "退款售后（24 小时买家保护）+10"
    ],
    "status": "ok",
    "url": "https://accstora.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI 与邮箱账号卡密商城，Outlook 双令牌号等自动发货，担保交易。",
    "down_days": 0,
    "name": "AICDKS",
    "products": [],
    "risks": [
      "买卖账号违反平台条款，有封号/找回风险",
      "部分商品仅首登质保（如 30 分钟），售后窗口短",
      "运营时长与第三方口碑未核实"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（支付宝/微信支付）+10",
      "客服（24/7 支持聊天）+10",
      "退款售后（第三方担保托管约 24 小时冻结）+10"
    ],
    "status": "ok",
    "url": "https://aicdks.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码 API 接码平台，按次计费，公开实时库存与价格目录。",
    "down_days": 0,
    "name": "SMSBulk",
    "products": [],
    "risks": [
      "支付方式与客服渠道未在核验页确认",
      "运营时长与第三方口碑未核实",
      "接码用于注册可能违反目标平台条款，有封号风险"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "退款售后（未收到短信自动退款）+10"
    ],
    "status": "ok",
    "url": "https://www.smsbulk.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "开源可私有化部署的数字商品自动发卡系统，支持卡密自动发货与12+聚合支付通道",
    "down_days": 0,
    "name": "NextFaka",
    "products": [],
    "risks": [
      "开源自建方案，需自备服务器与运维",
      "运营年限未核实，文档最后更新于2026-11-30"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "主流支付（内置12+国内外与加密货币支付驱动） +10"
    ],
    "status": "ok",
    "url": "https://www.nextfaka.com",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品销售与自动交付平台，支持电子书、模板、课程、授权码等即时发货",
    "down_days": 0,
    "name": "SendOwl",
    "products": [],
    "risks": [
      "月费制，入门档约39美元/月",
      "退款政策由卖家自定，平台不统一兜底"
    ],
    "score": 65,
    "signals": [
      "HTTPS +10",
      "运营>3年（官网客户证言称使用八年、自2018年） +20",
      "主流支付（PayPal/Stripe/Apple Pay/Google Pay） +10",
      "客服（帮助中心与support邮箱） +10",
      "第三方口碑（多家数字商品平台对比文章收录推荐） +15"
    ],
    "status": "ok",
    "url": "https://www.sendowl.com",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "创作者打赏、会员与数字商品小店平台，数字商品付款后自动交付下载",
    "down_days": 0,
    "name": "Ko-fi",
    "products": [],
    "risks": [
      "平台不托管资金，退款需与创作者协商",
      "小店抽成5%，Gold会员可免"
    ],
    "score": 65,
    "signals": [
      "HTTPS +10",
      "运营>3年（官方帮助文档多年前已发布小店功能） +20",
      "主流支付（PayPal/Stripe/银行卡/Apple Pay/Google Pay） +10",
      "客服（官方帮助中心） +10",
      "第三方口碑（多家Gumroad替代平台对比收录） +15"
    ],
    "status": "ok",
    "url": "https://ko-fi.com",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "创作者数字下载、课程与社区一站式销售平台，付款后自动交付文件",
    "down_days": 0,
    "name": "Podia",
    "products": [],
    "risks": [
      "无免费档，入门约42美元/月（年付）且抽成5%",
      "偏课程/创作者场景，非卡密寄售"
    ],
    "score": 65,
    "signals": [
      "HTTPS +10",
      "运营>3年（第三方资料记成立于2014年） +20",
      "主流支付（Stripe/PayPal，20+币种） +10",
      "客服（全档含邮件与在线聊天支持） +10",
      "第三方口碑（多家平台对比与评测收录） +15"
    ],
    "status": "ok",
    "url": "https://www.podia.com",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "创作者商店平台，可售数字商品并由平台托管文件安全交付、代办客服与税务",
    "down_days": 0,
    "name": "Fourthwall",
    "products": [],
    "risks": [
      "数字商品免费档抽成5%",
      "运营年限未在页面核实"
    ],
    "score": 45,
    "signals": [
      "HTTPS +10",
      "主流支付（主流信用卡/PayPal/Apple Pay/Google Pay） +10",
      "客服（平台代办客服，Pro档24/7优先支持） +10",
      "第三方口碑（多家Gumroad替代平台对比收录） +15"
    ],
    "status": "ok",
    "url": "https://fourthwall.com",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "社媒主页链接型创作者小店，售数字下载、课程等，付款后自动交付",
    "down_days": 0,
    "name": "Stan Store",
    "products": [],
    "risks": [
      "无免费档，约29美元/月起",
      "依赖创作者自有流量，平台不带客"
    ],
    "score": 65,
    "signals": [
      "HTTPS +10",
      "运营>3年（第三方资料记2020年上线） +20",
      "主流支付（Stripe/PayPal） +10",
      "客服（帮助中心与支持邮箱） +10",
      "第三方口碑（多家平台对比与评测收录） +15"
    ],
    "status": "ok",
    "url": "https://stan.store",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "独立游戏与数字创作者商城，在售大量付费游戏、素材与工具，付款后下载交付",
    "down_days": 0,
    "name": "itch.io",
    "products": [],
    "risks": [
      "开放发布无审核，商品质量参差需甄别卖家",
      "退款政策依卖家与平台规则个案处理"
    ],
    "score": 55,
    "signals": [
      "HTTPS +10",
      "运营>3年（第三方资料记2013年上线） +20",
      "主流支付（PayPal/Stripe） +10",
      "第三方口碑（独立游戏商城评测与百万级商品目录） +15"
    ],
    "status": "ok",
    "url": "https://itch.io",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "按月出售他人闲置的 ChatGPT/Claude/Grok/Gemini 等 AI 付费账号，人工交付",
    "down_days": 0,
    "name": "BuyAIAccounts",
    "products": [],
    "risks": [
      "二手账号买卖违反平台条款，有封号风险",
      "首次登录后无质保，不提供注册邮箱访问权"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服/联系页 +10",
      "交付超时退款承诺 +10"
    ],
    "status": "ok",
    "url": "https://buyaiaccounts.net/en",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "出售 ChatGPT Plus、Claude Pro、Netflix、Spotify 等订阅成品号，人工交付",
    "down_days": 0,
    "name": "SMM Stride",
    "products": [
      {
        "buy_url": "https://smmstride.net/premium-subscriptions",
        "currency": "USD",
        "name": "ChatGPT Plus 私人账号",
        "pid": "gpt-plus",
        "price": 13.99,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://smmstride.net/premium-subscriptions",
        "currency": "USD",
        "name": "Claude Pro 共享账号",
        "pid": "claude",
        "price": 15.99,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://smmstride.net/premium-subscriptions",
        "currency": "USD",
        "name": "Netflix Premium 私人档案",
        "pid": "netflix",
        "price": 4.99,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反平台条款，有封号风险",
      "人工交付最长24小时，非自动发货"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（卡/PayPal/Wise/加密） +10",
      "客服工单 +10",
      "失效替换或退未用天数 +10"
    ],
    "status": "ok",
    "url": "https://smmstride.net/premium-subscriptions",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT/Claude/Gemini/Grok 会员代充到自己账号，快捷支付自动发卡密",
    "down_days": 0,
    "name": "奶糖小店",
    "products": [
      {
        "buy_url": "https://getai.trade/guide/ai-huiyuan-yizhan.html",
        "currency": "CNY",
        "name": "ChatGPT Plus 代充",
        "pid": "gpt-plus",
        "price": 129,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      },
      {
        "buy_url": "https://getai.trade/guide/ai-huiyuan-yizhan.html",
        "currency": "CNY",
        "name": "Claude Pro 代充",
        "pid": "claude",
        "price": 159,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "代充属非官方渠道，账号被封不在质保范围",
      "商城2026年3月才开，运营时间短"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（快捷支付扫码） +10",
      "24小时客服（企业微信） +10",
      "未开通24小时全额退/掉会员补一个月 +10"
    ],
    "status": "ok",
    "url": "https://getai.trade/guide/ai-huiyuan-yizhan.html",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "Fortnite/Valorant/LoL/Roblox 等游戏账号交易市场，即时交付",
    "down_days": 0,
    "name": "MIS Marketplace",
    "products": [],
    "risks": [
      "买卖游戏账号违反游戏厂商条款，有封号/找回风险",
      "运营时长与销量为站方自述，未见第三方口碑"
    ],
    "score": 60,
    "signals": [
      "HTTPS +10",
      "站方称2020年运营至今（>3年） +20",
      "主流支付（Stripe卡/BTC） +10",
      "24/7客服 +10",
      "14天退款/30天争议处理 +10"
    ],
    "status": "ok",
    "url": "https://mis.zone/buy-game-accounts-online",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "代充王者荣耀/原神/和平精英等国服游戏与国内流媒体会员，WhatsApp下单",
    "down_days": 0,
    "name": "DirectChinaBuy",
    "products": [],
    "risks": [
      "人工代充非自动发货，需经WhatsApp确认报价",
      "第三方代充有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（PayPal/Wise/信用卡） +10",
      "客服（WhatsApp/邮箱/电话） +10",
      "交付失败退款承诺 +10"
    ],
    "status": "ok",
    "url": "https://directchinabuy.com/china-digital-products/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "Codex/Claude/谷歌接码与邮箱成品号导购，链动小铺下单，价格库存实时同步",
    "down_days": 0,
    "name": "WOWai 精选",
    "products": [
      {
        "buy_url": "https://chongzhi.website/sms-email",
        "currency": "CNY",
        "name": "Gmail 邮箱成品号",
        "pid": "gmail",
        "price": 15.9,
        "pverified": "2027-01-02",
        "spec": "仅保障收件",
        "stock": true
      }
    ],
    "risks": [
      "导购站，下单付款在第三方链动小铺完成",
      "多款接码买错不退款",
      "接码/买卖账号违反平台条款，有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "主流支付（支付宝/微信，经链动小铺） +10",
      "部分商品退款/售后规则明示 +10"
    ],
    "status": "ok",
    "url": "https://chongzhi.website/sms-email",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "AI订阅比价与自营代充：逐店公开报价，ChatGPT Plus直充本人账号，支付宝/微信付款",
    "down_days": 0,
    "name": "数卡星球",
    "products": [
      {
        "buy_url": "https://shukaplanet.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 直充本人账号",
        "pid": "gpt-plus",
        "price": 128,
        "pverified": "2027-01-02",
        "spec": "1个月/质保30天（封号不保）",
        "stock": true
      }
    ],
    "risks": [
      "2026-12-11才上线，运营不足1个月",
      "个人卖家，不能开增值税发票",
      "30天订阅保障但封号不保",
      "买卖/代充账号违反平台条款有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "主流支付：支付宝/微信 +10",
      "客服：联系邮箱 +10"
    ],
    "status": "ok",
    "url": "https://shukaplanet.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "链动小铺AI账号源头店铺（球音AI·低价源头），在售约156款低价普号与Codex Free成品号",
    "down_days": 0,
    "name": "AI账号源头供应（球音AI）",
    "products": [
      {
        "buy_url": "https://wzyp.cn/shop/QQQQ",
        "currency": "CNY",
        "name": "Gmail邮箱账号（已注册/未绑手机号）",
        "pid": "gmail",
        "price": 0.32,
        "pverified": "2026-12-29",
        "spec": "GFree-Gmail普号",
        "stock": true
      }
    ],
    "risks": [
      "超低价普号封号风险高",
      "质保仅1小时",
      "无第三方口碑",
      "买卖账号违反平台条款有封号风险"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服：QQ/邮箱与店铺联系按钮 +10",
      "退款售后：质保1小时封号可换 +10"
    ],
    "status": "ok",
    "url": "https://wzyp.cn/shop/QQQQ",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "国内数字商品寄售/发卡平台，卖家开店上架卡密与软件授权，买家免注册付款后自动发货，持牌机构清结算次日到账。",
    "down_days": 0,
    "name": "小豆集市",
    "products": [],
    "risks": [
      "运营年限与ICP备案未核实到公开证据，第三方口碑样本少",
      "个人卖家寄售模式，商品质量与发货靠单个卖家，须认准店铺信誉",
      "仅限中国大陆卖家入驻，实物仅支持同城面交"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（支付宝/微信支付，持牌机构清结算）+10",
      "客服（官方QQ群与售后协商/平台介入机制）+10",
      "退款售后（虚拟卡密48小时售后期，平台可介入裁决退款）+10"
    ],
    "status": "ok",
    "url": "https://www.xdjishi.cn/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "海外数字商品自助开店平台，卖家自有店铺自动交付游戏/礼品码、软件密钥与账号，款项直达卖家自己的支付网关。",
    "down_days": 0,
    "name": "Sellize",
    "products": [],
    "risks": [
      "新平台（条款2026-11更新），无第三方口碑积累",
      "平台不经手资金，买家纠纷主要靠卖家与支付网关解决",
      "部分支付网关禁止转售游戏密钥/软件授权，开店前须核对网关规则"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（Stripe/PayPal/Square等27个网关可选）+10",
      "客服（平台联系入口与店铺客服工单系统）+10",
      "退款售后（后台统一处理网关退款与密钥替换）+10"
    ],
    "status": "ok",
    "url": "https://sellize.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "微软软件密钥专卖店，Windows/Office/Windows Server授权码付款后邮件即时交付，官网下载激活。",
    "down_days": 0,
    "name": "HypestKey",
    "products": [
      {
        "buy_url": "https://hypestkey.com/windows-11-pro-key/",
        "currency": "USD",
        "name": "Windows 11 Pro 零售版密钥",
        "pid": "windows-key",
        "price": 38.99,
        "pverified": "2027-01-02",
        "spec": "Retail/1台PC/终身",
        "stock": true
      }
    ],
    "risks": [
      "第三方独立口碑样本有限，官网自述销量未经审计",
      "低价授权码属灰色渠道，授权类型（Retail/OEM）须看清商品页",
      "仅售微软系软件，品类单一"
    ],
    "score": 60,
    "signals": [
      "HTTPS +10",
      "运营>3年（官网称2018年起售卖，已交付3万+授权）+20",
      "主流支付（Stripe银行卡/Apple Pay/Google Pay）+10",
      "客服（在线聊天与support邮箱）+10",
      "退款售后（密钥无法激活可换新，无时间限制）+10"
    ],
    "status": "ok",
    "url": "https://hypestkey.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "软件授权码商城，Windows/Office/Server密钥邮件自动交付，主打终身保修与24/7支持。",
    "down_days": 0,
    "name": "SoftwareSupply",
    "products": [
      {
        "buy_url": "https://softwaresupply.net/product/microsoft-windows-11-professional-license/",
        "currency": "GBP",
        "name": "Windows 11 Pro 授权密钥",
        "pid": "windows-key",
        "price": 9.99,
        "pverified": "2027-01-02",
        "spec": "1台PC/多语言/终身",
        "stock": true
      }
    ],
    "risks": [
      "有评价投诉Office 365实为账号密码交付、授权数月后失效，买前须分清密钥与账号类商品",
      "总部地址为香港、电话为英国号码，主体信息不完全透明",
      "低价授权码来源为批发转售，长期有效性靠商家保修兜底"
    ],
    "score": 65,
    "signals": [
      "HTTPS +10",
      "运营>1年（第三方评价记录可追溯至2023年）+10",
      "主流支付（Stripe：Visa/Mastercard/Amex/Apple Pay/Google Pay）+10",
      "客服（24/7在线聊天、邮箱与电话）+10",
      "第三方口碑（Trustpilot 4.8/5，3211条评价）+15",
      "退款售后（无法激活换新或退款，终身保修承诺）+10"
    ],
    "status": "ok",
    "url": "https://softwaresupply.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "Windows/Office/Autodesk等软件授权码低价商城，付款后1-2分钟邮件发码，自称微软合作伙伴。",
    "down_days": 0,
    "name": "WinCDKey",
    "products": [
      {
        "buy_url": "https://wincdkey.com/product/microsoft-windows-11-pro-license/",
        "currency": "EUR",
        "name": "Windows 11 Pro Retail密钥",
        "pid": "windows-key",
        "price": 4.15,
        "pverified": "2027-01-02",
        "spec": "Retail/1台PC/全球版",
        "stock": true
      }
    ],
    "risks": [
      "价格远低于官方零售价，第三方评测质疑密钥来源（Acciyo信任分1.5/5），灰色授权风险高",
      "Office 365类商品为预授权账号密码交付而非密钥，账号可能被回收",
      "官网自述Trustpilot好评与订单量未经独立核实"
    ],
    "score": 50,
    "signals": [
      "HTTPS +10",
      "运营>1年（域名注册于2020年，英国注册公司Wincdkey Ltd）+10",
      "主流支付（银行卡安全结账，退款原路退回）+10",
      "客服（24/7在线聊天与帮助中心）+10",
      "退款售后（未下载30天可退，激活问题免费换新/终身支持）+10"
    ],
    "status": "ok",
    "url": "https://wincdkey.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "加密支付礼品卡与游戏直充站，售Apple/Google Play/Steam/Razer Gold多区礼品卡，支持USDT与Binance Pay免注册购买。",
    "down_days": 0,
    "name": "Mahata Plus",
    "products": [
      {
        "buy_url": "https://mahataplus.com/en/store/p/12",
        "currency": "USD",
        "name": "Apple礼品卡（美区）",
        "pid": "apple-gift",
        "price": 15.2334,
        "pverified": "2027-01-02",
        "spec": "$10面值/美区账号",
        "stock": true
      }
    ],
    "risks": [
      "仅支持加密货币/Binance Pay，无银行卡支付，付款不可逆",
      "礼品卡溢价明显（美区Apple $10卡售$16.48），须比价后小额测试",
      "新站无第三方口碑，评价均为站内订单评价；礼品卡锁区，买错区不退款"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服（订单页联系支持，游客留邮箱/WhatsApp/Telegram）+10",
      "退款售后（无法交付或供应商过错可退款，游客退USDT）+10"
    ],
    "status": "ok",
    "url": "https://mahataplus.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus成品号与自有号代充，USDT/支付宝付款，自动发货",
    "down_days": 0,
    "name": "AI VIP (aivipzhan)",
    "products": [
      {
        "buy_url": "https://aivipzhan.com/en/chatgpt-account/",
        "currency": "CNY",
        "name": "ChatGPT Plus成品号",
        "pid": "gpt-plus",
        "price": 78,
        "pverified": "2027-01-02",
        "spec": "1个月（实际28-30天）",
        "stock": true
      },
      {
        "buy_url": "https://aivipzhan.com/en/chatgpt-account/",
        "currency": "CNY",
        "name": "ChatGPT Plus自有号代充",
        "pid": "gpt-plus",
        "price": 136.5,
        "pverified": "2027-01-02",
        "spec": "1个月",
        "stock": true
      }
    ],
    "risks": [
      "成品号为他人注册后转交，违反OpenAI账号条款，有封号风险",
      "封号退款扣20元手续费且不补号",
      "单笔付款上限1000元，支付宝需关代理"
    ],
    "score": 40,
    "signals": [
      "HTTPS +10",
      "主流支付（支付宝/USDT）+10",
      "客服/售后联系渠道 +10",
      "退款售后（首次登录失败24小时换号、封号按剩余天数退款）+10"
    ],
    "status": "ok",
    "url": "https://aivipzhan.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "手游与直播平台直充平台，PUBG Mobile/王者荣耀/MLBB/Free Fire等折扣充值",
    "down_days": 0,
    "name": "Topuplist",
    "products": [],
    "risks": [
      "第三方折扣直充，价格与到账以站内为准",
      "未见ICP备案与退款政策明示，下单前核对支付方式与售后条款"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "24/7客服 +10"
    ],
    "status": "ok",
    "url": "https://topuplist.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "加密货币支付的游戏充值站，MLBB/王者荣耀等ID直充，PUBG UC/Free Fire钻石/Robux卡密",
    "down_days": 0,
    "name": "KryptoMate",
    "products": [],
    "risks": [
      "仅支持加密货币等支付，无主流法币支付保障",
      "充错Player ID不可逆，卡密有地区限制"
    ],
    "score": 30,
    "signals": [
      "HTTPS +10",
      "客服支持（订单号联系support）+10",
      "退款售后（无效卡密48小时内按退款政策处理）+10"
    ],
    "status": "ok",
    "url": "https://kryptomate.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "海外虚拟号码接码平台，140+国家/地区按次计费，支持API，未收码自动退回",
    "down_days": 0,
    "name": "SMSAny",
    "products": [
      {
        "buy_url": "https://www.smsany.com/zh/services/signal/",
        "currency": "USD",
        "name": "Signal接码（美国）",
        "pid": "sms-verify",
        "price": 0.81,
        "pverified": "2026-12-30",
        "spec": "一次性虚拟号，起价",
        "stock": true
      }
    ],
    "risks": [
      "虚拟号接码可能违反目标平台条款，有封号/拒收风险",
      "一次性号码过期回收，不宜作重要账号找回方式"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "退款售后（未收码取消/超时100%退回余额）+10"
    ],
    "status": "ok",
    "url": "https://www.smsany.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "多上游聚合接码平台，REST API与SMS-Activate兼容接口，美元余额计费",
    "down_days": 0,
    "name": "sms.tc",
    "products": [],
    "risks": [
      "虚拟号接码可能违反目标平台条款，有封号/拒收风险",
      "聚合上游号码质量参差，需先小额测试"
    ],
    "score": 20,
    "signals": [
      "HTTPS +10",
      "退款售后（未收到短信取消/超时自动退款）+10"
    ],
    "status": "ok",
    "url": "https://sms.tc/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "老牌虚拟号码接码与租号平台，110+国家、1000+服务，非VoIP实卡号，支持API",
    "down_days": 0,
    "name": "OnlineSIM",
    "products": [
      {
        "buy_url": "https://onlinesim.io/verification-code/whatnot",
        "currency": "USD",
        "name": "一次性接码号码",
        "pid": "sms-verify",
        "price": 0.4,
        "pverified": "2027-01-02",
        "spec": "15分钟，起价（Whatnot页）",
        "stock": true
      },
      {
        "buy_url": "https://onlinesim.io/verification-code/whatnot",
        "currency": "USD",
        "name": "号码租赁",
        "pid": "sms-verify",
        "price": 1.73,
        "pverified": "2027-01-02",
        "spec": "按天，起价",
        "stock": true
      }
    ],
    "risks": [
      "虚拟号接码可能违反目标平台条款，有封号/拒收风险",
      "一次性号码15分钟有效，长期账号建议租号"
    ],
    "score": 50,
    "signals": [
      "HTTPS +10",
      "运营13年（>3年）+20",
      "24/7客服 +10",
      "退款售后（只为收到短信付费）+10"
    ],
    "status": "ok",
    "url": "https://onlinesim.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "虚拟号码接码平台，190+国家、500+服务，激活与长租两种模式，支持API",
    "down_days": 0,
    "name": "SMSFAST",
    "products": [
      {
        "buy_url": "https://smsfast.com/",
        "currency": "USD",
        "name": "Facebook接码（美国虚拟号）",
        "pid": "sms-verify",
        "price": 0.28,
        "pverified": "2027-01-02",
        "spec": "一次性激活",
        "stock": true
      },
      {
        "buy_url": "https://smsfast.com/",
        "currency": "USD",
        "name": "Telegram接码（美国虚拟号）",
        "pid": "sms-verify",
        "price": 0.77,
        "pverified": "2027-01-02",
        "spec": "一次性激活",
        "stock": true
      }
    ],
    "risks": [
      "虚拟号接码可能违反目标平台条款，有封号/拒收风险",
      "免费公开号码短信全网可见，不可用于银行等敏感账号"
    ],
    "score": 50,
    "signals": [
      "HTTPS +10",
      "运营>1年（2024年上线）+10",
      "主流支付（Visa/Mastercard/支付宝）+10",
      "客服支持渠道 +10",
      "退款售后（未收到验证码取消即退回余额）+10"
    ],
    "status": "ok",
    "url": "https://smsfast.com/",
    "verified": "2027-01-02"
  },
  {
    "name": "灰太狼AI订阅",
    "url": "https://wzyp.cn/shop/1ZW7YM8B",
    "category": "ai-account",
    "desc": "链动小铺AI订阅店铺，主营ChatGPT Plus/Pro、Claude、Gemini等AI会员代充与成品号，自动发卡",
    "score": 30,
    "signals": [
      "HTTPS +10",
      "主流支付（支付宝/微信） +10",
      "平台已认证店铺 +10"
    ],
    "risks": [
      "个人卖家、无第三方口碑",
      "海量重复listing疑多货源聚合，供货方不透明",
      "成品号/代充违反平台条款有封号风险"
    ],
    "verified": "2027-01-02",
    "status": "ok",
    "down_days": 0,
    "products": [
      {
        "pid": "gpt-plus",
        "name": "ChatGPT Plus正价代充（质保30天）",
        "spec": "月付直充",
        "price": 124.3,
        "currency": "CNY",
        "buy_url": "https://wzyp.cn/shop/1ZW7YM8B",
        "stock": true,
        "pverified": "2026-12-30"
      }
    ]
  },
  {
    "category": "faka",
    "desc": "数字商品自动发货平台，可开独立店并同步到市场、Telegram 与 Discord 销售卡密和账号。",
    "down_days": 0,
    "name": "SellPass",
    "products": [],
    "risks": [
      "运营年限与第三方口碑未核实",
      "平台卖家质量参差，买卡密需甄别具体店铺",
      "免费版按单收费，付费版才有免佣额度"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效 +10",
      "支持银行卡、PayPal 与加密货币等主流支付 +10",
      "提供在线聊天与支持工单 +10"
    ],
    "status": "ok",
    "url": "https://sellpass.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "以加密货币结算的游戏 UID 直充、PC/主机游戏密钥与礼品卡商城。",
    "down_days": 0,
    "name": "RuneTop",
    "products": [],
    "risks": [
      "仅支持加密货币付款，无银行卡或 PayPal 保障",
      "运营年限与第三方口碑未核实",
      "礼品卡和密钥有地区限制，买前须核对激活区"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效 +10",
      "支持 USDT、USDC、ETH、BNB、TRX、POL 等主流加密货币 +10",
      "提供 24/7 支持邮箱 +10",
      "数字密钥与预付卡有 7 天换货或退款保障 +10"
    ],
    "status": "ok",
    "url": "https://runetop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "面向 AI 订阅的美元预付虚拟卡，支付宝付款后卡号信息发到邮箱，可续充。",
    "down_days": 0,
    "name": "Pink Card",
    "products": [],
    "risks": [
      "开卡费、月费、单笔扣款费与续充费叠加，实际成本高于面值",
      "不能绑定 Apple ID/App Store",
      "运营年限、客服与退款政策未在已打开页面核实"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效 +10",
      "支持支付宝扫码付款 +10"
    ],
    "status": "ok",
    "url": "https://pinkcard.cc/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "覆盖 145 个国家的短信验证码接码与号码租用平台，收不到码退回余额。",
    "down_days": 0,
    "name": "SMSKiosk",
    "products": [],
    "risks": [
      "首次充值最低 20 美元且余额不能提现",
      "不支持银行卡与 PayPal，仅加密货币",
      "运营年限与第三方口碑未核实",
      "接码用于注册可能违反目标平台条款"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效 +10",
      "20 分钟内收不到短信自动退回余额 +10"
    ],
    "status": "ok",
    "url": "https://smskiosk.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "提供 145 个国家一次性虚拟号码、号码租用、短信发送与 API 的接码平台。",
    "down_days": 0,
    "name": "TODAY SMS",
    "products": [],
    "risks": [
      "充值最低 40 美元，仅加密货币",
      "账户只靠 token 登录，丢失可能无法找回余额",
      "运营年限与第三方口碑未核实",
      "接码用于注册可能违反目标平台条款"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效 +10",
      "支持 USDT、USDC、BTC、ETH 等主流加密货币 +10",
      "20 分钟内收不到短信全额退回余额 +10"
    ],
    "status": "ok",
    "url": "https://today-sms.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "2026 年新推出的数字商品店铺平台，支持密钥、账号、文件与订阅的加密货币结账自动交付。",
    "down_days": 0,
    "name": "Sellix.gg",
    "products": [],
    "risks": [
      "与已被查封的旧 Sellix.io 无关，但同名极易混淆",
      "2026 年新平台，运营时间短",
      "仅加密货币结账",
      "明确不设客服收件箱或在线客服"
    ],
    "score": 20,
    "signals": [
      "HTTPS 有效 +10",
      "支持 BTC、USDT、USDC、ETH、SOL、BNB 等主流加密货币 +10"
    ],
    "status": "ok",
    "url": "https://sellix.gg/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字商品与订阅店铺平台，支持自动交付、30 多种支付集成与分销面板。",
    "down_days": 0,
    "name": "SellAuth",
    "products": [],
    "risks": [
      "Trustpilot 评分仅 3.4/5（144 条评价）",
      "有可选自动五星评价功能，店铺评价需甄别",
      "高级功能需付费版"
    ],
    "score": 55,
    "signals": [
      "HTTPS 有效 +10",
      "自述已有数年生产店铺运营记录，运营超1年 +10",
      "支持 Stripe、PayPal 等 30 多种主流支付集成 +10",
      "有 Discord 社区与文档支持 +10",
      "Trustpilot 有 144 条第三方评价（3.4/5） +15"
    ],
    "status": "ok",
    "url": "https://sellauth.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "老牌数字商品电商平台，卖家上架商品后由平台处理支付与自动交付。",
    "down_days": 0,
    "name": "AutoBuy",
    "products": [],
    "risks": [
      "条款明确不托管资金、平台不提供退款或赔偿",
      "服务条款最后更新于 2019 年",
      "长期不活跃账户余额可能被没收",
      "有用户反馈客服响应慢"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效 +10",
      "2019 年已有服务条款、2021 年起被 SaaS 目录跟踪，运营超3年 +20",
      "支持 PayPal 与加密货币支付 +10"
    ],
    "status": "ok",
    "url": "https://autobuy.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "自建发卡小店，主营 duduplus API 额度兑换码与 $1000 额度账号，USDT-TRC20 自动发卡",
    "down_days": 0,
    "name": "duduplus 额度小店",
    "products": [
      {
        "buy_url": "https://shop.zyxzy.top/product/1",
        "currency": "CNY",
        "name": "duduplus $1000 额度账号",
        "pid": "duduplus-1000",
        "price": 299,
        "pverified": "2026-12-31",
        "spec": "邮箱+密码+API Key/24h质保",
        "stock": true
      },
      {
        "buy_url": "https://shop.zyxzy.top/product/2",
        "currency": "CNY",
        "name": "duduplus 100U 兑换码",
        "pid": "duduplus-code-100u",
        "price": 19.9,
        "pverified": "2026-12-31",
        "spec": "$100额度/自动发卡",
        "stock": true
      }
    ],
    "risks": [
      "个人卖家新店，运营时长与备案未公示，无第三方口碑",
      "仅支持 USDT-TRC20 付款，无支付宝/微信，转账金额须精确",
      "质保仅24小时，上游模型波动/限流/封号不在质保范围",
      "额度账号属第三方API额度转售，服务可用性取决于上游"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效 +10",
      "客服：客服邮箱公示、承诺24小时内回复 +10",
      "退款售后：24h质保，Key无效/余额不符免费补号或退款 +10"
    ],
    "status": "ok",
    "url": "https://shop.zyxzy.top/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "社媒账号商城，主营 X/Facebook/Instagram/Gmail/Apple ID 账号、手机卡、静态IP与接码，自动发货",
    "down_days": 0,
    "name": "社媒账号",
    "products": [
      {
        "buy_url": "https://shemeizhanghao.com/post-15839.html",
        "currency": "CNY",
        "name": "Twitter(X) 账号（已邮箱验证/含Token）",
        "pid": "x-account",
        "price": 5.94,
        "pverified": "2027-01-02",
        "spec": "含辅助邮箱/混合IP注册/自动发货",
        "stock": true
      }
    ],
    "risks": [
      "买卖社媒账号违反各平台服务条款，账号有被封禁风险",
      "新站：服务条款2026-09-27才生效，运营不足1年，无第三方口碑",
      "站方自报累计成交仅210笔、昨日成交0，多数商品销量为0，先小额试单",
      "ICP备案未公示；部分账号来源与售后范围（如扫码登录问题不在售后范围）需下单前看清"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效 +10",
      "主流支付：服务条款载明卡支付经 Waffo Pancake 处理 +10",
      "客服：客服邮箱/Telegram/微信在服务条款中公示 +10"
    ],
    "status": "ok",
    "url": "https://shemeizhanghao.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "游戏Key、礼品卡与Steam钱包登录充值商城，加密货币余额支付，固定价下单后在库中取码",
    "down_days": 0,
    "name": "GameAuction",
    "products": [
      {
        "buy_url": "https://gameauction.cc/",
        "currency": "USD",
        "name": "Steam钱包充值",
        "pid": "steam-wallet",
        "price": 12.38,
        "pverified": "2027-01-02",
        "spec": "登录充值20美元余额（限9国账号）",
        "stock": true
      }
    ],
    "risks": [
      "运营时长与第三方口碑未核实",
      "仅加密货币充值余额，充值门槛50美元起",
      "礼品卡与Key有地区限制，买错区不可用"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效 +10",
      "支持 USDT/USDC 等主流加密货币支付 +10",
      "站内帮助中心与客服入口 +10"
    ],
    "status": "ok",
    "url": "https://gameauction.cc/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "约旦数字游戏卡商城，售PSN/Steam/Xbox/iTunes等礼品卡与游戏充值，USDT可付，邮件发码",
    "down_days": 0,
    "name": "Jordan Digital Gaming Cards (JDGC)",
    "products": [
      {
        "buy_url": "https://jordandigitalgamingcards.com/",
        "currency": "JOD",
        "name": "PlayStation礼品卡",
        "pid": "psn-card",
        "price": 6.99,
        "pverified": "2027-01-02",
        "spec": "美国区10美元",
        "stock": true
      }
    ],
    "risks": [
      "约旦本地商城，中文客服与售后未知",
      "礼品卡严格锁区，账号区服须与卡一致",
      "价格以约旦第纳尔计价，汇率需自行换算"
    ],
    "score": 65,
    "signals": [
      "HTTPS 有效 +10",
      "自2020年运营超3年 +20",
      "支持 USDT/Binance Pay 等主流支付 +10",
      "24/7 WhatsApp客服 +10",
      "Google评价5.0分（242条）第三方口碑 +15"
    ],
    "status": "ok",
    "url": "https://jordandigitalgamingcards.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "海外实卡Non-VoIP接码平台，一次性号与长期租号，按收到短信计费，支持支付宝与加密货币",
    "down_days": 0,
    "name": "MobileSMS.io",
    "products": [
      {
        "buy_url": "https://mobilesms.io/",
        "currency": "USD",
        "name": "接码余额充值",
        "pid": "sms-number",
        "price": 10,
        "pverified": "2027-01-02",
        "spec": "Basic档一次性充值",
        "stock": true
      }
    ],
    "risks": [
      "单次接码价偏高（约3.5美元起）",
      "接码注册违反多数平台条款，账号可能被封",
      "一次性号码会被回收复用，勿绑重要账号"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效 +10",
      "支持加密货币等主流支付 +10",
      "帮助中心与工单客服 +10",
      "7天100%退款保证、未收到短信不收费 +10"
    ],
    "status": "ok",
    "url": "https://mobilesms.io/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "数字订阅商城，售Netflix/Spotify/Crunchyroll/ChatGPT等会员，即时交付或新号代开，Stripe/PayPal/加密货币支付",
    "down_days": 0,
    "name": "Wicked",
    "products": [],
    "risks": [
      "2026年新站，站内自报仅5单、2名客户，口碑极薄",
      "Self-Sub需提交新账号邮箱密码，勿用主账号",
      "共享/代开订阅违反平台条款，可能掉会员"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效 +10",
      "Stripe/PayPal/加密货币主流支付 +10",
      "Discord工单客服与人工售后 +10"
    ],
    "status": "ok",
    "url": "https://wickedsup.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "融达虚拟信用卡平台，Visa/Mastercard多BIN开卡，面向ChatGPT/Claude订阅与广告投放，USDT充值",
    "down_days": 0,
    "name": "RDVCC 融达虚拟卡",
    "products": [
      {
        "buy_url": "https://rdvcc.com/",
        "currency": "USD",
        "name": "虚拟信用卡开卡",
        "pid": "virtual-card",
        "price": 1,
        "pverified": "2027-01-02",
        "spec": "Visa/Mastercard开卡费起价",
        "stock": true
      }
    ],
    "risks": [
      "新平台，V2EX自荐帖为主要曝光，长期稳定性未验证",
      "预付虚拟卡有通道停服与余额风险，勿存大额",
      "需身份认证，卡段可用性随商户风控变化"
    ],
    "score": 40,
    "signals": [
      "HTTPS 有效 +10",
      "USDT充值等主流支付 +10",
      "7×24客服与工单体系 +10",
      "余额可提现/注销清退退款政策明示 +10"
    ],
    "status": "ok",
    "url": "https://rdvcc.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "批量PVA账号商城，售Gmail/X/Instagram等手机验证账号，Telegram下单，7天换号保障",
    "down_days": 0,
    "name": "Accobit",
    "products": [
      {
        "buy_url": "https://www.accobit.com/",
        "currency": "USD",
        "name": "Gmail账号",
        "pid": "gmail",
        "price": 1.0,
        "pverified": "2027-01-02",
        "spec": "PVA单个（5个起订）",
        "stock": true
      },
      {
        "buy_url": "https://www.accobit.com/",
        "currency": "USD",
        "name": "Twitter/X账号",
        "pid": "x-account",
        "price": 3.5,
        "pverified": "2027-01-02",
        "spec": "邮箱+手机验证单个（5个起订）",
        "stock": true
      }
    ],
    "risks": [
      "买卖账号违反各平台条款，账号随时可能被封",
      "Telegram私下交易，无平台担保",
      "自称2018年起运营未经独立核实"
    ],
    "score": 60,
    "signals": [
      "HTTPS 有效 +10",
      "自称2018年起运营超3年 +20",
      "USDT/银行卡等主流支付 +10",
      "24/7 Telegram客服 +10",
      "7天换号售后保障 +10"
    ],
    "status": "ok",
    "url": "https://www.accobit.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "加密货币买礼品卡平台，售Amazon/Apple/Google Play/Steam四品牌多国卡，面额加1.5%费，邮件发码",
    "down_days": 0,
    "name": "Zilligo",
    "products": [],
    "risks": [
      "运营时长与第三方口碑未核实",
      "礼品卡50美元起购，门槛较高",
      "礼品卡锁国家/区服，买错不可退"
    ],
    "score": 30,
    "signals": [
      "HTTPS 有效 +10",
      "USDT/BTC等主流加密货币支付 +10",
      "站内联系客服入口 +10"
    ],
    "status": "ok",
    "url": "https://zilligo.com/gift-cards/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "Coinepay虚拟卡平台，Visa/Mastercard虚拟卡用于AI订阅与海外支付，加拿大FINTRAC注册MSB运营",
    "down_days": 0,
    "name": "Coinepay",
    "products": [],
    "risks": [
      "2025年成立较新，2026年曾迁移域名，认准coinepay.global防钓鱼",
      "需KYC身份认证",
      "预付虚拟卡有通道调整风险，勿存大额闲置资金"
    ],
    "score": 45,
    "signals": [
      "HTTPS 有效 +10",
      "2025年成立运营超1年 +10",
      "在线客服与帮助中心 +10",
      "多家虚拟卡评测站收录第三方口碑 +15"
    ],
    "status": "ok",
    "url": "https://www.coinepay.global/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "老牌 Merchant of Record 数字商品销售平台，代收全球付款、处理销售税/VAT 与退款纠纷，软件与数字产品自动交付结算。",
    "down_days": 0,
    "name": "Paddle",
    "products": [],
    "risks": [
      "仅限数字产品且入驻需审核",
      "提现按月结算",
      "费率5%+$0.50/笔偏高"
    ],
    "score": 75,
    "signals": [
      "HTTPS",
      "2012年成立运营超3年",
      "主流卡支付",
      "买家付款支持",
      "第三方口碑与规模（1万+客户）",
      "退款/拒付由平台承担处理"
    ],
    "status": "ok",
    "url": "https://www.paddle.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "数字产品与会员销售平台，可售课程、付费社群、软件授权码与下载文件，自带结账、市场流量与提现。",
    "down_days": 0,
    "name": "Whop",
    "products": [],
    "risks": [
      "平台卖家质量参差，需甄别具体店铺",
      "提现需KYC审核"
    ],
    "score": 65,
    "signals": [
      "HTTPS",
      "运营超1年",
      "100+主流支付方式",
      "24/7客服",
      "第三方口碑",
      "退款处理"
    ],
    "status": "ok",
    "url": "https://whop.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "faka",
    "desc": "面向开发者的 Merchant of Record 计费平台，售卖软件/数字产品并自动发放授权码、文件与GitHub/Discord权限。",
    "down_days": 0,
    "name": "Polar",
    "products": [],
    "risks": [
      "Trustpilot评分偏低，有AI产品被下架冻结余额的投诉",
      "不支持PayPal",
      "新销售有7天冻结期"
    ],
    "score": 50,
    "signals": [
      "HTTPS",
      "运营超1年",
      "主流卡支付",
      "标准/优先支持",
      "退款与拒付由平台处理"
    ],
    "status": "ok",
    "url": "https://polar.sh/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "德国数字礼品卡商城，自称认证经销商，售Steam等充值码，付款后即时发码到邮箱。",
    "down_days": 0,
    "name": "Guthaben.de",
    "products": [
      {
        "buy_url": "https://www.guthaben.de/steam/infos/applepay",
        "currency": "EUR",
        "name": "Steam 充值卡",
        "pid": "steam-wallet",
        "price": 5,
        "pverified": "2027-01-02",
        "spec": "€5 面额（另有€10/€20/€25/€35）",
        "stock": true
      }
    ],
    "risks": [
      "主要面向德国/欧元区，卡有地区限制",
      "结账可能另收服务费"
    ],
    "score": 45,
    "signals": [
      "HTTPS",
      "主流支付（卡/Apple Pay/Klarna）",
      "认证经销商自述",
      "即时发码"
    ],
    "status": "ok",
    "url": "https://www.guthaben.de/",
    "verified": "2027-01-02"
  },
  {
    "category": "kami",
    "desc": "礼品卡商城，主售Steam与美区Apple/iTunes礼品卡，付款后自动发码到邮箱，支持卡、Apple/Google Pay与加密货币。",
    "down_days": 0,
    "name": "GNY Orders",
    "products": [
      {
        "buy_url": "https://gnyorders.com/",
        "currency": "USD",
        "name": "Steam Gift Card",
        "pid": "steam-wallet",
        "price": 5,
        "pverified": "2027-01-02",
        "spec": "$5 起（$5–$1000可选面额）",
        "stock": true
      },
      {
        "buy_url": "https://gnyorders.com/",
        "currency": "USD",
        "name": "iTunes / Apple Gift Card（美区）",
        "pid": "apple-gift",
        "price": 5,
        "pverified": "2027-01-02",
        "spec": "$5 起（$5–$1000可选面额）",
        "stock": true
      }
    ],
    "risks": [
      "站点较新、第三方口碑少",
      "Apple卡仅限美区账号",
      "已交付的码不支持退款"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "主流支付",
      "24/7客服邮箱",
      "码无效可修复或退款"
    ],
    "status": "ok",
    "url": "https://gnyorders.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "game-topup",
    "desc": "USDT结算的游戏UID直充与礼品卡站，覆盖原神、崩铁、PUBG、Valorant、Steam等，免密码按UID到账。",
    "down_days": 0,
    "name": "Magandy",
    "products": [],
    "risks": [
      "仅支持加密货币（BEP20 USDT）付款",
      "第三方口碑少，官网电话为555示例号段",
      "首页未见具体商品价"
    ],
    "score": 35,
    "signals": [
      "HTTPS",
      "24/7客服",
      "100%换货保障自述",
      "UID直充免交密码"
    ],
    "status": "ok",
    "url": "https://magandy.net/",
    "verified": "2027-01-02"
  },
  {
    "category": "ai-account",
    "desc": "ChatGPT Plus/Pro原账号直充站，微信支付宝付款、客服核对后开通，不用换海外Apple ID、不交密码。",
    "down_days": 0,
    "name": "AI速吧",
    "products": [
      {
        "buy_url": "https://aisuba.com/",
        "currency": "CNY",
        "name": "ChatGPT Plus 直充",
        "pid": "gpt-plus",
        "price": 129,
        "pverified": "2027-01-02",
        "spec": "30天，原账号开通",
        "stock": true
      },
      {
        "buy_url": "https://aisuba.com/",
        "currency": "CNY",
        "name": "ChatGPT Pro 5x 直充",
        "pid": "gpt-pro",
        "price": 679,
        "pverified": "2027-01-02",
        "spec": "1个月，Pro 5x档",
        "stock": true
      }
    ],
    "risks": [
      "靠客服人工开通，无自动发卡",
      "运营时长与第三方口碑未核实",
      "代充违反OpenAI条款有封号风险"
    ],
    "score": 40,
    "signals": [
      "HTTPS",
      "微信/支付宝支付",
      "客服在线07:00–03:00",
      "充值失败全额退款"
    ],
    "status": "ok",
    "url": "https://aisuba.com/",
    "verified": "2027-01-02"
  },
  {
    "category": "jiemao",
    "desc": "免费公开接码站，美加等国临时号码免注册收短信验证码，官网称2017年起运营。",
    "down_days": 0,
    "name": "FreePhoneNum",
    "products": [],
    "risks": [
      "公开号码短信任何人可见，勿用于银行/密码找回",
      "VoIP号可能被WhatsApp等平台拒绝",
      "无付费客服与售后"
    ],
    "score": 45,
    "signals": [
      "HTTPS",
      "2017年起运营超3年",
      "第三方收录口碑",
      "免费免注册"
    ],
    "status": "ok",
    "url": "https://freephonenum.com/",
    "verified": "2027-01-02"
  }
];
