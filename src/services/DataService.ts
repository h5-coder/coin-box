import { Exchange } from '../types';
import { ExchangeFactory } from '../exchanges/ExchangeFactory';
import { StatusBarService } from './StatusBarService';
import { ExtensionConfig } from '../types';

/**
 * 数据服务类，定期从交易所获取数据并更新状态栏
 */
export class DataService {
  /** 当前使用的交易所实例 */
  private exchange: Exchange | null = null;
  /** 状态栏服务实例 */
  private statusBarService: StatusBarService;
  /** 插件配置 */
  private config: ExtensionConfig;
  /** 定时器ID */
  private intervalId: NodeJS.Timeout | null = null;

  /**
   * 构造函数
   * @param statusBarService 状态栏服务实例
   * @param config 插件配置
   */
  constructor(statusBarService: StatusBarService, config: ExtensionConfig) {
    this.statusBarService = statusBarService;
    this.config = config;
    this.statusBarService.updateConfig(config);
    this.initializeExchange();
  }

  /**
   * 初始化交易所实例
   */
  private initializeExchange(): void {
    this.exchange = ExchangeFactory.createExchange(this.config.exchange, this.config);
  }

  /**
   * 启动数据服务
   */
  public start(): void {
    if (this.intervalId) {
      this.stop();
    }

    // 立即获取一次数据
    this.fetchData();
    // 设置定时器，定期获取数据
    this.intervalId = setInterval(() => {
      this.fetchData();
    }, this.config.interval);
  }

  /**
   * 停止数据服务
   */
  public stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * 更新配置
   * @param config 新的配置
   */
  public updateConfig(config: ExtensionConfig): void {
    const exchangeChanged = this.config.exchange !== config.exchange;
    this.config = config;
    
    // 更新状态栏服务的配置
    this.statusBarService.updateConfig(config);

    // 如果交易所变化，重新初始化交易所实例
    if (exchangeChanged) {
      ExchangeFactory.clearInstances();
      this.initializeExchange();
    }

    // 如果定时器已启动，重新启动以应用新的间隔
    if (this.intervalId) {
      this.start();
    }
  }

  /**
   * 从交易所获取数据并更新状态栏
   */
  private async fetchData(): Promise<void> {
    if (!this.exchange || !this.config.enabled) {
      return;
    }

    try {
      const data = await this.exchange.fetchData(this.config.symbols, this.config.windowSize, this.config.changePercentBase);
      this.statusBarService.updateStatusBars(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
}
