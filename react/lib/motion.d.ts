/** @param {number[]} points @returns {(progress: number) => number} */
export function bezier([x1, y1, x2, y2]: number[]): (progress: number) => number;
/** Sinks under the pointer, springs back on release. @param {Element} node */
export function press(node: Element): () => void;
/** Old content leaves upward, `change` runs, new content arrives. @param {Element} node @param {() => void} change */
export function swap(node: Element, change: () => void): gsap.core.Timeline | undefined;
export namespace duration {
    let instant: number;
    let fast: number;
    let base: number;
    let slow: number;
    let scenic: number;
}
export namespace curves {
    let standard: number[];
    let enter: number[];
    let exit: number[];
    let spring: number[];
}
export namespace distance {
    export let near: number;
    let base_1: number;
    export { base_1 as base };
    export let far: number;
}
export namespace stagger {
    export let tight: number;
    let base_2: number;
    export { base_2 as base };
}
export namespace ease {
    let standard_1: (progress: number) => number;
    export { standard_1 as standard };
    let enter_1: (progress: number) => number;
    export { enter_1 as enter };
    let exit_1: (progress: number) => number;
    export { exit_1 as exit };
    let spring_1: (progress: number) => number;
    export { spring_1 as spring };
}
export function move(target: gsap.TweenTarget, vars: gsap.TweenVars): gsap.core.Tween;
export function enter({ delay, y }?: {
    delay?: number;
    y?: number;
}): (node: Element) => (() => undefined) | undefined;
export function cascade({ each }?: {
    each?: number;
}): (node: Element) => (() => undefined) | undefined;
export function refuse(node: Element): gsap.core.Tween | undefined;
