interface ObserverCallback {
  (entry: IntersectionObserverEntry, observer: IntersectionObserver, isIntersecting: boolean): void;
}

type ObserverElements = string | NodeListOf<Element> | Element[] | Element;

function CreateObserver(
  callback: (entry: IntersectionObserverEntry, observer: IntersectionObserver, isIntersecting: boolean) => void,
  options: IntersectionObserverInit = {}
) {
  const defaultOptions = {
    root: null,
    rootmargin: '0px',
    threshold: 0.1,
    ...options,
  };
  return new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      callback(entry, observer, entry.isIntersecting);
    });
  }, defaultOptions);
}
export function setObserverElements(
  setObserverEl: ObserverElements,
  callback: ObserverCallback,
  options: IntersectionObserverInit = {}
): IntersectionObserver {
  const observer = CreateObserver(callback, options);

  let elements: Element[] | NodeListOf<Element> = [];

  if (typeof setObserverEl === 'string') {
    elements = Array.from(document.querySelectorAll(setObserverEl));
  } else if (setObserverEl instanceof NodeList || Array.isArray(setObserverEl)) {
    elements = setObserverEl;
  } else if (setObserverEl instanceof Element) {
    elements = [setObserverEl];
  }

  elements.forEach((el: Element) => observer.observe(el));

  return observer;
}
