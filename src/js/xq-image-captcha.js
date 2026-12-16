/*!
 * xq-image-captcha v2.1.1 (https://xqkeji.cn/demo/xq-image-captcha)
 * Author xqkeji.cn
 * LICENSE AGPL-3.0-only OR LicenseRef-xqkeji-commercial
 * Copyright 2026 xqkeji.cn
 */
 "use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/bootstrap/js/dist/dom/data.js
  var require_data = __commonJS({
    "node_modules/bootstrap/js/dist/dom/data.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Data = factory());
      })(exports, (function() {
        "use strict";
        const elementMap = /* @__PURE__ */ new Map();
        const data = {
          set(element, key, instance) {
            if (!elementMap.has(element)) {
              elementMap.set(element, /* @__PURE__ */ new Map());
            }
            const instanceMap = elementMap.get(element);
            if (!instanceMap.has(key) && instanceMap.size !== 0) {
              console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(instanceMap.keys())[0]}.`);
              return;
            }
            instanceMap.set(key, instance);
          },
          get(element, key) {
            if (elementMap.has(element)) {
              return elementMap.get(element).get(key) || null;
            }
            return null;
          },
          remove(element, key) {
            if (!elementMap.has(element)) {
              return;
            }
            const instanceMap = elementMap.get(element);
            instanceMap.delete(key);
            if (instanceMap.size === 0) {
              elementMap.delete(element);
            }
          }
        };
        return data;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/index.js
  var require_util = __commonJS({
    "node_modules/bootstrap/js/dist/util/index.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.Index = {}));
      })(exports, (function(exports2) {
        "use strict";
        const MAX_UID = 1e6;
        const MILLISECONDS_MULTIPLIER = 1e3;
        const TRANSITION_END = "transitionend";
        const parseSelector = (selector) => {
          if (selector && window.CSS && window.CSS.escape) {
            selector = selector.replace(/#([^\s"#']+)/g, (match, id) => `#${CSS.escape(id)}`);
          }
          return selector;
        };
        const toType = (object) => {
          if (object === null || object === void 0) {
            return `${object}`;
          }
          return Object.prototype.toString.call(object).match(/\s([a-z]+)/i)[1].toLowerCase();
        };
        const getUID = (prefix) => {
          do {
            prefix += Math.floor(Math.random() * MAX_UID);
          } while (document.getElementById(prefix));
          return prefix;
        };
        const getTransitionDurationFromElement = (element) => {
          if (!element) {
            return 0;
          }
          let {
            transitionDuration,
            transitionDelay
          } = window.getComputedStyle(element);
          const floatTransitionDuration = Number.parseFloat(transitionDuration);
          const floatTransitionDelay = Number.parseFloat(transitionDelay);
          if (!floatTransitionDuration && !floatTransitionDelay) {
            return 0;
          }
          transitionDuration = transitionDuration.split(",")[0];
          transitionDelay = transitionDelay.split(",")[0];
          return (Number.parseFloat(transitionDuration) + Number.parseFloat(transitionDelay)) * MILLISECONDS_MULTIPLIER;
        };
        const triggerTransitionEnd = (element) => {
          element.dispatchEvent(new Event(TRANSITION_END));
        };
        const isElement = (object) => {
          if (!object || typeof object !== "object") {
            return false;
          }
          if (typeof object.jquery !== "undefined") {
            object = object[0];
          }
          return typeof object.nodeType !== "undefined";
        };
        const getElement = (object) => {
          if (isElement(object)) {
            return object.jquery ? object[0] : object;
          }
          if (typeof object === "string" && object.length > 0) {
            return document.querySelector(parseSelector(object));
          }
          return null;
        };
        const isVisible = (element) => {
          if (!isElement(element) || element.getClientRects().length === 0) {
            return false;
          }
          const elementIsVisible = getComputedStyle(element).getPropertyValue("visibility") === "visible";
          const closedDetails = element.closest("details:not([open])");
          if (!closedDetails) {
            return elementIsVisible;
          }
          if (closedDetails !== element) {
            const summary = element.closest("summary");
            if (summary && summary.parentNode !== closedDetails) {
              return false;
            }
            if (summary === null) {
              return false;
            }
          }
          return elementIsVisible;
        };
        const isDisabled = (element) => {
          if (!element || element.nodeType !== Node.ELEMENT_NODE) {
            return true;
          }
          if (element.classList.contains("disabled")) {
            return true;
          }
          if (typeof element.disabled !== "undefined") {
            return element.disabled;
          }
          return element.hasAttribute("disabled") && element.getAttribute("disabled") !== "false";
        };
        const findShadowRoot = (element) => {
          if (!document.documentElement.attachShadow) {
            return null;
          }
          if (typeof element.getRootNode === "function") {
            const root = element.getRootNode();
            return root instanceof ShadowRoot ? root : null;
          }
          if (element instanceof ShadowRoot) {
            return element;
          }
          if (!element.parentNode) {
            return null;
          }
          return findShadowRoot(element.parentNode);
        };
        const noop = () => {
        };
        const reflow = (element) => {
          element.offsetHeight;
        };
        const getjQuery = () => {
          if (window.jQuery && !document.body.hasAttribute("data-bs-no-jquery")) {
            return window.jQuery;
          }
          return null;
        };
        const DOMContentLoadedCallbacks = [];
        const onDOMContentLoaded = (callback) => {
          if (document.readyState === "loading") {
            if (!DOMContentLoadedCallbacks.length) {
              document.addEventListener("DOMContentLoaded", () => {
                for (const callback2 of DOMContentLoadedCallbacks) {
                  callback2();
                }
              });
            }
            DOMContentLoadedCallbacks.push(callback);
          } else {
            callback();
          }
        };
        const isRTL = () => document.documentElement.dir === "rtl";
        const defineJQueryPlugin = (plugin) => {
          onDOMContentLoaded(() => {
            const $ = getjQuery();
            if ($) {
              const name = plugin.NAME;
              const JQUERY_NO_CONFLICT = $.fn[name];
              $.fn[name] = plugin.jQueryInterface;
              $.fn[name].Constructor = plugin;
              $.fn[name].noConflict = () => {
                $.fn[name] = JQUERY_NO_CONFLICT;
                return plugin.jQueryInterface;
              };
            }
          });
        };
        const execute = (possibleCallback, args = [], defaultValue = possibleCallback) => {
          return typeof possibleCallback === "function" ? possibleCallback.call(...args) : defaultValue;
        };
        const executeAfterTransition = (callback, transitionElement, waitForTransition = true) => {
          if (!waitForTransition) {
            execute(callback);
            return;
          }
          const durationPadding = 5;
          const emulatedDuration = getTransitionDurationFromElement(transitionElement) + durationPadding;
          let called = false;
          const handler = ({
            target
          }) => {
            if (target !== transitionElement) {
              return;
            }
            called = true;
            transitionElement.removeEventListener(TRANSITION_END, handler);
            execute(callback);
          };
          transitionElement.addEventListener(TRANSITION_END, handler);
          setTimeout(() => {
            if (!called) {
              triggerTransitionEnd(transitionElement);
            }
          }, emulatedDuration);
        };
        const getNextActiveElement = (list, activeElement, shouldGetNext, isCycleAllowed) => {
          const listLength = list.length;
          let index = list.indexOf(activeElement);
          if (index === -1) {
            return !shouldGetNext && isCycleAllowed ? list[listLength - 1] : list[0];
          }
          index += shouldGetNext ? 1 : -1;
          if (isCycleAllowed) {
            index = (index + listLength) % listLength;
          }
          return list[Math.max(0, Math.min(index, listLength - 1))];
        };
        exports2.defineJQueryPlugin = defineJQueryPlugin;
        exports2.execute = execute;
        exports2.executeAfterTransition = executeAfterTransition;
        exports2.findShadowRoot = findShadowRoot;
        exports2.getElement = getElement;
        exports2.getNextActiveElement = getNextActiveElement;
        exports2.getTransitionDurationFromElement = getTransitionDurationFromElement;
        exports2.getUID = getUID;
        exports2.getjQuery = getjQuery;
        exports2.isDisabled = isDisabled;
        exports2.isElement = isElement;
        exports2.isRTL = isRTL;
        exports2.isVisible = isVisible;
        exports2.noop = noop;
        exports2.onDOMContentLoaded = onDOMContentLoaded;
        exports2.parseSelector = parseSelector;
        exports2.reflow = reflow;
        exports2.toType = toType;
        exports2.triggerTransitionEnd = triggerTransitionEnd;
        Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
      }));
    }
  });

  // node_modules/bootstrap/js/dist/dom/event-handler.js
  var require_event_handler = __commonJS({
    "node_modules/bootstrap/js/dist/dom/event-handler.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_util()) : typeof define === "function" && define.amd ? define(["../util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.EventHandler = factory(global.Index));
      })(exports, (function(index_js) {
        "use strict";
        const namespaceRegex = /[^.]*(?=\..*)\.|.*/;
        const stripNameRegex = /\..*/;
        const stripUidRegex = /::\d+$/;
        const eventRegistry = {};
        let uidEvent = 1;
        const customEvents = {
          mouseenter: "mouseover",
          mouseleave: "mouseout"
        };
        const nativeEvents = /* @__PURE__ */ new Set(["click", "dblclick", "mouseup", "mousedown", "contextmenu", "mousewheel", "DOMMouseScroll", "mouseover", "mouseout", "mousemove", "selectstart", "selectend", "keydown", "keypress", "keyup", "orientationchange", "touchstart", "touchmove", "touchend", "touchcancel", "pointerdown", "pointermove", "pointerup", "pointerleave", "pointercancel", "gesturestart", "gesturechange", "gestureend", "focus", "blur", "change", "reset", "select", "submit", "focusin", "focusout", "load", "unload", "beforeunload", "resize", "move", "DOMContentLoaded", "readystatechange", "error", "abort", "scroll"]);
        function makeEventUid(element, uid) {
          return uid && `${uid}::${uidEvent++}` || element.uidEvent || uidEvent++;
        }
        function getElementEvents(element) {
          const uid = makeEventUid(element);
          element.uidEvent = uid;
          eventRegistry[uid] = eventRegistry[uid] || {};
          return eventRegistry[uid];
        }
        function bootstrapHandler(element, fn) {
          return function handler(event) {
            hydrateObj(event, {
              delegateTarget: element
            });
            if (handler.oneOff) {
              EventHandler.off(element, event.type, fn);
            }
            return fn.apply(element, [event]);
          };
        }
        function bootstrapDelegationHandler(element, selector, fn) {
          return function handler(event) {
            const domElements = element.querySelectorAll(selector);
            for (let {
              target
            } = event; target && target !== this; target = target.parentNode) {
              for (const domElement of domElements) {
                if (domElement !== target) {
                  continue;
                }
                hydrateObj(event, {
                  delegateTarget: target
                });
                if (handler.oneOff) {
                  EventHandler.off(element, event.type, selector, fn);
                }
                return fn.apply(target, [event]);
              }
            }
          };
        }
        function findHandler(events, callable, delegationSelector = null) {
          return Object.values(events).find((event) => event.callable === callable && event.delegationSelector === delegationSelector);
        }
        function normalizeParameters(originalTypeEvent, handler, delegationFunction) {
          const isDelegated = typeof handler === "string";
          const callable = isDelegated ? delegationFunction : handler || delegationFunction;
          let typeEvent = getTypeEvent(originalTypeEvent);
          if (!nativeEvents.has(typeEvent)) {
            typeEvent = originalTypeEvent;
          }
          return [isDelegated, callable, typeEvent];
        }
        function addHandler(element, originalTypeEvent, handler, delegationFunction, oneOff) {
          if (typeof originalTypeEvent !== "string" || !element) {
            return;
          }
          let [isDelegated, callable, typeEvent] = normalizeParameters(originalTypeEvent, handler, delegationFunction);
          if (originalTypeEvent in customEvents) {
            const wrapFunction = (fn2) => {
              return function(event) {
                if (!event.relatedTarget || event.relatedTarget !== event.delegateTarget && !event.delegateTarget.contains(event.relatedTarget)) {
                  return fn2.call(this, event);
                }
              };
            };
            callable = wrapFunction(callable);
          }
          const events = getElementEvents(element);
          const handlers = events[typeEvent] || (events[typeEvent] = {});
          const previousFunction = findHandler(handlers, callable, isDelegated ? handler : null);
          if (previousFunction) {
            previousFunction.oneOff = previousFunction.oneOff && oneOff;
            return;
          }
          const uid = makeEventUid(callable, originalTypeEvent.replace(namespaceRegex, ""));
          const fn = isDelegated ? bootstrapDelegationHandler(element, handler, callable) : bootstrapHandler(element, callable);
          fn.delegationSelector = isDelegated ? handler : null;
          fn.callable = callable;
          fn.oneOff = oneOff;
          fn.uidEvent = uid;
          handlers[uid] = fn;
          element.addEventListener(typeEvent, fn, isDelegated);
        }
        function removeHandler(element, events, typeEvent, handler, delegationSelector) {
          const fn = findHandler(events[typeEvent], handler, delegationSelector);
          if (!fn) {
            return;
          }
          element.removeEventListener(typeEvent, fn, Boolean(delegationSelector));
          delete events[typeEvent][fn.uidEvent];
        }
        function removeNamespacedHandlers(element, events, typeEvent, namespace) {
          const storeElementEvent = events[typeEvent] || {};
          for (const [handlerKey, event] of Object.entries(storeElementEvent)) {
            if (handlerKey.includes(namespace)) {
              removeHandler(element, events, typeEvent, event.callable, event.delegationSelector);
            }
          }
        }
        function getTypeEvent(event) {
          event = event.replace(stripNameRegex, "");
          return customEvents[event] || event;
        }
        const EventHandler = {
          on(element, event, handler, delegationFunction) {
            addHandler(element, event, handler, delegationFunction, false);
          },
          one(element, event, handler, delegationFunction) {
            addHandler(element, event, handler, delegationFunction, true);
          },
          off(element, originalTypeEvent, handler, delegationFunction) {
            if (typeof originalTypeEvent !== "string" || !element) {
              return;
            }
            const [isDelegated, callable, typeEvent] = normalizeParameters(originalTypeEvent, handler, delegationFunction);
            const inNamespace = typeEvent !== originalTypeEvent;
            const events = getElementEvents(element);
            const storeElementEvent = events[typeEvent] || {};
            const isNamespace = originalTypeEvent.startsWith(".");
            if (typeof callable !== "undefined") {
              if (!Object.keys(storeElementEvent).length) {
                return;
              }
              removeHandler(element, events, typeEvent, callable, isDelegated ? handler : null);
              return;
            }
            if (isNamespace) {
              for (const elementEvent of Object.keys(events)) {
                removeNamespacedHandlers(element, events, elementEvent, originalTypeEvent.slice(1));
              }
            }
            for (const [keyHandlers, event] of Object.entries(storeElementEvent)) {
              const handlerKey = keyHandlers.replace(stripUidRegex, "");
              if (!inNamespace || originalTypeEvent.includes(handlerKey)) {
                removeHandler(element, events, typeEvent, event.callable, event.delegationSelector);
              }
            }
          },
          trigger(element, event, args) {
            if (typeof event !== "string" || !element) {
              return null;
            }
            const $ = index_js.getjQuery();
            const typeEvent = getTypeEvent(event);
            const inNamespace = event !== typeEvent;
            let jQueryEvent = null;
            let bubbles = true;
            let nativeDispatch = true;
            let defaultPrevented = false;
            if (inNamespace && $) {
              jQueryEvent = $.Event(event, args);
              $(element).trigger(jQueryEvent);
              bubbles = !jQueryEvent.isPropagationStopped();
              nativeDispatch = !jQueryEvent.isImmediatePropagationStopped();
              defaultPrevented = jQueryEvent.isDefaultPrevented();
            }
            const evt = hydrateObj(new Event(event, {
              bubbles,
              cancelable: true
            }), args);
            if (defaultPrevented) {
              evt.preventDefault();
            }
            if (nativeDispatch) {
              element.dispatchEvent(evt);
            }
            if (evt.defaultPrevented && jQueryEvent) {
              jQueryEvent.preventDefault();
            }
            return evt;
          }
        };
        function hydrateObj(obj, meta = {}) {
          for (const [key, value] of Object.entries(meta)) {
            try {
              obj[key] = value;
            } catch (_unused) {
              Object.defineProperty(obj, key, {
                configurable: true,
                get() {
                  return value;
                }
              });
            }
          }
          return obj;
        }
        return EventHandler;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/dom/manipulator.js
  var require_manipulator = __commonJS({
    "node_modules/bootstrap/js/dist/dom/manipulator.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Manipulator = factory());
      })(exports, (function() {
        "use strict";
        function normalizeData(value) {
          if (value === "true") {
            return true;
          }
          if (value === "false") {
            return false;
          }
          if (value === Number(value).toString()) {
            return Number(value);
          }
          if (value === "" || value === "null") {
            return null;
          }
          if (typeof value !== "string") {
            return value;
          }
          try {
            return JSON.parse(decodeURIComponent(value));
          } catch (_unused) {
            return value;
          }
        }
        function normalizeDataKey(key) {
          return key.replace(/[A-Z]/g, (chr) => `-${chr.toLowerCase()}`);
        }
        const Manipulator = {
          setDataAttribute(element, key, value) {
            element.setAttribute(`data-bs-${normalizeDataKey(key)}`, value);
          },
          removeDataAttribute(element, key) {
            element.removeAttribute(`data-bs-${normalizeDataKey(key)}`);
          },
          getDataAttributes(element) {
            if (!element) {
              return {};
            }
            const attributes = {};
            const bsKeys = Object.keys(element.dataset).filter((key) => key.startsWith("bs") && !key.startsWith("bsConfig"));
            for (const key of bsKeys) {
              let pureKey = key.replace(/^bs/, "");
              pureKey = pureKey.charAt(0).toLowerCase() + pureKey.slice(1);
              attributes[pureKey] = normalizeData(element.dataset[key]);
            }
            return attributes;
          },
          getDataAttribute(element, key) {
            return normalizeData(element.getAttribute(`data-bs-${normalizeDataKey(key)}`));
          }
        };
        return Manipulator;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/config.js
  var require_config = __commonJS({
    "node_modules/bootstrap/js/dist/util/config.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_manipulator(), require_util()) : typeof define === "function" && define.amd ? define(["../dom/manipulator", "./index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Config = factory(global.Manipulator, global.Index));
      })(exports, (function(Manipulator, index_js) {
        "use strict";
        class Config {
          // Getters
          static get Default() {
            return {};
          }
          static get DefaultType() {
            return {};
          }
          static get NAME() {
            throw new Error('You have to implement the static method "NAME", for each component!');
          }
          _getConfig(config) {
            config = this._mergeConfigObj(config);
            config = this._configAfterMerge(config);
            this._typeCheckConfig(config);
            return config;
          }
          _configAfterMerge(config) {
            return config;
          }
          _mergeConfigObj(config, element) {
            const jsonConfig = index_js.isElement(element) ? Manipulator.getDataAttribute(element, "config") : {};
            return {
              ...this.constructor.Default,
              ...typeof jsonConfig === "object" ? jsonConfig : {},
              ...index_js.isElement(element) ? Manipulator.getDataAttributes(element) : {},
              ...typeof config === "object" ? config : {}
            };
          }
          _typeCheckConfig(config, configTypes = this.constructor.DefaultType) {
            for (const [property, expectedTypes] of Object.entries(configTypes)) {
              const value = config[property];
              const valueType = index_js.isElement(value) ? "element" : index_js.toType(value);
              if (!new RegExp(expectedTypes).test(valueType)) {
                throw new TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${property}" provided type "${valueType}" but expected type "${expectedTypes}".`);
              }
            }
          }
        }
        return Config;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/base-component.js
  var require_base_component = __commonJS({
    "node_modules/bootstrap/js/dist/base-component.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_data(), require_event_handler(), require_config(), require_util()) : typeof define === "function" && define.amd ? define(["./dom/data", "./dom/event-handler", "./util/config", "./util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.BaseComponent = factory(global.Data, global.EventHandler, global.Config, global.Index));
      })(exports, (function(Data, EventHandler, Config, index_js) {
        "use strict";
        const VERSION = "5.3.9";
        class BaseComponent extends Config {
          constructor(element, config) {
            super();
            element = index_js.getElement(element);
            if (!element) {
              return;
            }
            this._element = element;
            this._config = this._getConfig(config);
            Data.set(this._element, this.constructor.DATA_KEY, this);
          }
          // Public
          dispose() {
            Data.remove(this._element, this.constructor.DATA_KEY);
            EventHandler.off(this._element, this.constructor.EVENT_KEY);
            for (const propertyName of Object.getOwnPropertyNames(this)) {
              this[propertyName] = null;
            }
          }
          // Private
          _queueCallback(callback, element, isAnimated = true) {
            index_js.executeAfterTransition(callback, element, isAnimated);
          }
          _getConfig(config) {
            config = this._mergeConfigObj(config, this._element);
            config = this._configAfterMerge(config);
            this._typeCheckConfig(config);
            return config;
          }
          // Static
          static getInstance(element) {
            return Data.get(index_js.getElement(element), this.DATA_KEY);
          }
          static getOrCreateInstance(element, config = {}) {
            return this.getInstance(element) || new this(element, typeof config === "object" ? config : null);
          }
          static get VERSION() {
            return VERSION;
          }
          static get DATA_KEY() {
            return `bs.${this.NAME}`;
          }
          static get EVENT_KEY() {
            return `.${this.DATA_KEY}`;
          }
          static eventName(name) {
            return `${name}${this.EVENT_KEY}`;
          }
        }
        return BaseComponent;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/dom/selector-engine.js
  var require_selector_engine = __commonJS({
    "node_modules/bootstrap/js/dist/dom/selector-engine.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_util()) : typeof define === "function" && define.amd ? define(["../util/index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.SelectorEngine = factory(global.Index));
      })(exports, (function(index_js) {
        "use strict";
        const getSelector = (element) => {
          let selector = element.getAttribute("data-bs-target");
          if (!selector || selector === "#") {
            let hrefAttribute = element.getAttribute("href");
            if (!hrefAttribute || !hrefAttribute.includes("#") && !hrefAttribute.startsWith(".")) {
              return null;
            }
            if (hrefAttribute.includes("#") && !hrefAttribute.startsWith("#")) {
              hrefAttribute = `#${hrefAttribute.split("#")[1]}`;
            }
            selector = hrefAttribute && hrefAttribute !== "#" ? hrefAttribute.trim() : null;
          }
          return selector ? selector.split(",").map((sel) => index_js.parseSelector(sel)).join(",") : null;
        };
        const SelectorEngine = {
          find(selector, element = document.documentElement) {
            return [].concat(...Element.prototype.querySelectorAll.call(element, selector));
          },
          findOne(selector, element = document.documentElement) {
            return Element.prototype.querySelector.call(element, selector);
          },
          children(element, selector) {
            return [].concat(...element.children).filter((child) => child.matches(selector));
          },
          parents(element, selector) {
            const parents = [];
            let ancestor = element.parentNode.closest(selector);
            while (ancestor) {
              parents.push(ancestor);
              ancestor = ancestor.parentNode.closest(selector);
            }
            return parents;
          },
          prev(element, selector) {
            let previous = element.previousElementSibling;
            while (previous) {
              if (previous.matches(selector)) {
                return [previous];
              }
              previous = previous.previousElementSibling;
            }
            return [];
          },
          // TODO: this is now unused; remove later along with prev()
          next(element, selector) {
            let next = element.nextElementSibling;
            while (next) {
              if (next.matches(selector)) {
                return [next];
              }
              next = next.nextElementSibling;
            }
            return [];
          },
          focusableChildren(element) {
            const focusables = ["a", "button", "input", "textarea", "select", "details", "[tabindex]", '[contenteditable="true"]'].map((selector) => `${selector}:not([tabindex^="-"])`).join(",");
            return this.find(focusables, element).filter((el2) => !index_js.isDisabled(el2) && index_js.isVisible(el2));
          },
          getSelectorFromElement(element) {
            const selector = getSelector(element);
            if (selector) {
              return SelectorEngine.findOne(selector) ? selector : null;
            }
            return null;
          },
          getElementFromSelector(element) {
            const selector = getSelector(element);
            return selector ? SelectorEngine.findOne(selector) : null;
          },
          getMultipleElementsFromSelector(element) {
            const selector = getSelector(element);
            return selector ? SelectorEngine.find(selector) : [];
          }
        };
        return SelectorEngine;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/backdrop.js
  var require_backdrop = __commonJS({
    "node_modules/bootstrap/js/dist/util/backdrop.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_event_handler(), require_config(), require_util()) : typeof define === "function" && define.amd ? define(["../dom/event-handler", "./config", "./index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Backdrop = factory(global.EventHandler, global.Config, global.Index));
      })(exports, (function(EventHandler, Config, index_js) {
        "use strict";
        const NAME = "backdrop";
        const CLASS_NAME_FADE = "fade";
        const CLASS_NAME_SHOW = "show";
        const EVENT_MOUSEDOWN = `mousedown.bs.${NAME}`;
        const Default = {
          className: "modal-backdrop",
          clickCallback: null,
          isAnimated: false,
          isVisible: true,
          // if false, we use the backdrop helper without adding any element to the dom
          rootElement: "body"
          // give the choice to place backdrop under different elements
        };
        const DefaultType = {
          className: "string",
          clickCallback: "(function|null)",
          isAnimated: "boolean",
          isVisible: "boolean",
          rootElement: "(element|string)"
        };
        class Backdrop extends Config {
          constructor(config) {
            super();
            this._config = this._getConfig(config);
            this._isAppended = false;
            this._element = null;
          }
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Public
          show(callback) {
            if (!this._config.isVisible) {
              index_js.execute(callback);
              return;
            }
            this._append();
            const element = this._getElement();
            if (this._config.isAnimated) {
              index_js.reflow(element);
            }
            element.classList.add(CLASS_NAME_SHOW);
            this._emulateAnimation(() => {
              index_js.execute(callback);
            });
          }
          hide(callback) {
            if (!this._config.isVisible) {
              index_js.execute(callback);
              return;
            }
            this._getElement().classList.remove(CLASS_NAME_SHOW);
            this._emulateAnimation(() => {
              this.dispose();
              index_js.execute(callback);
            });
          }
          dispose() {
            if (!this._isAppended) {
              return;
            }
            EventHandler.off(this._element, EVENT_MOUSEDOWN);
            this._element.remove();
            this._isAppended = false;
          }
          // Private
          _getElement() {
            if (!this._element) {
              const backdrop = document.createElement("div");
              backdrop.className = this._config.className;
              if (this._config.isAnimated) {
                backdrop.classList.add(CLASS_NAME_FADE);
              }
              this._element = backdrop;
            }
            return this._element;
          }
          _configAfterMerge(config) {
            config.rootElement = index_js.getElement(config.rootElement);
            return config;
          }
          _append() {
            if (this._isAppended) {
              return;
            }
            const element = this._getElement();
            this._config.rootElement.append(element);
            EventHandler.on(element, EVENT_MOUSEDOWN, () => {
              index_js.execute(this._config.clickCallback);
            });
            this._isAppended = true;
          }
          _emulateAnimation(callback) {
            index_js.executeAfterTransition(callback, this._getElement(), this._config.isAnimated);
          }
        }
        return Backdrop;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/component-functions.js
  var require_component_functions = __commonJS({
    "node_modules/bootstrap/js/dist/util/component-functions.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(exports, require_event_handler(), require_selector_engine(), require_util()) : typeof define === "function" && define.amd ? define(["exports", "../dom/event-handler", "../dom/selector-engine", "./index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.ComponentFunctions = {}, global.EventHandler, global.SelectorEngine, global.Index));
      })(exports, (function(exports2, EventHandler, SelectorEngine, index_js) {
        "use strict";
        const enableDismissTrigger = (component, method = "hide") => {
          const clickEvent = `click.dismiss${component.EVENT_KEY}`;
          const name = component.NAME;
          EventHandler.on(document, clickEvent, `[data-bs-dismiss="${name}"]`, function(event) {
            if (["A", "AREA"].includes(this.tagName)) {
              event.preventDefault();
            }
            if (index_js.isDisabled(this)) {
              return;
            }
            const target = SelectorEngine.getElementFromSelector(this) || this.closest(`.${name}`);
            const instance = component.getOrCreateInstance(target);
            instance[method]();
          });
        };
        exports2.enableDismissTrigger = enableDismissTrigger;
        Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/focustrap.js
  var require_focustrap = __commonJS({
    "node_modules/bootstrap/js/dist/util/focustrap.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_event_handler(), require_selector_engine(), require_config()) : typeof define === "function" && define.amd ? define(["../dom/event-handler", "../dom/selector-engine", "./config"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Focustrap = factory(global.EventHandler, global.SelectorEngine, global.Config));
      })(exports, (function(EventHandler, SelectorEngine, Config) {
        "use strict";
        const NAME = "focustrap";
        const DATA_KEY = "bs.focustrap";
        const EVENT_KEY = `.${DATA_KEY}`;
        const EVENT_FOCUSIN = `focusin${EVENT_KEY}`;
        const EVENT_KEYDOWN_TAB = `keydown.tab${EVENT_KEY}`;
        const TAB_KEY = "Tab";
        const TAB_NAV_FORWARD = "forward";
        const TAB_NAV_BACKWARD = "backward";
        const Default = {
          autofocus: true,
          trapElement: null
          // The element to trap focus inside of
        };
        const DefaultType = {
          autofocus: "boolean",
          trapElement: "element"
        };
        class FocusTrap extends Config {
          constructor(config) {
            super();
            this._config = this._getConfig(config);
            this._isActive = false;
            this._lastTabNavDirection = null;
          }
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Public
          activate() {
            if (this._isActive) {
              return;
            }
            if (this._config.autofocus) {
              this._config.trapElement.focus();
            }
            EventHandler.off(document, EVENT_KEY);
            EventHandler.on(document, EVENT_FOCUSIN, (event) => this._handleFocusin(event));
            EventHandler.on(document, EVENT_KEYDOWN_TAB, (event) => this._handleKeydown(event));
            this._isActive = true;
          }
          deactivate() {
            if (!this._isActive) {
              return;
            }
            this._isActive = false;
            EventHandler.off(document, EVENT_KEY);
          }
          // Private
          _handleFocusin(event) {
            const {
              trapElement
            } = this._config;
            if (event.target === document || event.target === trapElement || trapElement.contains(event.target)) {
              return;
            }
            const elements = SelectorEngine.focusableChildren(trapElement);
            if (elements.length === 0) {
              trapElement.focus();
            } else if (this._lastTabNavDirection === TAB_NAV_BACKWARD) {
              elements[elements.length - 1].focus();
            } else {
              elements[0].focus();
            }
          }
          _handleKeydown(event) {
            if (event.key !== TAB_KEY) {
              return;
            }
            this._lastTabNavDirection = event.shiftKey ? TAB_NAV_BACKWARD : TAB_NAV_FORWARD;
          }
        }
        return FocusTrap;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/util/scrollbar.js
  var require_scrollbar = __commonJS({
    "node_modules/bootstrap/js/dist/util/scrollbar.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_manipulator(), require_selector_engine(), require_util()) : typeof define === "function" && define.amd ? define(["../dom/manipulator", "../dom/selector-engine", "./index"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Scrollbar = factory(global.Manipulator, global.SelectorEngine, global.Index));
      })(exports, (function(Manipulator, SelectorEngine, index_js) {
        "use strict";
        const SELECTOR_FIXED_CONTENT = ".fixed-top, .fixed-bottom, .is-fixed, .sticky-top";
        const SELECTOR_STICKY_CONTENT = ".sticky-top";
        const PROPERTY_PADDING = "padding-right";
        const PROPERTY_MARGIN = "margin-right";
        class ScrollBarHelper {
          constructor() {
            this._element = document.body;
          }
          // Public
          getWidth() {
            const documentWidth = document.documentElement.clientWidth;
            return Math.abs(window.innerWidth - documentWidth);
          }
          hide() {
            const width = this.getWidth();
            this._disableOverFlow();
            this._setElementAttributes(this._element, PROPERTY_PADDING, (calculatedValue) => calculatedValue + width);
            this._setElementAttributes(SELECTOR_FIXED_CONTENT, PROPERTY_PADDING, (calculatedValue) => calculatedValue + width);
            this._setElementAttributes(SELECTOR_STICKY_CONTENT, PROPERTY_MARGIN, (calculatedValue) => calculatedValue - width);
          }
          reset() {
            this._resetElementAttributes(this._element, "overflow");
            this._resetElementAttributes(this._element, PROPERTY_PADDING);
            this._resetElementAttributes(SELECTOR_FIXED_CONTENT, PROPERTY_PADDING);
            this._resetElementAttributes(SELECTOR_STICKY_CONTENT, PROPERTY_MARGIN);
          }
          isOverflowing() {
            return this.getWidth() > 0;
          }
          // Private
          _disableOverFlow() {
            this._saveInitialAttribute(this._element, "overflow");
            this._element.style.overflow = "hidden";
          }
          _setElementAttributes(selector, styleProperty, callback) {
            const scrollbarWidth = this.getWidth();
            const manipulationCallBack = (element) => {
              if (element !== this._element && window.innerWidth > element.clientWidth + scrollbarWidth) {
                return;
              }
              this._saveInitialAttribute(element, styleProperty);
              const calculatedValue = window.getComputedStyle(element).getPropertyValue(styleProperty);
              element.style.setProperty(styleProperty, `${callback(Number.parseFloat(calculatedValue))}px`);
            };
            this._applyManipulationCallback(selector, manipulationCallBack);
          }
          _saveInitialAttribute(element, styleProperty) {
            const actualValue = element.style.getPropertyValue(styleProperty);
            if (actualValue) {
              Manipulator.setDataAttribute(element, styleProperty, actualValue);
            }
          }
          _resetElementAttributes(selector, styleProperty) {
            const manipulationCallBack = (element) => {
              const value = Manipulator.getDataAttribute(element, styleProperty);
              if (value === null) {
                element.style.removeProperty(styleProperty);
                return;
              }
              Manipulator.removeDataAttribute(element, styleProperty);
              element.style.setProperty(styleProperty, value);
            };
            this._applyManipulationCallback(selector, manipulationCallBack);
          }
          _applyManipulationCallback(selector, callBack) {
            if (index_js.isElement(selector)) {
              callBack(selector);
              return;
            }
            for (const sel of SelectorEngine.find(selector, this._element)) {
              callBack(sel);
            }
          }
        }
        return ScrollBarHelper;
      }));
    }
  });

  // node_modules/bootstrap/js/dist/modal.js
  var require_modal = __commonJS({
    "node_modules/bootstrap/js/dist/modal.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require_base_component(), require_event_handler(), require_selector_engine(), require_backdrop(), require_component_functions(), require_focustrap(), require_util(), require_scrollbar()) : typeof define === "function" && define.amd ? define(["./base-component", "./dom/event-handler", "./dom/selector-engine", "./util/backdrop", "./util/component-functions", "./util/focustrap", "./util/index", "./util/scrollbar"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Modal = factory(global.BaseComponent, global.EventHandler, global.SelectorEngine, global.Backdrop, global.ComponentFunctions, global.Focustrap, global.Index, global.Scrollbar));
      })(exports, (function(BaseComponent, EventHandler, SelectorEngine, Backdrop, componentFunctions_js, FocusTrap, index_js, ScrollBarHelper) {
        "use strict";
        const NAME = "modal";
        const DATA_KEY = "bs.modal";
        const EVENT_KEY = `.${DATA_KEY}`;
        const DATA_API_KEY = ".data-api";
        const ESCAPE_KEY = "Escape";
        const EVENT_HIDE = `hide${EVENT_KEY}`;
        const EVENT_HIDE_PREVENTED = `hidePrevented${EVENT_KEY}`;
        const EVENT_HIDDEN = `hidden${EVENT_KEY}`;
        const EVENT_SHOW = `show${EVENT_KEY}`;
        const EVENT_SHOWN = `shown${EVENT_KEY}`;
        const EVENT_RESIZE = `resize${EVENT_KEY}`;
        const EVENT_CLICK_DISMISS = `click.dismiss${EVENT_KEY}`;
        const EVENT_MOUSEDOWN_DISMISS = `mousedown.dismiss${EVENT_KEY}`;
        const EVENT_KEYDOWN_DISMISS = `keydown.dismiss${EVENT_KEY}`;
        const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`;
        const CLASS_NAME_OPEN = "modal-open";
        const CLASS_NAME_FADE = "fade";
        const CLASS_NAME_SHOW = "show";
        const CLASS_NAME_STATIC = "modal-static";
        const OPEN_SELECTOR = ".modal.show";
        const SELECTOR_DIALOG = ".modal-dialog";
        const SELECTOR_MODAL_BODY = ".modal-body";
        const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="modal"]';
        const Default = {
          backdrop: true,
          focus: true,
          keyboard: true
        };
        const DefaultType = {
          backdrop: "(boolean|string)",
          focus: "boolean",
          keyboard: "boolean"
        };
        class Modal2 extends BaseComponent {
          constructor(element, config) {
            super(element, config);
            this._dialog = SelectorEngine.findOne(SELECTOR_DIALOG, this._element);
            this._backdrop = this._initializeBackDrop();
            this._focustrap = this._initializeFocusTrap();
            this._isShown = false;
            this._isTransitioning = false;
            this._scrollBar = new ScrollBarHelper();
            this._addEventListeners();
          }
          // Getters
          static get Default() {
            return Default;
          }
          static get DefaultType() {
            return DefaultType;
          }
          static get NAME() {
            return NAME;
          }
          // Public
          toggle(relatedTarget) {
            return this._isShown ? this.hide() : this.show(relatedTarget);
          }
          show(relatedTarget) {
            if (this._isShown || this._isTransitioning) {
              return;
            }
            const showEvent = EventHandler.trigger(this._element, EVENT_SHOW, {
              relatedTarget
            });
            if (showEvent.defaultPrevented) {
              return;
            }
            this._isShown = true;
            this._isTransitioning = true;
            this._scrollBar.hide();
            document.body.classList.add(CLASS_NAME_OPEN);
            this._adjustDialog();
            this._backdrop.show(() => this._showElement(relatedTarget));
          }
          hide() {
            if (!this._isShown || this._isTransitioning) {
              return;
            }
            const hideEvent = EventHandler.trigger(this._element, EVENT_HIDE);
            if (hideEvent.defaultPrevented) {
              return;
            }
            this._isShown = false;
            this._isTransitioning = true;
            this._focustrap.deactivate();
            this._element.classList.remove(CLASS_NAME_SHOW);
            this._queueCallback(() => this._hideModal(), this._element, this._isAnimated());
          }
          dispose() {
            EventHandler.off(window, EVENT_KEY);
            EventHandler.off(this._dialog, EVENT_KEY);
            this._backdrop.dispose();
            this._focustrap.deactivate();
            super.dispose();
          }
          handleUpdate() {
            this._adjustDialog();
          }
          // Private
          _initializeBackDrop() {
            return new Backdrop({
              isVisible: Boolean(this._config.backdrop),
              // 'static' option will be translated to true, and booleans will keep their value,
              isAnimated: this._isAnimated()
            });
          }
          _initializeFocusTrap() {
            return new FocusTrap({
              trapElement: this._element
            });
          }
          _showElement(relatedTarget) {
            if (!document.body.contains(this._element)) {
              document.body.append(this._element);
            }
            this._element.style.display = "block";
            this._element.removeAttribute("aria-hidden");
            this._element.setAttribute("aria-modal", true);
            this._element.setAttribute("role", "dialog");
            this._element.scrollTop = 0;
            const modalBody = SelectorEngine.findOne(SELECTOR_MODAL_BODY, this._dialog);
            if (modalBody) {
              modalBody.scrollTop = 0;
            }
            index_js.reflow(this._element);
            this._element.classList.add(CLASS_NAME_SHOW);
            const transitionComplete = () => {
              if (this._config.focus) {
                this._focustrap.activate();
              }
              this._isTransitioning = false;
              EventHandler.trigger(this._element, EVENT_SHOWN, {
                relatedTarget
              });
            };
            this._queueCallback(transitionComplete, this._dialog, this._isAnimated());
          }
          _addEventListeners() {
            EventHandler.on(this._element, EVENT_KEYDOWN_DISMISS, (event) => {
              if (event.key !== ESCAPE_KEY) {
                return;
              }
              if (this._config.keyboard) {
                this.hide();
                return;
              }
              this._triggerBackdropTransition();
            });
            EventHandler.on(window, EVENT_RESIZE, () => {
              if (this._isShown && !this._isTransitioning) {
                this._adjustDialog();
              }
            });
            EventHandler.on(this._element, EVENT_MOUSEDOWN_DISMISS, (event) => {
              EventHandler.one(this._element, EVENT_CLICK_DISMISS, (event2) => {
                if (this._element !== event.target || this._element !== event2.target) {
                  return;
                }
                if (this._config.backdrop === "static") {
                  this._triggerBackdropTransition();
                  return;
                }
                if (this._config.backdrop) {
                  this.hide();
                }
              });
            });
          }
          _hideModal() {
            this._element.style.display = "none";
            this._element.setAttribute("aria-hidden", true);
            this._element.removeAttribute("aria-modal");
            this._element.removeAttribute("role");
            this._isTransitioning = false;
            this._backdrop.hide(() => {
              document.body.classList.remove(CLASS_NAME_OPEN);
              this._resetAdjustments();
              this._scrollBar.reset();
              EventHandler.trigger(this._element, EVENT_HIDDEN);
            });
          }
          _isAnimated() {
            return this._element.classList.contains(CLASS_NAME_FADE);
          }
          _triggerBackdropTransition() {
            const hideEvent = EventHandler.trigger(this._element, EVENT_HIDE_PREVENTED);
            if (hideEvent.defaultPrevented) {
              return;
            }
            const isModalOverflowing = this._element.scrollHeight > document.documentElement.clientHeight;
            const initialOverflowY = this._element.style.overflowY;
            if (initialOverflowY === "hidden" || this._element.classList.contains(CLASS_NAME_STATIC)) {
              return;
            }
            if (!isModalOverflowing) {
              this._element.style.overflowY = "hidden";
            }
            this._element.classList.add(CLASS_NAME_STATIC);
            this._queueCallback(() => {
              this._element.classList.remove(CLASS_NAME_STATIC);
              this._queueCallback(() => {
                this._element.style.overflowY = initialOverflowY;
              }, this._dialog);
            }, this._dialog);
            this._element.focus();
          }
          /**
           * The following methods are used to handle overflowing modals
           */
          _adjustDialog() {
            const isModalOverflowing = this._element.scrollHeight > document.documentElement.clientHeight;
            const scrollbarWidth = this._scrollBar.getWidth();
            const isBodyOverflowing = scrollbarWidth > 0;
            if (isBodyOverflowing && !isModalOverflowing) {
              const property = index_js.isRTL() ? "paddingLeft" : "paddingRight";
              this._element.style[property] = `${scrollbarWidth}px`;
            }
            if (!isBodyOverflowing && isModalOverflowing) {
              const property = index_js.isRTL() ? "paddingRight" : "paddingLeft";
              this._element.style[property] = `${scrollbarWidth}px`;
            }
          }
          _resetAdjustments() {
            this._element.style.paddingLeft = "";
            this._element.style.paddingRight = "";
          }
          // Static
          static jQueryInterface(config, relatedTarget) {
            return this.each(function() {
              const data = Modal2.getOrCreateInstance(this, config);
              if (typeof config !== "string") {
                return;
              }
              if (typeof data[config] === "undefined") {
                throw new TypeError(`No method named "${config}"`);
              }
              data[config](relatedTarget);
            });
          }
        }
        EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function(event) {
          const target = SelectorEngine.getElementFromSelector(this);
          if (["A", "AREA"].includes(this.tagName)) {
            event.preventDefault();
          }
          EventHandler.one(target, EVENT_SHOW, (showEvent) => {
            if (showEvent.defaultPrevented) {
              return;
            }
            EventHandler.one(target, EVENT_HIDDEN, () => {
              if (index_js.isVisible(this)) {
                this.focus();
              }
            });
          });
          const alreadyOpen = SelectorEngine.findOne(OPEN_SELECTOR);
          if (alreadyOpen) {
            Modal2.getInstance(alreadyOpen).hide();
          }
          const data = Modal2.getOrCreateInstance(target);
          data.toggle(this);
        });
        componentFunctions_js.enableDismissTrigger(Modal2);
        index_js.defineJQueryPlugin(Modal2);
        return Modal2;
      }));
    }
  });

  // node_modules/xq-captcha-core/dist/logic.mjs
  var Callbacks = class {
    constructor(logPrefix) {
      this.logPrefix = logPrefix;
      this.handlers = /* @__PURE__ */ new Map();
    }
    set(name, fn) {
      this.handlers.set(name, fn);
    }
    emit(name, ...args) {
      const fn = this.handlers.get(name);
      if (!fn) {
        return;
      }
      try {
        fn(...args);
      } catch (error) {
        console.error(`${this.logPrefix}: ${name} \u56DE\u8C03\u629B\u51FA\u5F02\u5E38`, error);
      }
    }
    /** dispose 后清空所有回调：迟到的响应即使绕过守卫，也再也碰不到宿主代码。 */
    clear() {
      this.handlers.clear();
    }
  };
  var DataClient = class {
    constructor(options, transport, expectedType) {
      this.options = options;
      this.transport = transport;
      this.expectedType = expectedType;
    }
    /** signal 传入本轮的 AbortSignal：换图 / 关闭 / dispose 时在途请求真正取消。 */
    async load(signal) {
      const body = await this.transport.request("GET", this.options.dataUrl, void 0, signal);
      const parsed = JSON.parse(body);
      const data = unwrap(parsed);
      if (!isValidData(data, this.expectedType)) {
        throw new Error(errorMessage(parsed) ?? "\u9A8C\u8BC1\u7801\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E");
      }
      if (data.success === false) {
        throw new Error(data.message ?? errorMessage(parsed) ?? "\u9A8C\u8BC1\u7801\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
      }
      return data;
    }
  };
  function errorMessage(value) {
    if (typeof value !== "object" || value === null) {
      return null;
    }
    const root = value;
    if (root.code === 200 || root.success === true) {
      return null;
    }
    const payload = typeof root.data === "object" && root.data !== null ? root.data : null;
    return messageOf(root.message) ?? messageOf(payload?.message);
  }
  function messageOf(value) {
    return typeof value === "string" && value !== "" ? value : null;
  }
  function unwrap(value) {
    if (typeof value !== "object" || value === null) {
      return value;
    }
    const root = value;
    const payload = root.data;
    if (typeof payload !== "object" || payload === null || typeof root.image_base64 === "string") {
      return value;
    }
    if (root.code !== 200 && root.success !== true) {
      return value;
    }
    return {
      success: true,
      ...payload
    };
  }
  function isValidData(data, expectedType) {
    return typeof data === "object" && data !== null && typeof data.success === "boolean" && (data.type === expectedType || data.type === null) && typeof data.image_base64 === "string";
  }
  var HttpError = class extends Error {
    constructor(status, body) {
      super(`captcha request failed: ${status}`);
      this.status = status;
      this.body = body;
      this.name = "HttpError";
    }
  };
  var AbortError = class extends Error {
    constructor(message = "captcha request aborted") {
      super(message);
      this.name = "AbortError";
    }
  };
  function isAbortError(error) {
    return error instanceof AbortError || typeof error === "object" && error !== null && error.name === "AbortError";
  }
  var FetchTransport = class {
    constructor(timeout) {
      this.timeout = timeout;
    }
    async request(method, url, data, signal) {
      if (signal?.aborted) {
        throw new AbortError();
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeout);
      const onExternalAbort = () => controller.abort();
      signal?.addEventListener("abort", onExternalAbort, { once: true });
      let target = url;
      let body;
      if (data) {
        if (method === "GET") {
          const params = new URLSearchParams(
            Object.entries(data).map(([key, value]) => [key, String(value)])
          ).toString();
          target += (url.includes("?") ? "&" : "?") + params;
        } else {
          body = JSON.stringify(data);
        }
      }
      const headers = { Accept: "application/json, text/plain, */*" };
      if (body !== void 0) {
        headers["Content-Type"] = "application/json";
      }
      try {
        const response = await fetch(target, {
          method,
          body,
          headers,
          signal: controller.signal,
          // 验证码答案存在 PHP 会话里，必须带上同源 Cookie。
          credentials: "same-origin"
        });
        const text2 = await response.text();
        if (!response.ok) {
          if (signal?.aborted) {
            throw new AbortError();
          }
          throw new HttpError(response.status, text2);
        }
        return text2;
      } catch (error) {
        if (error instanceof HttpError || error instanceof AbortError) {
          throw error;
        }
        if (signal?.aborted) {
          throw new AbortError();
        }
        throw new HttpError(controller.signal.aborted ? -1 : 0, "");
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onExternalAbort);
      }
    }
  };
  var BASE_OPTIONS = {
    handleDom: ".xq-captcha",
    dataUrl: "/admin/user/captchadata",
    checkUrl: "/admin/user/captchacheck",
    placeholder: "\u70B9\u51FB\u6309\u94AE\u8FDB\u884C\u9A8C\u8BC1",
    successText: "\u2713 \u9A8C\u8BC1\u6210\u529F",
    failText: "\u9A8C\u8BC1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",
    showClose: true,
    showRefresh: true,
    showRipple: true,
    theme: "auto",
    inputName: "xq_captcha_token",
    autoInsertInput: true,
    guardText: "\u8BF7\u5148\u5B8C\u6210\u4EBA\u673A\u9A8C\u8BC1",
    successHideMs: 1200,
    legacyOkText: false,
    timeout: 1e4,
    copyright: {
      text: "\xA9 xqkeji.cn",
      url: "https://xqkeji.cn/",
      title: "xqkeji.cn"
    }
  };
  function resolveOptions(defaults, overrides = {}) {
    return {
      ...defaults,
      ...overrides,
      copyright: { ...defaults.copyright, ...overrides.copyright }
    };
  }
  function createTransport(options) {
    return options.transport ?? new FetchTransport(options.timeout);
  }
  var ALLOWED = {
    idle: ["loading", "idle", "disposed"],
    loading: ["ready", "failed", "loading", "idle", "disposed"],
    ready: ["submitting", "loading", "idle", "failed", "disposed"],
    submitting: ["passed", "failed", "loading", "idle", "disposed"],
    passed: ["loading", "idle", "disposed"],
    failed: ["loading", "idle", "disposed"],
    disposed: []
  };
  var Round = class {
    constructor(seq, type, controller = new AbortController()) {
      this.seq = seq;
      this.type = type;
      this.controller = controller;
      this.challengeId = null;
      this.settled = false;
    }
    get signal() {
      return this.controller.signal;
    }
    get aborted() {
      return this.controller.signal.aborted;
    }
    get roundId() {
      return this.challengeId ?? `${this.type}#${this.seq}`;
    }
    abort() {
      if (!this.controller.signal.aborted) {
        this.controller.abort();
      }
    }
  };
  var RoundController = class {
    constructor(type, onAbort) {
      this.type = type;
      this.onAbort = onAbort;
      this.round = null;
      this.seq = 0;
      this.current = "idle";
    }
    get phase() {
      return this.current;
    }
    get disposed() {
      return this.current === "disposed";
    }
    get active() {
      return this.round;
    }
    /** 当前有效轮次的 roundId；还没出图时为 null。 */
    get roundId() {
      return this.round?.roundId ?? null;
    }
    /** 这个轮次是否仍然是当前轮（旧轮的结果一律作废）。 */
    isCurrent(round) {
      return Boolean(round) && round === this.round;
    }
    /**
     * 开启新一轮：先中止上一轮在途请求，再进入 loading。
     * 已 dispose 则抛错——销毁后的组件不允许再发起任何请求。
     */
    begin() {
      this.assertAlive();
      const previous = this.round;
      if (previous && !previous.aborted) {
        previous.abort();
        this.onAbort?.(previous);
      }
      this.to("loading");
      this.seq += 1;
      this.round = new Round(this.seq, this.type);
      return this.round;
    }
    /** 出图成功：记下服务端 challenge_id，本轮进入可作答状态。 */
    ready(round, challengeId) {
      if (!this.isCurrent(round) || round.settled) {
        return false;
      }
      round.challengeId = challengeId;
      this.to("ready");
      return true;
    }
    /**
     * 提交答案。只有 ready 轮次接受；连点（已在 submitting）返回 false 静默拒绝，
     * 其余阶段属于逻辑错误，抛错。
     */
    submitting(round) {
      if (!this.isCurrent(round) || round.settled) {
        return false;
      }
      if (this.current === "submitting") {
        return false;
      }
      this.to("submitting");
      return true;
    }
    /** 落定本轮结果。 */
    settle(round, ok) {
      if (!this.isCurrent(round) || round.settled) {
        return false;
      }
      this.to(ok ? "passed" : "failed");
      round.settled = true;
      return true;
    }
    /** 出图 / 图片加载失败：本轮作废，等下一次 refresh。 */
    fail(round) {
      if (!this.isCurrent(round) || round.settled) {
        return false;
      }
      this.to("failed");
      round.settled = true;
      return true;
    }
    /** 回到未出图状态并中止在途请求（hide / reset 前调用）。 */
    idle() {
      if (this.disposed) {
        return;
      }
      if (this.round && !this.round.aborted) {
        this.round.abort();
        this.onAbort?.(this.round);
      }
      this.to("idle");
    }
    /** 终态：中止在途请求，之后 begin/ready/settle 一律失效。 */
    dispose() {
      if (this.disposed) {
        return;
      }
      if (this.round && !this.round.aborted) {
        this.round.abort();
        this.onAbort?.(this.round);
      }
      this.round = null;
      this.to("disposed");
    }
    assertAlive() {
      if (this.disposed) {
        throw new Error(`captcha round controller is disposed (phase=${this.current})`);
      }
    }
    to(next) {
      if (!ALLOWED[this.current].includes(next)) {
        throw new Error(`illegal captcha round transition: ${this.current} -> ${next}`);
      }
      this.current = next;
    }
  };
  var DEFAULT_BG = { width: 240, height: 150 };
  var RoundState = class {
    constructor(type) {
      this.type = type;
      this.imgWidth = DEFAULT_BG.width;
      this.imgHeight = DEFAULT_BG.height;
      this.scale = 1;
      this.invScale = 1;
      this.imgLoaded = false;
    }
    /** 开启全新一次验证（show / reset）。 */
    beginRound() {
      this.imgLoaded = false;
    }
    /** 换图（refresh）：旧图作废，但弹窗仍在。 */
    beginRefresh() {
      this.imgLoaded = false;
    }
  };
  var TokenStore = class {
    constructor() {
      this.token = null;
      this.passed = false;
    }
    /** 本轮通过：记下令牌（backend_only 模式下可能没有令牌，只置通过标记）。 */
    grant(token) {
      this.passed = true;
      if (token) {
        this.token = token;
      }
    }
    /** 本轮作废：清掉令牌与通过标记，表单守卫需要重新拦截。 */
    revoke() {
      this.token = null;
      this.passed = false;
    }
  };
  var LEGACY_OK = /* @__PURE__ */ new Set(["ok", '"ok"', "true", "1"]);
  function text(value) {
    return typeof value === "string" && value !== "" ? value : null;
  }
  function flag(value) {
    return typeof value === "boolean" ? value : null;
  }
  function record(value) {
    return typeof value === "object" && value !== null ? value : null;
  }
  function isOkSignal(node) {
    return node.code === 200 || node.status === "ok" || node.status === "success";
  }
  function parseCheckResponse(body, fallbackMessage, legacyOkText = false) {
    let parsed;
    try {
      parsed = JSON.parse(body);
    } catch {
      parsed = null;
    }
    const root = record(parsed);
    if (!root) {
      return {
        success: legacyOkText && LEGACY_OK.has(body.trim().toLowerCase()),
        token: null,
        message: fallbackMessage
      };
    }
    const layer = record(root.data) ?? root;
    const success = flag(layer.success) ?? flag(root.success) ?? (isOkSignal(layer) || isOkSignal(root));
    return {
      success,
      token: text(layer.token) ?? text(root.token),
      message: text(layer.message) ?? text(layer.error) ?? text(root.message) ?? text(root.error) ?? fallbackMessage
    };
  }
  function failureMessage(error, fallback) {
    if (!(error instanceof HttpError)) {
      return fallback;
    }
    if (error.status === -1) {
      return "\u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5";
    }
    if (error.status === 0) {
      return "\u7F51\u7EDC\u9519\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5";
    }
    try {
      const data = JSON.parse(error.body);
      if (typeof data === "object" && data !== null) {
        const record2 = data;
        const message = text(record2.message) ?? text(record2.error);
        if (message) {
          return message;
        }
      }
    } catch {
    }
    return error.body ? error.body.slice(0, 100) : fallback;
  }
  function buildCheckPayload(data, challengeId) {
    const payload = { ...data };
    delete payload.token;
    if (challengeId) {
      payload.challenge_id = challengeId;
    }
    return payload;
  }
  var Submitter = class {
    constructor(options, transport, outcome) {
      this.options = options;
      this.transport = transport;
      this.outcome = outcome;
    }
    submit(data, round) {
      this.transport.request("POST", this.options.checkUrl, data, round.signal).then((body) => {
        const result = parseCheckResponse(
          body,
          this.options.failText,
          this.options.legacyOkText
        );
        if (result.success) {
          this.outcome.onSuccess(result, round);
        } else {
          this.outcome.onFailure(result.message || this.options.failText, round);
        }
      }).catch((error) => {
        if (isAbortError(error) || round.aborted) {
          return;
        }
        this.outcome.onFailure(failureMessage(error, this.options.failText), round);
      });
    }
  };

  // node_modules/xq-captcha-core/dist/index.mjs
  var import_modal = __toESM(require_modal(), 1);
  var Dom = class {
    constructor() {
      this.cache = /* @__PURE__ */ new Map();
      this.root = document;
    }
    /** 把查询作用域切换到本实例自己的弹窗。 */
    setRoot(root) {
      if (this.root !== root) {
        this.root = root;
        this.cache.clear();
      }
    }
    /** 弹窗内部节点查询，限定在 setRoot() 指定的作用域内。 */
    query(selector) {
      const cached = this.cache.get(selector);
      if (cached?.isConnected) {
        return cached;
      }
      const found = this.root.querySelector(selector);
      if (found) {
        this.cache.set(selector, found);
      } else {
        this.cache.delete(selector);
      }
      return found;
    }
    queryAll(selector) {
      return Array.from(this.root.querySelectorAll(selector));
    }
    /** 页面级节点查询（触发器、弹窗根节点），不受弹窗作用域限制。 */
    queryGlobal(selector) {
      return document.querySelector(selector);
    }
    queryAllGlobal(selector) {
      return Array.from(document.querySelectorAll(selector));
    }
  };
  var FormGuard = class {
    constructor(dom, options) {
      this.dom = dom;
      this.options = options;
      this.form = null;
      this.guard = null;
      this.fallback = null;
    }
    /** 初始化：解析目标元素，并把守卫设为“未通过”状态以拦截提交。 */
    mount() {
      this.resolve();
      this.block();
    }
    /**
     * 未通过验证：守卫模式下写入自定义提示让浏览器拦截提交；
     * 回退模式下移除动态字段，保持原有无令牌语义。
     */
    block() {
      if (this.guard) {
        this.guard.value = "";
        this.guard.setCustomValidity(this.guardText());
      } else if (this.fallback) {
        this.fallback.remove();
        this.fallback = null;
      }
    }
    /**
     * 验证通过：守卫模式下清空提示放行并写入令牌；回退模式下动态插入字段。
     * backend_only 无令牌时，守卫只放行不写值，回退模式不插入字段。
     */
    sync(token) {
      if (this.guard) {
        this.guard.value = token ?? "";
        this.guard.setCustomValidity("");
        return;
      }
      const name = this.options.inputName;
      if (!name || !token || !this.options.autoInsertInput) {
        return;
      }
      if (!this.fallback) {
        const trigger = this.dom.queryGlobal(this.options.handleDom);
        if (!trigger) {
          return;
        }
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = token;
        this.fallback = input;
        if (this.form) {
          this.form.append(input);
        } else {
          trigger.parentNode?.insertBefore(input, trigger.nextSibling);
        }
        return;
      }
      this.fallback.value = token;
    }
    /** 销毁时：清空守卫提示并移除动态字段，不删除宿主的静态元素。 */
    dispose() {
      if (this.guard) {
        this.guard.value = "";
        this.guard.setCustomValidity("");
        this.guard = null;
      }
      this.fallback?.remove();
      this.fallback = null;
      this.form = null;
    }
    /**
     * 该节点是否是本实例守卫所属的表单。
     * 同页多个实例共用同一个 handleDom 选择器，宿主派发表单错误事件时
     * 只能复位自己那张表单，否则每个实例都会各自重来一遍、各发一次出图请求。
     */
    owns(target) {
      return this.form !== null && this.form === target;
    }
    /** 在触发器所属表单内解析静态守卫元素；找不到则不启用守卫模式。 */
    resolve() {
      const trigger = this.dom.queryGlobal(this.options.handleDom);
      if (trigger) {
        this.form = trigger.closest("form");
      }
      const name = this.options.inputName;
      if (!name) {
        return;
      }
      const scope = this.form ?? document;
      const candidate = scope.querySelector(
        `input[name="${CSS.escape(name)}"]`
      );
      if (candidate && candidate.type !== "hidden") {
        this.guard = candidate;
      }
    }
    guardText() {
      return this.guard?.dataset.xqGuardText || this.options.guardText;
    }
  };
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("\u9A8C\u8BC1\u7801\u56FE\u7247\u52A0\u8F7D\u5931\u8D25"));
      image.src = src;
    });
  }
  function context2d(canvas, willReadFrequently = false) {
    return canvas.getContext("2d", { willReadFrequently });
  }
  var CanvasSurface = class {
    constructor(dom, state, spec) {
      this.dom = dom;
      this.state = state;
      this.spec = spec;
    }
    /** 背景画布。 */
    get element() {
      return this.at(0);
    }
    at(index) {
      const selector = this.spec.selectors[index];
      return selector ? this.dom.query(selector) : null;
    }
    /** 画布像素尺寸随后端下发的 bg_width / bg_height 走，坐标换算才不失真。 */
    resize(width, height) {
      for (const canvas of this.canvases()) {
        canvas.width = width;
        canvas.height = height;
      }
    }
    clear() {
      for (const canvas of this.canvases()) {
        this.clearCanvas(canvas);
      }
    }
    /** 只清第 index 张（滑动包换轮时清滑块图层，背景保留到 loading）。 */
    clearAt(index) {
      const canvas = this.at(index);
      if (canvas) {
        this.clearCanvas(canvas);
      }
    }
    setVisible(visible) {
      for (const canvas of this.canvases()) {
        if (this.spec.hide === "visibility") {
          canvas.style.visibility = visible ? "visible" : "hidden";
        } else {
          canvas.style.display = visible ? "block" : "none";
        }
      }
    }
    /** 必须在画布可见后测量：display:none 时 getBoundingClientRect() 恒为 0。 */
    measure() {
      const canvas = this.element;
      if (!canvas || canvas.width <= 0) {
        return;
      }
      const width = canvas.getBoundingClientRect().width || this.spec.fallbackWidth?.() || canvas.width;
      this.state.scale = width / canvas.width;
      this.state.invScale = canvas.width / width;
    }
    drawBackground(image) {
      const canvas = this.element;
      const ctx = canvas && context2d(canvas);
      if (!canvas || !ctx) {
        return;
      }
      const { imgWidth, imgHeight } = this.state;
      ctx.drawImage(image, 0, 0, imgWidth, imgHeight, 0, 0, imgWidth, imgHeight);
    }
    canvases() {
      const found = [];
      for (const selector of this.spec.selectors) {
        const canvas = this.dom.query(selector);
        if (canvas) {
          found.push(canvas);
        }
      }
      return found;
    }
    clearCanvas(canvas) {
      const ctx = context2d(canvas);
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };
  var CaptchaAdapter = class {
    bindContext(ctx) {
      this.ctx = ctx;
    }
    /** init 时挂载交互监听。 */
    attach() {
    }
    /** dispose 时解绑交互监听。 */
    detach() {
    }
    /** 弹窗关闭：中止进行中的交互（如拖动、待触发的键盘提交）。 */
    suspend() {
    }
    /**
     * 换图前：默认清空本轮作答并显示加载遮罩；
     * 需要额外清理（淡出标记、清图层）时覆盖并调用 super.prepareRefresh()。
     */
    prepareRefresh() {
      this.reset();
      this.ctx.loading.show();
    }
    /** 校验失败后的反馈（点选包标出错误点）。 */
    markFailures() {
    }
    /** 失败自动换图前的额外清理。 */
    beforeRefresh() {
    }
    /** 弹窗完全显示后（滑动包需重新测量画布）。 */
    onShown() {
    }
    /** 数据 / 图片不可用时的兜底：默认把遮罩切成失败态。 */
    onDataError() {
      this.ctx.loading.fail();
    }
    /** 释放适配器自有的定时器与节点。 */
    destroy() {
    }
  };
  var CanvasAdapter = class extends CaptchaAdapter {
    constructor() {
      super(...arguments);
      this.paintedRound = null;
      this.background = null;
      this.handleResize = () => {
        if (!this.background || this.paintedRound !== this.ctx.roundId) {
          return;
        }
        this.canvas.measure();
        this.canvas.drawBackground(this.background);
        this.repaint();
      };
    }
    attach() {
      window.addEventListener("resize", this.handleResize);
    }
    detach() {
      window.removeEventListener("resize", this.handleResize);
    }
    /**
     * 画后端下发的背景图，返回解码好的图片供子类叠自己的图层。
     *
     * 解码失败时让异常抛给门面：本轮判失败、遮罩转错误态，不会画出半张图。
     * 解码在途时若已换图（轮次变了）就返回 null 且不落笔——旧图盖住新图会让用户照着
     * 看到的图作答，而校验比对的是最新一轮的答案，必然误判失败。
     */
    async paintBackground(data) {
      const { state } = this.ctx;
      const roundId = this.ctx.roundId;
      state.imgWidth = data.bg_width || DEFAULT_BG.width;
      state.imgHeight = data.bg_height || DEFAULT_BG.height;
      this.canvas.resize(state.imgWidth, state.imgHeight);
      this.ctx.emitRefresh();
      const image = await loadImage(data.image_base64);
      if (this.ctx.roundId !== roundId) {
        return null;
      }
      this.canvas.setVisible(true);
      this.canvas.measure();
      this.canvas.drawBackground(image);
      this.background = image;
      this.paintedRound = roundId;
      return image;
    }
    /** 本轮可作答：图片与类型自己的图层都已画好，收起遮罩并打开输入闸门。 */
    markReady() {
      if (this.paintedRound !== this.ctx.roundId) {
        return;
      }
      this.ctx.state.imgLoaded = true;
      this.ctx.loading.hide();
    }
    /** 背景重画后子类的自有工序，默认无操作；有叠加层的类型在这里重算几何与图层。 */
    repaint() {
    }
    /** 换图前：收起旧图并亮出加载遮罩。类型自有的清理（淡出标记、清图层）在覆盖里先做。 */
    clearCanvas() {
      this.canvas.setVisible(false);
      this.canvas.clear();
      this.ctx.loading.show();
    }
  };
  var DEFAULT_ERROR_TEXT = "\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";
  var Loading = class {
    constructor(dom, spec) {
      this.dom = dom;
      this.spec = spec;
    }
    show() {
      const node = this.element;
      if (!node) {
        return;
      }
      const spinner = document.createElement("div");
      spinner.className = this.spec.spinnerClass;
      spinner.setAttribute("role", "status");
      if (this.spec.srLabel) {
        const label = document.createElement("span");
        label.className = "visually-hidden";
        label.textContent = this.spec.srLabel;
        spinner.append(label);
      }
      const children = [spinner];
      if (this.spec.caption) {
        const text2 = document.createElement("span");
        text2.textContent = this.spec.caption;
        children.push(text2);
      }
      node.replaceChildren(...children);
      node.classList.remove(this.errorClass);
      node.classList.remove(this.hiddenClass);
    }
    hide() {
      const node = this.element;
      if (!node) {
        return;
      }
      node.replaceChildren();
      node.classList.remove(this.errorClass);
      node.classList.add(this.hiddenClass);
    }
    fail() {
      const node = this.element;
      if (!node) {
        return;
      }
      (this.spec.renderError ?? renderDefaultError)(node);
      node.classList.add(this.errorClass);
      node.classList.remove(this.hiddenClass);
    }
    get element() {
      return this.dom.query(this.spec.selector);
    }
    get errorClass() {
      return this.spec.errorClass ?? "xq-captcha-loading-error";
    }
    get hiddenClass() {
      return this.spec.hiddenClass ?? "d-none";
    }
  };
  function renderDefaultError(node) {
    const alert = document.createElement("div");
    alert.className = "alert alert-danger py-2 small mb-0";
    alert.setAttribute("role", "alert");
    alert.textContent = DEFAULT_ERROR_TEXT;
    node.replaceChildren(alert);
  }
  var VISIBLE_MS = 3e3;
  var FADE_MS = 150;
  var Message = class {
    constructor(dom, selectors) {
      this.dom = dom;
      this.selectors = selectors;
      this.timers = [];
    }
    show(text2, ok) {
      this.clearTimers();
      const target = this.dom.query(ok ? this.selectors.msgOk : this.selectors.msgError);
      const other = this.dom.query(ok ? this.selectors.msgError : this.selectors.msgOk);
      if (other) {
        other.classList.remove("show");
        other.hidden = true;
      }
      if (!target) {
        return;
      }
      target.textContent = text2;
      target.hidden = false;
      void target.offsetWidth;
      target.classList.add("show");
      this.timers.push(
        window.setTimeout(() => {
          target.classList.remove("show");
          this.timers.push(
            window.setTimeout(() => {
              target.hidden = true;
            }, FADE_MS)
          );
        }, VISIBLE_MS)
      );
    }
    hideOk() {
      const node = this.dom.query(this.selectors.msgOk);
      if (node) {
        node.classList.remove("show");
        node.hidden = true;
      }
    }
    dispose() {
      this.clearTimers();
    }
    clearTimers() {
      for (const timer of this.timers) {
        clearTimeout(timer);
      }
      this.timers = [];
    }
  };
  var SHAKE_MS = 500;
  var ModalHost = class {
    constructor(dom, modalSelector, contentSelector, shakeClass, hooks = {}) {
      this.dom = dom;
      this.modalSelector = modalSelector;
      this.contentSelector = contentSelector;
      this.shakeClass = shakeClass;
      this.hooks = hooks;
      this.instance = null;
      this.shakeTimer = null;
      this.hideHandler = null;
      this.shownHandler = null;
      this.programmatic = false;
    }
    get element() {
      return this.dom.queryGlobal(this.modalSelector);
    }
    mount() {
      const element = this.element;
      if (!element) {
        return;
      }
      if (this.shownHandler) {
        element.removeEventListener("shown.bs.modal", this.shownHandler);
      }
      this.shownHandler = () => this.hooks.onShown?.();
      element.addEventListener("shown.bs.modal", this.shownHandler);
      if (!this.instance) {
        this.instance = import_modal.default.getOrCreateInstance(element, {
          backdrop: true,
          keyboard: true,
          focus: true
        });
      }
      if (!this.hideHandler) {
        this.hideHandler = () => {
          if (!this.programmatic) {
            this.hooks.onUserClose?.();
          }
          this.programmatic = false;
        };
        element.addEventListener("hide.bs.modal", this.hideHandler);
      }
    }
    open() {
      const element = this.element;
      if (!element) {
        return;
      }
      if (!this.instance) {
        this.instance = import_modal.default.getOrCreateInstance(element, {
          backdrop: true,
          keyboard: true,
          focus: true
        });
      }
      this.instance.show();
    }
    close() {
      const element = this.element;
      if (!element || !import_modal.default.getInstance(element)) {
        return;
      }
      this.programmatic = true;
      this.instance?.hide();
    }
    setType(type) {
      this.element?.setAttribute("data-xq-captcha-type", type);
    }
    shake() {
      const content = this.dom.query(this.contentSelector);
      if (!content) {
        return;
      }
      content.classList.add(this.shakeClass);
      this.clearShakeTimer();
      this.shakeTimer = window.setTimeout(() => {
        content.classList.remove(this.shakeClass);
        this.shakeTimer = null;
      }, SHAKE_MS);
    }
    dispose() {
      this.clearShakeTimer();
      const element = this.element;
      if (!element) {
        this.instance = null;
        return;
      }
      if (this.hideHandler) {
        element.removeEventListener("hide.bs.modal", this.hideHandler);
        this.hideHandler = null;
      }
      if (this.shownHandler) {
        element.removeEventListener("shown.bs.modal", this.shownHandler);
        this.shownHandler = null;
      }
      this.instance?.dispose();
      this.instance = null;
      element.remove();
      this.sweepBackdrop();
    }
    sweepBackdrop() {
      if (document.querySelector(".modal.show")) {
        return;
      }
      for (const backdrop of document.querySelectorAll(".modal-backdrop")) {
        backdrop.remove();
      }
      document.body.classList.remove("modal-open");
      document.body.style.removeProperty("padding-right");
    }
    clearShakeTimer() {
      if (this.shakeTimer !== null) {
        clearTimeout(this.shakeTimer);
        this.shakeTimer = null;
      }
    }
  };
  function el(tag, className = "", attrs = {}) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    for (const [name, value] of Object.entries(attrs)) {
      node.setAttribute(name, value);
    }
    return node;
  }
  function buildModalShell(options, spec) {
    const selector = `#${spec.id}`;
    const existing = document.querySelector(selector);
    if (existing) {
      return existing;
    }
    const modal = el("div", ["modal", "fade", spec.rootClass].filter(Boolean).join(" "), {
      id: spec.id,
      "data-xq-captcha-kind": spec.kind,
      ...spec.rootAttrs
    });
    const dialog = el("div", ["modal-dialog", "modal-dialog-centered", spec.dialogClass].filter(Boolean).join(" "));
    const content = el("div", ["modal-content", spec.contentClass].filter(Boolean).join(" "));
    const header = el("div", "modal-header");
    const title = el("h5", "modal-title h6", spec.titleId ? { id: spec.titleId } : {});
    title.textContent = spec.title;
    header.append(title);
    if (options.showClose && spec.close) {
      header.append(
        el("button", ["btn-close", spec.close.class].filter(Boolean).join(" "), {
          type: "button",
          ...spec.close.mode === "dismiss" ? { "data-bs-dismiss": "modal" } : {},
          "aria-label": spec.close.label ?? "\u5173\u95ED"
        })
      );
    }
    content.append(header);
    const body = el("div", "modal-body");
    const messages = buildMessages(spec.messages);
    body.append(...spec.body.top ?? []);
    if (spec.messages.container) {
      spec.messages.container.append(...messages);
    } else {
      body.append(...messages);
    }
    body.append(...spec.body.bottom ?? []);
    content.append(body);
    const footer = el("div", ["modal-footer", spec.footerClass].filter(Boolean).join(" "));
    const copyright = el("a", spec.copyrightClass, {
      href: options.copyright.url,
      target: "_blank",
      rel: "noopener noreferrer",
      title: options.copyright.title
    });
    copyright.textContent = options.copyright.text;
    footer.append(copyright);
    if (options.showRefresh && spec.refresh) {
      const refresh = el("button", spec.refresh.class, {
        type: "button",
        ...spec.refresh.title ? { title: spec.refresh.title } : {},
        "aria-label": "\u5237\u65B0\u9A8C\u8BC1\u7801"
      });
      refresh.textContent = spec.refresh.text;
      footer.append(refresh);
    }
    content.append(footer);
    dialog.append(content);
    modal.append(dialog);
    document.body.append(modal);
    return modal;
  }
  function buildMessages(selectors) {
    const error = el("div", selectors.error, { role: "alert" });
    error.hidden = true;
    const ok = el("div", selectors.ok, { role: "status" });
    ok.hidden = true;
    return [error, ok];
  }
  var Theme = class {
    constructor(dom, modalSelector) {
      this.dom = dom;
      this.modalSelector = modalSelector;
      this.current = "auto";
      this.media = null;
      this.onSystemChange = () => {
        if (this.current === "auto") {
          this.write(this.resolve());
        }
      };
    }
    apply(theme) {
      this.current = theme || "auto";
      if (this.current === "auto") {
        this.media ?? (this.media = window.matchMedia("(prefers-color-scheme: dark)"));
        this.media.addEventListener("change", this.onSystemChange);
      } else {
        this.media?.removeEventListener("change", this.onSystemChange);
      }
      this.write(this.resolve());
    }
    dispose() {
      this.media?.removeEventListener("change", this.onSystemChange);
      this.media = null;
    }
    resolve() {
      if (this.current === "light" || this.current === "dark") {
        return this.current;
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    write(resolved) {
      this.dom.queryGlobal(this.modalSelector)?.setAttribute("data-bs-theme", resolved);
    }
  };
  var CaptchaDialog = class {
    constructor(dom, hooks, handlers) {
      this.dom = dom;
      this.hooks = hooks;
      this.handlers = handlers;
      this.modal = new ModalHost(dom, hooks.modal, hooks.content, hooks.shakeClass, {
        onUserClose: hooks.closeHook === false ? void 0 : () => this.handlers.onUserClose(),
        onShown: () => this.handlers.onShown?.()
      });
      this.message = new Message(dom, hooks.messages);
      this.theme = new Theme(dom, hooks.modal);
    }
    /**
     * 挂载并绑定工具按钮。
     * closeHook 为 false（关闭按钮自己绑）时，hide.bs.modal 不再上报用户关闭，
     * 但 ModalHost 仍需要区分「程序调用 close()」与「用户点关闭按钮」，
     * 因此这里把按钮点击直接转成 onUserClose()。
     */
    mount() {
      this.modal.mount();
      if (this.hooks.refresh) {
        this.bindButton(this.hooks.refresh, () => this.handlers.onRefresh?.());
      }
      if (this.hooks.close) {
        this.bindButton(this.hooks.close, () => {
          if (this.hooks.closeHook === false) {
            this.handlers.onUserClose();
          } else {
            this.modal.close();
          }
        });
      }
    }
    open() {
      this.modal.open();
    }
    close() {
      this.modal.close();
    }
    shake() {
      this.modal.shake();
    }
    show(text2, ok) {
      this.message.show(text2, ok);
    }
    hideOk() {
      this.message.hideOk();
    }
    /**
     * 改写提示条文案。提示条由骨架一次性建好、始终可见，
     * 所以这里只需要写 textContent，不需要复位任何隐藏态。
     */
    setHint(text2) {
      if (this.hooks.hint) {
        const node = this.dom.query(this.hooks.hint);
        if (node) {
          node.textContent = text2;
        }
      }
    }
    setType(type) {
      this.modal.setType(type);
    }
    applyTheme(theme) {
      this.theme.apply(theme);
    }
    /** 绑定到弹窗内按钮，重复 init 不会二次挂监听。 */
    bindButton(selector, action) {
      const attr = this.hooks.boundAttr ?? "xqCaptchaBound";
      const node = this.dom.query(selector);
      if (!node || node.dataset[attr] === "1") {
        return;
      }
      node.dataset[attr] = "1";
      node.addEventListener("click", action);
    }
    dispose() {
      this.message.dispose();
      this.theme.dispose();
      this.modal.dispose();
    }
  };
  var Trigger = class {
    constructor(dom, options, classes, triggerSelector) {
      this.dom = dom;
      this.options = options;
      this.classes = classes;
      this.triggerSelector = triggerSelector;
      this.bound = /* @__PURE__ */ new Set();
      this.handler = null;
    }
    bind(onOpen) {
      this.detach();
      this.handler = onOpen;
      for (const node of this.nodes()) {
        node.classList.add("btn", "btn-outline-primary");
        this.render(node, this.options.placeholder, this.options.showRipple, null);
        this.bound.add(node);
        node.addEventListener("click", onOpen);
      }
    }
    detach() {
      if (this.handler) {
        for (const node of this.bound) {
          node.removeEventListener("click", this.handler);
        }
      }
      this.bound.clear();
      this.handler = null;
    }
    showPlaceholder() {
      this.renderAll(this.options.placeholder, this.options.showRipple, null);
    }
    showSuccess() {
      this.renderAll(this.options.successText, false, this.classes.success);
    }
    showFail() {
      this.renderAll(this.options.failText, false, null);
    }
    renderAll(text2, ripple, success) {
      for (const node of this.nodes()) {
        this.render(node, text2, ripple, success);
      }
    }
    render(node, text2, ripple, success) {
      node.textContent = text2;
      node.classList.remove(this.classes.success);
      node.classList.toggle(this.classes.ripple, ripple);
      if (this.classes.successSolid) {
        node.classList.toggle("btn-outline-primary", !success);
      }
      if (success) {
        node.classList.add(success);
      }
    }
    nodes() {
      return this.dom.queryAllGlobal(this.options.handleDom || this.triggerSelector);
    }
  };
  var FAIL_REFRESH_MS = 1200;
  var FORM_ERROR_EVENT = "xq.form.error";
  var BaseCaptcha = class {
    constructor(adapter, hooks, options = {}) {
      this.adapter = adapter;
      this.hooks = hooks;
      this.successHideTimer = null;
      this.pendingSuccessLabel = false;
      this.failRefreshTimer = null;
      this.formErrorHandler = null;
      this.disposed = false;
      this.outcome = {
        onSuccess: (result, round) => this.handleSuccess(result, round),
        onFailure: (message, round) => this.handleFail(message, round)
      };
      this.options = resolveOptions(hooks.defaultOptions, options);
      this.dom = new Dom();
      this.state = new RoundState(hooks.type);
      this.callbacks = new Callbacks(hooks.logPrefix);
      this.tokens = new TokenStore();
      this.rounds = new RoundController(hooks.type);
      this.loading = new Loading(this.dom, hooks.loading);
      const rounds = this.rounds;
      const context = {
        dom: this.dom,
        state: this.state,
        options: this.options,
        type: hooks.type,
        loading: this.loading,
        get roundId() {
          return rounds.active?.roundId ?? null;
        },
        get phase() {
          return rounds.phase;
        },
        acceptsInput: () => this.state.imgLoaded && rounds.phase === "ready",
        commit: () => this.commit(),
        setHint: (text2) => this.dialog.setHint(text2),
        emitRefresh: () => this.emitRefresh()
      };
      this.adapter.bindContext(context);
      this.dialog = new CaptchaDialog(
        this.dom,
        hooks.shell,
        {
          onUserClose: () => {
            this.callbacks.emit("close");
            this.hide();
          },
          onShown: () => this.adapter.onShown(),
          onRefresh: () => this.refresh()
        }
      );
      this.trigger = new Trigger(this.dom, this.options, hooks.trigger.classes, hooks.trigger.selector);
      this.guard = new FormGuard(this.dom, this.options);
      this.transport = createTransport(this.options);
      this.dataClient = new DataClient(this.options, this.transport, hooks.type);
      this.submitter = new Submitter(this.options, this.transport, this.outcome);
    }
    init(options) {
      if (this.disposed) {
        return this;
      }
      if (options) {
        Object.assign(this.options, resolveOptions(this.hooks.defaultOptions, options));
        this.transport = createTransport(this.options);
        this.dataClient = new DataClient(this.options, this.transport, this.hooks.type);
        this.submitter = new Submitter(this.options, this.transport, this.outcome);
      }
      this.dom.setRoot(this.adapter.buildModal(this.options));
      this.dialog.mount();
      this.dialog.applyTheme(this.options.theme);
      this.dialog.setType(this.hooks.type);
      this.adapter.attach();
      this.trigger.bind(() => this.show());
      this.bindFormError();
      this.guard.mount();
      return this;
    }
    show() {
      if (this.disposed) {
        return;
      }
      this.clearTimers();
      this.state.beginRound();
      this.tokens.revoke();
      this.adapter.reset();
      this.guard.block();
      this.trigger.showPlaceholder();
      this.dialog.hideOk();
      this.dialog.open();
      this.refresh();
      this.callbacks.emit("show");
    }
    hide() {
      if (this.disposed) {
        return;
      }
      this.adapter.suspend();
      this.rounds.idle();
      this.clearSuccessTimer();
      this.flushSuccessLabel();
      this.dialog.close();
      this.callbacks.emit("hide");
    }
    /** 成功文案落回触发按钮——只在弹窗真正关掉的那一刻。 */
    flushSuccessLabel() {
      if (!this.pendingSuccessLabel) {
        return;
      }
      this.pendingSuccessLabel = false;
      this.trigger.showSuccess();
    }
    refresh() {
      if (this.disposed) {
        return;
      }
      this.clearFailTimer();
      this.state.beginRefresh();
      this.adapter.prepareRefresh();
      const round = this.rounds.begin();
      this.dataClient.load(round.signal).then((data) => {
        if (this.invalid(round)) {
          return;
        }
        this.rounds.ready(round, data.challenge_id ?? null);
        return this.adapter.render(data);
      }).catch((error) => {
        if (this.invalid(round) || isAbortError(error)) {
          return;
        }
        console.error(`${this.hooks.logPrefix}: \u83B7\u53D6\u9A8C\u8BC1\u7801\u5931\u8D25`, error);
        this.rounds.fail(round);
        this.adapter.onDataError();
        const reason = error instanceof Error ? error.message : this.options.failText;
        this.dialog.show(reason, false);
        this.tokens.revoke();
        this.guard.block();
        this.callbacks.emit("fail", reason);
      });
    }
    reset() {
      if (this.disposed) {
        return this;
      }
      this.hide();
      this.clearTimers();
      this.state.beginRound();
      this.tokens.revoke();
      this.guard.block();
      this.trigger.showPlaceholder();
      this.refresh();
      this.callbacks.emit("reset");
      return this;
    }
    result() {
      return this.tokens.passed;
    }
    getToken() {
      return this.tokens.token;
    }
    getCaptchaType() {
      return this.state.type;
    }
    setTheme(theme) {
      if (this.disposed) {
        return this;
      }
      this.options.theme = theme || "auto";
      this.dialog.applyTheme(this.options.theme);
      return this;
    }
    onSuccess(fn) {
      this.callbacks.set("success", fn);
      return this;
    }
    onFail(fn) {
      this.callbacks.set("fail", fn);
      return this;
    }
    onClose(fn) {
      this.callbacks.set("close", fn);
      return this;
    }
    onShow(fn) {
      this.callbacks.set("show", fn);
      return this;
    }
    onHide(fn) {
      this.callbacks.set("hide", fn);
      return this;
    }
    onRefresh(fn) {
      this.callbacks.set("refresh", fn);
      return this;
    }
    onReset(fn) {
      this.callbacks.set("reset", fn);
      return this;
    }
    dispose() {
      if (this.disposed) {
        return;
      }
      this.disposed = true;
      this.clearTimers();
      this.rounds.dispose();
      this.adapter.detach();
      this.adapter.destroy();
      this.trigger.detach();
      this.dialog.dispose();
      this.guard.dispose();
      if (this.formErrorHandler) {
        document.removeEventListener(FORM_ERROR_EVENT, this.formErrorHandler);
        this.formErrorHandler = null;
      }
      this.callbacks.clear();
    }
    /** 是否已经不再接受这一轮的结果（dispose 或已被更新的轮次取代）。 */
    invalid(round) {
      return this.disposed || !this.rounds.isCurrent(round);
    }
    /**
     * 适配器在作答完成时调用：取答案、挂本轮 challenge_id、进入 submitting 并提交。
     * 状态机拒绝重复提交，因此交互层连点不会打出两次请求。
     */
    commit() {
      if (this.disposed) {
        return;
      }
      const round = this.rounds.active;
      if (!round) {
        return;
      }
      const answer = this.adapter.collectAnswer();
      if (!answer || !this.rounds.submitting(round)) {
        return;
      }
      this.submitter.submit(buildCheckPayload(answer, round.challengeId), round);
    }
    emitRefresh() {
      if (this.disposed) {
        return;
      }
      this.callbacks.emit("refresh", this.hooks.type, false);
    }
    handleSuccess(result, round) {
      if (this.invalid(round) || !this.rounds.settle(round, true)) {
        return;
      }
      this.tokens.grant(result.token);
      this.pendingSuccessLabel = true;
      this.dialog.show(this.options.successText, true);
      this.guard.sync(this.getToken());
      this.clearSuccessTimer();
      this.successHideTimer = window.setTimeout(() => {
        this.successHideTimer = null;
        this.hide();
      }, this.options.successHideMs);
      this.callbacks.emit("success", this.getToken());
    }
    handleFail(message, round) {
      if (this.invalid(round) || !this.rounds.settle(round, false)) {
        return;
      }
      this.tokens.revoke();
      this.guard.block();
      this.adapter.markFailures();
      this.dialog.shake();
      this.dialog.show(message, false);
      this.trigger.showFail();
      this.callbacks.emit("fail", message);
      this.clearFailTimer();
      this.failRefreshTimer = window.setTimeout(() => {
        this.failRefreshTimer = null;
        if (this.disposed) {
          return;
        }
        this.adapter.beforeRefresh();
        this.refresh();
      }, FAIL_REFRESH_MS);
    }
    bindFormError() {
      if (this.formErrorHandler) {
        return;
      }
      this.formErrorHandler = (event) => {
        if (!this.guard.owns(event.target)) {
          return;
        }
        try {
          this.reset();
        } catch (error) {
          console.error(`${this.hooks.logPrefix}: \u8868\u5355\u5931\u8D25\u590D\u4F4D\u5F02\u5E38`, error);
        }
      };
      document.addEventListener(FORM_ERROR_EVENT, this.formErrorHandler);
    }
    clearTimers() {
      this.clearSuccessTimer();
      this.clearFailTimer();
    }
    clearSuccessTimer() {
      if (this.successHideTimer !== null) {
        clearTimeout(this.successHideTimer);
        this.successHideTimer = null;
      }
    }
    clearFailTimer() {
      if (this.failRefreshTimer !== null) {
        clearTimeout(this.failRefreshTimer);
        this.failRefreshTimer = null;
      }
    }
  };

  // src/captcha/core/options.ts
  var DEFAULT_OPTIONS = {
    ...BASE_OPTIONS,
    hintText: "\u8BF7\u8F93\u5165\u56FE\u4E2D\u7684\u5B57\u7B26",
    codePlaceholder: "\u8BF7\u8F93\u5165\u5B57\u7B26",
    submitText: "\u786E\u5B9A",
    emptyText: "\u8BF7\u5148\u8F93\u5165\u9A8C\u8BC1\u7801"
  };
  function resolveOptions2(overrides = {}) {
    return resolveOptions(DEFAULT_OPTIONS, overrides);
  }

  // src/captcha/core/selectors.ts
  var SEL = {
    /** 唯一公开的触发选择器，宿主页面按此放置触发元素。 */
    trigger: ".xq-captcha",
    /** Bootstrap 模态框根节点（含 .modal / .fade）。 */
    modal: "#xq-image-captcha-modal",
    /** 模态框内容盒，抖动动画作用在这里，避开 Bootstrap 对 dialog 的 transform。 */
    content: ".xq-image-captcha-modal .modal-content",
    /** 验证码图片画布。 */
    image: ".xq-captcha-image",
    /** 加载遮罩。 */
    loading: ".xq-captcha-loading",
    /** 提示条（Bootstrap alert-primary）。 */
    hint: ".xq-captcha-hint",
    /** 字符输入框。 */
    code: ".xq-captcha-code",
    /** 提交作答的按钮。 */
    submit: ".xq-captcha-submit",
    /** 成功 / 失败反馈条（Bootstrap alert）。 */
    msgError: ".xq-captcha-message--error",
    msgOk: ".xq-captcha-message--ok",
    /** 刷新按钮（Bootstrap btn）。 */
    refresh: ".xq-captcha-refresh"
  };
  var CLS = {
    /** 触发器上的呼吸点动画。 */
    triggerPulse: "xq-captcha-pulse",
    /** 模态内容盒的失败抖动。 */
    shake: "xq-captcha-shake",
    /** 加载失败态。 */
    loadingError: "xq-captcha-loading-error",
    /** 隐藏工具类：loading 带 d-flex，必须用 d-none 覆盖而非 hidden 属性。 */
    hidden: "d-none",
    /** 空作答时的输入框错误态（Bootstrap 表单校验类）。 */
    invalid: "is-invalid",
    /** 图片可点击换一张时附加（仅 showRefresh 为真时渲染，指针才不会骗人）。 */
    imageRefresh: "xq-captcha-image-refresh"
  };
  var BOUND_ATTR = "xqImageCaptchaBound";

  // src/captcha/image/code-input.ts
  var CodeInput = class {
    constructor(ctx, options) {
      this.ctx = ctx;
      this.options = options;
    }
    ctx;
    options;
    enter = null;
    tap = null;
    typed = null;
    compose = null;
    /** 本轮应填字符数，来自后端 `char_count`；0 表示后端没给，只能手动提交。 */
    charCount = 0;
    /** 输入法合成中：此期间的 input 事件带的是候选未定的半截文本，提交必然错。 */
    composing = false;
    get input() {
      return this.ctx.dom.query(SEL.code);
    }
    /** 本轮作答内容（去首尾空白），空串表示未作答。 */
    get value() {
      return (this.input?.value ?? "").trim();
    }
    /**
     * 本轮提示文案、长度上限与提交方式。
     * 只有后端下发 char_count 才限长：长度口径由服务端定，前端限死会让正确答案输不进去。
     * 长度已知就填满即交并把「确定」藏掉（与点选 / 滑动包一致，它们本就没有提交按钮）；
     * 长度未知时提交时机无从判断，按钮留着作唯一出口。
     */
    expect(hint, length) {
      const input = this.input;
      if (!input) {
        return;
      }
      input.setAttribute("aria-label", hint);
      const max = Number(length) || 0;
      this.charCount = max;
      this.composing = false;
      this.ctx.dom.query(SEL.submit)?.classList.toggle(CLS.hidden, max > 0);
      if (max > 0) {
        input.maxLength = max;
      } else {
        input.removeAttribute("maxlength");
      }
    }
    attach() {
      const input = this.input;
      const button = this.ctx.dom.query(SEL.submit);
      if (this.enter || this.tap) {
        return;
      }
      const submit = () => this.submit();
      if (input) {
        this.enter = (event) => {
          if (event.key !== "Enter") {
            return;
          }
          event.preventDefault();
          submit();
        };
        this.typed = () => {
          this.clearInvalid();
          if (!this.composing) {
            this.commitIfFull();
          }
        };
        this.compose = (event) => {
          this.composing = event.type === "compositionstart";
          if (event.type === "compositionend") {
            this.clearInvalid();
            this.commitIfFull();
          }
        };
        input.addEventListener("keydown", this.enter);
        input.addEventListener("input", this.typed);
        input.addEventListener("compositionstart", this.compose);
        input.addEventListener("compositionend", this.compose);
      }
      if (button) {
        this.tap = submit;
        button.addEventListener("click", this.tap);
      }
    }
    detach() {
      const input = this.input;
      const button = this.ctx.dom.query(SEL.submit);
      if (input && this.enter) {
        input.removeEventListener("keydown", this.enter);
      }
      if (input && this.typed) {
        input.removeEventListener("input", this.typed);
      }
      if (input && this.compose) {
        input.removeEventListener("compositionstart", this.compose);
        input.removeEventListener("compositionend", this.compose);
      }
      if (button && this.tap) {
        button.removeEventListener("click", this.tap);
      }
      this.enter = null;
      this.tap = null;
      this.typed = null;
      this.compose = null;
    }
    /** 换图 / 复位：清掉本轮输入与错误态。 */
    reset() {
      const input = this.input;
      if (input) {
        input.value = "";
      }
      this.composing = false;
      this.clearInvalid();
    }
    /** 校验失败：红框标出输入框，本轮输入留着，便于看清自己错在哪（随后自动换图会清空）。 */
    markInvalid() {
      this.input?.classList.add(CLS.invalid);
    }
    /** 图片就绪后调用：弹窗已挡住页面，直接聚焦输入框省掉一次点击。 */
    focus() {
      this.input?.focus();
    }
    /** 空作答反馈：把提示条改成本地文案并聚焦，不打后端。 */
    submit() {
      if (!this.ctx.acceptsInput()) {
        return;
      }
      const input = this.input;
      if (this.value === "") {
        this.ctx.setHint(this.options.emptyText);
        input?.classList.add(CLS.invalid);
        input?.focus();
        return;
      }
      this.ctx.commit();
    }
    /** 填满即交：提交后进 submitting，内核的 acceptsInput() 自然挡住后续输入再触发。 */
    commitIfFull() {
      if (this.charCount <= 0 || this.value.length < this.charCount) {
        return;
      }
      this.submit();
    }
    clearInvalid() {
      this.input?.classList.remove(CLS.invalid);
    }
  };

  // src/captcha/ui/template.ts
  var TITLE_ID = "xq-image-captcha-modal-title";
  var LOADING_SPEC = {
    selector: SEL.loading,
    spinnerClass: "spinner-border spinner-border-sm text-primary",
    srLabel: "\u52A0\u8F7D\u4E2D...",
    errorClass: CLS.loadingError,
    hiddenClass: CLS.hidden
  };
  function buildStage(options) {
    const stage = el("div", "xq-captcha-stage position-relative w-100");
    const loading = el(
      "div",
      `${SEL.loading.slice(1)} position-absolute top-0 start-0 w-100 h-100 z-3 d-flex align-items-center justify-content-center rounded ${CLS.hidden}`,
      { role: "status" }
    );
    const image = el("canvas", `${SEL.image.slice(1)} d-block w-100 h-auto rounded`, {
      width: String(DEFAULT_BG.width),
      height: String(DEFAULT_BG.height),
      "aria-label": "\u9A8C\u8BC1\u7801\u56FE\u7247"
    });
    if (options.showRefresh) {
      image.classList.add(CLS.imageRefresh);
      image.setAttribute("title", "\u70B9\u51FB\u5237\u65B0\u9A8C\u8BC1\u7801");
    }
    stage.append(loading, image);
    return stage;
  }
  function buildCodeRow(options) {
    const group = el("div", "input-group mt-2");
    const input = el("input", `form-control ${SEL.code.slice(1)}`, {
      type: "text",
      autocomplete: "off",
      autocapitalize: "off",
      autocorrect: "off",
      spellcheck: "false",
      enterkeyhint: "done",
      "aria-label": options.hintText,
      placeholder: options.codePlaceholder
    });
    const submit = el("button", `btn btn-primary ${SEL.submit.slice(1)}`, { type: "button" });
    submit.textContent = options.submitText;
    group.append(input, submit);
    return group;
  }
  function buildHint(options) {
    const hint = el("div", `alert alert-primary ${SEL.hint.slice(1)} small text-center mt-2 mb-0`, { role: "status" });
    hint.textContent = options.hintText;
    return hint;
  }
  function shellSpec(options) {
    const stage = buildStage(options);
    return {
      id: SEL.modal.slice(1),
      kind: "image",
      rootClass: "xq-captcha-modal xq-image-captcha-modal",
      rootAttrs: {
        tabindex: "-1",
        "aria-labelledby": TITLE_ID,
        "aria-hidden": "true"
      },
      title: "\u5B89\u5168\u9A8C\u8BC1",
      titleId: TITLE_ID,
      // 关闭按钮走 Bootstrap 的 data-bs-dismiss，hide.bs.modal 由 core 上报为用户关闭。
      close: { mode: "dismiss" },
      body: { top: [stage, buildHint(options), buildCodeRow(options)] },
      // 类名里的 xq-captcha-message 是各类型包共用的浮层规则；绝对定位后 mt-* 不参与布局，故不带。
      messages: {
        container: stage,
        error: `alert alert-danger fade xq-captcha-message ${SEL.msgError.slice(1)} small text-center mb-0`,
        ok: `alert alert-success fade xq-captcha-message ${SEL.msgOk.slice(1)} small text-center mb-0`
      },
      footerClass: "xq-captcha-footer",
      copyrightClass: "xq-captcha-copyright me-auto text-secondary small text-decoration-none",
      refresh: {
        class: `btn btn-sm btn-outline-secondary ${SEL.refresh.slice(1)}`,
        text: "\u21BB",
        title: "\u5237\u65B0"
      }
    };
  }
  function buildModal(options) {
    return buildModalShell(options, shellSpec(options));
  }

  // src/captcha/image-captcha.ts
  var HOOKS = {
    logPrefix: "xq-image-captcha",
    type: "image",
    defaultOptions: resolveOptions2({}),
    shell: {
      modal: SEL.modal,
      content: SEL.content,
      shakeClass: CLS.shake,
      messages: { msgOk: SEL.msgOk, msgError: SEL.msgError },
      refresh: SEL.refresh,
      hint: SEL.hint,
      boundAttr: BOUND_ATTR
    },
    loading: LOADING_SPEC,
    // 通过态沿用实心 btn-success（摘掉 btn-outline-primary），呼吸点类名是本包自有的。
    trigger: {
      selector: SEL.trigger,
      classes: { ripple: CLS.triggerPulse, success: "btn-success", successSolid: true }
    }
  };
  var ImageAdapter = class extends CanvasAdapter {
    input;
    bindContext(ctx) {
      super.bindContext(ctx);
      this.canvas = new CanvasSurface(ctx.dom, ctx.state, { selectors: [SEL.image], hide: "visibility" });
      this.input = new CodeInput(ctx, ctx.options);
    }
    buildModal() {
      return buildModal(this.ctx.options);
    }
    attach() {
      super.attach();
      this.input.attach();
    }
    detach() {
      super.detach();
      this.input.detach();
    }
    reset() {
      this.input.reset();
    }
    /** 换图前：清掉本轮输入与红框，收起旧图并亮出遮罩（默认实现会漏掉画布清理）。 */
    prepareRefresh() {
      this.input.reset();
      this.clearCanvas();
    }
    /**
     * 画布以 `.w-100` 铺满模态内容盒，`scale` 取决于弹窗真正定稿后的显示宽度：
     * 首绘时 Bootstrap 还没补滚动条宽度，折算基准会偏，`shown` 之后重测一次才对。
     */
    onShown() {
      this.canvas.measure();
    }
    async render(data) {
      const hint = data.hint ?? this.ctx.options.hintText;
      this.input.expect(hint, data.char_count);
      this.ctx.setHint(hint);
      const image = await this.paintBackground(data);
      if (!image) {
        return;
      }
      this.markReady();
      this.input.focus();
    }
    /** 空作答返回 null，内核据此跳过提交与状态迁移。 */
    collectAnswer() {
      const code = this.input.value;
      return code === "" ? null : { code };
    }
    markFailures() {
      this.input.markInvalid();
    }
    /** 本轮已输入的字符。 */
    getCode() {
      return this.input.value;
    }
    /**
     * 提交在途或本轮已通过时不许换图：`refresh()` 会中止本轮请求，
     * 已经打出去的正确答案会被白白丢掉，用户得重输一遍。
     */
    get locked() {
      const phase = this.ctx.phase;
      return phase === "submitting" || phase === "passed";
    }
  };
  var ImageCaptcha = class extends BaseCaptcha {
    constructor(options = {}) {
      super(new ImageAdapter(), HOOKS, options);
    }
    /** 除了内核的绑定，再接上「点图片换一张」——宿主登录页沿用多年的肌肉记忆。 */
    init(options) {
      super.init(options);
      if (this.options.showRefresh) {
        this.dialog.bindButton(SEL.image, () => {
          if (!this.adapter.locked) {
            this.refresh();
          }
        });
      }
      return this;
    }
    /** 本轮已输入的字符，供宿主演示与自测查看。 */
    getCode() {
      return this.adapter.getCode();
    }
  };

  // src/captcha/index.ts
  var imageCaptcha = new ImageCaptcha();
  function installGlobal(instance = imageCaptcha) {
    window.xqImageCaptcha = instance;
    return instance;
  }

  // src/ts/index.ts
  if (typeof window !== "undefined") {
    window.xqImageCaptcha = imageCaptcha;
  }
})();
/*! Bundled license information:

bootstrap/js/dist/dom/data.js:
  (*!
    * Bootstrap data.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/util/index.js:
  (*!
    * Bootstrap index.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/dom/event-handler.js:
  (*!
    * Bootstrap event-handler.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/dom/manipulator.js:
  (*!
    * Bootstrap manipulator.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/util/config.js:
  (*!
    * Bootstrap config.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/base-component.js:
  (*!
    * Bootstrap base-component.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/dom/selector-engine.js:
  (*!
    * Bootstrap selector-engine.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/util/backdrop.js:
  (*!
    * Bootstrap backdrop.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/util/component-functions.js:
  (*!
    * Bootstrap component-functions.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/util/focustrap.js:
  (*!
    * Bootstrap focustrap.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/util/scrollbar.js:
  (*!
    * Bootstrap scrollbar.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

bootstrap/js/dist/modal.js:
  (*!
    * Bootstrap modal.js v5.3.9 (https://getbootstrap.com/)
    * Copyright 2011-2026 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
    * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
    *)

xq-captcha-core/dist/logic.mjs:
xq-captcha-core/dist/index.mjs:
  (*!
   * xq-captcha-core v2.3.0 (https://xqkeji.cn/)
   * Author xqkeji.cn
   * LICENSE AGPL-3.0-only
   * Copyright 2026 xqkeji.cn
   *)
*/
