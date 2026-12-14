"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _shallowEqual = _interopRequireDefault(require("./utils/shallowEqual"));
var _series = _interopRequireDefault(require("./utils/series"));
var _whilst = _interopRequireDefault(require("./utils/whilst"));
var _throttle = _interopRequireDefault(require("./utils/throttle"));
var _uniqueId = _interopRequireDefault(require("./utils/uniqueId"));
var _innerSize = require("./utils/innerSize");
var _excluded = ["children", "text", "style", "min", "max", "mode", "forceWidth", "forceSingleModeWidth", "throttle", "autoResize", "onReady"];
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function assertElementFitsWidth(el, width) {
  // -1: temporary bugfix, will be refactored soon
  return el.scrollWidth - 1 <= width;
}
function assertElementFitsHeight(el, height) {
  // -1: temporary bugfix, will be refactored soon
  return el.scrollHeight - 1 <= height;
}
function noop() {}
var TextFit = exports["default"] = /*#__PURE__*/function (_React$Component) {
  function TextFit(props) {
    var _this;
    _classCallCheck(this, TextFit);
    _this = _callSuper(this, TextFit, [props]);
    _defineProperty(_this, "state", {
      fontSize: null,
      ready: false
    });
    _defineProperty(_this, "handleWindowResize", function () {
      _this.process();
    });
    if ('perfectFit' in props) {
      console.warn('TextFit property perfectFit has been removed.');
    }
    _this.handleWindowResize = (0, _throttle["default"])(_this.handleWindowResize, props.throttle);
    return _this;
  }
  _inherits(TextFit, _React$Component);
  return _createClass(TextFit, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var autoResize = this.props.autoResize;
      if (autoResize) {
        window.addEventListener('resize', this.handleWindowResize);
      }
      this.process();
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      var ready = this.state.ready;
      if (!ready) return;
      if ((0, _shallowEqual["default"])(this.props, prevProps)) return;
      this.process();
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      var autoResize = this.props.autoResize;
      if (autoResize) {
        window.removeEventListener('resize', this.handleWindowResize);
      }
      // Setting a new pid will cancel all running processes
      this.pid = (0, _uniqueId["default"])();
    }
  }, {
    key: "process",
    value: function process() {
      var _this2 = this;
      var _this$props = this.props,
        min = _this$props.min,
        max = _this$props.max,
        mode = _this$props.mode,
        forceSingleModeWidth = _this$props.forceSingleModeWidth,
        onReady = _this$props.onReady;
      var el = this._parent;
      var wrapper = this._child;
      var originalWidth = (0, _innerSize.innerWidth)(el);
      var originalHeight = (0, _innerSize.innerHeight)(el);
      if (originalHeight <= 0 || isNaN(originalHeight)) {
        console.warn('Can not process element without height. Make sure the element is displayed and has a static height.');
        return;
      }
      if (originalWidth <= 0 || isNaN(originalWidth)) {
        console.warn('Can not process element without width. Make sure the element is displayed and has a static width.');
        return;
      }
      var pid = (0, _uniqueId["default"])();
      this.pid = pid;
      var shouldCancelProcess = function shouldCancelProcess() {
        return pid !== _this2.pid;
      };
      var testPrimary = mode === 'multi' ? function () {
        return assertElementFitsHeight(wrapper, originalHeight);
      } : function () {
        return assertElementFitsWidth(wrapper, originalWidth);
      };
      var testSecondary = mode === 'multi' ? function () {
        return assertElementFitsWidth(wrapper, originalWidth);
      } : function () {
        return assertElementFitsHeight(wrapper, originalHeight);
      };
      var mid;
      var low = min;
      var high = max;
      this.setState({
        ready: false
      });
      (0, _series["default"])([
      // Step 1:
      // Binary search to fit the element's height (multi line) / width (single line)
      function (stepCallback) {
        return (0, _whilst["default"])(function () {
          return low <= high;
        }, function (whilstCallback) {
          if (shouldCancelProcess()) return whilstCallback(true);
          mid = parseInt((low + high) / 2, 10);
          _this2.setState({
            fontSize: mid
          }, function () {
            if (shouldCancelProcess()) return whilstCallback(true);
            if (testPrimary()) low = mid + 1;else high = mid - 1;
            return whilstCallback();
          });
        }, stepCallback);
      },
      // Step 2:
      // Binary search to fit the element's width (multi line) / height (single line)
      // If mode is single and forceSingleModeWidth is true, skip this step
      // in order to not fit the elements height and decrease the width
      function (stepCallback) {
        if (mode === 'single' && forceSingleModeWidth) return stepCallback();
        if (testSecondary()) return stepCallback();
        low = min;
        high = mid;
        return (0, _whilst["default"])(function () {
          return low < high;
        }, function (whilstCallback) {
          if (shouldCancelProcess()) return whilstCallback(true);
          mid = parseInt((low + high) / 2, 10);
          _this2.setState({
            fontSize: mid
          }, function () {
            if (pid !== _this2.pid) return whilstCallback(true);
            if (testSecondary()) low = mid + 1;else high = mid - 1;
            return whilstCallback();
          });
        }, stepCallback);
      },
      // Step 3
      // Limits
      function (stepCallback) {
        // We break the previous loop without updating mid for the final time,
        // so we do it here:
        mid = Math.min(low, high);

        // Ensure we hit the user-supplied limits
        mid = Math.max(mid, min);
        mid = Math.min(mid, max);

        // Sanity check:
        mid = Math.max(mid, 0);
        if (shouldCancelProcess()) return stepCallback(true);
        _this2.setState({
          fontSize: mid
        }, stepCallback);
      }], function (err) {
        // err will be true, if another process was triggered
        if (err || shouldCancelProcess()) return;
        _this2.setState({
          ready: true
        }, function () {
          return onReady(mid);
        });
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this3 = this;
      var _this$props2 = this.props,
        children = _this$props2.children,
        text = _this$props2.text,
        style = _this$props2.style,
        min = _this$props2.min,
        max = _this$props2.max,
        mode = _this$props2.mode,
        forceWidth = _this$props2.forceWidth,
        forceSingleModeWidth = _this$props2.forceSingleModeWidth,
        throttle = _this$props2.throttle,
        autoResize = _this$props2.autoResize,
        onReady = _this$props2.onReady,
        props = _objectWithoutProperties(_this$props2, _excluded);
      var _this$state = this.state,
        fontSize = _this$state.fontSize,
        ready = _this$state.ready;
      var finalStyle = _objectSpread(_objectSpread({}, style), {}, {
        fontSize: fontSize
      });
      var wrapperStyle = {
        display: ready ? 'block' : 'inline-block'
      };
      if (mode === 'single') wrapperStyle.whiteSpace = 'nowrap';
      return /*#__PURE__*/_react["default"].createElement("div", _extends({
        ref: function ref(c) {
          return _this3._parent = c;
        },
        style: finalStyle
      }, props), /*#__PURE__*/_react["default"].createElement("div", {
        ref: function ref(c) {
          return _this3._child = c;
        },
        style: wrapperStyle
      }, text && typeof children === 'function' ? ready ? children(text) : text : children));
    }
  }]);
}(_react["default"].Component);
TextFit.propTypes = {
  children: _propTypes["default"].node,
  text: _propTypes["default"].string,
  min: _propTypes["default"].number,
  max: _propTypes["default"].number,
  mode: _propTypes["default"].oneOf(['single', 'multi']),
  forceSingleModeWidth: _propTypes["default"].bool,
  throttle: _propTypes["default"].number,
  onReady: _propTypes["default"].func
};
TextFit.defaultProps = {
  min: 1,
  max: 100,
  mode: 'multi',
  forceSingleModeWidth: true,
  throttle: 50,
  autoResize: true,
  onReady: noop
};