/* 工具注册表：首页卡片与分类由本文件生成，新增工具在此登记即可 */

export const TOOLS = [
  // 文本处理
  { category: "文本处理", group: "写作与转换", name: "Markdown 预览", url: "examples/markdown/", icon: "📝", desc: "实时预览 Markdown 排版效果" },
  { category: "文本处理", group: "写作与转换", name: "HTML 转 Markdown", url: "examples/html/", icon: "🔄", desc: "将 HTML 代码转换为 Markdown 文本" },
  { category: "文本处理", group: "写作与转换", name: "简繁转换", url: "examples/simple_trandition/", icon: "🈶", desc: "简体、繁体与个性繁体相互转换" },
  { category: "文本处理", group: "文本统计", name: "字数统计", url: "examples/text-count/", icon: "🔢", desc: "字符数、词数、行数与阅读时长统计" },
  { category: "文本处理", group: "文本统计", name: "命名风格互转", url: "examples/naming-case/", icon: "🔠", desc: "驼峰、下划线、短横线、PascalCase 互转" },
  { category: "文本处理", group: "文本整理", name: "文本去重排序", url: "examples/dedup-sort/", icon: "🧹", desc: "按行去重、排序，清理空行与多余空格" },

  // 编码转换
  { category: "编码转换", group: "编解码", name: "URL 编解码", url: "examples/url-code/", icon: "🔗", desc: "URL 参数编码与解码互转" },
  { category: "编码转换", group: "编解码", name: "Unicode/HTML 实体", url: "examples/escape-entity/", icon: "🏷️", desc: "Unicode 转义与 HTML 实体互转" },
  { category: "编码转换", group: "编解码", name: "哈希生成", url: "examples/hash/", icon: "#️⃣", desc: "SHA-1 / SHA-256 / SHA-512 哈希计算" },
  { category: "编码转换", group: "编解码", name: "Base64 工具", url: "examples/base64.html", icon: "🧬", desc: "图片转 Base64，文本 Base64 互转" },
  { category: "编码转换", group: "进制与格式", name: "进制转换", url: "examples/number-base/", icon: "🔢", desc: "二 / 八 / 十 / 十六进制互转" },
  { category: "编码转换", group: "进制与格式", name: "时间戳互转", url: "examples/timestamp/", icon: "⏰", desc: "时间戳与日期时间互转" },
  { category: "编码转换", group: "进制与格式", name: "颜色转换", url: "examples/color/", icon: "🎨", desc: "HEX / RGB / HSL 颜色互转" },

  // 生成器
  { category: "生成器", group: "码与随机值", name: "二维码生成", url: "examples/qrcode.html", icon: "QR", desc: "输入内容生成二维码，可下载" },
  { category: "生成器", group: "码与随机值", name: "UUID 生成", url: "examples/uuid/", icon: "🆔", desc: "批量生成 v4 UUID" },
  { category: "生成器", group: "码与随机值", name: "密码生成器", url: "examples/password/", icon: "🔑", desc: "按规则批量生成随机密码" },

  // 实用计算
  { category: "实用计算", group: "贷款", name: "贷款计算", url: "examples/loan.html", icon: "🏦", desc: "等额本息 / 等额本金月供与利息计算" },
  { category: "实用计算", group: "单位换算", name: "单位换算", url: "examples/unit-convert/", icon: "📏", desc: "长度、重量、面积、温度、体积换算" },
  { category: "实用计算", group: "金额", name: "金额格式化", url: "examples/money-format/", icon: "💰", desc: "千分位、小数位与人民币大写" },

  // 开发辅助
  { category: "开发辅助", group: "格式化", name: "JSON 格式化", url: "examples/json-format/", icon: "🧱", desc: "JSON 格式化、压缩与校验" },
  { category: "开发辅助", group: "正则与调试", name: "正则测试器", url: "examples/regex-tester/", icon: "🧪", desc: "实时匹配高亮、分组捕获与替换预览" },
  { category: "开发辅助", group: "CSS 视觉", name: "CSS 阴影/渐变", url: "examples/css-shadow/", icon: "🎭", desc: "实时预览阴影与渐变并复制 CSS" },
  { category: "开发辅助", group: "CSS 视觉", name: "取色器", url: "examples/color-picker/", icon: "🎨", desc: "调色板取色，HEX/RGB/HSL 一键复制" },

  // 查询参考
  { category: "查询参考", group: "对照表", name: "HTTP 状态码", url: "examples/http_code.html", icon: "📡", desc: "常见 HTTP 状态码含义查询" },
  { category: "查询参考", group: "对照表", name: "ASCII 码", url: "examples/ascii_code.html", icon: "🔣", desc: "字符与 ASCII 码双向互查" },
];

export const CATEGORY_ORDER = [
  "文本处理", "编码转换", "生成器", "实用计算", "开发辅助", "查询参考",
];
