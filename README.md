# small-tools

一组纯前端小工具集合，无框架、无构建步骤、数据不出浏览器。根目录 `index.html` 为工具聚合首页，按「大类 → 小类」分组渲染；工具清单集中登记在 `assets/tools.js`，新增工具只需登记配置 + 增加页面。

## 预览

<https://listen80.github.io/small-tools/>

## 技术约定

- 原生 DOM + ES Module，不引入前端框架
- 共享样式 `assets/common.css`、共享脚本 `assets/common.js`（主题、复制、Toast、防抖等）
- 明暗双主题，偏好写入 `localStorage`
- 首页卡片由注册表 `assets/tools.js` 生成

## 工具列表

### 文本处理

| 工具 | 入口 | 说明 |
| --- | --- | --- |
| Markdown 预览 | `examples/markdown/` | 左侧编辑，右侧实时预览 |
| HTML 转 Markdown | `examples/html/` | HTML 代码转换为 Markdown |
| 简繁转换 | `examples/simple_trandition/` | 简体 / 繁体 / 个性繁体互转 |
| 字数统计 | `examples/text-count/` | 字符、词数、行数、字节与阅读时长 |
| 命名风格互转 | `examples/naming-case/` | 驼峰、Pascal、下划线、短横线、常量互转 |
| 文本去重排序 | `examples/dedup-sort/` | 按行去重、排序，清理空行与多余空格 |

### 编码转换

| 工具 | 入口 | 说明 |
| --- | --- | --- |
| URL 编解码 | `examples/url-code/` | URL 参数编码与解码互转 |
| Unicode/HTML 实体 | `examples/escape-entity/` | Unicode 转义与 HTML 实体互转 |
| 哈希生成 | `examples/hash/` | SHA-1 / SHA-256 / SHA-512 哈希计算 |
| Base64 工具 | `examples/base64.html` | 图片转 Base64，文本 Base64 互转 |
| 进制转换 | `examples/number-base/` | 二 / 八 / 十 / 十六进制互转 |
| 时间戳互转 | `examples/timestamp/` | 时间戳与日期时间互转 |
| 颜色转换 | `examples/color/` | HEX / RGB / HSL 颜色互转 |

### 生成器

| 工具 | 入口 | 说明 |
| --- | --- | --- |
| 二维码生成 | `examples/qrcode.html` | 输入内容实时生成，可下载 PNG |
| UUID 生成 | `examples/uuid/` | 批量生成 RFC 4122 v4 UUID |
| 密码生成器 | `examples/password/` | 按字符规则批量生成随机密码 |

### 实用计算

| 工具 | 入口 | 说明 |
| --- | --- | --- |
| 贷款计算 | `examples/loan.html` | 等额本息 / 等额本金月供与利息 |
| 单位换算 | `examples/unit-convert/` | 长度、重量、面积、温度、体积换算 |
| 金额格式化 | `examples/money-format/` | 千分位、小数位与人民币大写 |

### 开发辅助

| 工具 | 入口 | 说明 |
| --- | --- | --- |
| JSON 格式化 | `examples/json-format/` | 格式化、压缩与校验 |
| 正则测试器 | `examples/regex-tester/` | 实时匹配高亮、分组捕获与替换预览 |
| CSS 阴影/渐变 | `examples/css-shadow/` | 实时预览阴影与渐变并复制 CSS |
| 取色器 | `examples/color-picker/` | 调色板取色，HEX/RGB/HSL 一键复制 |

### 查询参考

| 工具 | 入口 | 说明 |
| --- | --- | --- |
| HTTP 状态码 | `examples/http_code.html` | 常见状态码含义搜索查询 |
| ASCII 码 | `examples/ascii_code.html` | 字符与码值双向互查 |

## 运行

纯静态页面，用任意静态服务打开仓库根目录即可；GitHub Pages 下访问 `/small-tools/`。

升级规划见 [PLAN.md](PLAN.md)。
