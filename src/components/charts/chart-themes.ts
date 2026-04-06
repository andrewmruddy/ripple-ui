import { resolveDemoTheme } from '../../demo-theme';
export type ChartTheme = 'default' | 'neobrutalist';

export interface ChartThemeDefinition {
  background: string;
  config: {
    view: {
      stroke: string | null;
    };
    axis: {
      domainColor: string;
      tickColor: string;
      gridColor: string;
      labelColor: string;
      titleColor: string;
      labelFont: string;
      titleFont: string;
      labelFontSize: number;
      titleFontSize: number;
      titleFontWeight: number | string;
      gridOpacity: number;
    };
    axisX: {
      domainColor: string;
      tickColor: string;
      grid: boolean;
      labelColor: string;
      titleColor: string;
    };
    axisY: {
      domainColor: string;
      tickColor: string;
      gridColor: string;
      labelColor: string;
      titleColor: string;
    };
    legend: {
      labelColor: string;
      titleColor: string;
      labelFont: string;
      titleFont: string;
      labelFontSize: number;
      titleFontSize: number;
      titleFontWeight: number | string;
      symbolType: string;
    };
    title: {
      color: string;
      font: string;
      fontSize: number;
      fontWeight: number | string;
      anchor: 'start' | 'middle' | 'end';
    };
    header: {
      labelColor: string;
      titleColor: string;
      labelFont: string;
      titleFont: string;
    };
    mark: {
      tooltip: boolean;
      color?: string;
      stroke?: string;
    };
    bar: {
      cornerRadiusTopLeft?: number;
      cornerRadiusTopRight?: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
    };
    line: {
      strokeWidth: number;
      color?: string;
    };
    point: {
      filled: boolean;
      size: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
    };
    area: {
      opacity: number;
      color?: string;
    };
    trail: {
      color?: string;
      stroke?: string;
    };
    rect: {
      stroke?: string;
      strokeWidth?: number;
    };
    rule: {
      color?: string;
      strokeWidth?: number;
    };
    text: {
      color: string;
      font: string;
      fontSize: number;
    };
  };
  palette: {
    categorical: string[];
    sequentialStart: string;
    sequentialEnd: string;
    positive: string;
    negative: string;
    neutral: string;
    accent: string;
  };
}

