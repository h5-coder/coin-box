/**
 * 数字货币行情数据接口
 */
export interface CoinData {
  /** 交易对符号，如 BTCUSDT */
  symbol: string;
  /** 当前价格 */
  price: number;
  /** 价格变化额 */
  change: number;
  /** 价格变化百分比 */
  changePercent: number;
  /** 24小时最高价 */
  high: number;
  /** 24小时最低价 */
  low: number;
  /** 24小时成交量 */
  volume: number;
}

/**
 * 交易所配置接口
 */
export interface ExchangeConfig {
  /** 交易所API地址 */
  apiUrl: string;
  /** 监控的交易对列表 */
  symbols: string[];
  /** 价格变化计算的时间窗口 */
  windowSize: string;
}

/**
 * 涨跌百分比基准类型
 */
export type ChangePercentBase = '24h' | '0h' | '8h';

/**
 * 插件配置接口
 */
export interface ExtensionConfig {
  /** 是否启用插件 */
  enabled: boolean;
  /** 数据刷新间隔（毫秒） */
  interval: number;
  /** 默认交易所 */
  exchange: string;
  /** 监控的交易对列表 */
  symbols: string[];
  /** 价格变化计算的时间窗口 */
  windowSize: string;
  /** 是否显示涨跌百分比 */
  showChangePercent: boolean;
  /** 涨跌百分比基准 */
  changePercentBase: ChangePercentBase;
  /** 是否显示涨跌颜色 */
  showChangeColor: boolean;
  /** 上涨颜色 */
  positiveChangeColor: string;
  /** 下跌颜色 */
  negativeChangeColor: string;
  /** 其他配置项 */
  [key: string]: any;
}

/**
 * 交易所接口，定义了交易所必须实现的方法
 */
export interface Exchange {
  /**
   * 获取交易所名称
   * @returns 交易所名称
   */
  getName(): string;
  
  /**
   * 获取指定交易对的行情数据
   * @param symbols 交易对列表
   * @param windowSize 时间窗口
   * @param changePercentBase 涨跌百分比基准
   * @returns 行情数据列表
   */
  fetchData(symbols: string[], windowSize: string, changePercentBase: string): Promise<CoinData[]>;
}
