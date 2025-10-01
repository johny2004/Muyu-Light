import { Injectable } from '@angular/core';

export interface SolarPanel {
  id: number;
  brand: string;
  model: string;
  power: number;
  efficiency: number;
  type: 'monocristalino' | 'policristalino' | 'amorfo';
  price: number;
  image: string;
  warranty: number;
  dimensions: string;
  features: string[];
  description?: string;
  technicalSpecs?: {
    voltage: number;
    current: number;
    weight: number;
    temperature: string;
    material: string;
  };
  certifications?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class PanelService {

  private panels: SolarPanel[] = [
    {
      id: 1,
      brand: 'SunPower',
      model: 'Maxeon 3-400W',
      power: 400,
      efficiency: 22.6,
      type: 'monocristalino',
      price: 850,
      image: '/assets/panels/default-panel.svg',
      warranty: 25,
      dimensions: '1690 x 1046 x 40 mm',
      features: ['Alta eficiencia', 'Resistente al viento', 'Garantía extendida'],
      description: 'El panel solar SunPower Maxeon 3-400W representa la vanguardia en tecnología fotovoltaica. Con células de silicio monocristalino de alta pureza y un diseño sin soldadura, ofrece la máxima eficiencia y durabilidad en el mercado.',
      technicalSpecs: {
        voltage: 67.8,
        current: 5.91,
        weight: 20.6,
        temperature: '-40°C a +85°C',
        material: 'Silicio monocristalino Maxeon'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703', 'ISO 9001']
    },
    {
      id: 2,
      brand: 'LG',
      model: 'NeON R-365W',
      power: 365,
      efficiency: 21.1,
      type: 'monocristalino',
      price: 720,
      image: '/assets/panels/default-panel.svg',
      warranty: 25,
      dimensions: '1700 x 1016 x 40 mm',
      features: ['Tecnología CELLO', 'Bajo coeficiente térmico', 'Durabilidad superior'],
      description: 'LG NeON R combina la tecnología CELLO con células de alta eficiencia para maximizar la producción de energía. Su diseño innovador reduce las pérdidas por resistencia y mejora el rendimiento en condiciones de poca luz.',
      technicalSpecs: {
        voltage: 41.4,
        current: 8.82,
        weight: 18.5,
        temperature: '-40°C a +85°C',
        material: 'Silicio monocristalino N-type'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703', 'CEC Listed']
    },
    {
      id: 3,
      brand: 'Jinko Solar',
      model: 'Tiger Pro-540W',
      power: 540,
      efficiency: 20.9,
      type: 'monocristalino',
      price: 980,
      image: '/assets/panels/default-panel.svg',
      warranty: 20,
      dimensions: '2172 x 1303 x 35 mm',
      features: ['Alta potencia', 'Tecnología PERC', 'Excelente rendimiento'],
      description: 'Jinko Tiger Pro utiliza células de 182mm con tecnología PERC avanzada para maximizar la captura de energía solar. Su formato de alta potencia es ideal para instalaciones comerciales e industriales.',
      technicalSpecs: {
        voltage: 49.6,
        current: 10.89,
        weight: 27.5,
        temperature: '-40°C a +85°C',
        material: 'Silicio monocristalino PERC'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703', 'TUV SUD']
    },
    {
      id: 4,
      brand: 'Canadian Solar',
      model: 'HiKu-450W',
      power: 450,
      efficiency: 20.6,
      type: 'monocristalino',
      price: 820,
      image: '/assets/panels/default-panel.svg',
      warranty: 20,
      dimensions: '2108 x 1048 x 40 mm',
      features: ['Buena relación precio-calidad', 'Resistente a PID', 'Certificación IEC'],
      description: 'Canadian Solar HiKu ofrece un equilibrio perfecto entre rendimiento y precio. Con tecnología avanzada anti-PID y excelente tolerancia a sombras parciales.',
      technicalSpecs: {
        voltage: 41.7,
        current: 10.79,
        weight: 22.5,
        temperature: '-40°C a +85°C',
        material: 'Silicio monocristalino'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703', 'CQC']
    },
    {
      id: 5,
      brand: 'Trina Solar',
      model: 'Vertex-500W',
      power: 500,
      efficiency: 21.0,
      type: 'monocristalino',
      price: 920,
      image: '/assets/panels/default-panel.svg',
      warranty: 20,
      dimensions: '2187 x 1102 x 35 mm',
      features: ['Tecnología 210mm', 'Alto rendimiento', 'Diseño innovador'],
      description: 'Trina Vertex utiliza células de 210mm con tecnología de vanguardia para lograr alta eficiencia. Su diseño optimizado reduce las pérdidas y mejora la captación de luz.',
      technicalSpecs: {
        voltage: 45.9,
        current: 10.9,
        weight: 25.0,
        temperature: '-40°C a +85°C',
        material: 'Silicio monocristalino 210mm'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703', 'TUV Rheinland']
    },
    {
      id: 6,
      brand: 'Q-Cells',
      model: 'Q.PEAK DUO-G9-405W',
      power: 405,
      efficiency: 20.3,
      type: 'monocristalino',
      price: 780,
      image: '/assets/panels/default-panel.svg',
      warranty: 20,
      dimensions: '2009 x 1015 x 32 mm',
      features: ['Tecnología Q.ANTUM DUO', 'Excelente rendimiento en poca luz', 'Resistente al calor'],
      description: 'Q-Cells Q.PEAK DUO integra la innovadora tecnología Q.ANTUM DUO que optimiza la captación de luz en ambas caras del panel. Ideal para maximizar la producción en espacios limitados.',
      technicalSpecs: {
        voltage: 41.4,
        current: 9.78,
        weight: 20.6,
        temperature: '-40°C a +85°C',
        material: 'Silicio monocristalino Q.ANTUM'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703', 'VDE']
    },
    {
      id: 7,
      brand: 'Canadian Solar',
      model: 'BiKu-335W',
      power: 335,
      efficiency: 19.2,
      type: 'policristalino',
      price: 580,
      image: '/assets/panels/default-panel.svg',
      warranty: 15,
      dimensions: '1960 x 992 x 40 mm',
      features: ['Precio competitivo', 'Buena durabilidad', 'Instalación sencilla'],
      description: 'Canadian Solar BiKu es una solución policristalina confiable y económica. Ofrece un rendimiento estable y una excelente relación costo-beneficio para proyectos residenciales.',
      technicalSpecs: {
        voltage: 38.4,
        current: 8.73,
        weight: 18.6,
        temperature: '-40°C a +85°C',
        material: 'Silicio policristalino'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703']
    },
    {
      id: 8,
      brand: 'Jinko Solar',
      model: 'Cheetah-320W',
      power: 320,
      efficiency: 18.8,
      type: 'policristalino',
      price: 520,
      image: '/assets/panels/default-panel.svg',
      warranty: 15,
      dimensions: '1956 x 992 x 40 mm',
      features: ['Económico', 'Confiable', 'Fácil mantenimiento'],
      description: 'Jinko Cheetah ofrece tecnología policristalina probada con excelente durabilidad. Es la opción ideal para quienes buscan una solución solar económica sin comprometer la calidad.',
      technicalSpecs: {
        voltage: 37.8,
        current: 8.47,
        weight: 18.5,
        temperature: '-40°C a +85°C',
        material: 'Silicio policristalino'
      },
      certifications: ['IEC 61215', 'IEC 61730', 'UL 1703']
    }
  ];

  constructor() { }

  getAllPanels(): SolarPanel[] {
    return this.panels;
  }

  getPanelById(id: number): SolarPanel | undefined {
    return this.panels.find(panel => panel.id === id);
  }

  getPanelsByBrand(brand: string): SolarPanel[] {
    return this.panels.filter(panel => panel.brand === brand);
  }

  getPanelsByType(type: string): SolarPanel[] {
    return this.panels.filter(panel => panel.type === type);
  }
}
