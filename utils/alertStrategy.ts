import { ProductoResponseDto } from '../types';

export type StockStatus = 'critical' | 'stable' | 'out_of_stock';

export interface AlertStrategy {
  evaluate(stock: number, maxStock?: number): StockStatus;
}

export class UnitAlertStrategy implements AlertStrategy {
  evaluate(stock: number): StockStatus {
    if (stock <= 0) {
      return 'out_of_stock';
    }
    if (stock < 6) {
      return 'critical';
    }
    return 'stable';
  }
}

export class WeightAlertStrategy implements AlertStrategy {
  evaluate(stock: number, maxStock?: number): StockStatus {
    if (stock <= 0) {
      return 'out_of_stock';
    }
    const max = maxStock && maxStock > 0 ? maxStock : 100;
    const ratio = stock / max;
    if (ratio < 0.15) {
      return 'critical';
    }
    return 'stable';
  }
}

export class StockAlertEvaluator {
  private unitStrategy: AlertStrategy;
  private weightStrategy: AlertStrategy;

  constructor() {
    this.unitStrategy = new UnitAlertStrategy();
    this.weightStrategy = new WeightAlertStrategy();
  }

  evaluate(product: ProductoResponseDto): {
    status: StockStatus;
    badgeText: string;
    label: string;
    badgeStyle: string;
  } {
    let status: StockStatus;

    if (product.unidadMedida === 'ud' || product.unidadMedida === 'Unidad') {
      status = this.unitStrategy.evaluate(product.stockActual, product.stockMaximo);
    } else {
      status = this.weightStrategy.evaluate(product.stockActual, product.stockMaximo);
    }

    switch (status) {
      case 'out_of_stock':
        return {
          status,
          badgeText: 'Agotado',
          label: 'Agotado - Sin Stock',
          badgeStyle: 'bg-red-100 text-[#D92626] border border-red-200'
        };
      case 'critical':
        return {
          status,
          badgeText: 'STOCK CRÍTICO',
          label: 'STOCK CRÍTICO - Requiere Abastecimiento',
          badgeStyle: 'bg-amber-100 text-amber-800 border border-amber-200 animate-pulse'
        };
      case 'stable':
      default:
        return {
          status,
          badgeText: 'Estable',
          label: 'Stock Estable',
          badgeStyle: 'bg-emerald-100 text-[#16A34A] border border-emerald-200'
        };
    }
  }
}

export const stockEvaluator = new StockAlertEvaluator();
