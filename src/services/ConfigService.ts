import * as vscode from 'vscode';
import { ExtensionConfig } from '../types';

/**
 * 配置服务类，用于读取和监听VSCode配置变化
 */
export class ConfigService {
  /** 当前配置 */
  private config: ExtensionConfig;
  /** 配置变化回调函数 */
  private onConfigChange: (config: ExtensionConfig) => void;

  /**
   * 构造函数
   * @param onConfigChange 配置变化回调函数
   */
  constructor(onConfigChange: (config: ExtensionConfig) => void) {
    this.onConfigChange = onConfigChange;
    this.config = this.loadConfig();
    
    // 监听配置变化
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration('coin-box')) {
        this.config = this.loadConfig();
        this.onConfigChange(this.config);
      }
    });
  }

  /**
   * 从VSCode读取配置
   * @returns 插件配置
   */
  private loadConfig(): ExtensionConfig {
    const vscodeConfig = vscode.workspace.getConfiguration('coin-box');
    
    return {
      enabled: vscodeConfig.get<boolean>('enabled', true),
      interval: vscodeConfig.get<number>('interval', 5000),
      exchange: vscodeConfig.get<string>('exchange', 'binance'),
      symbols: vscodeConfig.get<string[]>('symbols', ['BTCUSDT', 'ETHUSDT']),
      windowSize: vscodeConfig.get<string>('windowSize', '1d'),
      showChangePercent: vscodeConfig.get<boolean>('showChangePercent', true),
      changePercentBase: vscodeConfig.get<string>('changePercentBase', '24h') as any,
      showChangeColor: vscodeConfig.get<boolean>('showChangeColor', true),
      positiveChangeColor: vscodeConfig.get<string>('positiveChangeColor', '#ff0000'),
      negativeChangeColor: vscodeConfig.get<string>('negativeChangeColor', '#00ff00'),
      ...vscodeConfig
    };
  }

  /**
   * 获取当前配置
   * @returns 当前配置
   */
  public getConfig(): ExtensionConfig {
    return this.config;
  }

  /**
   * 更新交易所配置
   * @param exchange 交易所名称
   */
  public updateExchange(exchange: string): void {
    vscode.workspace.getConfiguration('coin-box').update('exchange', exchange, vscode.ConfigurationTarget.Global);
  }

  /**
   * 更新监控的交易对列表
   * @param symbols 交易对列表
   */
  public updateSymbols(symbols: string[]): void {
    vscode.workspace.getConfiguration('coin-box').update('symbols', symbols, vscode.ConfigurationTarget.Global);
  }

  /**
   * 更新数据刷新间隔
   * @param interval 刷新间隔（毫秒）
   */
  public updateInterval(interval: number): void {
    vscode.workspace.getConfiguration('coin-box').update('interval', interval, vscode.ConfigurationTarget.Global);
  }

  /**
   * 更新价格变化计算的时间窗口
   * @param windowSize 时间窗口
   */
  public updateWindowSize(windowSize: string): void {
    vscode.workspace.getConfiguration('coin-box').update('windowSize', windowSize, vscode.ConfigurationTarget.Global);
  }
}
