# Coin Box 扩展

Coin Box 是一个 VS Code 扩展，用于实时显示加密货币的行情数据，支持多个交易所和自定义配置。

## 功能特性

- 📊 **实时行情**：实时显示加密货币的当前价格、涨跌情况和百分比
- 🔄 **多交易所支持**：支持 Binance、OKX 等主流交易所
- 🎨 **自定义颜色**：可自定义涨跌颜色，支持 CSS 颜色格式
- ⚙️ **灵活配置**：支持配置监控的交易对、刷新间隔、涨跌基准等
- 📈 **多种涨跌基准**：支持 24 小时制、0 点制、8 点制三种涨跌百分比基准
- 💡 **简洁界面**：状态栏显示关键信息，详细信息悬停查看
- 🔧 **命令支持**：支持切换交易所、显示/隐藏状态栏等命令

## 配置选项

在 VS Code 设置中搜索 "Coin Box" 可以找到以下配置选项：

| 配置项 | 类型 | 默认值 | 描述 |
|--------|------|--------|------|
| `coin-box.enabled` | 布尔值 | `true` | 启用/禁用此扩展 |
| `coin-box.interval` | 数字 | `5000` | 数据刷新间隔（毫秒） |
| `coin-box.exchange` | 字符串 | `binance` | 默认交易所（支持 binance、okx、huobi） |
| `coin-box.symbols` | 数组 | `["BTCUSDT", "ETHUSDT"]` | 监控的交易对列表 |
| `coin-box.windowSize` | 字符串 | `1d` | 价格变化计算的时间窗口（1m、15m、30m、1h、4h、6h、12h、1d） |
| `coin-box.showChangePercent` | 布尔值 | `true` | 是否显示涨跌百分比 |
| `coin-box.changePercentBase` | 字符串 | `24h` | 涨跌百分比基准（24h、0h、8h） |
| `coin-box.showChangeColor` | 布尔值 | `true` | 是否显示涨跌颜色 |
| `coin-box.positiveChangeColor` | 字符串 | `#ff0000` | 上涨颜色 |
| `coin-box.negativeChangeColor` | 字符串 | `#00ff00` | 下跌颜色 |
| `coin-box.binance.apiUrl` | 字符串 | `https://data-api.binance.vision` | Binance API URL |
| `coin-box.okx.apiUrl` | 字符串 | `https://www.okx.com` | OKX API URL |

## 使用方法

1. **安装扩展**：在 VS Code 扩展商店搜索 "Coin Box" 并安装
2. **启用扩展**：扩展会自动启用，状态栏会显示加密货币行情
3. **配置扩展**：在设置中调整配置选项，如监控的交易对、刷新间隔等
4. **使用命令**：
   - `Toggle Coin Box Status Bar`：切换状态栏显示
   - `Switch Exchange`：切换交易所
5. **查看详情**：鼠标悬停在状态栏项上，可以查看详细的行情信息

## 命令

- `Coin Box: Toggle Status Bar`：切换状态栏的显示/隐藏
- `Coin Box: Switch Exchange`：在多个交易所之间切换

## 已知问题

- 某些交易所的 API 可能会有访问限制
- 网络不稳定时可能会出现数据获取失败
- 部分交易对可能不支持所有交易所

## 更新日志

### [0.0.1] - 2025-12-02

- 初始发布
- 支持 Binance 和 OKX 交易所
- 实现实时行情显示
- 支持自定义颜色和涨跌基准
- 提供灵活的配置选项

## 扩展开发

如果您想参与扩展开发，可以：

1. 克隆仓库：`git clone https://github.com/h5-coder/coin-box`
2. 安装依赖：`pnpm install`
3. 编译代码：`pnpm run compile`
4. 运行测试：`pnpm run test`
5. 调试扩展：按 F5 启动调试

## 技术栈

- TypeScript
- VS Code Extension API
- Node.js
- esbuild

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT

**享受使用 Coin Box 扩展！**