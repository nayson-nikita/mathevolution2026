
export interface ComplexNumber {
    real: number;
    imag: number;
}


export interface TimelineItem {
    element: HTMLElement;
    position: number;
}


export interface StatItem {
    element: HTMLElement;
    target: number;
    current: number;
}


export interface AnimationOptions {
    duration: number;
    increment: number;
}


export type CanvasContext = CanvasRenderingContext2D | null;


export type ComplexOperation = 'add' | 'subtract' | 'multiply' | 'divide';


export interface CanvasPoint {
    real: number;
    imag: number;
    color?: string;
    label?: string;
}