export const chartThemes: Record<ChartTheme, ChartThemeDefinition> = {
  default: {
    background: '#ffffff',
    config: {
      view: {
        stroke: null,
      },
      axis: {
        domainColor: '#d4d4d8',
        tickColor: '#d4d4d8',
        gridColor: '#e4e4e7',
        labelColor: '#52525b',
        titleColor: '#18181b',
        labelFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
        titleFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
        labelFontSize: 12,
        titleFontSize: 13,
        titleFontWeight: 600,
        gridOpacity: 1,
      },
      axisX: {
        domainColor: '#d4d4d8',
        tickColor: '#d4d4d8',
        grid: false,
        labelColor: '#52525b',
        titleColor: '#18181b',
      },
      axisY: {
        domainColor: '#d4d4d8',
        tickColor: '#d4d4d8',
        gridColor: '#e4e4e7',
        labelColor: '#52525b',
        titleColor: '#18181b',
      },
      legend: {
        labelColor: '#3f3f46',
        titleColor: '#18181b',
        labelFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
        titleFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
        labelFontSize: 12,
        titleFontSize: 13,
        titleFontWeight: 600,
        symbolType: 'circle',
      },
      title: {
        color: '#18181b',
        font: 'Inter, ui-sans-serif, system-ui, sans-serif',
        fontSize: 18,
        fontWeight: 600,
        anchor: 'start',
      },
      header: {
        labelColor: '#3f3f46',
        titleColor: '#18181b',
        labelFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
        titleFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
      },
      mark: {
        tooltip: true,
      },
      bar: {
        cornerRadiusTopLeft: 4,
        cornerRadiusTopRight: 4,
        fill: '#2563eb',
      },
      line: {
        strokeWidth: 3,
        color: '#2563eb',
      },
      point: {
        filled: true,
        size: 64,
        fill: '#2563eb',
        stroke: '#ffffff',
        strokeWidth: 1.5,
      },
      area: {
        opacity: 0.2,
        color: '#2563eb',
      },
      trail: {
        color: '#2563eb',
      },
      rect: {
        stroke: '#ffffff',
        strokeWidth: 1,
      },
      rule: {
        color: '#71717a',
        strokeWidth: 1,
      },
      text: {
        color: '#18181b',
        font: 'Inter, ui-sans-serif, system-ui, sans-serif',
        fontSize: 12,
      },
    },
    palette: {
      categorical: [
        '#2563eb',
        '#0891b2',
        '#7c3aed',
        '#16a34a',
        '#ea580c',
        '#dc2626',
        '#db2777',
        '#4f46e5',
      ],
      sequentialStart: '#dbeafe',
      sequentialEnd: '#1d4ed8',
      positive: '#16a34a',
      negative: '#dc2626',
      neutral: '#71717a',
      accent: '#2563eb',
    },
  },

  neobrutalist: {
    background: '#fff8dc',
    config: {
      view: {
        stroke: '#000000',
      },
      axis: {
        domainColor: '#000000',
        tickColor: '#000000',
        gridColor: '#000000',
        labelColor: '#000000',
        titleColor: '#000000',
        labelFont: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
        titleFont: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
        labelFontSize: 12,
        titleFontSize: 13,
        titleFontWeight: 900,
        gridOpacity: 0.18,
      },
      axisX: {
        domainColor: '#000000',
        tickColor: '#000000',
        grid: false,
        labelColor: '#000000',
        titleColor: '#000000',
      },
      axisY: {
        domainColor: '#000000',
        tickColor: '#000000',
        gridColor: '#000000',
        labelColor: '#000000',
        titleColor: '#000000',
      },
      legend: {
        labelColor: '#000000',
        titleColor: '#000000',
        labelFont: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
        titleFont: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
        labelFontSize: 12,
        titleFontSize: 13,
        titleFontWeight: 900,
        symbolType: 'square',
      },
      title: {
        color: '#000000',
        font: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
        fontSize: 18,
        fontWeight: 900,
        anchor: 'start',
      },
      header: {
        labelColor: '#000000',
        titleColor: '#000000',
        labelFont: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
        titleFont: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
      },
      mark: {
        tooltip: true,
        stroke: '#000000',
      },
      bar: {
        cornerRadiusTopLeft: 0,
        cornerRadiusTopRight: 0,
        fill: '#fde047',
        stroke: '#000000',
        strokeWidth: 2,
      },
      line: {
        strokeWidth: 4,
        color: '#000000',
      },
      point: {
        filled: true,
        size: 90,
        fill: '#fde047',
        stroke: '#000000',
        strokeWidth: 2,
      },
      area: {
        opacity: 0.28,
        color: '#fde047',
      },
      trail: {
        color: '#fde047',
        stroke: '#000000',
      },
      rect: {
        stroke: '#000000',
        strokeWidth: 2,
      },
      rule: {
        color: '#000000',
        strokeWidth: 2,
      },
      text: {
        color: '#000000',
        font: 'Arial Black, Inter, ui-sans-serif, system-ui, sans-serif',
        fontSize: 12,
      },
    },
    palette: {
      categorical: [
        '#fde047',
        '#84cc16',
        '#fb7185',
        '#38bdf8',
        '#f97316',
        '#a78bfa',
        '#f43f5e',
        '#22c55e',
      ],
      sequentialStart: '#fef9c3',
      sequentialEnd: '#ca8a04',
      positive: '#84cc16',
      negative: '#ef4444',
      neutral: '#000000',
      accent: '#fde047',
    },
  },
};

export function getChartTheme(theme?: ChartTheme): ChartThemeDefinition {
  return chartThemes[resolveDemoTheme(theme)];
}

export function getChartConfig(theme?: ChartTheme): ChartThemeDefinition['config'] {
  return getChartTheme(theme).config;
}

export function getChartPalette(theme?: ChartTheme): ChartThemeDefinition['palette'] {
  return getChartTheme(theme).palette;
}