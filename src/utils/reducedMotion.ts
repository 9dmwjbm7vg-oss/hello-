const REDUCED_MOTION_ATTRIBUTE = 'data-reduced-motion';

export type ScrollBehaviorMode = 'auto' | 'smooth';

const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';

let reducedMotionEnabled = false;

const syncDomAttribute = (enabled: boolean) => {
  if (!isBrowser) {
    return;
  }

  document.documentElement.setAttribute(
    REDUCED_MOTION_ATTRIBUTE,
    enabled ? 'true' : 'false',
  );
};

export const applyReducedMotion = (enabled: boolean) => {
  reducedMotionEnabled = enabled;
  syncDomAttribute(enabled);
};

export const getReducedMotionScrollBehavior = (): ScrollBehaviorMode =>
  reducedMotionEnabled ? 'auto' : 'smooth';

export const isReducedMotionEnabled = (): boolean => reducedMotionEnabled;

export const scrollElementIntoView = (
  element: Element | null | undefined,
  options: Omit<ScrollIntoViewOptions, 'behavior'> & {
    behavior?: ScrollBehaviorMode;
  } = {},
) => {
  if (!element) {
    return;
  }

  const { behavior, ...rest } = options;
  element.scrollIntoView({
    ...rest,
    behavior: behavior ?? getReducedMotionScrollBehavior(),
  });
};

export const scrollElementTo = (
  element: Element | null | undefined,
  options: Omit<ScrollToOptions, 'behavior'> & {
    behavior?: ScrollBehaviorMode;
  },
) => {
  if (!element || typeof (element as Element & { scrollTo?: unknown }).scrollTo !== 'function') {
    return;
  }

  (element as Element & { scrollTo: (options: ScrollToOptions) => void }).scrollTo({
    ...options,
    behavior: options.behavior ?? getReducedMotionScrollBehavior(),
  });
};
