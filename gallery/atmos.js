const kt = "srgb", Yn = "srgb-linear", $i = "linear", nt = "srgb";
const hs = "300 es";
class Kn {
  /**
   * Adds the given event listener to the given event type.
   *
   * @param {string} type - The type of event to listen to.
   * @param {Function} listener - The function that gets called when the event is fired.
   */
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  /**
   * Returns `true` if the given event listener has been added to the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to check.
   * @return {boolean} Whether the given event listener has been added to the given event type.
   */
  hasEventListener(e, t) {
    const n = this._listeners;
    return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  /**
   * Removes the given event listener from the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to remove.
   */
  removeEventListener(e, t) {
    const n = this._listeners;
    if (n === void 0) return;
    const r = n[e];
    if (r !== void 0) {
      const s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  /**
   * Dispatches an event object.
   *
   * @param {Object} event - The event that gets fired.
   */
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      const r = n.slice(0);
      for (let s = 0, o = r.length; s < o; s++)
        r[s].call(this, e);
      e.target = null;
    }
  }
}
const Mt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let fs = 1234567;
const di = Math.PI / 180, vi = 180 / Math.PI;
function Jn() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Mt[i & 255] + Mt[i >> 8 & 255] + Mt[i >> 16 & 255] + Mt[i >> 24 & 255] + "-" + Mt[e & 255] + Mt[e >> 8 & 255] + "-" + Mt[e >> 16 & 15 | 64] + Mt[e >> 24 & 255] + "-" + Mt[t & 63 | 128] + Mt[t >> 8 & 255] + "-" + Mt[t >> 16 & 255] + Mt[t >> 24 & 255] + Mt[n & 255] + Mt[n >> 8 & 255] + Mt[n >> 16 & 255] + Mt[n >> 24 & 255]).toLowerCase();
}
function He(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function Kr(i, e) {
  return (i % e + e) % e;
}
function aa(i, e, t, n, r) {
  return n + (i - e) * (r - n) / (t - e);
}
function la(i, e, t) {
  return i !== e ? (t - i) / (e - i) : 0;
}
function pi(i, e, t) {
  return (1 - t) * i + t * e;
}
function ca(i, e, t, n) {
  return pi(i, e, 1 - Math.exp(-t * n));
}
function ua(i, e = 1) {
  return e - Math.abs(Kr(i, e * 2) - e);
}
function ha(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * (3 - 2 * i));
}
function fa(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * i * (i * (i * 6 - 15) + 10));
}
function da(i, e) {
  return i + Math.floor(Math.random() * (e - i + 1));
}
function pa(i, e) {
  return i + Math.random() * (e - i);
}
function ma(i) {
  return i * (0.5 - Math.random());
}
function ga(i) {
  i !== void 0 && (fs = i);
  let e = fs += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function va(i) {
  return i * di;
}
function _a(i) {
  return i * vi;
}
function xa(i) {
  return (i & i - 1) === 0 && i !== 0;
}
function ya(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}
function Ma(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function Sa(i, e, t, n, r) {
  const s = Math.cos, o = Math.sin, a = s(t / 2), l = o(t / 2), c = s((e + n) / 2), u = o((e + n) / 2), h = s((e - n) / 2), f = o((e - n) / 2), d = s((n - e) / 2), g = o((n - e) / 2);
  switch (r) {
    case "XYX":
      i.set(a * u, l * h, l * f, a * c);
      break;
    case "YZY":
      i.set(l * f, a * u, l * h, a * c);
      break;
    case "ZXZ":
      i.set(l * h, l * f, a * u, a * c);
      break;
    case "XZX":
      i.set(a * u, l * g, l * d, a * c);
      break;
    case "YXY":
      i.set(l * d, a * u, l * g, a * c);
      break;
    case "ZYZ":
      i.set(l * g, l * d, a * u, a * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + r);
  }
}
function Wn(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Tt(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const zt = {
  DEG2RAD: di,
  RAD2DEG: vi,
  /**
   * Generate a [UUID]{@link https://en.wikipedia.org/wiki/Universally_unique_identifier}
   * (universally unique identifier).
   *
   * @static
   * @method
   * @return {string} The UUID.
   */
  generateUUID: Jn,
  /**
   * Clamps the given value between min and max.
   *
   * @static
   * @method
   * @param {number} value - The value to clamp.
   * @param {number} min - The min value.
   * @param {number} max - The max value.
   * @return {number} The clamped value.
   */
  clamp: He,
  /**
   * Computes the Euclidean modulo of the given parameters that
   * is `( ( n % m ) + m ) % m`.
   *
   * @static
   * @method
   * @param {number} n - The first parameter.
   * @param {number} m - The second parameter.
   * @return {number} The Euclidean modulo.
   */
  euclideanModulo: Kr,
  /**
   * Performs a linear mapping from range `<a1, a2>` to range `<b1, b2>`
   * for the given value.
   *
   * @static
   * @method
   * @param {number} x - The value to be mapped.
   * @param {number} a1 - Minimum value for range A.
   * @param {number} a2 - Maximum value for range A.
   * @param {number} b1 - Minimum value for range B.
   * @param {number} b2 - Maximum value for range B.
   * @return {number} The mapped value.
   */
  mapLinear: aa,
  /**
   * Returns the percentage in the closed interval `[0, 1]` of the given value
   * between the start and end point.
   *
   * @static
   * @method
   * @param {number} x - The start point
   * @param {number} y - The end point.
   * @param {number} value - A value between start and end.
   * @return {number} The interpolation factor.
   */
  inverseLerp: la,
  /**
   * Returns a value linearly interpolated from two known points based on the given interval -
   * `t = 0` will return `x` and `t = 1` will return `y`.
   *
   * @static
   * @method
   * @param {number} x - The start point
   * @param {number} y - The end point.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {number} The interpolated value.
   */
  lerp: pi,
  /**
   * Smoothly interpolate a number from `x` to `y` in  a spring-like manner using a delta
   * time to maintain frame rate independent movement. For details, see
   * [Frame rate independent damping using lerp]{@link http://www.rorydriscoll.com/2016/03/07/frame-rate-independent-damping-using-lerp/}.
   *
   * @static
   * @method
   * @param {number} x - The current point.
   * @param {number} y - The target point.
   * @param {number} lambda - A higher lambda value will make the movement more sudden,
   * and a lower value will make the movement more gradual.
   * @param {number} dt - Delta time in seconds.
   * @return {number} The interpolated value.
   */
  damp: ca,
  /**
   * Returns a value that alternates between `0` and the given `length` parameter.
   *
   * @static
   * @method
   * @param {number} x - The value to pingpong.
   * @param {number} [length=1] - The positive value the function will pingpong to.
   * @return {number} The alternated value.
   */
  pingpong: ua,
  /**
   * Returns a value in the range `[0,1]` that represents the percentage that `x` has
   * moved between `min` and `max`, but smoothed or slowed down the closer `x` is to
   * the `min` and `max`.
   *
   * See [Smoothstep]{@link http://en.wikipedia.org/wiki/Smoothstep} for more details.
   *
   * @static
   * @method
   * @param {number} x - The value to evaluate based on its position between min and max.
   * @param {number} min - The min value. Any x value below min will be `0`.
   * @param {number} max - The max value. Any x value above max will be `1`.
   * @return {number} The alternated value.
   */
  smoothstep: ha,
  /**
   * A [variation on smoothstep]{@link https://en.wikipedia.org/wiki/Smoothstep#Variations}
   * that has zero 1st and 2nd order derivatives at x=0 and x=1.
   *
   * @static
   * @method
   * @param {number} x - The value to evaluate based on its position between min and max.
   * @param {number} min - The min value. Any x value below min will be `0`.
   * @param {number} max - The max value. Any x value above max will be `1`.
   * @return {number} The alternated value.
   */
  smootherstep: fa,
  /**
   * Returns a random integer from `<low, high>` interval.
   *
   * @static
   * @method
   * @param {number} low - The lower value boundary.
   * @param {number} high - The upper value boundary
   * @return {number} A random integer.
   */
  randInt: da,
  /**
   * Returns a random float from `<low, high>` interval.
   *
   * @static
   * @method
   * @param {number} low - The lower value boundary.
   * @param {number} high - The upper value boundary
   * @return {number} A random float.
   */
  randFloat: pa,
  /**
   * Returns a random integer from `<-range/2, range/2>` interval.
   *
   * @static
   * @method
   * @param {number} range - Defines the value range.
   * @return {number} A random float.
   */
  randFloatSpread: ma,
  /**
   * Returns a deterministic pseudo-random float in the interval `[0, 1]`.
   *
   * @static
   * @method
   * @param {number} [s] - The integer seed.
   * @return {number} A random float.
   */
  seededRandom: ga,
  /**
   * Converts degrees to radians.
   *
   * @static
   * @method
   * @param {number} degrees - A value in degrees.
   * @return {number} The converted value in radians.
   */
  degToRad: va,
  /**
   * Converts radians to degrees.
   *
   * @static
   * @method
   * @param {number} radians - A value in radians.
   * @return {number} The converted value in degrees.
   */
  radToDeg: _a,
  /**
   * Returns `true` if the given number is a power of two.
   *
   * @static
   * @method
   * @param {number} value - The value to check.
   * @return {boolean} Whether the given number is a power of two or not.
   */
  isPowerOfTwo: xa,
  /**
   * Returns the smallest power of two that is greater than or equal to the given number.
   *
   * @static
   * @method
   * @param {number} value - The value to find a POT for.
   * @return {number} The smallest power of two that is greater than or equal to the given number.
   */
  ceilPowerOfTwo: ya,
  /**
   * Returns the largest power of two that is less than or equal to the given number.
   *
   * @static
   * @method
   * @param {number} value - The value to find a POT for.
   * @return {number} The largest power of two that is less than or equal to the given number.
   */
  floorPowerOfTwo: Ma,
  /**
   * Sets the given quaternion from the [Intrinsic Proper Euler Angles]{@link https://en.wikipedia.org/wiki/Euler_angles}
   * defined by the given angles and order.
   *
   * Rotations are applied to the axes in the order specified by order:
   * rotation by angle `a` is applied first, then by angle `b`, then by angle `c`.
   *
   * @static
   * @method
   * @param {Quaternion} q - The quaternion to set.
   * @param {number} a - The rotation applied to the first axis, in radians.
   * @param {number} b - The rotation applied to the second axis, in radians.
   * @param {number} c - The rotation applied to the third axis, in radians.
   * @param {('XYX'|'XZX'|'YXY'|'YZY'|'ZXZ'|'ZYZ')} order - A string specifying the axes order.
   */
  setQuaternionFromProperEuler: Sa,
  /**
   * Normalizes the given value according to the given typed array.
   *
   * @static
   * @method
   * @param {number} value - The float value in the range `[0,1]` to normalize.
   * @param {TypedArray} array - The typed array that defines the data type of the value.
   * @return {number} The normalize value.
   */
  normalize: Tt,
  /**
   * Denormalizes the given value according to the given typed array.
   *
   * @static
   * @method
   * @param {number} value - The value to denormalize.
   * @param {TypedArray} array - The typed array that defines the data type of the value.
   * @return {number} The denormalize (float) value in the range `[0,1]`.
   */
  denormalize: Wn
};
class be {
  /**
   * Constructs a new 2D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   */
  constructor(e = 0, t = 0) {
    be.prototype.isVector2 = !0, this.x = e, this.y = t;
  }
  /**
   * Alias for {@link Vector2#x}.
   *
   * @type {number}
   */
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  /**
   * Alias for {@link Vector2#y}.
   *
   * @type {number}
   */
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @return {Vector2} A reference to this vector.
   */
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector2} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @param {number} value - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector2} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector2} v - The vector to copy.
   * @return {Vector2} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector2} v - The vector to add.
   * @return {Vector2} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector2} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector2} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector2} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector2} v - The vector to subtract.
   * @return {Vector2} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector2} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector2} v - The vector to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector2} v - The vector to divide.
   * @return {Vector2} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector2} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Multiplies this vector (with an implicit 1 as the 3rd component) by
   * the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {Vector2} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
  }
  /**
   * If this vector's x or y value is greater than the given vector's x or y
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is less than the given vector's x or y
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is greater than the max vector's x or y
   * value, it is replaced by the corresponding value.
   * If this vector's x or y value is less than the min vector's x or y value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector2} min - The minimum x and y values.
   * @param {Vector2} max - The maximum x and y values in the desired range.
   * @return {Vector2} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = He(this.x, e.x, t.x), this.y = He(this.y, e.y, t.y), this;
  }
  /**
   * If this vector's x or y values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x or y values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = He(this.x, e, t), this.y = He(this.y, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(He(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector2} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x and y = -y.
   *
   * @return {Vector2} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the cross product with.
   * @return {number} The result of the cross product.
   */
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Computes the angle in radians of this vector with respect to the positive x-axis.
   *
   * @return {number} The angle in radians.
   */
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector2} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(He(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector2} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector2} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector2} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector2} v1 - The first vector.
   * @param {Vector2} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector2} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]` and y
   * value to be `array[ offset + 1 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector2} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector2} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  /**
   * Rotates this vector around the given center by the given angle.
   *
   * @param {Vector2} center - The point around which to rotate.
   * @param {number} angle - The angle to rotate, in radians.
   * @return {Vector2} A reference to this vector.
   */
  rotateAround(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = this.x - e.x, o = this.y - e.y;
    return this.x = s * n - o * r + e.x, this.y = s * r + o * n + e.y, this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Zn {
  /**
   * Constructs a new quaternion.
   *
   * @param {number} [x=0] - The x value of this quaternion.
   * @param {number} [y=0] - The y value of this quaternion.
   * @param {number} [z=0] - The z value of this quaternion.
   * @param {number} [w=1] - The w value of this quaternion.
   */
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
  }
  /**
   * Interpolates between two quaternions via SLERP. This implementation assumes the
   * quaternion data are managed  in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @param {number} t - The interpolation factor in the range `[0,1]`.
   * @see {@link Quaternion#slerp}
   */
  static slerpFlat(e, t, n, r, s, o, a) {
    let l = n[r + 0], c = n[r + 1], u = n[r + 2], h = n[r + 3];
    const f = s[o + 0], d = s[o + 1], g = s[o + 2], v = s[o + 3];
    if (a === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = u, e[t + 3] = h;
      return;
    }
    if (a === 1) {
      e[t + 0] = f, e[t + 1] = d, e[t + 2] = g, e[t + 3] = v;
      return;
    }
    if (h !== v || l !== f || c !== d || u !== g) {
      let m = 1 - a;
      const p = l * f + c * d + u * g + h * v, E = p >= 0 ? 1 : -1, M = 1 - p * p;
      if (M > Number.EPSILON) {
        const T = Math.sqrt(M), w = Math.atan2(T, p * E);
        m = Math.sin(m * w) / T, a = Math.sin(a * w) / T;
      }
      const x = a * E;
      if (l = l * m + f * x, c = c * m + d * x, u = u * m + g * x, h = h * m + v * x, m === 1 - a) {
        const T = 1 / Math.sqrt(l * l + c * c + u * u + h * h);
        l *= T, c *= T, u *= T, h *= T;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = u, e[t + 3] = h;
  }
  /**
   * Multiplies two quaternions. This implementation assumes the quaternion data are managed
   * in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @return {Array<number>} The destination array.
   * @see {@link Quaternion#multiplyQuaternions}.
   */
  static multiplyQuaternionsFlat(e, t, n, r, s, o) {
    const a = n[r], l = n[r + 1], c = n[r + 2], u = n[r + 3], h = s[o], f = s[o + 1], d = s[o + 2], g = s[o + 3];
    return e[t] = a * g + u * h + l * d - c * f, e[t + 1] = l * g + u * f + c * h - a * d, e[t + 2] = c * g + u * d + a * f - l * h, e[t + 3] = u * g - a * h - l * f - c * d, e;
  }
  /**
   * The x value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The y value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The z value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * The w value of this quaternion.
   *
   * @type {number}
   * @default 1
   */
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  /**
   * Sets the quaternion components.
   *
   * @param {number} x - The x value of this quaternion.
   * @param {number} y - The y value of this quaternion.
   * @param {number} z - The z value of this quaternion.
   * @param {number} w - The w value of this quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  set(e, t, n, r) {
    return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new quaternion with copied values from this instance.
   *
   * @return {Quaternion} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  /**
   * Copies the values of the given quaternion to this instance.
   *
   * @param {Quaternion} quaternion - The quaternion to copy.
   * @return {Quaternion} A reference to this quaternion.
   */
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the rotation specified by the given
   * Euler angles.
   *
   * @param {Euler} euler - The Euler angles.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromEuler(e, t = !0) {
    const n = e._x, r = e._y, s = e._z, o = e._order, a = Math.cos, l = Math.sin, c = a(n / 2), u = a(r / 2), h = a(s / 2), f = l(n / 2), d = l(r / 2), g = l(s / 2);
    switch (o) {
      case "XYZ":
        this._x = f * u * h + c * d * g, this._y = c * d * h - f * u * g, this._z = c * u * g + f * d * h, this._w = c * u * h - f * d * g;
        break;
      case "YXZ":
        this._x = f * u * h + c * d * g, this._y = c * d * h - f * u * g, this._z = c * u * g - f * d * h, this._w = c * u * h + f * d * g;
        break;
      case "ZXY":
        this._x = f * u * h - c * d * g, this._y = c * d * h + f * u * g, this._z = c * u * g + f * d * h, this._w = c * u * h - f * d * g;
        break;
      case "ZYX":
        this._x = f * u * h - c * d * g, this._y = c * d * h + f * u * g, this._z = c * u * g - f * d * h, this._w = c * u * h + f * d * g;
        break;
      case "YZX":
        this._x = f * u * h + c * d * g, this._y = c * d * h + f * u * g, this._z = c * u * g - f * d * h, this._w = c * u * h - f * d * g;
        break;
      case "XZY":
        this._x = f * u * h - c * d * g, this._y = c * d * h - f * u * g, this._z = c * u * g + f * d * h, this._w = c * u * h + f * d * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given axis and angle.
   *
   * @param {Vector3} axis - The normalized axis.
   * @param {number} angle - The angle in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromAxisAngle(e, t) {
    const n = t / 2, r = Math.sin(n);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromRotationMatrix(e) {
    const t = e.elements, n = t[0], r = t[4], s = t[8], o = t[1], a = t[5], l = t[9], c = t[2], u = t[6], h = t[10], f = n + a + h;
    if (f > 0) {
      const d = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / d, this._x = (u - l) * d, this._y = (s - c) * d, this._z = (o - r) * d;
    } else if (n > a && n > h) {
      const d = 2 * Math.sqrt(1 + n - a - h);
      this._w = (u - l) / d, this._x = 0.25 * d, this._y = (r + o) / d, this._z = (s + c) / d;
    } else if (a > h) {
      const d = 2 * Math.sqrt(1 + a - n - h);
      this._w = (s - c) / d, this._x = (r + o) / d, this._y = 0.25 * d, this._z = (l + u) / d;
    } else {
      const d = 2 * Math.sqrt(1 + h - n - a);
      this._w = (o - r) / d, this._x = (s + c) / d, this._y = (l + u) / d, this._z = 0.25 * d;
    }
    return this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion to the rotation required to rotate the direction vector
   * `vFrom` to the direction vector `vTo`.
   *
   * @param {Vector3} vFrom - The first (normalized) direction vector.
   * @param {Vector3} vTo - The second (normalized) direction vector.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  /**
   * Returns the angle between this quaternion and the given one in radians.
   *
   * @param {Quaternion} q - The quaternion to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    return 2 * Math.acos(Math.abs(He(this.dot(e), -1, 1)));
  }
  /**
   * Rotates this quaternion by a given angular step to the given quaternion.
   * The method ensures that the final quaternion will not overshoot `q`.
   *
   * @param {Quaternion} q - The target quaternion.
   * @param {number} step - The angular step in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  rotateTowards(e, t) {
    const n = this.angleTo(e);
    if (n === 0) return this;
    const r = Math.min(1, t / n);
    return this.slerp(e, r), this;
  }
  /**
   * Sets this quaternion to the identity quaternion; that is, to the
   * quaternion that represents "no rotation".
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  identity() {
    return this.set(0, 0, 0, 1);
  }
  /**
   * Inverts this quaternion via {@link Quaternion#conjugate}. The
   * quaternion is assumed to have unit length.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  invert() {
    return this.conjugate();
  }
  /**
   * Returns the rotational conjugate of this quaternion. The conjugate of a
   * quaternion represents the same rotation in the opposite direction about
   * the rotational axis.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  /**
   * Calculates the dot product of this quaternion and the given one.
   *
   * @param {Quaternion} v - The quaternion to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  /**
   * Computes the squared Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector. This can be useful if you are comparing the
   * lengths of two quaternions, as this is a slightly more efficient calculation than
   * {@link Quaternion#length}.
   *
   * @return {number} The squared Euclidean length.
   */
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  /**
   * Computes the Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector.
   *
   * @return {number} The Euclidean length.
   */
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  /**
   * Normalizes this quaternion - that is, calculated the quaternion that performs
   * the same rotation as this one, but has a length equal to `1`.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  /**
   * Multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  /**
   * Pre-multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  /**
   * Multiplies the given quaternions and stores the result in this instance.
   *
   * @param {Quaternion} a - The first quaternion.
   * @param {Quaternion} b - The second quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiplyQuaternions(e, t) {
    const n = e._x, r = e._y, s = e._z, o = e._w, a = t._x, l = t._y, c = t._z, u = t._w;
    return this._x = n * u + o * a + r * c - s * l, this._y = r * u + o * l + s * a - n * c, this._z = s * u + o * c + n * l - r * a, this._w = o * u - n * a - r * l - s * c, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between quaternions.
   *
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    const n = this._x, r = this._y, s = this._z, o = this._w;
    let a = o * e._w + n * e._x + r * e._y + s * e._z;
    if (a < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, a = -a) : this.copy(e), a >= 1)
      return this._w = o, this._x = n, this._y = r, this._z = s, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const d = 1 - t;
      return this._w = d * o + t * this._w, this._x = d * n + t * this._x, this._y = d * r + t * this._y, this._z = d * s + t * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), u = Math.atan2(c, a), h = Math.sin((1 - t) * u) / c, f = Math.sin(t * u) / c;
    return this._w = o * h + this._w * f, this._x = n * h + this._x * f, this._y = r * h + this._y * f, this._z = s * h + this._z * f, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between the given quaternions
   * and stores the result in this quaternion.
   *
   * @param {Quaternion} qa - The source quaternion.
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  /**
   * Sets this quaternion to a uniformly random, normalized quaternion.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), s = Math.sqrt(n);
    return this.set(
      r * Math.sin(e),
      r * Math.cos(e),
      s * Math.sin(t),
      s * Math.cos(t)
    );
  }
  /**
   * Returns `true` if this quaternion is equal with the given one.
   *
   * @param {Quaternion} quaternion - The quaternion to test for equality.
   * @return {boolean} Whether this quaternion is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  /**
   * Sets this quaternion's components from the given array.
   *
   * @param {Array<number>} array - An array holding the quaternion component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this quaternion to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The quaternion components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  /**
   * Sets the components of this quaternion from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
   * @param {number} index - The index into the attribute.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the
   * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
   *
   * @return {Array<number>} The serialized quaternion.
   */
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class D {
  /**
   * Constructs a new 3D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   */
  constructor(e = 0, t = 0, n = 0) {
    D.prototype.isVector3 = !0, this.x = e, this.y = t, this.z = n;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @return {Vector3} A reference to this vector.
   */
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector3} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @param {number} value - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector3} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3} v - The vector to copy.
   * @return {Vector3} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector3} v - The vector to add.
   * @return {Vector3} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector3} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector3|Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector3} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector3} v - The vector to subtract.
   * @return {Vector3} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector3} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector3} v - The vector to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  /**
   * Multiplies the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  /**
   * Applies the given Euler rotation to this vector.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Vector3} A reference to this vector.
   */
  applyEuler(e) {
    return this.applyQuaternion(ds.setFromEuler(e));
  }
  /**
   * Applies a rotation specified by an axis and an angle to this vector.
   *
   * @param {Vector3} axis - A normalized vector representing the rotation axis.
   * @param {number} angle - The angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  applyAxisAngle(e, t) {
    return this.applyQuaternion(ds.setFromAxisAngle(e, t));
  }
  /**
   * Multiplies this vector with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6] * r, this.y = s[1] * t + s[4] * n + s[7] * r, this.z = s[2] * t + s[5] * n + s[8] * r, this;
  }
  /**
   * Multiplies this vector by the given normal matrix and normalizes
   * the result.
   *
   * @param {Matrix3} m - The normal matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  /**
   * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
   * divides by perspective.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements, o = 1 / (s[3] * t + s[7] * n + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * n + s[8] * r + s[12]) * o, this.y = (s[1] * t + s[5] * n + s[9] * r + s[13]) * o, this.z = (s[2] * t + s[6] * n + s[10] * r + s[14]) * o, this;
  }
  /**
   * Applies the given Quaternion to this vector.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Vector3} A reference to this vector.
   */
  applyQuaternion(e) {
    const t = this.x, n = this.y, r = this.z, s = e.x, o = e.y, a = e.z, l = e.w, c = 2 * (o * r - a * n), u = 2 * (a * t - s * r), h = 2 * (s * n - o * t);
    return this.x = t + l * c + o * h - a * u, this.y = n + l * u + a * c - s * h, this.z = r + l * h + s * u - o * c, this;
  }
  /**
   * Projects this vector from world space into the camera's normalized
   * device coordinate (NDC) space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  /**
   * Unprojects this vector from the camera's normalized device coordinate (NDC)
   * space into world space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  /**
   * Transforms the direction of this vector by a matrix (the upper left 3 x 3
   * subset of the given 4x4 matrix and then normalizes the result.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Vector3} A reference to this vector.
   */
  transformDirection(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * n + s[8] * r, this.y = s[1] * t + s[5] * n + s[9] * r, this.z = s[2] * t + s[6] * n + s[10] * r, this.normalize();
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector3} v - The vector to divide.
   * @return {Vector3} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector3} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * If this vector's x, y or z value is greater than the given vector's x, y or z
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is less than the given vector's x, y or z
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is greater than the max vector's x, y or z
   * value, it is replaced by the corresponding value.
   * If this vector's x, y or z value is less than the min vector's x, y or z value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector3} min - The minimum x, y and z values.
   * @param {Vector3} max - The maximum x, y and z values in the desired range.
   * @return {Vector3} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = He(this.x, e.x, t.x), this.y = He(this.y, e.y, t.y), this.z = He(this.z, e.z, t.z), this;
  }
  /**
   * If this vector's x, y or z values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y or z values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = He(this.x, e, t), this.y = He(this.y, e, t), this.z = He(this.z, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(He(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector3} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
   *
   * @return {Vector3} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  // TODO lengthSquared?
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector3} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector3} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector3} v1 - The first vector.
   * @param {Vector3} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the cross product with.
   * @return {Vector3} The result of the cross product.
   */
  cross(e) {
    return this.crossVectors(this, e);
  }
  /**
   * Calculates the cross product of the given vectors and stores the result
   * in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  crossVectors(e, t) {
    const n = e.x, r = e.y, s = e.z, o = t.x, a = t.y, l = t.z;
    return this.x = r * l - s * a, this.y = s * o - n * l, this.z = n * a - r * o, this;
  }
  /**
   * Projects this vector onto the given one.
   *
   * @param {Vector3} v - The vector to project to.
   * @return {Vector3} A reference to this vector.
   */
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  /**
   * Projects this vector onto a plane by subtracting this
   * vector projected onto the plane's normal from this vector.
   *
   * @param {Vector3} planeNormal - The plane normal.
   * @return {Vector3} A reference to this vector.
   */
  projectOnPlane(e) {
    return cr.copy(this).projectOnVector(e), this.sub(cr);
  }
  /**
   * Reflects this vector off a plane orthogonal to the given normal vector.
   *
   * @param {Vector3} normal - The (normalized) normal vector.
   * @return {Vector3} A reference to this vector.
   */
  reflect(e) {
    return this.sub(cr.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector3} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(He(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector3} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
    return t * t + n * n + r * r;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {Spherical} s - The spherical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The phi angle in radians.
   * @param {number} theta - The theta angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  setFromSphericalCoords(e, t, n) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {Cylindrical} c - The cylindrical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} theta - The theta angle in radians.
   * @param {number} y - The y value.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  /**
   * Sets the vector components to the scale elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = r, this;
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  /**
   * Sets the vector components from the given Euler angles.
   *
   * @param {Euler} e - The Euler angles to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  /**
   * Sets the vector components from the RGB components of the
   * given color.
   *
   * @param {Color} c - The color to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector3} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
   * and z value to be `array[ offset + 2 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector3} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector3} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  /**
   * Sets this vector to a uniformly random point on a unit sphere.
   *
   * @return {Vector3} A reference to this vector.
   */
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const cr = /* @__PURE__ */ new D(), ds = /* @__PURE__ */ new Zn();
class ke {
  /**
   * Constructs a new 3x3 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   */
  constructor(e, t, n, r, s, o, a, l, c) {
    ke.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r, s, o, a, l, c);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @return {Matrix3} A reference to this matrix.
   */
  set(e, t, n, r, s, o, a, l, c) {
    const u = this.elements;
    return u[0] = e, u[1] = r, u[2] = a, u[3] = t, u[4] = s, u[5] = l, u[6] = n, u[7] = o, u[8] = c, this;
  }
  /**
   * Sets this matrix to the 3x3 identity matrix.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix3} m - The matrix to copy.
   * @return {Matrix3} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix3} A reference to this matrix.
   */
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  /**
   * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[4],
      t[8],
      t[1],
      t[5],
      t[9],
      t[2],
      t[6],
      t[10]
    ), this;
  }
  /**
   * Post-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 3x3 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix3} a - The first matrix.
   * @param {Matrix3} b - The second matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], u = n[4], h = n[7], f = n[2], d = n[5], g = n[8], v = r[0], m = r[3], p = r[6], E = r[1], M = r[4], x = r[7], T = r[2], w = r[5], R = r[8];
    return s[0] = o * v + a * E + l * T, s[3] = o * m + a * M + l * w, s[6] = o * p + a * x + l * R, s[1] = c * v + u * E + h * T, s[4] = c * m + u * M + h * w, s[7] = c * p + u * x + h * R, s[2] = f * v + d * E + g * T, s[5] = f * m + d * M + g * w, s[8] = f * p + d * x + g * R, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8];
    return t * o * u - t * a * c - n * s * u + n * a * l + r * s * c - r * o * l;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], h = u * o - a * c, f = a * l - u * s, d = c * s - o * l, g = t * h + n * f + r * d;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / g;
    return e[0] = h * v, e[1] = (r * c - u * n) * v, e[2] = (a * n - r * o) * v, e[3] = f * v, e[4] = (u * t - r * l) * v, e[5] = (r * s - a * t) * v, e[6] = d * v, e[7] = (n * l - c * t) * v, e[8] = (o * t - n * s) * v, this;
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  /**
   * Computes the normal matrix which is the inverse transpose of the upper
   * left 3x3 portion of the given 4x4 matrix.
   *
   * @param {Matrix4} matrix4 - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  /**
   * Transposes this matrix into the supplied array, and returns itself unchanged.
   *
   * @param {Array<number>} r - An array to store the transposed matrix elements.
   * @return {Matrix3} A reference to this matrix.
   */
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  /**
   * Sets the UV transform matrix from offset, repeat, rotation, and center.
   *
   * @param {number} tx - Offset x.
   * @param {number} ty - Offset y.
   * @param {number} sx - Repeat x.
   * @param {number} sy - Repeat y.
   * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
   * @param {number} cx - Center x of rotation.
   * @param {number} cy - Center y of rotation
   * @return {Matrix3} A reference to this matrix.
   */
  setUvTransform(e, t, n, r, s, o, a) {
    const l = Math.cos(s), c = Math.sin(s);
    return this.set(
      n * l,
      n * c,
      -n * (l * o + c * a) + o + e,
      -r * c,
      r * l,
      -r * (-c * o + l * a) + a + t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Scales this matrix with the given scalar values.
   *
   * @param {number} sx - The amount to scale in the X axis.
   * @param {number} sy - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  scale(e, t) {
    return this.premultiply(ur.makeScale(e, t)), this;
  }
  /**
   * Rotates this matrix by the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  rotate(e) {
    return this.premultiply(ur.makeRotation(-e)), this;
  }
  /**
   * Translates this matrix by the given scalar values.
   *
   * @param {number} tx - The amount to translate in the X axis.
   * @param {number} ty - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  translate(e, t) {
    return this.premultiply(ur.makeTranslation(e, t)), this;
  }
  // for 2D Transforms
  /**
   * Sets this matrix as a 2D translation transform.
   *
   * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(
      1,
      0,
      e.x,
      0,
      1,
      e.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      e,
      0,
      1,
      t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D rotational transformation.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  makeRotation(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      n,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D scale transform.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeScale(e, t) {
    return this.set(
      e,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix3} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 9; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix3} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix3} A clone of this instance.
   */
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const ur = /* @__PURE__ */ new ke();
function Eo(i) {
  for (let e = i.length - 1; e >= 0; --e)
    if (i[e] >= 65535) return !0;
  return !1;
}
function _i(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function ba() {
  const i = _i("canvas");
  return i.style.display = "block", i;
}
const ps = {};
function xi(i) {
  i in ps || (ps[i] = !0, console.warn(i));
}
function Ea(i, e, t) {
  return new Promise(function(n, r) {
    function s() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          r();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          n();
      }
    }
    setTimeout(s, t);
  });
}
const ms = /* @__PURE__ */ new ke().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), gs = /* @__PURE__ */ new ke().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function Ta() {
  const i = {
    enabled: !0,
    workingColorSpace: Yn,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(r, s, o) {
      return this.enabled === !1 || s === o || !s || !o || (this.spaces[s].transfer === nt && (r.r = nn(r.r), r.g = nn(r.g), r.b = nn(r.b)), this.spaces[s].primaries !== this.spaces[o].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === nt && (r.r = qn(r.r), r.g = qn(r.g), r.b = qn(r.b))), r;
    },
    workingToColorSpace: function(r, s) {
      return this.convert(r, this.workingColorSpace, s);
    },
    colorSpaceToWorking: function(r, s) {
      return this.convert(r, s, this.workingColorSpace);
    },
    getPrimaries: function(r) {
      return this.spaces[r].primaries;
    },
    getTransfer: function(r) {
      return r === "" ? $i : this.spaces[r].transfer;
    },
    getToneMappingMode: function(r) {
      return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
    },
    getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
      return r.fromArray(this.spaces[s].luminanceCoefficients);
    },
    define: function(r) {
      Object.assign(this.spaces, r);
    },
    // Internal APIs
    _getMatrix: function(r, s, o) {
      return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(r) {
      return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(r = this.workingColorSpace) {
      return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
    },
    // Deprecated
    fromWorkingColorSpace: function(r, s) {
      return xi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(r, s);
    },
    toWorkingColorSpace: function(r, s) {
      return xi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(r, s);
    }
  }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({
    [Yn]: {
      primaries: e,
      whitePoint: n,
      transfer: $i,
      toXYZ: ms,
      fromXYZ: gs,
      luminanceCoefficients: t,
      workingColorSpaceConfig: { unpackColorSpace: kt },
      outputColorSpaceConfig: { drawingBufferColorSpace: kt }
    },
    [kt]: {
      primaries: e,
      whitePoint: n,
      transfer: nt,
      toXYZ: ms,
      fromXYZ: gs,
      luminanceCoefficients: t,
      outputColorSpaceConfig: { drawingBufferColorSpace: kt }
    }
  }), i;
}
const Ke = /* @__PURE__ */ Ta();
function nn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function qn(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let Cn;
class wa {
  /**
   * Returns a data URI containing a representation of the given image.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
   * @param {string} [type='image/png'] - Indicates the image format.
   * @return {string} The data URI.
   */
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let n;
    if (e instanceof HTMLCanvasElement)
      n = e;
    else {
      Cn === void 0 && (Cn = _i("canvas")), Cn.width = e.width, Cn.height = e.height;
      const r = Cn.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), n = Cn;
    }
    return n.toDataURL(t);
  }
  /**
   * Converts the given sRGB image data to linear color space.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
   * @return {HTMLCanvasElement|Object} The converted image.
   */
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = _i("canvas");
      t.width = e.width, t.height = e.height;
      const n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      const r = n.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let o = 0; o < s.length; o++)
        s[o] = nn(s[o] / 255) * 255;
      return n.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let n = 0; n < t.length; n++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(nn(t[n] / 255) * 255) : t[n] = nn(t[n]);
      return {
        data: t,
        width: e.width,
        height: e.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let Aa = 0;
class Jr {
  /**
   * Constructs a new video texture.
   *
   * @param {any} [data=null] - The data definition of a texture.
   */
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Aa++ }), this.uuid = Jn(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  /**
   * Returns the dimensions of the source into the given target vector.
   *
   * @param {(Vector2|Vector3)} target - The target object the result is written into.
   * @return {(Vector2|Vector3)} The dimensions of the source.
   */
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : t instanceof VideoFrame ? e.set(t.displayHeight, t.displayWidth, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  /**
   * When the property is set to `true`, the engine allocates the memory
   * for the texture (if necessary) and triggers the actual texture upload
   * to the GPU next time the source is used.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Serializes the source into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized source.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0)
      return e.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let o = 0, a = r.length; o < a; o++)
          r[o].isDataTexture ? s.push(hr(r[o].image)) : s.push(hr(r[o]));
      } else
        s = hr(r);
      n.url = s;
    }
    return t || (e.images[this.uuid] = n), n;
  }
}
function hr(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? wa.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Ra = 0;
const fr = /* @__PURE__ */ new D();
class bt extends Kn {
  /**
   * Constructs a new texture.
   *
   * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(e = bt.DEFAULT_IMAGE, t = bt.DEFAULT_MAPPING, n = 1001, r = 1001, s = 1006, o = 1008, a = 1023, l = 1009, c = bt.DEFAULT_ANISOTROPY, u = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Ra++ }), this.uuid = Jn(), this.name = "", this.source = new Jr(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = r, this.magFilter = s, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new be(0, 0), this.repeat = new be(1, 1), this.center = new be(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new ke(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
  }
  /**
   * The width of the texture in pixels.
   */
  get width() {
    return this.source.getSize(fr).x;
  }
  /**
   * The height of the texture in pixels.
   */
  get height() {
    return this.source.getSize(fr).y;
  }
  /**
   * The depth of the texture in pixels.
   */
  get depth() {
    return this.source.getSize(fr).z;
  }
  /**
   * The image object holding the texture data.
   *
   * @type {?Object}
   */
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  /**
   * Updates the texture transformation matrix from the from the properties {@link Texture#offset},
   * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
   */
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  /**
   * Adds a range of data in the data texture to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Returns a new texture with copied values from this instance.
   *
   * @return {Texture} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {Texture} source - The texture to copy.
   * @return {Texture} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  /**
   * Sets this texture's properties based on `values`.
   * @param {Object} values - A container with texture parameters.
   */
  setValues(e) {
    for (const t in e) {
      const n = e[t];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const r = this[t];
      if (r === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
    }
  }
  /**
   * Serializes the texture into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized texture.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.7,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Texture#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Transforms the given uv vector with the textures uv transformation matrix.
   *
   * @param {Vector2} uv - The uv vector.
   * @return {Vector2} The transformed uv vector.
   */
  transformUv(e) {
    if (this.mapping !== 300) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case 1e3:
          e.x = e.x - Math.floor(e.x);
          break;
        case 1001:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case 1e3:
          e.y = e.y - Math.floor(e.y);
          break;
        case 1001:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  /**
   * Setting this property to `true` indicates the engine the texture
   * must be updated in the next render. This triggers a texture upload
   * to the GPU and ensures correct texture parameter configuration.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  /**
   * Setting this property to `true` indicates the engine the PMREM
   * must be regenerated.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
bt.DEFAULT_IMAGE = null;
bt.DEFAULT_MAPPING = 300;
bt.DEFAULT_ANISOTROPY = 1;
class Qe {
  /**
   * Constructs a new 4D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   * @param {number} [w=1] - The w value of this vector.
   */
  constructor(e = 0, t = 0, n = 0, r = 1) {
    Qe.prototype.isVector4 = !0, this.x = e, this.y = t, this.z = n, this.w = r;
  }
  /**
   * Alias for {@link Vector4#z}.
   *
   * @type {number}
   */
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  /**
   * Alias for {@link Vector4#w}.
   *
   * @type {number}
   */
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @param {number} w - The value of the w component.
   * @return {Vector4} A reference to this vector.
   */
  set(e, t, n, r) {
    return this.x = e, this.y = t, this.z = n, this.w = r, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector4} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Sets the vector's w component to the given value
   *
   * @param {number} w - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setW(e) {
    return this.w = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @param {number} value - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @return {number} A vector component value.
   */
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector4} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3|Vector4} v - The vector to copy.
   * @return {Vector4} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector4} v - The vector to add.
   * @return {Vector4} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector4} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector4} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector4} v - The vector to subtract.
   * @return {Vector4} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector4} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector4} v - The vector to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  /**
   * Multiplies this vector with the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = this.w, o = e.elements;
    return this.x = o[0] * t + o[4] * n + o[8] * r + o[12] * s, this.y = o[1] * t + o[5] * n + o[9] * r + o[13] * s, this.z = o[2] * t + o[6] * n + o[10] * r + o[14] * s, this.w = o[3] * t + o[7] * n + o[11] * r + o[15] * s, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector4} v - The vector to divide.
   * @return {Vector4} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector4} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Sets the x, y and z components of this
   * vector to the quaternion's axis and w to the angle.
   *
   * @param {Quaternion} q - The Quaternion to set.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  /**
   * Sets the x, y and z components of this
   * vector to the axis of rotation and w to the angle.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromRotationMatrix(e) {
    let t, n, r, s;
    const l = e.elements, c = l[0], u = l[4], h = l[8], f = l[1], d = l[5], g = l[9], v = l[2], m = l[6], p = l[10];
    if (Math.abs(u - f) < 0.01 && Math.abs(h - v) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(u + f) < 0.1 && Math.abs(h + v) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + d + p - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const M = (c + 1) / 2, x = (d + 1) / 2, T = (p + 1) / 2, w = (u + f) / 4, R = (h + v) / 4, L = (g + m) / 4;
      return M > x && M > T ? M < 0.01 ? (n = 0, r = 0.707106781, s = 0.707106781) : (n = Math.sqrt(M), r = w / n, s = R / n) : x > T ? x < 0.01 ? (n = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(x), n = w / r, s = L / r) : T < 0.01 ? (n = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(T), n = R / s, r = L / s), this.set(n, r, s, t), this;
    }
    let E = Math.sqrt((m - g) * (m - g) + (h - v) * (h - v) + (f - u) * (f - u));
    return Math.abs(E) < 1e-3 && (E = 1), this.x = (m - g) / E, this.y = (h - v) / E, this.z = (f - u) / E, this.w = Math.acos((c + d + p - 1) / 2), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
   * value, it is replaced by the corresponding value.
   * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector4} min - The minimum x, y and z values.
   * @param {Vector4} max - The maximum x, y and z values in the desired range.
   * @return {Vector4} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = He(this.x, e.x, t.x), this.y = He(this.y, e.y, t.y), this.z = He(this.z, e.z, t.z), this.w = He(this.w, e.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y, z or w values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = He(this.x, e, t), this.y = He(this.y, e, t), this.z = He(this.z, e, t), this.w = He(this.w, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(He(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector4} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
   *
   * @return {Vector4} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector4} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector4} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector4} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector4} v1 - The first vector.
   * @param {Vector4} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector4} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
   * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector4} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector4} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Ca extends Kn {
  /**
   * Render target options.
   *
   * @typedef {Object} RenderTarget~Options
   * @property {boolean} [generateMipmaps=false] - Whether to generate mipmaps or not.
   * @property {number} [magFilter=LinearFilter] - The mag filter.
   * @property {number} [minFilter=LinearFilter] - The min filter.
   * @property {number} [format=RGBAFormat] - The texture format.
   * @property {number} [type=UnsignedByteType] - The texture type.
   * @property {?string} [internalFormat=null] - The texture's internal format.
   * @property {number} [wrapS=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [wrapT=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [anisotropy=1] - The texture's anisotropy value.
   * @property {string} [colorSpace=NoColorSpace] - The texture's color space.
   * @property {boolean} [depthBuffer=true] - Whether to allocate a depth buffer or not.
   * @property {boolean} [stencilBuffer=false] - Whether to allocate a stencil buffer or not.
   * @property {boolean} [resolveDepthBuffer=true] - Whether to resolve the depth buffer or not.
   * @property {boolean} [resolveStencilBuffer=true] - Whether  to resolve the stencil buffer or not.
   * @property {?Texture} [depthTexture=null] - Reference to a depth texture.
   * @property {number} [samples=0] - The MSAA samples count.
   * @property {number} [count=1] - Defines the number of color attachments . Must be at least `1`.
   * @property {number} [depth=1] - The texture depth.
   * @property {boolean} [multiview=false] - Whether this target is used for multiview rendering.
   */
  /**
   * Constructs a new render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: 1006,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1,
      depth: 1,
      multiview: !1
    }, n), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new Qe(0, 0, e, t), this.scissorTest = !1, this.viewport = new Qe(0, 0, e, t);
    const r = { width: e, height: t, depth: n.depth }, s = new bt(r);
    this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = s.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview;
  }
  _setTextureOptions(e = {}) {
    const t = {
      minFilter: 1006,
      generateMipmaps: !1,
      flipY: !1,
      internalFormat: null
    };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++)
      this.textures[n].setValues(t);
  }
  /**
   * The texture representing the default color attachment.
   *
   * @type {Texture}
   */
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  /**
   * Instead of saving the depth in a renderbuffer, a texture
   * can be used instead which is useful for further processing
   * e.g. in context of post-processing.
   *
   * @type {?DepthTexture}
   * @default null
   */
  get depthTexture() {
    return this._depthTexture;
  }
  /**
   * Sets the size of this render target.
   *
   * @param {number} width - The width.
   * @param {number} height - The height.
   * @param {number} [depth=1] - The depth.
   */
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let r = 0, s = this.textures.length; r < s; r++)
        this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n, this.textures[r].isArrayTexture = this.textures[r].image.depth > 1;
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  /**
   * Returns a new render target with copied values from this instance.
   *
   * @return {RenderTarget} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the settings of the given render target. This is a structural copy so
   * no resources are shared between render targets after the copy. That includes
   * all MRT textures and the depth texture.
   *
   * @param {RenderTarget} source - The render target to copy.
   * @return {RenderTarget} A reference to this instance.
   */
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      const r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new Jr(r);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires RenderTarget#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Dt extends Ca {
  /**
   * Constructs a new 3D render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = !0;
  }
}
class To extends bt {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  /**
   * Describes that a specific layer of the texture needs to be updated.
   * Normally when {@link Texture#needsUpdate} is set to `true`, the
   * entire data texture array is sent to the GPU. Marking specific
   * layers will only transmit subsets of all mipmaps associated with a
   * specific depth in the array which is often much more performant.
   *
   * @param {number} layerIndex - The layer index that should be updated.
   */
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  /**
   * Resets the layer updates registry.
   */
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Zr extends bt {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Tn {
  /**
   * Constructs a new bounding box.
   *
   * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
   * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
   */
  constructor(e = new D(1 / 0, 1 / 0, 1 / 0), t = new D(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  /**
   * Sets the lower and upper boundaries of this box.
   * Please note that this method only copies the values from the given objects.
   *
   * @param {Vector3} min - The lower boundary of the box.
   * @param {Vector3} max - The upper boundary of the box.
   * @return {Box3} A reference to this bounding box.
   */
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<number>} array - An array holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3)
      this.expandByPoint(Vt.fromArray(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++)
      this.expandByPoint(Vt.fromBufferAttribute(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
   * @return {Box3} A reference to this bounding box.
   */
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  /**
   * Centers this box on the given center vector and sets this box's width, height and
   * depth to the given size values.
   *
   * @param {Vector3} center - The center of the box.
   * @param {Vector3} size - The x, y and z dimensions of the box.
   * @return {Box3} A reference to this bounding box.
   */
  setFromCenterAndSize(e, t) {
    const n = Vt.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  /**
   * Computes the world-axis-aligned bounding box for the given 3D object
   * (including its children), accounting for the object's, and children's,
   * world transforms. The function may result in a larger box than strictly necessary.
   *
   * @param {Object3D} object - The 3D object to compute the bounding box for.
   * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
   * world-axis-aligned bounding box at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  /**
   * Returns a new box with copied values from this instance.
   *
   * @return {Box3} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given box to this instance.
   *
   * @param {Box3} box - The box to copy.
   * @return {Box3} A reference to this bounding box.
   */
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  /**
   * Makes this box empty which means in encloses a zero space in 3D.
   *
   * @return {Box3} A reference to this bounding box.
   */
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  /**
   * Returns true if this box includes zero points within its bounds.
   * Note that a box with equal lower and upper bounds still includes one
   * point, the one both bounds share.
   *
   * @return {boolean} Whether this box is empty or not.
   */
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  /**
   * Returns the center point of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The center point.
   */
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  /**
   * Returns the dimensions of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The size.
   */
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  /**
   * Expands the boundaries of this box to include the given point.
   *
   * @param {Vector3} point - The point that should be included by the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  /**
   * Expands this box equilaterally by the given vector. The width of this
   * box will be expanded by the x component of the vector in both
   * directions. The height of this box will be expanded by the y component of
   * the vector in both directions. The depth of this box will be
   * expanded by the z component of the vector in both directions.
   *
   * @param {Vector3} vector - The vector that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  /**
   * Expands each dimension of the box by the given scalar. If negative, the
   * dimensions of the box will be contracted.
   *
   * @param {number} scalar - The scalar value that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  /**
   * Expands the boundaries of this box to include the given 3D object and
   * its children, accounting for the object's, and children's, world
   * transforms. The function may result in a larger box than strictly
   * necessary (unless the precise parameter is set to true).
   *
   * @param {Object3D} object - The 3D object that should expand the bounding box.
   * @param {boolean} precise - If set to `true`, the method expands the bounding box
   * as little as necessary at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const n = e.geometry;
    if (n !== void 0) {
      const s = n.getAttribute("position");
      if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0)
        for (let o = 0, a = s.count; o < a; o++)
          e.isMesh === !0 ? e.getVertexPosition(o, Vt) : Vt.fromBufferAttribute(s, o), Vt.applyMatrix4(e.matrixWorld), this.expandByPoint(Vt);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Mi.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Mi.copy(n.boundingBox)), Mi.applyMatrix4(e.matrixWorld), this.union(Mi);
    }
    const r = e.children;
    for (let s = 0, o = r.length; s < o; s++)
      this.expandByObject(r[s], t);
    return this;
  }
  /**
   * Returns `true` if the given point lies within or on the boundaries of this box.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the bounding box contains the given point or not.
   */
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  /**
   * Returns `true` if this bounding box includes the entirety of the given bounding box.
   * If this box and the given one are identical, this function also returns `true`.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box contains the given bounding box or not.
   */
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  /**
   * Returns a point as a proportion of this box's width, height and depth.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A point as a proportion of this box's width, height and depth.
   */
  getParameter(e, t) {
    return t.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  /**
   * Returns `true` if the given bounding box intersects with this bounding box.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with this bounding box.
   */
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  /**
   * Returns `true` if the given bounding sphere intersects with this bounding box.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
   */
  intersectsSphere(e) {
    return this.clampPoint(e.center, Vt), Vt.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  /**
   * Returns `true` if the given plane intersects with this bounding box.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether the given plane intersects with this bounding box.
   */
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  /**
   * Returns `true` if the given triangle intersects with this bounding box.
   *
   * @param {Triangle} triangle - The triangle to test.
   * @return {boolean} Whether the given triangle intersects with this bounding box.
   */
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ri), Si.subVectors(this.max, ri), Pn.subVectors(e.a, ri), Dn.subVectors(e.b, ri), Ln.subVectors(e.c, ri), ln.subVectors(Dn, Pn), cn.subVectors(Ln, Dn), gn.subVectors(Pn, Ln);
    let t = [
      0,
      -ln.z,
      ln.y,
      0,
      -cn.z,
      cn.y,
      0,
      -gn.z,
      gn.y,
      ln.z,
      0,
      -ln.x,
      cn.z,
      0,
      -cn.x,
      gn.z,
      0,
      -gn.x,
      -ln.y,
      ln.x,
      0,
      -cn.y,
      cn.x,
      0,
      -gn.y,
      gn.x,
      0
    ];
    return !dr(t, Pn, Dn, Ln, Si) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !dr(t, Pn, Dn, Ln, Si)) ? !1 : (bi.crossVectors(ln, cn), t = [bi.x, bi.y, bi.z], dr(t, Pn, Dn, Ln, Si));
  }
  /**
   * Clamps the given point within the bounds of this box.
   *
   * @param {Vector3} point - The point to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  /**
   * Returns the euclidean distance from any edge of this box to the specified point. If
   * the given point lies inside of this box, the distance will be `0`.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The euclidean distance.
   */
  distanceToPoint(e) {
    return this.clampPoint(e, Vt).distanceTo(e);
  }
  /**
   * Returns a bounding sphere that encloses this bounding box.
   *
   * @param {Sphere} target - The target sphere that is used to store the method's result.
   * @return {Sphere} The bounding sphere that encloses this bounding box.
   */
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Vt).length() * 0.5), e;
  }
  /**
   * Computes the intersection of this bounding box and the given one, setting the upper
   * bound of this box to the lesser of the two boxes' upper bounds and the
   * lower bound of this box to the greater of the two boxes' lower bounds. If
   * there's no overlap, makes this box empty.
   *
   * @param {Box3} box - The bounding box to intersect with.
   * @return {Box3} A reference to this bounding box.
   */
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  /**
   * Computes the union of this box and another and the given one, setting the upper
   * bound of this box to the greater of the two boxes' upper bounds and the
   * lower bound of this box to the lesser of the two boxes' lower bounds.
   *
   * @param {Box3} box - The bounding box that will be unioned with this instance.
   * @return {Box3} A reference to this bounding box.
   */
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  /**
   * Transforms this bounding box by the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Box3} A reference to this bounding box.
   */
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Kt[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Kt[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Kt[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Kt[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Kt[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Kt[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Kt[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Kt[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Kt), this);
  }
  /**
   * Adds the given offset to both the upper and lower bounds of this bounding box,
   * effectively moving it in 3D space.
   *
   * @param {Vector3} offset - The offset that should be used to translate the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  /**
   * Returns `true` if this bounding box is equal with the given one.
   *
   * @param {Box3} box - The box to test for equality.
   * @return {boolean} Whether this bounding box is equal with the given one.
   */
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      min: this.min.toArray(),
      max: this.max.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @param {Object} json - The serialized json to set the box from.
   * @return {Box3} A reference to this bounding box.
   */
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const Kt = [
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D()
], Vt = /* @__PURE__ */ new D(), Mi = /* @__PURE__ */ new Tn(), Pn = /* @__PURE__ */ new D(), Dn = /* @__PURE__ */ new D(), Ln = /* @__PURE__ */ new D(), ln = /* @__PURE__ */ new D(), cn = /* @__PURE__ */ new D(), gn = /* @__PURE__ */ new D(), ri = /* @__PURE__ */ new D(), Si = /* @__PURE__ */ new D(), bi = /* @__PURE__ */ new D(), vn = /* @__PURE__ */ new D();
function dr(i, e, t, n, r) {
  for (let s = 0, o = i.length - 3; s <= o; s += 3) {
    vn.fromArray(i, s);
    const a = r.x * Math.abs(vn.x) + r.y * Math.abs(vn.y) + r.z * Math.abs(vn.z), l = e.dot(vn), c = t.dot(vn), u = n.dot(vn);
    if (Math.max(-Math.max(l, c, u), Math.min(l, c, u)) > a)
      return !1;
  }
  return !0;
}
const Pa = /* @__PURE__ */ new Tn(), si = /* @__PURE__ */ new D(), pr = /* @__PURE__ */ new D();
class wn {
  /**
   * Constructs a new sphere.
   *
   * @param {Vector3} [center=(0,0,0)] - The center of the sphere
   * @param {number} [radius=-1] - The radius of the sphere.
   */
  constructor(e = new D(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  /**
   * Sets the sphere's components by copying the given values.
   *
   * @param {Vector3} center - The center.
   * @param {number} radius - The radius.
   * @return {Sphere} A reference to this sphere.
   */
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  /**
   * Computes the minimum bounding sphere for list of points.
   * If the optional center point is given, it is used as the sphere's
   * center. Otherwise, the center of the axis-aligned bounding box
   * encompassing the points is calculated.
   *
   * @param {Array<Vector3>} points - A list of points in 3D space.
   * @param {Vector3} [optionalCenter] - The center of the sphere.
   * @return {Sphere} A reference to this sphere.
   */
  setFromPoints(e, t) {
    const n = this.center;
    t !== void 0 ? n.copy(t) : Pa.setFromPoints(e).getCenter(n);
    let r = 0;
    for (let s = 0, o = e.length; s < o; s++)
      r = Math.max(r, n.distanceToSquared(e[s]));
    return this.radius = Math.sqrt(r), this;
  }
  /**
   * Copies the values of the given sphere to this instance.
   *
   * @param {Sphere} sphere - The sphere to copy.
   * @return {Sphere} A reference to this sphere.
   */
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  /**
   * Returns `true` if the sphere is empty (the radius set to a negative number).
   *
   * Spheres with a radius of `0` contain only their center point and are not
   * considered to be empty.
   *
   * @return {boolean} Whether this sphere is empty or not.
   */
  isEmpty() {
    return this.radius < 0;
  }
  /**
   * Makes this sphere empty which means in encloses a zero space in 3D.
   *
   * @return {Sphere} A reference to this sphere.
   */
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  /**
   * Returns `true` if this sphere contains the given point inclusive of
   * the surface of the sphere.
   *
   * @param {Vector3} point - The point to check.
   * @return {boolean} Whether this sphere contains the given point or not.
   */
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  /**
   * Returns the closest distance from the boundary of the sphere to the
   * given point. If the sphere contains the point, the distance will
   * be negative.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The distance to the point.
   */
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  /**
   * Returns `true` if this sphere intersects with the given one.
   *
   * @param {Sphere} sphere - The sphere to test.
   * @return {boolean} Whether this sphere intersects with the given one or not.
   */
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  /**
   * Returns `true` if this sphere intersects with the given box.
   *
   * @param {Box3} box - The box to test.
   * @return {boolean} Whether this sphere intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  /**
   * Returns `true` if this sphere intersects with the given plane.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether this sphere intersects with the given plane or not.
   */
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  /**
   * Clamps a point within the sphere. If the point is outside the sphere, it
   * will clamp it to the closest point on the edge of the sphere. Points
   * already inside the sphere will not be affected.
   *
   * @param {Vector3} point - The plane to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    const n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  /**
   * Returns a bounding box that encloses this sphere.
   *
   * @param {Box3} target - The target box that is used to store the method's result.
   * @return {Box3} The bounding box that encloses this sphere.
   */
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  /**
   * Transforms this sphere with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Sphere} A reference to this sphere.
   */
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  /**
   * Translates the sphere's center by the given offset.
   *
   * @param {Vector3} offset - The offset.
   * @return {Sphere} A reference to this sphere.
   */
  translate(e) {
    return this.center.add(e), this;
  }
  /**
   * Expands the boundaries of this sphere to include the given point.
   *
   * @param {Vector3} point - The point to include.
   * @return {Sphere} A reference to this sphere.
   */
  expandByPoint(e) {
    if (this.isEmpty())
      return this.center.copy(e), this.radius = 0, this;
    si.subVectors(e, this.center);
    const t = si.lengthSq();
    if (t > this.radius * this.radius) {
      const n = Math.sqrt(t), r = (n - this.radius) * 0.5;
      this.center.addScaledVector(si, r / n), this.radius += r;
    }
    return this;
  }
  /**
   * Expands this sphere to enclose both the original sphere and the given sphere.
   *
   * @param {Sphere} sphere - The sphere to include.
   * @return {Sphere} A reference to this sphere.
   */
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (pr.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(si.copy(e.center).add(pr)), this.expandByPoint(si.copy(e.center).sub(pr))), this);
  }
  /**
   * Returns `true` if this sphere is equal with the given one.
   *
   * @param {Sphere} sphere - The sphere to test for equality.
   * @return {boolean} Whether this bounding sphere is equal with the given one.
   */
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  /**
   * Returns a new sphere with copied values from this instance.
   *
   * @return {Sphere} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      radius: this.radius,
      center: this.center.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @param {Object} json - The serialized json to set the sphere from.
   * @return {Box3} A reference to this bounding sphere.
   */
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
const Jt = /* @__PURE__ */ new D(), mr = /* @__PURE__ */ new D(), Ei = /* @__PURE__ */ new D(), un = /* @__PURE__ */ new D(), gr = /* @__PURE__ */ new D(), Ti = /* @__PURE__ */ new D(), vr = /* @__PURE__ */ new D();
class Qr {
  /**
   * Constructs a new ray.
   *
   * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
   * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
   */
  constructor(e = new D(), t = new D(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  /**
   * Sets the ray's components by copying the given values.
   *
   * @param {Vector3} origin - The origin.
   * @param {Vector3} direction - The direction.
   * @return {Ray} A reference to this ray.
   */
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  /**
   * Copies the values of the given ray to this instance.
   *
   * @param {Ray} ray - The ray to copy.
   * @return {Ray} A reference to this ray.
   */
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  /**
   * Returns a vector that is located at a given distance along this ray.
   *
   * @param {number} t - The distance along the ray to retrieve a position for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A position on the ray.
   */
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  /**
   * Adjusts the direction of the ray to point at the given vector in world space.
   *
   * @param {Vector3} v - The target position.
   * @return {Ray} A reference to this ray.
   */
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  /**
   * Shift the origin of this ray along its direction by the given distance.
   *
   * @param {number} t - The distance along the ray to interpolate.
   * @return {Ray} A reference to this ray.
   */
  recast(e) {
    return this.origin.copy(this.at(e, Jt)), this;
  }
  /**
   * Returns the point along this ray that is closest to the given point.
   *
   * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on this ray.
   */
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  /**
   * Returns the distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The distance.
   */
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  /**
   * Returns the squared distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The squared distance.
   */
  distanceSqToPoint(e) {
    const t = Jt.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Jt.copy(this.origin).addScaledVector(this.direction, t), Jt.distanceToSquared(e));
  }
  /**
   * Returns the squared distance between this ray and the given line segment.
   *
   * @param {Vector3} v0 - The start point of the line segment.
   * @param {Vector3} v1 - The end point of the line segment.
   * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
   * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
   * @return {number} The squared distance.
   */
  distanceSqToSegment(e, t, n, r) {
    mr.copy(e).add(t).multiplyScalar(0.5), Ei.copy(t).sub(e).normalize(), un.copy(this.origin).sub(mr);
    const s = e.distanceTo(t) * 0.5, o = -this.direction.dot(Ei), a = un.dot(this.direction), l = -un.dot(Ei), c = un.lengthSq(), u = Math.abs(1 - o * o);
    let h, f, d, g;
    if (u > 0)
      if (h = o * l - a, f = o * a - l, g = s * u, h >= 0)
        if (f >= -g)
          if (f <= g) {
            const v = 1 / u;
            h *= v, f *= v, d = h * (h + o * f + 2 * a) + f * (o * h + f + 2 * l) + c;
          } else
            f = s, h = Math.max(0, -(o * f + a)), d = -h * h + f * (f + 2 * l) + c;
        else
          f = -s, h = Math.max(0, -(o * f + a)), d = -h * h + f * (f + 2 * l) + c;
      else
        f <= -g ? (h = Math.max(0, -(-o * s + a)), f = h > 0 ? -s : Math.min(Math.max(-s, -l), s), d = -h * h + f * (f + 2 * l) + c) : f <= g ? (h = 0, f = Math.min(Math.max(-s, -l), s), d = f * (f + 2 * l) + c) : (h = Math.max(0, -(o * s + a)), f = h > 0 ? s : Math.min(Math.max(-s, -l), s), d = -h * h + f * (f + 2 * l) + c);
    else
      f = o > 0 ? -s : s, h = Math.max(0, -(o * f + a)), d = -h * h + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, h), r && r.copy(mr).addScaledVector(Ei, f), d;
  }
  /**
   * Intersects this ray with the given sphere, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectSphere(e, t) {
    Jt.subVectors(e.center, this.origin);
    const n = Jt.dot(this.direction), r = Jt.dot(Jt) - n * n, s = e.radius * e.radius;
    if (r > s) return null;
    const o = Math.sqrt(s - r), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, t) : this.at(a, t);
  }
  /**
   * Returns `true` if this ray intersects with the given sphere.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @return {boolean} Whether this ray intersects with the given sphere or not.
   */
  intersectsSphere(e) {
    return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  /**
   * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
   * does not intersect with the plane.
   *
   * @param {Plane} plane - The plane to compute the distance to.
   * @return {?number} Whether this ray intersects with the given sphere or not.
   */
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  /**
   * Intersects this ray with the given plane, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Plane} plane - The plane to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectPlane(e, t) {
    const n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  /**
   * Returns `true` if this ray intersects with the given plane.
   *
   * @param {Plane} plane - The plane to intersect.
   * @return {boolean} Whether this ray intersects with the given plane or not.
   */
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  /**
   * Intersects this ray with the given bounding box, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Box3} box - The box to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectBox(e, t) {
    let n, r, s, o, a, l;
    const c = 1 / this.direction.x, u = 1 / this.direction.y, h = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (e.min.x - f.x) * c, r = (e.max.x - f.x) * c) : (n = (e.max.x - f.x) * c, r = (e.min.x - f.x) * c), u >= 0 ? (s = (e.min.y - f.y) * u, o = (e.max.y - f.y) * u) : (s = (e.max.y - f.y) * u, o = (e.min.y - f.y) * u), n > o || s > r || ((s > n || isNaN(n)) && (n = s), (o < r || isNaN(r)) && (r = o), h >= 0 ? (a = (e.min.z - f.z) * h, l = (e.max.z - f.z) * h) : (a = (e.max.z - f.z) * h, l = (e.min.z - f.z) * h), n > l || a > r) || ((a > n || n !== n) && (n = a), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(n >= 0 ? n : r, t);
  }
  /**
   * Returns `true` if this ray intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this ray intersects with the given box or not.
   */
  intersectsBox(e) {
    return this.intersectBox(e, Jt) !== null;
  }
  /**
   * Intersects this ray with the given triangle, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Vector3} a - The first vertex of the triangle.
   * @param {Vector3} b - The second vertex of the triangle.
   * @param {Vector3} c - The third vertex of the triangle.
   * @param {boolean} backfaceCulling - Whether to use backface culling or not.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectTriangle(e, t, n, r, s) {
    gr.subVectors(t, e), Ti.subVectors(n, e), vr.crossVectors(gr, Ti);
    let o = this.direction.dot(vr), a;
    if (o > 0) {
      if (r) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    un.subVectors(this.origin, e);
    const l = a * this.direction.dot(Ti.crossVectors(un, Ti));
    if (l < 0)
      return null;
    const c = a * this.direction.dot(gr.cross(un));
    if (c < 0 || l + c > o)
      return null;
    const u = -a * un.dot(vr);
    return u < 0 ? null : this.at(u / o, s);
  }
  /**
   * Transforms this ray with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix4 - The transformation matrix.
   * @return {Ray} A reference to this ray.
   */
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  /**
   * Returns `true` if this ray is equal with the given one.
   *
   * @param {Ray} ray - The ray to test for equality.
   * @return {boolean} Whether this ray is equal with the given one.
   */
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  /**
   * Returns a new ray with copied values from this instance.
   *
   * @return {Ray} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class Ye {
  /**
   * Constructs a new 4x4 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   */
  constructor(e, t, n, r, s, o, a, l, c, u, h, f, d, g, v, m) {
    Ye.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r, s, o, a, l, c, u, h, f, d, g, v, m);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   * @return {Matrix4} A reference to this matrix.
   */
  set(e, t, n, r, s, o, a, l, c, u, h, f, d, g, v, m) {
    const p = this.elements;
    return p[0] = e, p[4] = t, p[8] = n, p[12] = r, p[1] = s, p[5] = o, p[9] = a, p[13] = l, p[2] = c, p[6] = u, p[10] = h, p[14] = f, p[3] = d, p[7] = g, p[11] = v, p[15] = m, this;
  }
  /**
   * Sets this matrix to the 4x4 identity matrix.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix4} A clone of this instance.
   */
  clone() {
    return new Ye().fromArray(this.elements);
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix4} m - The matrix to copy.
   * @return {Matrix4} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  /**
   * Copies the translation component of the given matrix
   * into this matrix's translation component.
   *
   * @param {Matrix4} m - The matrix to copy the translation component.
   * @return {Matrix4} A reference to this matrix.
   */
  copyPosition(e) {
    const t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  /**
   * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[3],
      t[6],
      0,
      t[1],
      t[4],
      t[7],
      0,
      t[2],
      t[5],
      t[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  extractBasis(e, t, n) {
    return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  /**
   * Sets the given basis vectors to this matrix.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeBasis(e, t, n) {
    return this.set(
      e.x,
      t.x,
      n.x,
      0,
      e.y,
      t.y,
      n.y,
      0,
      e.z,
      t.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the rotation component of the given matrix
   * into this matrix's rotation component.
   *
   * Note: This method does not support reflection matrices.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  extractRotation(e) {
    const t = this.elements, n = e.elements, r = 1 / Un.setFromMatrixColumn(e, 0).length(), s = 1 / Un.setFromMatrixColumn(e, 1).length(), o = 1 / Un.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * s, t[5] = n[5] * s, t[6] = n[6] * s, t[7] = 0, t[8] = n[8] * o, t[9] = n[9] * o, t[10] = n[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
   * the rotation specified by the given Euler angles. The rest of
   * the matrix is set to the identity. Depending on the {@link Euler#order},
   * there are six possible outcomes. See [this page]{@link https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix}
   * for a complete list.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromEuler(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(r), c = Math.sin(r), u = Math.cos(s), h = Math.sin(s);
    if (e.order === "XYZ") {
      const f = o * u, d = o * h, g = a * u, v = a * h;
      t[0] = l * u, t[4] = -l * h, t[8] = c, t[1] = d + g * c, t[5] = f - v * c, t[9] = -a * l, t[2] = v - f * c, t[6] = g + d * c, t[10] = o * l;
    } else if (e.order === "YXZ") {
      const f = l * u, d = l * h, g = c * u, v = c * h;
      t[0] = f + v * a, t[4] = g * a - d, t[8] = o * c, t[1] = o * h, t[5] = o * u, t[9] = -a, t[2] = d * a - g, t[6] = v + f * a, t[10] = o * l;
    } else if (e.order === "ZXY") {
      const f = l * u, d = l * h, g = c * u, v = c * h;
      t[0] = f - v * a, t[4] = -o * h, t[8] = g + d * a, t[1] = d + g * a, t[5] = o * u, t[9] = v - f * a, t[2] = -o * c, t[6] = a, t[10] = o * l;
    } else if (e.order === "ZYX") {
      const f = o * u, d = o * h, g = a * u, v = a * h;
      t[0] = l * u, t[4] = g * c - d, t[8] = f * c + v, t[1] = l * h, t[5] = v * c + f, t[9] = d * c - g, t[2] = -c, t[6] = a * l, t[10] = o * l;
    } else if (e.order === "YZX") {
      const f = o * l, d = o * c, g = a * l, v = a * c;
      t[0] = l * u, t[4] = v - f * h, t[8] = g * h + d, t[1] = h, t[5] = o * u, t[9] = -a * u, t[2] = -c * u, t[6] = d * h + g, t[10] = f - v * h;
    } else if (e.order === "XZY") {
      const f = o * l, d = o * c, g = a * l, v = a * c;
      t[0] = l * u, t[4] = -h, t[8] = c * u, t[1] = f * h + v, t[5] = o * u, t[9] = d * h - g, t[2] = g * h - d, t[6] = a * u, t[10] = v * h + f;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component of this matrix to the rotation specified by
   * the given Quaternion as outlined [here]{@link https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion}
   * The rest of the matrix is set to the identity.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromQuaternion(e) {
    return this.compose(Da, e, La);
  }
  /**
   * Sets the rotation component of the transformation matrix, looking from `eye` towards
   * `target`, and oriented by the up-direction.
   *
   * @param {Vector3} eye - The eye vector.
   * @param {Vector3} target - The target vector.
   * @param {Vector3} up - The up vector.
   * @return {Matrix4} A reference to this matrix.
   */
  lookAt(e, t, n) {
    const r = this.elements;
    return Ft.subVectors(e, t), Ft.lengthSq() === 0 && (Ft.z = 1), Ft.normalize(), hn.crossVectors(n, Ft), hn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ft.x += 1e-4 : Ft.z += 1e-4, Ft.normalize(), hn.crossVectors(n, Ft)), hn.normalize(), wi.crossVectors(Ft, hn), r[0] = hn.x, r[4] = wi.x, r[8] = Ft.x, r[1] = hn.y, r[5] = wi.y, r[9] = Ft.y, r[2] = hn.z, r[6] = wi.z, r[10] = Ft.z, this;
  }
  /**
   * Post-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 4x4 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix4} a - The first matrix.
   * @param {Matrix4} b - The second matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], u = n[1], h = n[5], f = n[9], d = n[13], g = n[2], v = n[6], m = n[10], p = n[14], E = n[3], M = n[7], x = n[11], T = n[15], w = r[0], R = r[4], L = r[8], b = r[12], S = r[1], P = r[5], O = r[9], F = r[13], W = r[2], X = r[6], H = r[10], ne = r[14], V = r[3], re = r[7], ce = r[11], Ee = r[15];
    return s[0] = o * w + a * S + l * W + c * V, s[4] = o * R + a * P + l * X + c * re, s[8] = o * L + a * O + l * H + c * ce, s[12] = o * b + a * F + l * ne + c * Ee, s[1] = u * w + h * S + f * W + d * V, s[5] = u * R + h * P + f * X + d * re, s[9] = u * L + h * O + f * H + d * ce, s[13] = u * b + h * F + f * ne + d * Ee, s[2] = g * w + v * S + m * W + p * V, s[6] = g * R + v * P + m * X + p * re, s[10] = g * L + v * O + m * H + p * ce, s[14] = g * b + v * F + m * ne + p * Ee, s[3] = E * w + M * S + x * W + T * V, s[7] = E * R + M * P + x * X + T * re, s[11] = E * L + M * O + x * H + T * ce, s[15] = E * b + M * F + x * ne + T * Ee, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * Based on the method outlined [here]{@link http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html}.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[12], o = e[1], a = e[5], l = e[9], c = e[13], u = e[2], h = e[6], f = e[10], d = e[14], g = e[3], v = e[7], m = e[11], p = e[15];
    return g * (+s * l * h - r * c * h - s * a * f + n * c * f + r * a * d - n * l * d) + v * (+t * l * d - t * c * f + s * o * f - r * o * d + r * c * u - s * l * u) + m * (+t * c * h - t * a * d - s * o * h + n * o * d + s * a * u - n * c * u) + p * (-r * a * u - t * l * h + t * a * f + r * o * h - n * o * f + n * l * u);
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  /**
   * Sets the position component for this matrix from the given vector,
   * without affecting the rest of the matrix.
   *
   * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
   * @param {number} y - The y component of the vector.
   * @param {number} z - The z component of the vector.
   * @return {Matrix4} A reference to this matrix.
   */
  setPosition(e, t, n) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], h = e[9], f = e[10], d = e[11], g = e[12], v = e[13], m = e[14], p = e[15], E = h * m * c - v * f * c + v * l * d - a * m * d - h * l * p + a * f * p, M = g * f * c - u * m * c - g * l * d + o * m * d + u * l * p - o * f * p, x = u * v * c - g * h * c + g * a * d - o * v * d - u * a * p + o * h * p, T = g * h * l - u * v * l - g * a * f + o * v * f + u * a * m - o * h * m, w = t * E + n * M + r * x + s * T;
    if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / w;
    return e[0] = E * R, e[1] = (v * f * s - h * m * s - v * r * d + n * m * d + h * r * p - n * f * p) * R, e[2] = (a * m * s - v * l * s + v * r * c - n * m * c - a * r * p + n * l * p) * R, e[3] = (h * l * s - a * f * s - h * r * c + n * f * c + a * r * d - n * l * d) * R, e[4] = M * R, e[5] = (u * m * s - g * f * s + g * r * d - t * m * d - u * r * p + t * f * p) * R, e[6] = (g * l * s - o * m * s - g * r * c + t * m * c + o * r * p - t * l * p) * R, e[7] = (o * f * s - u * l * s + u * r * c - t * f * c - o * r * d + t * l * d) * R, e[8] = x * R, e[9] = (g * h * s - u * v * s - g * n * d + t * v * d + u * n * p - t * h * p) * R, e[10] = (o * v * s - g * a * s + g * n * c - t * v * c - o * n * p + t * a * p) * R, e[11] = (u * a * s - o * h * s - u * n * c + t * h * c + o * n * d - t * a * d) * R, e[12] = T * R, e[13] = (u * v * r - g * h * r + g * n * f - t * v * f - u * n * m + t * h * m) * R, e[14] = (g * a * r - o * v * r - g * n * l + t * v * l + o * n * m - t * a * m) * R, e[15] = (o * h * r - u * a * r + u * n * l - t * h * l - o * n * f + t * a * f) * R, this;
  }
  /**
   * Multiplies the columns of this matrix by the given vector.
   *
   * @param {Vector3} v - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  scale(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z;
    return t[0] *= n, t[4] *= r, t[8] *= s, t[1] *= n, t[5] *= r, t[9] *= s, t[2] *= n, t[6] *= r, t[10] *= s, t[3] *= n, t[7] *= r, t[11] *= s, this;
  }
  /**
   * Gets the maximum scale value of the three axes.
   *
   * @return {number} The maximum scale.
   */
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, r));
  }
  /**
   * Sets this matrix as a translation transform from the given vector.
   *
   * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @param {number} z - The amount to translate in the z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(
      1,
      0,
      0,
      e.x,
      0,
      1,
      0,
      e.y,
      0,
      0,
      1,
      e.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      e,
      0,
      1,
      0,
      t,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the X axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationX(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Y axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationY(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Z axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationZ(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the given axis by
   * the given angle.
   *
   * This is a somewhat controversial but mathematically sound alternative to
   * rotating via Quaternions. See the discussion [here]{@link https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199}.
   *
   * @param {Vector3} axis - The normalized rotation axis.
   * @param {number} angle - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationAxis(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = 1 - n, o = e.x, a = e.y, l = e.z, c = s * o, u = s * a;
    return this.set(
      c * o + n,
      c * a - r * l,
      c * l + r * a,
      0,
      c * a + r * l,
      u * a + n,
      u * l - r * o,
      0,
      c * l - r * a,
      u * l + r * o,
      s * l * l + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a scale transformation.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @param {number} z - The amount to scale in the Z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeScale(e, t, n) {
    return this.set(
      e,
      0,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a shear transformation.
   *
   * @param {number} xy - The amount to shear X by Y.
   * @param {number} xz - The amount to shear X by Z.
   * @param {number} yx - The amount to shear Y by X.
   * @param {number} yz - The amount to shear Y by Z.
   * @param {number} zx - The amount to shear Z by X.
   * @param {number} zy - The amount to shear Z by Y.
   * @return {Matrix4} A reference to this matrix.
   */
  makeShear(e, t, n, r, s, o) {
    return this.set(
      1,
      n,
      s,
      0,
      e,
      1,
      o,
      0,
      t,
      r,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix to the transformation composed of the given position,
   * rotation (Quaternion) and scale.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  compose(e, t, n) {
    const r = this.elements, s = t._x, o = t._y, a = t._z, l = t._w, c = s + s, u = o + o, h = a + a, f = s * c, d = s * u, g = s * h, v = o * u, m = o * h, p = a * h, E = l * c, M = l * u, x = l * h, T = n.x, w = n.y, R = n.z;
    return r[0] = (1 - (v + p)) * T, r[1] = (d + x) * T, r[2] = (g - M) * T, r[3] = 0, r[4] = (d - x) * w, r[5] = (1 - (f + p)) * w, r[6] = (m + E) * w, r[7] = 0, r[8] = (g + M) * R, r[9] = (m - E) * R, r[10] = (1 - (f + v)) * R, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  /**
   * Decomposes this matrix into its position, rotation and scale components
   * and provides the result in the given objects.
   *
   * Note: Not all matrices are decomposable in this way. For example, if an
   * object has a non-uniformly scaled parent, then the object's world matrix
   * may not be decomposable, and this method may not be appropriate.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  decompose(e, t, n) {
    const r = this.elements;
    let s = Un.set(r[0], r[1], r[2]).length();
    const o = Un.set(r[4], r[5], r[6]).length(), a = Un.set(r[8], r[9], r[10]).length();
    this.determinant() < 0 && (s = -s), e.x = r[12], e.y = r[13], e.z = r[14], Ht.copy(this);
    const c = 1 / s, u = 1 / o, h = 1 / a;
    return Ht.elements[0] *= c, Ht.elements[1] *= c, Ht.elements[2] *= c, Ht.elements[4] *= u, Ht.elements[5] *= u, Ht.elements[6] *= u, Ht.elements[8] *= h, Ht.elements[9] *= h, Ht.elements[10] *= h, t.setFromRotationMatrix(Ht), n.x = s, n.y = o, n.z = a, this;
  }
  /**
  	 * Creates a perspective projection matrix. This is used internally by
  	 * {@link PerspectiveCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makePerspective(e, t, n, r, s, o, a = 2e3, l = !1) {
    const c = this.elements, u = 2 * s / (t - e), h = 2 * s / (n - r), f = (t + e) / (t - e), d = (n + r) / (n - r);
    let g, v;
    if (l)
      g = s / (o - s), v = o * s / (o - s);
    else if (a === 2e3)
      g = -(o + s) / (o - s), v = -2 * o * s / (o - s);
    else if (a === 2001)
      g = -o / (o - s), v = -o * s / (o - s);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return c[0] = u, c[4] = 0, c[8] = f, c[12] = 0, c[1] = 0, c[5] = h, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = v, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  /**
  	 * Creates a orthographic projection matrix. This is used internally by
  	 * {@link OrthographicCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makeOrthographic(e, t, n, r, s, o, a = 2e3, l = !1) {
    const c = this.elements, u = 2 / (t - e), h = 2 / (n - r), f = -(t + e) / (t - e), d = -(n + r) / (n - r);
    let g, v;
    if (l)
      g = 1 / (o - s), v = o / (o - s);
    else if (a === 2e3)
      g = -2 / (o - s), v = -(o + s) / (o - s);
    else if (a === 2001)
      g = -1 / (o - s), v = -s / (o - s);
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return c[0] = u, c[4] = 0, c[8] = 0, c[12] = f, c[1] = 0, c[5] = h, c[9] = 0, c[13] = d, c[2] = 0, c[6] = 0, c[10] = g, c[14] = v, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix4} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 16; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix4} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
  }
}
const Un = /* @__PURE__ */ new D(), Ht = /* @__PURE__ */ new Ye(), Da = /* @__PURE__ */ new D(0, 0, 0), La = /* @__PURE__ */ new D(1, 1, 1), hn = /* @__PURE__ */ new D(), wi = /* @__PURE__ */ new D(), Ft = /* @__PURE__ */ new D(), vs = /* @__PURE__ */ new Ye(), _s = /* @__PURE__ */ new Zn();
class jt {
  /**
   * Constructs a new euler instance.
   *
   * @param {number} [x=0] - The angle of the x axis in radians.
   * @param {number} [y=0] - The angle of the y axis in radians.
   * @param {number} [z=0] - The angle of the z axis in radians.
   * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
   */
  constructor(e = 0, t = 0, n = 0, r = jt.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = n, this._order = r;
  }
  /**
   * The angle of the x axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The angle of the y axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The angle of the z axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * A string representing the order that the rotations are applied.
   *
   * @type {string}
   * @default 'XYZ'
   */
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  /**
   * Sets the Euler components.
   *
   * @param {number} x - The angle of the x axis in radians.
   * @param {number} y - The angle of the y axis in radians.
   * @param {number} z - The angle of the z axis in radians.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  set(e, t, n, r = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new Euler instance with copied values from this instance.
   *
   * @return {Euler} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  /**
   * Copies the values of the given Euler instance to this instance.
   *
   * @param {Euler} euler - The Euler instance to copy.
   * @return {Euler} A reference to this Euler instance.
   */
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a pure rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromRotationMatrix(e, t = this._order, n = !0) {
    const r = e.elements, s = r[0], o = r[4], a = r[8], l = r[1], c = r[5], u = r[9], h = r[2], f = r[6], d = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(He(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-u, d), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(f, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-He(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(a, d), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-h, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(He(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-h, d), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-He(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(f, d), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(He(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-u, c), this._y = Math.atan2(-h, s)) : (this._x = 0, this._y = Math.atan2(a, d));
        break;
      case "XZY":
        this._z = Math.asin(-He(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(a, s)) : (this._x = Math.atan2(-u, d), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a normalized quaternion.
   *
   * @param {Quaternion} q - A normalized Quaternion.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromQuaternion(e, t, n) {
    return vs.makeRotationFromQuaternion(e), this.setFromRotationMatrix(vs, t, n);
  }
  /**
   * Sets the angles of this Euler instance from the given vector.
   *
   * @param {Vector3} v - The vector.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  /**
   * Resets the euler angle with a new order by creating a quaternion from this
   * euler angle and then setting this euler angle with the quaternion and the
   * new order.
   *
   * Warning: This discards revolution information.
   *
   * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  reorder(e) {
    return _s.setFromEuler(this), this.setFromQuaternion(_s, e);
  }
  /**
   * Returns `true` if this Euler instance is equal with the given one.
   *
   * @param {Euler} euler - The Euler instance to test for equality.
   * @return {boolean} Whether this Euler instance is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  /**
   * Sets this Euler instance's components to values from the given array. The first three
   * entries of the array are assign to the x,y and z components. An optional fourth entry
   * defines the Euler order.
   *
   * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
   * @return {Euler} A reference to this Euler instance.
   */
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this Euler instance to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number,number,number,string>} The Euler components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
jt.DEFAULT_ORDER = "XYZ";
class wo {
  /**
   * Constructs a new layers instance, with membership
   * initially set to layer `0`.
   */
  constructor() {
    this.mask = 1;
  }
  /**
   * Sets membership to the given layer, and remove membership all other layers.
   *
   * @param {number} layer - The layer to set.
   */
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  /**
   * Adds membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  /**
   * Adds membership to all layers.
   */
  enableAll() {
    this.mask = -1;
  }
  /**
   * Toggles the membership of the given layer.
   *
   * @param {number} layer - The layer to toggle.
   */
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  /**
   * Removes membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  /**
   * Removes the membership from all layers.
   */
  disableAll() {
    this.mask = 0;
  }
  /**
   * Returns `true` if this and the given layers object have at least one
   * layer in common.
   *
   * @param {Layers} layers - The layers to test.
   * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
   */
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  /**
   * Returns `true` if the given layer is enabled.
   *
   * @param {number} layer - The layer to test.
   * @return {boolean } Whether the given layer is enabled or not.
   */
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let Ua = 0;
const xs = /* @__PURE__ */ new D(), Fn = /* @__PURE__ */ new Zn(), Zt = /* @__PURE__ */ new Ye(), Ai = /* @__PURE__ */ new D(), oi = /* @__PURE__ */ new D(), Fa = /* @__PURE__ */ new D(), Ia = /* @__PURE__ */ new Zn(), ys = /* @__PURE__ */ new D(1, 0, 0), Ms = /* @__PURE__ */ new D(0, 1, 0), Ss = /* @__PURE__ */ new D(0, 0, 1), bs = { type: "added" }, Na = { type: "removed" }, In = { type: "childadded", child: null }, _r = { type: "childremoved", child: null };
class At extends Kn {
  /**
   * Constructs a new 3D object.
   */
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Ua++ }), this.uuid = Jn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = At.DEFAULT_UP.clone();
    const e = new D(), t = new jt(), n = new Zn(), r = new D(1, 1, 1);
    function s() {
      n.setFromEuler(t, !1);
    }
    function o() {
      t.setFromQuaternion(n, void 0, !1);
    }
    t._onChange(s), n._onChange(o), Object.defineProperties(this, {
      /**
       * Represents the object's local position.
       *
       * @name Object3D#position
       * @type {Vector3}
       * @default (0,0,0)
       */
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      /**
       * Represents the object's local rotation as Euler angles, in radians.
       *
       * @name Object3D#rotation
       * @type {Euler}
       * @default (0,0,0)
       */
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      /**
       * Represents the object's local rotation as Quaternions.
       *
       * @name Object3D#quaternion
       * @type {Quaternion}
       */
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      /**
       * Represents the object's local scale.
       *
       * @name Object3D#scale
       * @type {Vector3}
       * @default (1,1,1)
       */
      scale: {
        configurable: !0,
        enumerable: !0,
        value: r
      },
      /**
       * Represents the object's model-view matrix.
       *
       * @name Object3D#modelViewMatrix
       * @type {Matrix4}
       */
      modelViewMatrix: {
        value: new Ye()
      },
      /**
       * Represents the object's normal matrix.
       *
       * @name Object3D#normalMatrix
       * @type {Matrix3}
       */
      normalMatrix: {
        value: new ke()
      }
    }), this.matrix = new Ye(), this.matrixWorld = new Ye(), this.matrixAutoUpdate = At.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new wo(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeShadow() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onAfterShadow() {
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onAfterRender() {
  }
  /**
   * Applies the given transformation matrix to the object and updates the object's position,
   * rotation and scale.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   */
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  /**
   * Applies a rotation represented by given the quaternion to the 3D object.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Object3D} A reference to this instance.
   */
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  /**
   * Sets the given rotation represented as an axis/angle couple to the 3D object.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   */
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  /**
   * Sets the given rotation represented as Euler angles to the 3D object.
   *
   * @param {Euler} euler - The Euler angles.
   */
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  /**
   * Sets the given rotation represented as rotation matrix to the 3D object.
   *
   * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
   * a pure rotation matrix (i.e, unscaled).
   */
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  /**
   * Sets the given rotation represented as a Quaternion to the 3D object.
   *
   * @param {Quaternion} q - The Quaternion
   */
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  /**
   * Rotates the 3D object along an axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnAxis(e, t) {
    return Fn.setFromAxisAngle(e, t), this.quaternion.multiply(Fn), this;
  }
  /**
   * Rotates the 3D object along an axis in world space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnWorldAxis(e, t) {
    return Fn.setFromAxisAngle(e, t), this.quaternion.premultiply(Fn), this;
  }
  /**
   * Rotates the 3D object around its X axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateX(e) {
    return this.rotateOnAxis(ys, e);
  }
  /**
   * Rotates the 3D object around its Y axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateY(e) {
    return this.rotateOnAxis(Ms, e);
  }
  /**
   * Rotates the 3D object around its Z axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateZ(e) {
    return this.rotateOnAxis(Ss, e);
  }
  /**
   * Translate the 3D object by a distance along the given axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateOnAxis(e, t) {
    return xs.copy(e).applyQuaternion(this.quaternion), this.position.add(xs.multiplyScalar(t)), this;
  }
  /**
   * Translate the 3D object by a distance along its X-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateX(e) {
    return this.translateOnAxis(ys, e);
  }
  /**
   * Translate the 3D object by a distance along its Y-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateY(e) {
    return this.translateOnAxis(Ms, e);
  }
  /**
   * Translate the 3D object by a distance along its Z-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateZ(e) {
    return this.translateOnAxis(Ss, e);
  }
  /**
   * Converts the given vector from this 3D object's local space to world space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  /**
   * Converts the given vector from this 3D object's word space to local space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Zt.copy(this.matrixWorld).invert());
  }
  /**
   * Rotates the object to face a point in world space.
   *
   * This method does not support objects having non-uniformly-scaled parent(s).
   *
   * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
   * @param {number} [y] - The y coordinate in world space.
   * @param {number} [z] - The z coordinate in world space.
   */
  lookAt(e, t, n) {
    e.isVector3 ? Ai.copy(e) : Ai.set(e, t, n);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), oi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Zt.lookAt(oi, Ai, this.up) : Zt.lookAt(Ai, oi, this.up), this.quaternion.setFromRotationMatrix(Zt), r && (Zt.extractRotation(r.matrixWorld), Fn.setFromRotationMatrix(Zt), this.quaternion.premultiply(Fn.invert()));
  }
  /**
   * Adds the given 3D object as a child to this 3D object. An arbitrary number of
   * objects may be added. Any current parent on an object passed in here will be
   * removed, since an object can have at most one parent.
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to add.
   * @return {Object3D} A reference to this instance.
   */
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(bs), In.child = e, this.dispatchEvent(In), In.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  /**
   * Removes the given 3D object as child from this 3D object.
   * An arbitrary number of objects may be removed.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @param {Object3D} object - The 3D object to remove.
   * @return {Object3D} A reference to this instance.
   */
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Na), _r.child = e, this.dispatchEvent(_r), _r.child = null), this;
  }
  /**
   * Removes this 3D object from its current parent.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  /**
   * Removes all child objects.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  clear() {
    return this.remove(...this.children);
  }
  /**
   * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
   * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to attach.
   * @return {Object3D} A reference to this instance.
   */
  attach(e) {
    return this.updateWorldMatrix(!0, !1), Zt.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Zt.multiply(e.parent.matrixWorld)), e.applyMatrix4(Zt), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(bs), In.child = e, this.dispatchEvent(In), In.child = null, this;
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching ID.
   *
   * @param {number} id - The id.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching name.
   *
   * @param {string} name - The name.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, r = this.children.length; n < r; n++) {
      const o = this.children[n].getObjectByProperty(e, t);
      if (o !== void 0)
        return o;
    }
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns all 3D objects with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @param {Array<Object3D>} result - The method stores the result in this array.
   * @return {Array<Object3D>} The found 3D objects.
   */
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    const r = this.children;
    for (let s = 0, o = r.length; s < o; s++)
      r[s].getObjectsByProperty(e, t, n);
    return n;
  }
  /**
   * Returns a vector representing the position of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's position in world space.
   */
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  /**
   * Returns a Quaternion representing the position of the 3D object in world space.
   *
   * @param {Quaternion} target - The target Quaternion the result is stored to.
   * @return {Quaternion} The 3D object's rotation in world space.
   */
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(oi, e, Fa), e;
  }
  /**
   * Returns a vector representing the scale of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's scale in world space.
   */
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(oi, Ia, e), e;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  /**
   * Abstract method to get intersections between a casted ray and this
   * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
   * implement this method in order to use raycasting.
   *
   * @abstract
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - An array holding the result of the method.
   */
  raycast() {
  }
  /**
   * Executes the callback on this 3D object and all descendants.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverse(e) {
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverse(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
   * Descendants of invisible 3D objects are not traversed.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverseVisible(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  /**
   * Updates the transformation matrix in local space by computing it from the current
   * position, rotation and scale values.
   */
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  /**
   * Updates the transformation matrix in world space of this 3D objects and its descendants.
   *
   * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
   * local space. The computation of the local and world matrix can be controlled with the
   * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
   * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
   *
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldAutoUpdate} is set to `false`.
   */
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].updateMatrixWorld(e);
  }
  /**
   * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
   * update of ancestor and descendant nodes.
   *
   * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
   * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
   */
  updateWorldMatrix(e, t) {
    const n = this.parent;
    if (e === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === !0) {
      const r = this.children;
      for (let s = 0, o = r.length; s < o; s++)
        r[s].updateWorldMatrix(!1, !0);
    }
  }
  /**
   * Serializes the 3D object into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized 3D object.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", n = {};
    t && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.7,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((a) => ({
      ...a,
      boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
      boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0
    })), r.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function s(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l))
          for (let c = 0, u = l.length; c < u; c++) {
            const h = l[c];
            s(e.shapes, h);
          }
        else
          s(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          a.push(s(e.materials, this.material[l]));
        r.material = a;
      } else
        r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let a = 0; a < this.children.length; a++)
        r.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        r.animations.push(s(e.animations, l));
      }
    }
    if (t) {
      const a = o(e.geometries), l = o(e.materials), c = o(e.textures), u = o(e.images), h = o(e.shapes), f = o(e.skeletons), d = o(e.animations), g = o(e.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), u.length > 0 && (n.images = u), h.length > 0 && (n.shapes = h), f.length > 0 && (n.skeletons = f), d.length > 0 && (n.animations = d), g.length > 0 && (n.nodes = g);
    }
    return n.object = r, n;
    function o(a) {
      const l = [];
      for (const c in a) {
        const u = a[c];
        delete u.metadata, l.push(u);
      }
      return l;
    }
  }
  /**
   * Returns a new 3D object with copied values from this instance.
   *
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
   * @return {Object3D} A clone of this instance.
   */
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  /**
   * Copies the values of the given 3D object to this instance.
   *
   * @param {Object3D} source - The 3D object to copy.
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
   * @return {Object3D} A reference to this instance.
   */
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0)
      for (let n = 0; n < e.children.length; n++) {
        const r = e.children[n];
        this.add(r.clone());
      }
    return this;
  }
}
At.DEFAULT_UP = /* @__PURE__ */ new D(0, 1, 0);
At.DEFAULT_MATRIX_AUTO_UPDATE = !0;
At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Wt = /* @__PURE__ */ new D(), Qt = /* @__PURE__ */ new D(), xr = /* @__PURE__ */ new D(), en = /* @__PURE__ */ new D(), Nn = /* @__PURE__ */ new D(), On = /* @__PURE__ */ new D(), Es = /* @__PURE__ */ new D(), yr = /* @__PURE__ */ new D(), Mr = /* @__PURE__ */ new D(), Sr = /* @__PURE__ */ new D(), br = /* @__PURE__ */ new Qe(), Er = /* @__PURE__ */ new Qe(), Tr = /* @__PURE__ */ new Qe();
class Xt {
  /**
   * Constructs a new triangle.
   *
   * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
   * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
   * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
   */
  constructor(e = new D(), t = new D(), n = new D()) {
    this.a = e, this.b = t, this.c = n;
  }
  /**
   * Computes the normal vector of a triangle.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  static getNormal(e, t, n, r) {
    r.subVectors(n, t), Wt.subVectors(e, t), r.cross(Wt);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  static getBarycoord(e, t, n, r, s) {
    Wt.subVectors(r, t), Qt.subVectors(n, t), xr.subVectors(e, t);
    const o = Wt.dot(Wt), a = Wt.dot(Qt), l = Wt.dot(xr), c = Qt.dot(Qt), u = Qt.dot(xr), h = o * c - a * a;
    if (h === 0)
      return s.set(0, 0, 0), null;
    const f = 1 / h, d = (c * l - a * u) * f, g = (o * u - a * l) * f;
    return s.set(1 - d - g, g, d);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  static containsPoint(e, t, n, r) {
    return this.getBarycoord(e, t, n, r, en) === null ? !1 : en.x >= 0 && en.y >= 0 && en.x + en.y <= 1;
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} p1 - The first corner of the triangle.
   * @param {Vector3} p2 - The second corner of the triangle.
   * @param {Vector3} p3 - The third corner of the triangle.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  static getInterpolation(e, t, n, r, s, o, a, l) {
    return this.getBarycoord(e, t, n, r, en) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, en.x), l.addScaledVector(o, en.y), l.addScaledVector(a, en.z), l);
  }
  /**
   * Computes the value barycentrically interpolated for the given attribute and indices.
   *
   * @param {BufferAttribute} attr - The attribute to interpolate.
   * @param {number} i1 - Index of first vertex.
   * @param {number} i2 - Index of second vertex.
   * @param {number} i3 - Index of third vertex.
   * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The interpolated attribute value.
   */
  static getInterpolatedAttribute(e, t, n, r, s, o) {
    return br.setScalar(0), Er.setScalar(0), Tr.setScalar(0), br.fromBufferAttribute(e, t), Er.fromBufferAttribute(e, n), Tr.fromBufferAttribute(e, r), o.setScalar(0), o.addScaledVector(br, s.x), o.addScaledVector(Er, s.y), o.addScaledVector(Tr, s.z), o;
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  static isFrontFacing(e, t, n, r) {
    return Wt.subVectors(n, t), Qt.subVectors(e, t), Wt.cross(Qt).dot(r) < 0;
  }
  /**
   * Sets the triangle's vertices by copying the given values.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  /**
   * Sets the triangle's vertices by copying the given array values.
   *
   * @param {Array<Vector3>} points - An array with 3D points.
   * @param {number} i0 - The array index representing the first corner of the triangle.
   * @param {number} i1 - The array index representing the second corner of the triangle.
   * @param {number} i2 - The array index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromPointsAndIndices(e, t, n, r) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
  }
  /**
   * Sets the triangle's vertices by copying the given attribute values.
   *
   * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
   * @param {number} i0 - The attribute index representing the first corner of the triangle.
   * @param {number} i1 - The attribute index representing the second corner of the triangle.
   * @param {number} i2 - The attribute index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromAttributeAndIndices(e, t, n, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
  }
  /**
   * Returns a new triangle with copied values from this instance.
   *
   * @return {Triangle} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given triangle to this instance.
   *
   * @param {Triangle} triangle - The triangle to copy.
   * @return {Triangle} A reference to this triangle.
   */
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  /**
   * Computes the area of the triangle.
   *
   * @return {number} The triangle's area.
   */
  getArea() {
    return Wt.subVectors(this.c, this.b), Qt.subVectors(this.a, this.b), Wt.cross(Qt).length() * 0.5;
  }
  /**
   * Computes the midpoint of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's midpoint.
   */
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  /**
   * Computes the normal of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  getNormal(e) {
    return Xt.getNormal(this.a, this.b, this.c, e);
  }
  /**
   * Computes a plane the triangle lies within.
   *
   * @param {Plane} target - The target vector that is used to store the method's result.
   * @return {Plane} The plane the triangle lies within.
   */
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  getBarycoord(e, t) {
    return Xt.getBarycoord(e, this.a, this.b, this.c, t);
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  getInterpolation(e, t, n, r, s) {
    return Xt.getInterpolation(e, this.a, this.b, this.c, t, n, r, s);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  containsPoint(e) {
    return Xt.containsPoint(e, this.a, this.b, this.c);
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  isFrontFacing(e) {
    return Xt.isFrontFacing(this.a, this.b, this.c, e);
  }
  /**
   * Returns `true` if this triangle intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this triangle intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  /**
   * Returns the closest point on the triangle to the given point.
   *
   * @param {Vector3} p - The point to compute the closest point for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on the triangle.
   */
  closestPointToPoint(e, t) {
    const n = this.a, r = this.b, s = this.c;
    let o, a;
    Nn.subVectors(r, n), On.subVectors(s, n), yr.subVectors(e, n);
    const l = Nn.dot(yr), c = On.dot(yr);
    if (l <= 0 && c <= 0)
      return t.copy(n);
    Mr.subVectors(e, r);
    const u = Nn.dot(Mr), h = On.dot(Mr);
    if (u >= 0 && h <= u)
      return t.copy(r);
    const f = l * h - u * c;
    if (f <= 0 && l >= 0 && u <= 0)
      return o = l / (l - u), t.copy(n).addScaledVector(Nn, o);
    Sr.subVectors(e, s);
    const d = Nn.dot(Sr), g = On.dot(Sr);
    if (g >= 0 && d <= g)
      return t.copy(s);
    const v = d * c - l * g;
    if (v <= 0 && c >= 0 && g <= 0)
      return a = c / (c - g), t.copy(n).addScaledVector(On, a);
    const m = u * g - d * h;
    if (m <= 0 && h - u >= 0 && d - g >= 0)
      return Es.subVectors(s, r), a = (h - u) / (h - u + (d - g)), t.copy(r).addScaledVector(Es, a);
    const p = 1 / (m + v + f);
    return o = v * p, a = f * p, t.copy(n).addScaledVector(Nn, o).addScaledVector(On, a);
  }
  /**
   * Returns `true` if this triangle is equal with the given one.
   *
   * @param {Triangle} triangle - The triangle to test for equality.
   * @return {boolean} Whether this triangle is equal with the given one.
   */
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const Ao = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, fn = { h: 0, s: 0, l: 0 }, Ri = { h: 0, s: 0, l: 0 };
function wr(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class Ve {
  /**
   * Constructs a new color.
   *
   * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
   * and that method is used throughout the rest of the documentation.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   */
  constructor(e, t, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  /**
   * Sets the colors's components from the given values.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   * @return {Color} A reference to this color.
   */
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(e, t, n);
    return this;
  }
  /**
   * Sets the colors's components to the given scalar value.
   *
   * @param {number} scalar - The scalar value.
   * @return {Color} A reference to this color.
   */
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  /**
   * Sets this color from a hexadecimal value.
   *
   * @param {number} hex - The hexadecimal value.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHex(e, t = kt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Ke.colorSpaceToWorking(this, t), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} r - Red channel value between `0.0` and `1.0`.
   * @param {number} g - Green channel value between `0.0` and `1.0`.
   * @param {number} b - Blue channel value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setRGB(e, t, n, r = Ke.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, Ke.colorSpaceToWorking(this, r), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHSL(e, t, n, r = Ke.workingColorSpace) {
    if (e = Kr(e, 1), t = He(t, 0, 1), n = He(n, 0, 1), t === 0)
      this.r = this.g = this.b = n;
    else {
      const s = n <= 0.5 ? n * (1 + t) : n + t - n * t, o = 2 * n - s;
      this.r = wr(o, s, e + 1 / 3), this.g = wr(o, s, e), this.b = wr(o, s, e - 1 / 3);
    }
    return Ke.colorSpaceToWorking(this, r), this;
  }
  /**
   * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
   * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
   * any [X11 color name]{@link https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart} -
   * all 140 color names are supported).
   *
   * @param {string} style - Color as a CSS-style string.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setStyle(e, t = kt) {
    function n(s) {
      s !== void 0 && parseFloat(s) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const o = r[1], a = r[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setRGB(
              Math.min(255, parseInt(s[1], 10)) / 255,
              Math.min(255, parseInt(s[2], 10)) / 255,
              Math.min(255, parseInt(s[3], 10)) / 255,
              t
            );
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setRGB(
              Math.min(100, parseInt(s[1], 10)) / 100,
              Math.min(100, parseInt(s[2], 10)) / 100,
              Math.min(100, parseInt(s[3], 10)) / 100,
              t
            );
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setHSL(
              parseFloat(s[1]) / 360,
              parseFloat(s[2]) / 100,
              parseFloat(s[3]) / 100,
              t
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = r[1], o = s.length;
      if (o === 3)
        return this.setRGB(
          parseInt(s.charAt(0), 16) / 15,
          parseInt(s.charAt(1), 16) / 15,
          parseInt(s.charAt(2), 16) / 15,
          t
        );
      if (o === 6)
        return this.setHex(parseInt(s, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  /**
   * Sets this color from a color name. Faster than {@link Color#setStyle} if
   * you don't need the other CSS-style formats.
   *
   * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
   * ```js
   * Color.NAMES.aliceblue // returns 0xF0F8FF
   * ```
   *
   * @param {string} style - The color name.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setColorName(e, t = kt) {
    const n = Ao[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  /**
   * Returns a new color with copied values from this instance.
   *
   * @return {Color} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  /**
   * Copies the values of the given color to this instance.
   *
   * @param {Color} color - The color to copy.
   * @return {Color} A reference to this color.
   */
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copySRGBToLinear(e) {
    return this.r = nn(e.r), this.g = nn(e.g), this.b = nn(e.b), this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copyLinearToSRGB(e) {
    return this.r = qn(e.r), this.g = qn(e.g), this.b = qn(e.b), this;
  }
  /**
   * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  /**
   * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  /**
   * Returns the hexadecimal value of this color.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {number} The hexadecimal value.
   */
  getHex(e = kt) {
    return Ke.workingToColorSpace(St.copy(this), e), Math.round(He(St.r * 255, 0, 255)) * 65536 + Math.round(He(St.g * 255, 0, 255)) * 256 + Math.round(He(St.b * 255, 0, 255));
  }
  /**
   * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The hexadecimal value as a string.
   */
  getHexString(e = kt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  /**
   * Converts the colors RGB values into the HSL format and stores them into the
   * given target object.
   *
   * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {{h:number,s:number,l:number}} The HSL representation of this color.
   */
  getHSL(e, t = Ke.workingColorSpace) {
    Ke.workingToColorSpace(St.copy(this), t);
    const n = St.r, r = St.g, s = St.b, o = Math.max(n, r, s), a = Math.min(n, r, s);
    let l, c;
    const u = (a + o) / 2;
    if (a === o)
      l = 0, c = 0;
    else {
      const h = o - a;
      switch (c = u <= 0.5 ? h / (o + a) : h / (2 - o - a), o) {
        case n:
          l = (r - s) / h + (r < s ? 6 : 0);
          break;
        case r:
          l = (s - n) / h + 2;
          break;
        case s:
          l = (n - r) / h + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = u, e;
  }
  /**
   * Returns the RGB values of this color and stores them into the given target object.
   *
   * @param {Color} target - The target color that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} The RGB representation of this color.
   */
  getRGB(e, t = Ke.workingColorSpace) {
    return Ke.workingToColorSpace(St.copy(this), t), e.r = St.r, e.g = St.g, e.b = St.b, e;
  }
  /**
   * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The CSS representation of this color.
   */
  getStyle(e = kt) {
    Ke.workingToColorSpace(St.copy(this), e);
    const t = St.r, n = St.g, r = St.b;
    return e !== kt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
  }
  /**
   * Adds the given HSL values to this color's values.
   * Internally, this converts the color's RGB values to HSL, adds HSL
   * and then converts the color back to RGB.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @return {Color} A reference to this color.
   */
  offsetHSL(e, t, n) {
    return this.getHSL(fn), this.setHSL(fn.h + e, fn.s + t, fn.l + n);
  }
  /**
   * Adds the RGB values of the given color to the RGB values of this color.
   *
   * @param {Color} color - The color to add.
   * @return {Color} A reference to this color.
   */
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  /**
   * Adds the RGB values of the given colors and stores the result in this instance.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @return {Color} A reference to this color.
   */
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  /**
   * Adds the given scalar value to the RGB values of this color.
   *
   * @param {number} s - The scalar to add.
   * @return {Color} A reference to this color.
   */
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  /**
   * Subtracts the RGB values of the given color from the RGB values of this color.
   *
   * @param {Color} color - The color to subtract.
   * @return {Color} A reference to this color.
   */
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  /**
   * Multiplies the RGB values of the given color with the RGB values of this color.
   *
   * @param {Color} color - The color to multiply.
   * @return {Color} A reference to this color.
   */
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  /**
   * Multiplies the given scalar value with the RGB values of this color.
   *
   * @param {number} s - The scalar to multiply.
   * @return {Color} A reference to this color.
   */
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  /**
   * Linearly interpolates this color's RGB values toward the RGB values of the
   * given color. The alpha argument can be thought of as the ratio between
   * the two colors, where `0.0` is this color and `1.0` is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  /**
   * Linearly interpolates between the given colors and stores the result in this instance.
   * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
   * is the first and `1.0` is the second color.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  /**
   * Linearly interpolates this color's HSL values toward the HSL values of the
   * given color. It differs from {@link Color#lerp} by not interpolating straight
   * from one color to the other, but instead going through all the hues in between
   * those two colors. The alpha argument can be thought of as the ratio between
   * the two colors, where 0.0 is this color and 1.0 is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpHSL(e, t) {
    this.getHSL(fn), e.getHSL(Ri);
    const n = pi(fn.h, Ri.h, t), r = pi(fn.s, Ri.s, t), s = pi(fn.l, Ri.l, t);
    return this.setHSL(n, r, s), this;
  }
  /**
   * Sets the color's RGB components from the given 3D vector.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Color} A reference to this color.
   */
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  /**
   * Transforms this color with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix.
   * @return {Color} A reference to this color.
   */
  applyMatrix3(e) {
    const t = this.r, n = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * n + s[6] * r, this.g = s[1] * t + s[4] * n + s[7] * r, this.b = s[2] * t + s[5] * n + s[8] * r, this;
  }
  /**
   * Returns `true` if this color is equal with the given one.
   *
   * @param {Color} c - The color to test for equality.
   * @return {boolean} Whether this bounding color is equal with the given one.
   */
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  /**
   * Sets this color's RGB components from the given array.
   *
   * @param {Array<number>} array - An array holding the RGB values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Color} A reference to this color.
   */
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  /**
   * Writes the RGB components of this color to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the color components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The color components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  /**
   * Sets the components of this color from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding color data.
   * @param {number} index - The index into the attribute.
   * @return {Color} A reference to this color.
   */
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the color
   * as a hexadecimal value.
   *
   * @return {number} The hexadecimal value.
   */
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const St = /* @__PURE__ */ new Ve();
Ve.NAMES = Ao;
let Oa = 0;
class Qn extends Kn {
  /**
   * Constructs a new material.
   */
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Oa++ }), this.uuid = Jn(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Ve(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  /**
   * Sets the alpha value to be used when running an alpha test. The material
   * will not be rendered if the opacity is lower than this value.
   *
   * @type {number}
   * @readonly
   * @default 0
   */
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  /**
   * An optional callback that is executed immediately before the material is used to render a 3D object.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Scene} scene - The scene.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Object3D} object - The 3D object.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * An optional callback that is executed immediately before the shader
   * program is compiled. This function is called with the shader source code
   * as a parameter. Useful for the modification of built-in materials.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}. The
   * recommended approach when customizing materials is to use `WebGPURenderer` with the new
   * Node Material system and [TSL]{@link https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language}.
   *
   * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
   * @param {WebGLRenderer} renderer - A reference to the renderer.
   */
  onBeforeCompile() {
  }
  /**
   * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
   * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
   * shader or recompile the shader for this material as needed.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @return {string} The custom program cache key.
   */
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  /**
   * This method can be used to set default values from parameter objects.
   * It is a generic implementation so it can be used with different types
   * of materials.
   *
   * @param {Object} [values] - The material values to set.
   */
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const n = e[t];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const r = this[t];
        if (r === void 0) {
          console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(n) : r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
      }
  }
  /**
   * Serializes the material into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized material.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.7,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (n.blending = this.blending), this.side !== 0 && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== 204 && (n.blendSrc = this.blendSrc), this.blendDst !== 205 && (n.blendDst = this.blendDst), this.blendEquation !== 100 && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== 3 && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== 519 && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== 7680 && (n.stencilFail = this.stencilFail), this.stencilZFail !== 7680 && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== 7680 && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function r(s) {
      const o = [];
      for (const a in s) {
        const l = s[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (t) {
      const s = r(e.textures), o = r(e.images);
      s.length > 0 && (n.textures = s), o.length > 0 && (n.images = o);
    }
    return n;
  }
  /**
   * Returns a new material with copied values from this instance.
   *
   * @return {Material} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given material to this instance.
   *
   * @param {Material} source - The material to copy.
   * @return {Material} A reference to this instance.
   */
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let n = null;
    if (t !== null) {
      const r = t.length;
      n = new Array(r);
      for (let s = 0; s !== r; ++s)
        n[s] = t[s].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Material#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Setting this property to `true` indicates the engine the material
   * needs to be recompiled.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
class Ro extends Qn {
  /**
   * Constructs a new mesh basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Ve(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new jt(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const ft = /* @__PURE__ */ new D(), Ci = /* @__PURE__ */ new be();
let Ba = 0;
class Rt {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n = !1) {
    if (Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Ba++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0;
  }
  /**
   * A callback function that is executed after the renderer has transferred the attribute
   * array data to the GPU.
   */
  onUploadCallback() {
  }
  /**
   * Flag to indicate that this attribute has changed and should be re-sent to
   * the GPU. Set this to `true` when you modify the value of the array.
   *
   * @type {number}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Sets the usage of this buffer attribute.
   *
   * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
   * @return {BufferAttribute} A reference to this buffer attribute.
   */
  setUsage(e) {
    return this.usage = e, this;
  }
  /**
   * Adds a range of data in the data array to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Copies the values of the given buffer attribute to this instance.
   *
   * @param {BufferAttribute} source - The buffer attribute to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  /**
   * Copies a vector from the given buffer attribute to this one. The start
   * and destination position in the attribute buffers are represented by the
   * given indices.
   *
   * @param {number} index1 - The destination index into this buffer attribute.
   * @param {BufferAttribute} attribute - The buffer attribute to copy from.
   * @param {number} index2 - The source index into the given buffer attribute.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++)
      this.array[e + r] = t.array[n + r];
    return this;
  }
  /**
   * Copies the given array data into this buffer attribute.
   *
   * @param {(TypedArray|Array)} array - The array to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyArray(e) {
    return this.array.set(e), this;
  }
  /**
   * Applies the given 3x3 matrix to the given attribute. Works with
   * item size `2` and `3`.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, n = this.count; t < n; t++)
        Ci.fromBufferAttribute(this, t), Ci.applyMatrix3(e), this.setXY(t, Ci.x, Ci.y);
    else if (this.itemSize === 3)
      for (let t = 0, n = this.count; t < n; t++)
        ft.fromBufferAttribute(this, t), ft.applyMatrix3(e), this.setXYZ(t, ft.x, ft.y, ft.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++)
      ft.fromBufferAttribute(this, t), ft.applyMatrix4(e), this.setXYZ(t, ft.x, ft.y, ft.z);
    return this;
  }
  /**
   * Applies the given 3x3 normal matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix3} m - The normal matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++)
      ft.fromBufferAttribute(this, t), ft.applyNormalMatrix(e), this.setXYZ(t, ft.x, ft.y, ft.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3` and with direction vectors.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++)
      ft.fromBufferAttribute(this, t), ft.transformDirection(e), this.setXYZ(t, ft.x, ft.y, ft.z);
    return this;
  }
  /**
   * Sets the given array data in the buffer attribute.
   *
   * @param {(TypedArray|Array)} value - The array data to set.
   * @param {number} [offset=0] - The offset in this buffer attribute's array.
   * @return {BufferAttribute} A reference to this instance.
   */
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  /**
   * Returns the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @return {number} The returned value.
   */
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Wn(n, this.array)), n;
  }
  /**
   * Sets the given value to the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @param {number} value - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setComponent(e, t, n) {
    return this.normalized && (n = Tt(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  /**
   * Returns the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The x component.
   */
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Wn(t, this.array)), t;
  }
  /**
   * Sets the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setX(e, t) {
    return this.normalized && (t = Tt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  /**
   * Returns the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The y component.
   */
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Wn(t, this.array)), t;
  }
  /**
   * Sets the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} y - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setY(e, t) {
    return this.normalized && (t = Tt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  /**
   * Returns the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The z component.
   */
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Wn(t, this.array)), t;
  }
  /**
   * Sets the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} z - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setZ(e, t) {
    return this.normalized && (t = Tt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  /**
   * Returns the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The w component.
   */
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Wn(t, this.array)), t;
  }
  /**
   * Sets the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} w - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setW(e, t) {
    return this.normalized && (t = Tt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  /**
   * Sets the x and y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = Tt(t, this.array), n = Tt(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  /**
   * Sets the x, y and z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZ(e, t, n, r) {
    return e *= this.itemSize, this.normalized && (t = Tt(t, this.array), n = Tt(n, this.array), r = Tt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
  }
  /**
   * Sets the x, y, z and w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @param {number} w - The value for the w component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZW(e, t, n, r, s) {
    return e *= this.itemSize, this.normalized && (t = Tt(t, this.array), n = Tt(n, this.array), r = Tt(r, this.array), s = Tt(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = s, this;
  }
  /**
   * Sets the given callback function that is executed after the Renderer has transferred
   * the attribute array data to the GPU. Can be used to perform clean-up operations after
   * the upload when attribute data are not needed anymore on the CPU side.
   *
   * @param {Function} callback - The `onUpload()` callback.
   * @return {BufferAttribute} A reference to this instance.
   */
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  /**
   * Returns a new buffer attribute with copied values from this instance.
   *
   * @return {BufferAttribute} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  /**
   * Serializes the buffer attribute into JSON.
   *
   * @return {Object} A JSON object representing the serialized buffer attribute.
   */
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (e.name = this.name), this.usage !== 35044 && (e.usage = this.usage), e;
  }
}
class Co extends Rt {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
}
class Po extends Rt {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
}
class ut extends Rt {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}
let za = 0;
const Bt = /* @__PURE__ */ new Ye(), Ar = /* @__PURE__ */ new At(), Bn = /* @__PURE__ */ new D(), It = /* @__PURE__ */ new Tn(), ai = /* @__PURE__ */ new Tn(), xt = /* @__PURE__ */ new D();
class gt extends Kn {
  /**
   * Constructs a new geometry.
   */
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: za++ }), this.uuid = Jn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  /**
   * Returns the index of this geometry.
   *
   * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
   */
  getIndex() {
    return this.index;
  }
  /**
   * Sets the given index to this geometry.
   *
   * @param {Array<number>|BufferAttribute} index - The index to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Eo(e) ? Po : Co)(e, 1) : this.index = e, this;
  }
  /**
   * Sets the given indirect attribute to this geometry.
   *
   * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndirect(e) {
    return this.indirect = e, this;
  }
  /**
   * Returns the indirect attribute of this geometry.
   *
   * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
   */
  getIndirect() {
    return this.indirect;
  }
  /**
   * Returns the buffer attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
   * Returns `undefined` if not attribute has been found.
   */
  getAttribute(e) {
    return this.attributes[e];
  }
  /**
   * Sets the given attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  /**
   * Deletes the attribute for the given name.
   *
   * @param {string} name - The attribute name to delete.
   * @return {BufferGeometry} A reference to this instance.
   */
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  /**
   * Returns `true` if this geometry has an attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {boolean} Whether this geometry has an attribute for the given name or not.
   */
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  /**
   * Adds a group to this geometry.
   *
   * @param {number} start - The first element in this draw call. That is the first
   * vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - Specifies how many vertices (or indices) are part of this group.
   * @param {number} [materialIndex=0] - The material array index to use.
   */
  addGroup(e, t, n = 0) {
    this.groups.push({
      start: e,
      count: t,
      materialIndex: n
    });
  }
  /**
   * Clears all groups.
   */
  clearGroups() {
    this.groups = [];
  }
  /**
   * Sets the draw range for this geometry.
   *
   * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
   * For indexed BufferGeometry, `count` is the number of indices to render.
   */
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  /**
   * Applies the given 4x4 transformation matrix to the geometry.
   *
   * @param {Matrix4} matrix - The matrix to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const s = new ke().getNormalMatrix(e);
      n.applyNormalMatrix(s), n.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  /**
   * Applies the rotation represented by the Quaternion to the geometry.
   *
   * @param {Quaternion} q - The Quaternion to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyQuaternion(e) {
    return Bt.makeRotationFromQuaternion(e), this.applyMatrix4(Bt), this;
  }
  /**
   * Rotates the geometry about the X axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateX(e) {
    return Bt.makeRotationX(e), this.applyMatrix4(Bt), this;
  }
  /**
   * Rotates the geometry about the Y axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateY(e) {
    return Bt.makeRotationY(e), this.applyMatrix4(Bt), this;
  }
  /**
   * Rotates the geometry about the Z axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateZ(e) {
    return Bt.makeRotationZ(e), this.applyMatrix4(Bt), this;
  }
  /**
   * Translates the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#position} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x offset.
   * @param {number} y - The y offset.
   * @param {number} z - The z offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  translate(e, t, n) {
    return Bt.makeTranslation(e, t, n), this.applyMatrix4(Bt), this;
  }
  /**
   * Scales the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#scale} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x scale.
   * @param {number} y - The y scale.
   * @param {number} z - The z scale.
   * @return {BufferGeometry} A reference to this instance.
   */
  scale(e, t, n) {
    return Bt.makeScale(e, t, n), this.applyMatrix4(Bt), this;
  }
  /**
   * Rotates the geometry to face a point in 3D space. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
   * real-time mesh rotation.
   *
   * @param {Vector3} vector - The target point.
   * @return {BufferGeometry} A reference to this instance.
   */
  lookAt(e) {
    return Ar.lookAt(e), Ar.updateMatrix(), this.applyMatrix4(Ar.matrix), this;
  }
  /**
   * Center the geometry based on its bounding box.
   *
   * @return {BufferGeometry} A reference to this instance.
   */
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Bn).negate(), this.translate(Bn.x, Bn.y, Bn.z), this;
  }
  /**
   * Defines a geometry by creating a `position` attribute based on the given array of points. The array
   * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
   * set to `0`.
   *
   * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
   * data from the array. The length of the array must match the vertex count.
   *
   * @param {Array<Vector2>|Array<Vector3>} points - The points.
   * @return {BufferGeometry} A reference to this instance.
   */
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const n = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const o = e[r];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new ut(n, 3));
    } else {
      const n = Math.min(e.length, t.count);
      for (let r = 0; r < n; r++) {
        const s = e[r];
        t.setXYZ(r, s.x, s.y, s.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  /**
   * Computes the bounding box of the geometry, and updates the `boundingBox` member.
   * The bounding box is not computed by the engine; it must be computed by your app.
   * You may need to recompute the bounding box if the geometry vertices are modified.
   */
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Tn());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new D(-1 / 0, -1 / 0, -1 / 0),
        new D(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let n = 0, r = t.length; n < r; n++) {
          const s = t[n];
          It.setFromBufferAttribute(s), this.morphTargetsRelative ? (xt.addVectors(this.boundingBox.min, It.min), this.boundingBox.expandByPoint(xt), xt.addVectors(this.boundingBox.max, It.max), this.boundingBox.expandByPoint(xt)) : (this.boundingBox.expandByPoint(It.min), this.boundingBox.expandByPoint(It.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  /**
   * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if the geometry vertices are modified.
   */
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new wn());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new D(), 1 / 0);
      return;
    }
    if (e) {
      const n = this.boundingSphere.center;
      if (It.setFromBufferAttribute(e), t)
        for (let s = 0, o = t.length; s < o; s++) {
          const a = t[s];
          ai.setFromBufferAttribute(a), this.morphTargetsRelative ? (xt.addVectors(It.min, ai.min), It.expandByPoint(xt), xt.addVectors(It.max, ai.max), It.expandByPoint(xt)) : (It.expandByPoint(ai.min), It.expandByPoint(ai.max));
        }
      It.getCenter(n);
      let r = 0;
      for (let s = 0, o = e.count; s < o; s++)
        xt.fromBufferAttribute(e, s), r = Math.max(r, n.distanceToSquared(xt));
      if (t)
        for (let s = 0, o = t.length; s < o; s++) {
          const a = t[s], l = this.morphTargetsRelative;
          for (let c = 0, u = a.count; c < u; c++)
            xt.fromBufferAttribute(a, c), l && (Bn.fromBufferAttribute(e, c), xt.add(Bn)), r = Math.max(r, n.distanceToSquared(xt));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  /**
   * Calculates and adds a tangent attribute to this geometry.
   *
   * The computation is only supported for indexed geometries and if position, normal, and uv attributes
   * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
   * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
   */
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.position, r = t.normal, s = t.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Rt(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let L = 0; L < n.count; L++)
      a[L] = new D(), l[L] = new D();
    const c = new D(), u = new D(), h = new D(), f = new be(), d = new be(), g = new be(), v = new D(), m = new D();
    function p(L, b, S) {
      c.fromBufferAttribute(n, L), u.fromBufferAttribute(n, b), h.fromBufferAttribute(n, S), f.fromBufferAttribute(s, L), d.fromBufferAttribute(s, b), g.fromBufferAttribute(s, S), u.sub(c), h.sub(c), d.sub(f), g.sub(f);
      const P = 1 / (d.x * g.y - g.x * d.y);
      isFinite(P) && (v.copy(u).multiplyScalar(g.y).addScaledVector(h, -d.y).multiplyScalar(P), m.copy(h).multiplyScalar(d.x).addScaledVector(u, -g.x).multiplyScalar(P), a[L].add(v), a[b].add(v), a[S].add(v), l[L].add(m), l[b].add(m), l[S].add(m));
    }
    let E = this.groups;
    E.length === 0 && (E = [{
      start: 0,
      count: e.count
    }]);
    for (let L = 0, b = E.length; L < b; ++L) {
      const S = E[L], P = S.start, O = S.count;
      for (let F = P, W = P + O; F < W; F += 3)
        p(
          e.getX(F + 0),
          e.getX(F + 1),
          e.getX(F + 2)
        );
    }
    const M = new D(), x = new D(), T = new D(), w = new D();
    function R(L) {
      T.fromBufferAttribute(r, L), w.copy(T);
      const b = a[L];
      M.copy(b), M.sub(T.multiplyScalar(T.dot(b))).normalize(), x.crossVectors(w, b);
      const P = x.dot(l[L]) < 0 ? -1 : 1;
      o.setXYZW(L, M.x, M.y, M.z, P);
    }
    for (let L = 0, b = E.length; L < b; ++L) {
      const S = E[L], P = S.start, O = S.count;
      for (let F = P, W = P + O; F < W; F += 3)
        R(e.getX(F + 0)), R(e.getX(F + 1)), R(e.getX(F + 2));
    }
  }
  /**
   * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
   * each vertex normal to be the average of the face normals of the faces that share that vertex.
   * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
   * to be the same as the face normal.
   */
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Rt(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, d = n.count; f < d; f++)
          n.setXYZ(f, 0, 0, 0);
      const r = new D(), s = new D(), o = new D(), a = new D(), l = new D(), c = new D(), u = new D(), h = new D();
      if (e)
        for (let f = 0, d = e.count; f < d; f += 3) {
          const g = e.getX(f + 0), v = e.getX(f + 1), m = e.getX(f + 2);
          r.fromBufferAttribute(t, g), s.fromBufferAttribute(t, v), o.fromBufferAttribute(t, m), u.subVectors(o, s), h.subVectors(r, s), u.cross(h), a.fromBufferAttribute(n, g), l.fromBufferAttribute(n, v), c.fromBufferAttribute(n, m), a.add(u), l.add(u), c.add(u), n.setXYZ(g, a.x, a.y, a.z), n.setXYZ(v, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let f = 0, d = t.count; f < d; f += 3)
          r.fromBufferAttribute(t, f + 0), s.fromBufferAttribute(t, f + 1), o.fromBufferAttribute(t, f + 2), u.subVectors(o, s), h.subVectors(r, s), u.cross(h), n.setXYZ(f + 0, u.x, u.y, u.z), n.setXYZ(f + 1, u.x, u.y, u.z), n.setXYZ(f + 2, u.x, u.y, u.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  /**
   * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
   * correct lighting on the geometry surfaces.
   */
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++)
      xt.fromBufferAttribute(e, t), xt.normalize(), e.setXYZ(t, xt.x, xt.y, xt.z);
  }
  /**
   * Return a new non-index version of this indexed geometry. If the geometry
   * is already non-indexed, the method is a NOOP.
   *
   * @return {BufferGeometry} The non-indexed version of this indexed geometry.
   */
  toNonIndexed() {
    function e(a, l) {
      const c = a.array, u = a.itemSize, h = a.normalized, f = new c.constructor(l.length * u);
      let d = 0, g = 0;
      for (let v = 0, m = l.length; v < m; v++) {
        a.isInterleavedBufferAttribute ? d = l[v] * a.data.stride + a.offset : d = l[v] * u;
        for (let p = 0; p < u; p++)
          f[g++] = c[d++];
      }
      return new Rt(f, u, h);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new gt(), n = this.index.array, r = this.attributes;
    for (const a in r) {
      const l = r[a], c = e(l, n);
      t.setAttribute(a, c);
    }
    const s = this.morphAttributes;
    for (const a in s) {
      const l = [], c = s[a];
      for (let u = 0, h = c.length; u < h; u++) {
        const f = c[u], d = e(f, n);
        l.push(d);
      }
      t.morphAttributes[a] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const c = o[a];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  /**
   * Serializes the geometry into JSON.
   *
   * @return {Object} A JSON object representing the serialized geometry.
   */
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l)
        l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = {
      type: t.array.constructor.name,
      array: Array.prototype.slice.call(t.array)
    });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    const r = {};
    let s = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], u = [];
      for (let h = 0, f = c.length; h < f; h++) {
        const d = c[h];
        u.push(d.toJSON(e.data));
      }
      u.length > 0 && (r[l] = u, s = !0);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = a.toJSON()), e;
  }
  /**
   * Returns a new geometry with copied values from this instance.
   *
   * @return {BufferGeometry} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given geometry to this instance.
   *
   * @param {BufferGeometry} source - The geometry to copy.
   * @return {BufferGeometry} A reference to this instance.
   */
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const n = e.index;
    n !== null && this.setIndex(n.clone());
    const r = e.attributes;
    for (const c in r) {
      const u = r[c];
      this.setAttribute(c, u.clone(t));
    }
    const s = e.morphAttributes;
    for (const c in s) {
      const u = [], h = s[c];
      for (let f = 0, d = h.length; f < d; f++)
        u.push(h[f].clone(t));
      this.morphAttributes[c] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const o = e.groups;
    for (let c = 0, u = o.length; c < u; c++) {
      const h = o[c];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    const a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires BufferGeometry#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const Ts = /* @__PURE__ */ new Ye(), _n = /* @__PURE__ */ new Qr(), Pi = /* @__PURE__ */ new wn(), ws = /* @__PURE__ */ new D(), Di = /* @__PURE__ */ new D(), Li = /* @__PURE__ */ new D(), Ui = /* @__PURE__ */ new D(), Rr = /* @__PURE__ */ new D(), Fi = /* @__PURE__ */ new D(), As = /* @__PURE__ */ new D(), Ii = /* @__PURE__ */ new D();
class ht extends At {
  /**
   * Constructs a new mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   */
  constructor(e = new gt(), t = new Ro()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  /**
   * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
  /**
   * Returns the local-space position of the vertex at the given index, taking into
   * account the current animation state of both morph targets and skinning.
   *
   * @param {number} index - The vertex index.
   * @param {Vector3} target - The target object that is used to store the method's result.
   * @return {Vector3} The vertex position in local space.
   */
  getVertexPosition(e, t) {
    const n = this.geometry, r = n.attributes.position, s = n.morphAttributes.position, o = n.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const a = this.morphTargetInfluences;
    if (s && a) {
      Fi.set(0, 0, 0);
      for (let l = 0, c = s.length; l < c; l++) {
        const u = a[l], h = s[l];
        u !== 0 && (Rr.fromBufferAttribute(h, e), o ? Fi.addScaledVector(Rr, u) : Fi.addScaledVector(Rr.sub(t), u));
      }
      t.add(Fi);
    }
    return t;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(e, t) {
    const n = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Pi.copy(n.boundingSphere), Pi.applyMatrix4(s), _n.copy(e.ray).recast(e.near), !(Pi.containsPoint(_n.origin) === !1 && (_n.intersectSphere(Pi, ws) === null || _n.origin.distanceToSquared(ws) > (e.far - e.near) ** 2)) && (Ts.copy(s).invert(), _n.copy(e.ray).applyMatrix4(Ts), !(n.boundingBox !== null && _n.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(e, t, _n)));
  }
  _computeIntersections(e, t, n) {
    let r;
    const s = this.geometry, o = this.material, a = s.index, l = s.attributes.position, c = s.attributes.uv, u = s.attributes.uv1, h = s.attributes.normal, f = s.groups, d = s.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let g = 0, v = f.length; g < v; g++) {
          const m = f[g], p = o[m.materialIndex], E = Math.max(m.start, d.start), M = Math.min(a.count, Math.min(m.start + m.count, d.start + d.count));
          for (let x = E, T = M; x < T; x += 3) {
            const w = a.getX(x), R = a.getX(x + 1), L = a.getX(x + 2);
            r = Ni(this, p, e, n, c, u, h, w, R, L), r && (r.faceIndex = Math.floor(x / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const g = Math.max(0, d.start), v = Math.min(a.count, d.start + d.count);
        for (let m = g, p = v; m < p; m += 3) {
          const E = a.getX(m), M = a.getX(m + 1), x = a.getX(m + 2);
          r = Ni(this, o, e, n, c, u, h, E, M, x), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let g = 0, v = f.length; g < v; g++) {
          const m = f[g], p = o[m.materialIndex], E = Math.max(m.start, d.start), M = Math.min(l.count, Math.min(m.start + m.count, d.start + d.count));
          for (let x = E, T = M; x < T; x += 3) {
            const w = x, R = x + 1, L = x + 2;
            r = Ni(this, p, e, n, c, u, h, w, R, L), r && (r.faceIndex = Math.floor(x / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const g = Math.max(0, d.start), v = Math.min(l.count, d.start + d.count);
        for (let m = g, p = v; m < p; m += 3) {
          const E = m, M = m + 1, x = m + 2;
          r = Ni(this, o, e, n, c, u, h, E, M, x), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
  }
}
function ka(i, e, t, n, r, s, o, a) {
  let l;
  if (e.side === 1 ? l = n.intersectTriangle(o, s, r, !0, a) : l = n.intersectTriangle(r, s, o, e.side === 0, a), l === null) return null;
  Ii.copy(a), Ii.applyMatrix4(i.matrixWorld);
  const c = t.ray.origin.distanceTo(Ii);
  return c < t.near || c > t.far ? null : {
    distance: c,
    point: Ii.clone(),
    object: i
  };
}
function Ni(i, e, t, n, r, s, o, a, l, c) {
  i.getVertexPosition(a, Di), i.getVertexPosition(l, Li), i.getVertexPosition(c, Ui);
  const u = ka(i, e, t, n, Di, Li, Ui, As);
  if (u) {
    const h = new D();
    Xt.getBarycoord(As, Di, Li, Ui, h), r && (u.uv = Xt.getInterpolatedAttribute(r, a, l, c, h, new be())), s && (u.uv1 = Xt.getInterpolatedAttribute(s, a, l, c, h, new be())), o && (u.normal = Xt.getInterpolatedAttribute(o, a, l, c, h, new D()), u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1));
    const f = {
      a,
      b: l,
      c,
      normal: new D(),
      materialIndex: 0
    };
    Xt.getNormal(Di, Li, Ui, f.normal), u.face = f, u.barycoord = h;
  }
  return u;
}
class ei extends gt {
  /**
   * Constructs a new box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [widthSegments=1] - Number of segmented rectangular faces along the width of the sides.
   * @param {number} [heightSegments=1] - Number of segmented rectangular faces along the height of the sides.
   * @param {number} [depthSegments=1] - Number of segmented rectangular faces along the depth of the sides.
   */
  constructor(e = 1, t = 1, n = 1, r = 1, s = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: n,
      widthSegments: r,
      heightSegments: s,
      depthSegments: o
    };
    const a = this;
    r = Math.floor(r), s = Math.floor(s), o = Math.floor(o);
    const l = [], c = [], u = [], h = [];
    let f = 0, d = 0;
    g("z", "y", "x", -1, -1, n, t, e, o, s, 0), g("z", "y", "x", 1, -1, n, t, -e, o, s, 1), g("x", "z", "y", 1, 1, e, n, t, r, o, 2), g("x", "z", "y", 1, -1, e, n, -t, r, o, 3), g("x", "y", "z", 1, -1, e, t, n, r, s, 4), g("x", "y", "z", -1, -1, e, t, -n, r, s, 5), this.setIndex(l), this.setAttribute("position", new ut(c, 3)), this.setAttribute("normal", new ut(u, 3)), this.setAttribute("uv", new ut(h, 2));
    function g(v, m, p, E, M, x, T, w, R, L, b) {
      const S = x / R, P = T / L, O = x / 2, F = T / 2, W = w / 2, X = R + 1, H = L + 1;
      let ne = 0, V = 0;
      const re = new D();
      for (let ce = 0; ce < H; ce++) {
        const Ee = ce * P - F;
        for (let Re = 0; Re < X; Re++) {
          const Oe = Re * S - O;
          re[v] = Oe * E, re[m] = Ee * M, re[p] = W, c.push(re.x, re.y, re.z), re[v] = 0, re[m] = 0, re[p] = w > 0 ? 1 : -1, u.push(re.x, re.y, re.z), h.push(Re / R), h.push(1 - ce / L), ne += 1;
        }
      }
      for (let ce = 0; ce < L; ce++)
        for (let Ee = 0; Ee < R; Ee++) {
          const Re = f + Ee + X * ce, Oe = f + Ee + X * (ce + 1), Je = f + (Ee + 1) + X * (ce + 1), We = f + (Ee + 1) + X * ce;
          l.push(Re, Oe, We), l.push(Oe, Je, We), V += 6;
        }
      a.addGroup(d, V, b), d += V, f += ne;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {BoxGeometry} A new instance.
   */
  static fromJSON(e) {
    return new ei(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
function jn(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const n in i[t]) {
      const r = i[t][n];
      r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = r.clone() : Array.isArray(r) ? e[t][n] = r.slice() : e[t][n] = r;
    }
  }
  return e;
}
function wt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const n = jn(i[t]);
    for (const r in n)
      e[r] = n[r];
  }
  return e;
}
function Ga(i) {
  const e = [];
  for (let t = 0; t < i.length; t++)
    e.push(i[t].clone());
  return e;
}
function Do(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : Ke.workingColorSpace;
}
const Va = { clone: jn, merge: wt };
var Ha = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Wa = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class st extends Qn {
  /**
   * Constructs a new shader material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Ha, this.fragmentShader = Wa, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = jn(e.uniforms), this.uniformsGroups = Ga(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const o = this.uniforms[r].value;
      o && o.isTexture ? t.uniforms[r] = {
        type: "t",
        value: o.toJSON(e).uuid
      } : o && o.isColor ? t.uniforms[r] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? t.uniforms[r] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? t.uniforms[r] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? t.uniforms[r] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? t.uniforms[r] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? t.uniforms[r] = {
        type: "m4",
        value: o.toArray()
      } : t.uniforms[r] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const n = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (n[r] = !0);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}
class Lo extends At {
  /**
   * Constructs a new camera.
   */
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Ye(), this.projectionMatrix = new Ye(), this.projectionMatrixInverse = new Ye(), this.coordinateSystem = 2e3, this._reversedDepth = !1;
  }
  /**
   * The flag that indicates whether the camera uses a reversed depth buffer.
   *
   * @type {boolean}
   * @default false
   */
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * This method is overwritten since cameras have a different forward vector compared to other
   * 3D objects. A camera looks down its local, negative z-axis by default.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(e, t) {
    super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const dn = /* @__PURE__ */ new D(), Rs = /* @__PURE__ */ new be(), Cs = /* @__PURE__ */ new be();
class Gt extends Lo {
  /**
   * Constructs a new perspective camera.
   *
   * @param {number} [fov=50] - The vertical field of view.
   * @param {number} [aspect=1] - The aspect ratio.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current {@link PerspectiveCamera#filmGauge}.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * @param {number} focalLength - Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = vi * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  /**
   * Returns the focal length from the current {@link PerspectiveCamera#fov} and
   * {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The computed focal length.
   */
  getFocalLength() {
    const e = Math.tan(di * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  /**
   * Returns the current vertical field of view angle in degrees considering {@link PerspectiveCamera#zoom}.
   *
   * @return {number} The effective FOV.
   */
  getEffectiveFOV() {
    return vi * 2 * Math.atan(
      Math.tan(di * 0.5 * this.fov) / this.zoom
    );
  }
  /**
   * Returns the width of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  /**
   * Returns the height of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets `minTarget` and `maxTarget` to the coordinates of the lower-left and upper-right corners of the view rectangle.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} minTarget - The lower-left corner of the view rectangle is written into this vector.
   * @param {Vector2} maxTarget - The upper-right corner of the view rectangle is written into this vector.
   */
  getViewBounds(e, t, n) {
    dn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(dn.x, dn.y).multiplyScalar(-e / dn.z), dn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(dn.x, dn.y).multiplyScalar(-e / dn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} target - The target vector that is used to store result where x is width and y is height.
   * @returns {Vector2} The view size.
   */
  getViewSize(e, t) {
    return this.getViewBounds(e, Rs, Cs), t.subVectors(Cs, Rs);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *```
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *```
   * then for each monitor you would call it like this:
   *```js
   * const w = 1920;
   * const h = 1080;
   * const fullWidth = w * 3;
   * const fullHeight = h * 2;
   *
   * // --A--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   * // --B--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   * // --C--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   * // --D--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   * // --E--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   * // --F--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   * ```
   *
   * Note there is no reason monitors have to be the same size or in a grid.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   */
  setViewOffset(e, t, n, r, s, o) {
    this.aspect = e / t, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(di * 0.5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, s = -0.5 * r;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, c = o.fullHeight;
      s += o.offsetX * r / l, t -= o.offsetY * n / c, r *= o.width / l, n *= o.height / c;
    }
    const a = this.filmOffset;
    a !== 0 && (s += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
const zn = -90, kn = 1;
class Xa extends At {
  /**
   * Constructs a new cube camera.
   *
   * @param {number} near - The camera's near plane.
   * @param {number} far - The camera's far plane.
   * @param {WebGLCubeRenderTarget} renderTarget - The cube render target.
   */
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new Gt(zn, kn, e, t);
    r.layers = this.layers, this.add(r);
    const s = new Gt(zn, kn, e, t);
    s.layers = this.layers, this.add(s);
    const o = new Gt(zn, kn, e, t);
    o.layers = this.layers, this.add(o);
    const a = new Gt(zn, kn, e, t);
    a.layers = this.layers, this.add(a);
    const l = new Gt(zn, kn, e, t);
    l.layers = this.layers, this.add(l);
    const c = new Gt(zn, kn, e, t);
    c.layers = this.layers, this.add(c);
  }
  /**
   * Must be called when the coordinate system of the cube camera is changed.
   */
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [n, r, s, o, a, l] = t;
    for (const c of t) this.remove(c);
    if (e === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const c of t)
      this.add(c), c.updateMatrixWorld();
  }
  /**
   * Calling this method will render the given scene with the given renderer
   * into the cube render target of the camera.
   *
   * @param {(Renderer|WebGLRenderer)} renderer - The renderer.
   * @param {Scene} scene - The scene to render.
   */
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, o, a, l, c, u] = this.children, h = e.getRenderTarget(), f = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = !1;
    const v = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, e.setRenderTarget(n, 0, r), e.render(t, s), e.setRenderTarget(n, 1, r), e.render(t, o), e.setRenderTarget(n, 2, r), e.render(t, a), e.setRenderTarget(n, 3, r), e.render(t, l), e.setRenderTarget(n, 4, r), e.render(t, c), n.texture.generateMipmaps = v, e.setRenderTarget(n, 5, r), e.render(t, u), e.setRenderTarget(h, f, d), e.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class Uo extends bt {
  /**
   * Constructs a new cube texture.
   *
   * @param {Array<Image>} [images=[]] - An array holding a image for each side of a cube.
   * @param {number} [mapping=CubeReflectionMapping] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space value.
   */
  constructor(e = [], t = 301, n, r, s, o, a, l, c, u) {
    super(e, t, n, r, s, o, a, l, c, u), this.isCubeTexture = !0, this.flipY = !1;
  }
  /**
   * Alias for {@link CubeTexture#image}.
   *
   * @type {Array<Image>}
   */
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class qa extends Dt {
  /**
   * Constructs a new cube render target.
   *
   * @param {number} [size=1] - The size of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const n = { width: e, height: e, depth: 1 }, r = [n, n, n, n, n, n];
    this.texture = new Uo(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  /**
   * Converts the given equirectangular texture to a cube map.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Texture} texture - The equirectangular texture.
   * @return {WebGLCubeRenderTarget} A reference to this cube render target.
   */
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, r = new ei(5, 5, 5), s = new st({
      name: "CubemapFromEquirect",
      uniforms: jn(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    s.uniforms.tEquirect.value = t;
    const o = new ht(r, s), a = t.minFilter;
    return t.minFilter === 1008 && (t.minFilter = 1006), new Xa(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  /**
   * Clears this cube render target.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {boolean} [color=true] - Whether the color buffer should be cleared or not.
   * @param {boolean} [depth=true] - Whether the depth buffer should be cleared or not.
   * @param {boolean} [stencil=true] - Whether the stencil buffer should be cleared or not.
   */
  clear(e, t = !0, n = !0, r = !0) {
    const s = e.getRenderTarget();
    for (let o = 0; o < 6; o++)
      e.setRenderTarget(this, o), e.clear(t, n, r);
    e.setRenderTarget(s);
  }
}
class Oi extends At {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Ya = { type: "move" };
class Cr {
  /**
   * Constructs a new XR controller.
   */
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  /**
   * Returns a group representing the hand space of the XR controller.
   *
   * @return {Group} A group representing the hand space of the XR controller.
   */
  getHandSpace() {
    return this._hand === null && (this._hand = new Oi(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  /**
   * Returns a group representing the target ray space of the XR controller.
   *
   * @return {Group} A group representing the target ray space of the XR controller.
   */
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Oi(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new D(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new D()), this._targetRay;
  }
  /**
   * Returns a group representing the grip space of the XR controller.
   *
   * @return {Group} A group representing the grip space of the XR controller.
   */
  getGripSpace() {
    return this._grip === null && (this._grip = new Oi(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new D(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new D()), this._grip;
  }
  /**
   * Dispatches the given event to the groups representing
   * the different coordinate spaces of the XR controller.
   *
   * @param {Object} event - The event to dispatch.
   * @return {WebXRController} A reference to this instance.
   */
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  /**
   * Connects the controller with the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t)
        for (const n of e.hand.values())
          this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  /**
   * Disconnects the controller from the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  /**
   * Updates the controller with the given input source, XR frame and reference space.
   * This updates the transformations of the groups that represent the different
   * coordinate systems of the controller.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @param {XRFrame} frame - The XR frame.
   * @param {XRReferenceSpace} referenceSpace - The reference space.
   * @return {WebXRController} A reference to this instance.
   */
  update(e, t, n) {
    let r = null, s = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        o = !0;
        for (const v of e.hand.values()) {
          const m = t.getJointPose(v, n), p = this._getHandJoint(c, v);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = !0, p.jointRadius = m.radius), p.visible = m !== null;
        }
        const u = c.joints["index-finger-tip"], h = c.joints["thumb-tip"], f = u.position.distanceTo(h.position), d = 0.02, g = 5e-3;
        c.inputState.pinching && f > d + g ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !c.inputState.pinching && f <= d - g && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else
        l !== null && e.gripSpace && (s = t.getPose(e.gripSpace, n), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (r = t.getPose(e.targetRaySpace, n), r === null && s !== null && (r = s), r !== null && (a.matrix.fromArray(r.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(r.linearVelocity)) : a.hasLinearVelocity = !1, r.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(r.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Ya)));
    }
    return a !== null && (a.visible = r !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = o !== null), this;
  }
  /**
   * Returns a group representing the hand joint for the given input joint.
   *
   * @private
   * @param {Group} hand - The group representing the hand space.
   * @param {XRJointSpace} inputjoint - The hand joint data.
   * @return {Group} A group representing the hand joint for the given input joint.
   */
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const n = new Oi();
      n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}
class Ps extends At {
  /**
   * Constructs a new scene.
   */
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new jt(), this.environmentIntensity = 1, this.environmentRotation = new jt(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
class es extends bt {
  /**
   * Constructs a new data texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=NearestFilter] - The mag filter value.
   * @param {number} [minFilter=NearestFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(e = null, t = 1, n = 1, r, s, o, a, l, c = 1003, u = 1003, h, f) {
    super(null, o, a, l, c, u, r, s, h, f), this.isDataTexture = !0, this.image = { data: e, width: t, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Ds extends Rt {
  /**
   * Constructs a new instanced buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   * @param {number} [meshPerAttribute=1] - How often a value of this buffer attribute should be repeated.
   */
  constructor(e, t, n, r = 1) {
    super(e, t, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = r;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = !0, e;
  }
}
const Gn = /* @__PURE__ */ new Ye(), Ls = /* @__PURE__ */ new Ye(), Bi = [], Us = /* @__PURE__ */ new Tn(), ja = /* @__PURE__ */ new Ye(), li = /* @__PURE__ */ new ht(), ci = /* @__PURE__ */ new wn();
class Pr extends ht {
  /**
   * Constructs a new instanced mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   * @param {number} count - The number of instances.
   */
  constructor(e, t, n) {
    super(e, t), this.isInstancedMesh = !0, this.instanceMatrix = new Ds(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let r = 0; r < n; r++)
      this.setMatrixAt(r, ja);
  }
  /**
   * Computes the bounding box of the instanced mesh, and updates {@link InstancedMesh#boundingBox}.
   * The bounding box is not automatically computed by the engine; this method must be called by your app.
   * You may need to recompute the bounding box if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
   */
  computeBoundingBox() {
    const e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new Tn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < t; n++)
      this.getMatrixAt(n, Gn), Us.copy(e.boundingBox).applyMatrix4(Gn), this.boundingBox.union(Us);
  }
  /**
   * Computes the bounding sphere of the instanced mesh, and updates {@link InstancedMesh#boundingSphere}
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
   */
  computeBoundingSphere() {
    const e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new wn()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < t; n++)
      this.getMatrixAt(n, Gn), ci.copy(e.boundingSphere).applyMatrix4(Gn), this.boundingSphere.union(ci);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()), e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
  }
  /**
   * Gets the color of the defined instance.
   *
   * @param {number} index - The instance index.
   * @param {Color} color - The target object that is used to store the method's result.
   */
  getColorAt(e, t) {
    t.fromArray(this.instanceColor.array, e * 3);
  }
  /**
   * Gets the local transformation matrix of the defined instance.
   *
   * @param {number} index - The instance index.
   * @param {Matrix4} matrix - The target object that is used to store the method's result.
   */
  getMatrixAt(e, t) {
    t.fromArray(this.instanceMatrix.array, e * 16);
  }
  /**
   * Gets the morph target weights of the defined instance.
   *
   * @param {number} index - The instance index.
   * @param {Mesh} object - The target object that is used to store the method's result.
   */
  getMorphAt(e, t) {
    const n = t.morphTargetInfluences, r = this.morphTexture.source.data.data, s = n.length + 1, o = e * s + 1;
    for (let a = 0; a < n.length; a++)
      n[a] = r[o + a];
  }
  raycast(e, t) {
    const n = this.matrixWorld, r = this.count;
    if (li.geometry = this.geometry, li.material = this.material, li.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ci.copy(this.boundingSphere), ci.applyMatrix4(n), e.ray.intersectsSphere(ci) !== !1))
      for (let s = 0; s < r; s++) {
        this.getMatrixAt(s, Gn), Ls.multiplyMatrices(n, Gn), li.matrixWorld = Ls, li.raycast(e, Bi);
        for (let o = 0, a = Bi.length; o < a; o++) {
          const l = Bi[o];
          l.instanceId = s, l.object = this, t.push(l);
        }
        Bi.length = 0;
      }
  }
  /**
   * Sets the given color to the defined instance. Make sure you set the `needsUpdate` flag of
   * {@link InstancedMesh#instanceColor} to `true` after updating all the colors.
   *
   * @param {number} index - The instance index.
   * @param {Color} color - The instance color.
   */
  setColorAt(e, t) {
    this.instanceColor === null && (this.instanceColor = new Ds(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3);
  }
  /**
   * Sets the given local transformation matrix to the defined instance. Make sure you set the `needsUpdate` flag of
   * {@link InstancedMesh#instanceMatrix} to `true` after updating all the colors.
   *
   * @param {number} index - The instance index.
   * @param {Matrix4} matrix - The local transformation.
   */
  setMatrixAt(e, t) {
    t.toArray(this.instanceMatrix.array, e * 16);
  }
  /**
   * Sets the morph target weights to the defined instance. Make sure you set the `needsUpdate` flag of
   * {@link InstancedMesh#morphTexture} to `true` after updating all the influences.
   *
   * @param {number} index - The instance index.
   * @param {Mesh} object -  A mesh which `morphTargetInfluences` property containing the morph target weights
   * of a single instance.
   */
  setMorphAt(e, t) {
    const n = t.morphTargetInfluences, r = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new es(new Float32Array(r * this.count), r, this.count, 1028, 1015));
    const s = this.morphTexture.source.data.data;
    let o = 0;
    for (let c = 0; c < n.length; c++)
      o += n[c];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = r * e;
    s[l] = a, s.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}
const Dr = /* @__PURE__ */ new D(), $a = /* @__PURE__ */ new D(), Ka = /* @__PURE__ */ new ke();
class Sn {
  /**
   * Constructs a new plane.
   *
   * @param {Vector3} [normal=(1,0,0)] - A unit length vector defining the normal of the plane.
   * @param {number} [constant=0] - The signed distance from the origin to the plane.
   */
  constructor(e = new D(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  /**
   * Sets the plane components by copying the given values.
   *
   * @param {Vector3} normal - The normal.
   * @param {number} constant - The constant.
   * @return {Plane} A reference to this plane.
   */
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  /**
   * Sets the plane components by defining `x`, `y`, `z` as the
   * plane normal and `w` as the constant.
   *
   * @param {number} x - The value for the normal's x component.
   * @param {number} y - The value for the normal's y component.
   * @param {number} z - The value for the normal's z component.
   * @param {number} w - The constant value.
   * @return {Plane} A reference to this plane.
   */
  setComponents(e, t, n, r) {
    return this.normal.set(e, t, n), this.constant = r, this;
  }
  /**
   * Sets the plane from the given normal and coplanar point (that is a point
   * that lies onto the plane).
   *
   * @param {Vector3} normal - The normal.
   * @param {Vector3} point - A coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  /**
   * Sets the plane from three coplanar points. The winding order is
   * assumed to be counter-clockwise, and determines the direction of
   * the plane normal.
   *
   * @param {Vector3} a - The first coplanar point.
   * @param {Vector3} b - The second coplanar point.
   * @param {Vector3} c - The third coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromCoplanarPoints(e, t, n) {
    const r = Dr.subVectors(n, t).cross($a.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  /**
   * Copies the values of the given plane to this instance.
   *
   * @param {Plane} plane - The plane to copy.
   * @return {Plane} A reference to this plane.
   */
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  /**
   * Normalizes the plane normal and adjusts the constant accordingly.
   *
   * @return {Plane} A reference to this plane.
   */
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  /**
   * Negates both the plane normal and the constant.
   *
   * @return {Plane} A reference to this plane.
   */
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  /**
   * Returns the signed distance from the given point to this plane.
   *
   * @param {Vector3} point - The point to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  /**
   * Returns the signed distance from the given sphere to this plane.
   *
   * @param {Sphere} sphere - The sphere to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  /**
   * Projects a the given point onto the plane.
   *
   * @param {Vector3} point - The point to project.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The projected point on the plane.
   */
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  /**
   * Returns the intersection point of the passed line and the plane. Returns
   * `null` if the line does not intersect. Returns the line's starting point if
   * the line is coplanar with the plane.
   *
   * @param {Line3} line - The line to compute the intersection for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectLine(e, t) {
    const n = e.delta(Dr), r = this.normal.dot(n);
    if (r === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const s = -(e.start.dot(this.normal) + this.constant) / r;
    return s < 0 || s > 1 ? null : t.copy(e.start).addScaledVector(n, s);
  }
  /**
   * Returns `true` if the given line segment intersects with (passes through) the plane.
   *
   * @param {Line3} line - The line to test.
   * @return {boolean} Whether the given line segment intersects with the plane or not.
   */
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  /**
   * Returns `true` if the given bounding box intersects with the plane.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with the plane or not.
   */
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns `true` if the given bounding sphere intersects with the plane.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with the plane or not.
   */
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns a coplanar vector to the plane, by calculating the
   * projection of the normal at the origin onto the plane.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The coplanar point.
   */
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  /**
   * Apply a 4x4 matrix to the plane. The matrix must be an affine, homogeneous transform.
   *
   * The optional normal matrix can be pre-computed like so:
   * ```js
   * const optionalNormalMatrix = new THREE.Matrix3().getNormalMatrix( matrix );
   * ```
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @param {Matrix4} [optionalNormalMatrix] - A pre-computed normal matrix.
   * @return {Plane} A reference to this plane.
   */
  applyMatrix4(e, t) {
    const n = t || Ka.getNormalMatrix(e), r = this.coplanarPoint(Dr).applyMatrix4(e), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -r.dot(s), this;
  }
  /**
   * Translates the plane by the distance defined by the given offset vector.
   * Note that this only affects the plane constant and will not affect the normal vector.
   *
   * @param {Vector3} offset - The offset vector.
   * @return {Plane} A reference to this plane.
   */
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  /**
   * Returns `true` if this plane is equal with the given one.
   *
   * @param {Plane} plane - The plane to test for equality.
   * @return {boolean} Whether this plane is equal with the given one.
   */
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  /**
   * Returns a new plane with copied values from this instance.
   *
   * @return {Plane} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
const xn = /* @__PURE__ */ new wn(), Ja = /* @__PURE__ */ new be(0.5, 0.5), zi = /* @__PURE__ */ new D();
class ts {
  /**
   * Constructs a new frustum.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   */
  constructor(e = new Sn(), t = new Sn(), n = new Sn(), r = new Sn(), s = new Sn(), o = new Sn()) {
    this.planes = [e, t, n, r, s, o];
  }
  /**
   * Sets the frustum planes by copying the given planes.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   * @return {Frustum} A reference to this frustum.
   */
  set(e, t, n, r, s, o) {
    const a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(r), a[4].copy(s), a[5].copy(o), this;
  }
  /**
   * Copies the values of the given frustum to this instance.
   *
   * @param {Frustum} frustum - The frustum to copy.
   * @return {Frustum} A reference to this frustum.
   */
  copy(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      t[n].copy(e.planes[n]);
    return this;
  }
  /**
   * Sets the frustum planes from the given projection matrix.
   *
   * @param {Matrix4} m - The projection matrix.
   * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} coordinateSystem - The coordinate system.
   * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
   * @return {Frustum} A reference to this frustum.
   */
  setFromProjectionMatrix(e, t = 2e3, n = !1) {
    const r = this.planes, s = e.elements, o = s[0], a = s[1], l = s[2], c = s[3], u = s[4], h = s[5], f = s[6], d = s[7], g = s[8], v = s[9], m = s[10], p = s[11], E = s[12], M = s[13], x = s[14], T = s[15];
    if (r[0].setComponents(c - o, d - u, p - g, T - E).normalize(), r[1].setComponents(c + o, d + u, p + g, T + E).normalize(), r[2].setComponents(c + a, d + h, p + v, T + M).normalize(), r[3].setComponents(c - a, d - h, p - v, T - M).normalize(), n)
      r[4].setComponents(l, f, m, x).normalize(), r[5].setComponents(c - l, d - f, p - m, T - x).normalize();
    else if (r[4].setComponents(c - l, d - f, p - m, T - x).normalize(), t === 2e3)
      r[5].setComponents(c + l, d + f, p + m, T + x).normalize();
    else if (t === 2001)
      r[5].setComponents(l, f, m, x).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  /**
   * Returns `true` if the 3D object's bounding sphere is intersecting this frustum.
   *
   * Note that the 3D object must have a geometry so that the bounding sphere can be calculated.
   *
   * @param {Object3D} object - The 3D object to test.
   * @return {boolean} Whether the 3D object's bounding sphere is intersecting this frustum or not.
   */
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), xn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), xn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(xn);
  }
  /**
   * Returns `true` if the given sprite is intersecting this frustum.
   *
   * @param {Sprite} sprite - The sprite to test.
   * @return {boolean} Whether the sprite is intersecting this frustum or not.
   */
  intersectsSprite(e) {
    xn.center.set(0, 0, 0);
    const t = Ja.distanceTo(e.center);
    return xn.radius = 0.7071067811865476 + t, xn.applyMatrix4(e.matrixWorld), this.intersectsSphere(xn);
  }
  /**
   * Returns `true` if the given bounding sphere is intersecting this frustum.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the bounding sphere is intersecting this frustum or not.
   */
  intersectsSphere(e) {
    const t = this.planes, n = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++)
      if (t[s].distanceToPoint(n) < r)
        return !1;
    return !0;
  }
  /**
   * Returns `true` if the given bounding box is intersecting this frustum.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box is intersecting this frustum or not.
   */
  intersectsBox(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) {
      const r = t[n];
      if (zi.x = r.normal.x > 0 ? e.max.x : e.min.x, zi.y = r.normal.y > 0 ? e.max.y : e.min.y, zi.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(zi) < 0)
        return !1;
    }
    return !0;
  }
  /**
   * Returns `true` if the given point lies within the frustum.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the point lies within this frustum or not.
   */
  containsPoint(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      if (t[n].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  /**
   * Returns a new frustum with copied values from this instance.
   *
   * @return {Frustum} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class Za extends Qn {
  /**
   * Constructs a new line basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new Ve(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
const Ki = /* @__PURE__ */ new D(), Ji = /* @__PURE__ */ new D(), Fs = /* @__PURE__ */ new Ye(), ui = /* @__PURE__ */ new Qr(), ki = /* @__PURE__ */ new wn(), Lr = /* @__PURE__ */ new D(), Is = /* @__PURE__ */ new D();
class Qa extends At {
  /**
   * Constructs a new line.
   *
   * @param {BufferGeometry} [geometry] - The line geometry.
   * @param {Material|Array<Material>} [material] - The line material.
   */
  constructor(e = new gt(), t = new Za()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  /**
   * Computes an array of distance values which are necessary for rendering dashed lines.
   * For each vertex in the geometry, the method calculates the cumulative length from the
   * current point to the very beginning of the line.
   *
   * @return {Line} A reference to this line.
   */
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, n = [0];
      for (let r = 1, s = t.count; r < s; r++)
        Ki.fromBufferAttribute(t, r - 1), Ji.fromBufferAttribute(t, r), n[r] = n[r - 1], n[r] += Ki.distanceTo(Ji);
      e.setAttribute("lineDistance", new ut(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(e, t) {
    const n = this.geometry, r = this.matrixWorld, s = e.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), ki.copy(n.boundingSphere), ki.applyMatrix4(r), ki.radius += s, e.ray.intersectsSphere(ki) === !1) return;
    Fs.copy(r).invert(), ui.copy(e.ray).applyMatrix4(Fs);
    const a = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, u = n.index, f = n.attributes.position;
    if (u !== null) {
      const d = Math.max(0, o.start), g = Math.min(u.count, o.start + o.count);
      for (let v = d, m = g - 1; v < m; v += c) {
        const p = u.getX(v), E = u.getX(v + 1), M = Gi(this, e, ui, l, p, E, v);
        M && t.push(M);
      }
      if (this.isLineLoop) {
        const v = u.getX(g - 1), m = u.getX(d), p = Gi(this, e, ui, l, v, m, g - 1);
        p && t.push(p);
      }
    } else {
      const d = Math.max(0, o.start), g = Math.min(f.count, o.start + o.count);
      for (let v = d, m = g - 1; v < m; v += c) {
        const p = Gi(this, e, ui, l, v, v + 1, v);
        p && t.push(p);
      }
      if (this.isLineLoop) {
        const v = Gi(this, e, ui, l, g - 1, d, g - 1);
        v && t.push(v);
      }
    }
  }
  /**
   * Sets the values of {@link Line#morphTargetDictionary} and {@link Line#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
}
function Gi(i, e, t, n, r, s, o) {
  const a = i.geometry.attributes.position;
  if (Ki.fromBufferAttribute(a, r), Ji.fromBufferAttribute(a, s), t.distanceSqToSegment(Ki, Ji, Lr, Is) > n) return;
  Lr.applyMatrix4(i.matrixWorld);
  const c = e.ray.origin.distanceTo(Lr);
  if (!(c < e.near || c > e.far))
    return {
      distance: c,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Is.clone().applyMatrix4(i.matrixWorld),
      index: o,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i
    };
}
const Ns = /* @__PURE__ */ new D(), Os = /* @__PURE__ */ new D();
class el extends Qa {
  /**
   * Constructs a new line segments.
   *
   * @param {BufferGeometry} [geometry] - The line geometry.
   * @param {Material|Array<Material>} [material] - The line material.
   */
  constructor(e, t) {
    super(e, t), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, n = [];
      for (let r = 0, s = t.count; r < s; r += 2)
        Ns.fromBufferAttribute(t, r), Os.fromBufferAttribute(t, r + 1), n[r] = r === 0 ? 0 : n[r - 1], n[r + 1] = n[r] + Ns.distanceTo(Os);
      e.setAttribute("lineDistance", new ut(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class tl extends Qn {
  /**
   * Constructs a new points material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new Ve(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}
const Bs = /* @__PURE__ */ new Ye(), qr = /* @__PURE__ */ new Qr(), Vi = /* @__PURE__ */ new wn(), Hi = /* @__PURE__ */ new D();
class nl extends At {
  /**
   * Constructs a new point cloud.
   *
   * @param {BufferGeometry} [geometry] - The points geometry.
   * @param {Material|Array<Material>} [material] - The points material.
   */
  constructor(e = new gt(), t = new tl()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  /**
   * Computes intersection points between a casted ray and this point cloud.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(e, t) {
    const n = this.geometry, r = this.matrixWorld, s = e.params.Points.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Vi.copy(n.boundingSphere), Vi.applyMatrix4(r), Vi.radius += s, e.ray.intersectsSphere(Vi) === !1) return;
    Bs.copy(r).invert(), qr.copy(e.ray).applyMatrix4(Bs);
    const a = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = n.index, h = n.attributes.position;
    if (c !== null) {
      const f = Math.max(0, o.start), d = Math.min(c.count, o.start + o.count);
      for (let g = f, v = d; g < v; g++) {
        const m = c.getX(g);
        Hi.fromBufferAttribute(h, m), zs(Hi, m, l, r, e, t, this);
      }
    } else {
      const f = Math.max(0, o.start), d = Math.min(h.count, o.start + o.count);
      for (let g = f, v = d; g < v; g++)
        Hi.fromBufferAttribute(h, g), zs(Hi, g, l, r, e, t, this);
    }
  }
  /**
   * Sets the values of {@link Points#morphTargetDictionary} and {@link Points#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
}
function zs(i, e, t, n, r, s, o) {
  const a = qr.distanceSqToPoint(i);
  if (a < t) {
    const l = new D();
    qr.closestPointToPoint(i, l), l.applyMatrix4(n);
    const c = r.ray.origin.distanceTo(l);
    if (c < r.near || c > r.far) return;
    s.push({
      distance: c,
      distanceToRay: Math.sqrt(a),
      point: l,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: o
    });
  }
}
class rr extends bt {
  /**
   * Constructs a new depth texture.
   *
   * @param {number} width - The width of the texture.
   * @param {number} height - The height of the texture.
   * @param {number} [type=UnsignedIntType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {number} [format=DepthFormat] - The texture format.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e, t, n = 1014, r, s, o, a = 1003, l = 1003, c, u = 1026, h = 1) {
    if (u !== 1026 && u !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const f = { width: e, height: t, depth: h };
    super(f, r, s, o, a, l, u, n, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new Jr(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
class Fo extends bt {
  /**
   * Creates a new raw texture.
   *
   * @param {?(WebGLTexture|GPUTexture)} [sourceTexture=null] - The external texture.
   */
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class sr extends gt {
  /**
   * Constructs a new cylinder geometry.
   *
   * @param {number} [radiusTop=1] - Radius of the cylinder at the top.
   * @param {number} [radiusBottom=1] - Radius of the cylinder at the bottom.
   * @param {number} [height=1] - Height of the cylinder.
   * @param {number} [radialSegments=32] - Number of segmented faces around the circumference of the cylinder.
   * @param {number} [heightSegments=1] - Number of rows of faces along the height of the cylinder.
   * @param {boolean} [openEnded=false] - Whether the base of the cylinder is open or capped.
   * @param {number} [thetaStart=0] - Start angle for first segment, in radians.
   * @param {number} [thetaLength=Math.PI*2] - The central angle, often called theta, of the circular sector, in radians.
   * The default value results in a complete cylinder.
   */
  constructor(e = 1, t = 1, n = 1, r = 32, s = 1, o = !1, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: e,
      radiusBottom: t,
      height: n,
      radialSegments: r,
      heightSegments: s,
      openEnded: o,
      thetaStart: a,
      thetaLength: l
    };
    const c = this;
    r = Math.floor(r), s = Math.floor(s);
    const u = [], h = [], f = [], d = [];
    let g = 0;
    const v = [], m = n / 2;
    let p = 0;
    E(), o === !1 && (e > 0 && M(!0), t > 0 && M(!1)), this.setIndex(u), this.setAttribute("position", new ut(h, 3)), this.setAttribute("normal", new ut(f, 3)), this.setAttribute("uv", new ut(d, 2));
    function E() {
      const x = new D(), T = new D();
      let w = 0;
      const R = (t - e) / n;
      for (let L = 0; L <= s; L++) {
        const b = [], S = L / s, P = S * (t - e) + e;
        for (let O = 0; O <= r; O++) {
          const F = O / r, W = F * l + a, X = Math.sin(W), H = Math.cos(W);
          T.x = P * X, T.y = -S * n + m, T.z = P * H, h.push(T.x, T.y, T.z), x.set(X, R, H).normalize(), f.push(x.x, x.y, x.z), d.push(F, 1 - S), b.push(g++);
        }
        v.push(b);
      }
      for (let L = 0; L < r; L++)
        for (let b = 0; b < s; b++) {
          const S = v[b][L], P = v[b + 1][L], O = v[b + 1][L + 1], F = v[b][L + 1];
          (e > 0 || b !== 0) && (u.push(S, P, F), w += 3), (t > 0 || b !== s - 1) && (u.push(P, O, F), w += 3);
        }
      c.addGroup(p, w, 0), p += w;
    }
    function M(x) {
      const T = g, w = new be(), R = new D();
      let L = 0;
      const b = x === !0 ? e : t, S = x === !0 ? 1 : -1;
      for (let O = 1; O <= r; O++)
        h.push(0, m * S, 0), f.push(0, S, 0), d.push(0.5, 0.5), g++;
      const P = g;
      for (let O = 0; O <= r; O++) {
        const W = O / r * l + a, X = Math.cos(W), H = Math.sin(W);
        R.x = b * H, R.y = m * S, R.z = b * X, h.push(R.x, R.y, R.z), f.push(0, S, 0), w.x = X * 0.5 + 0.5, w.y = H * 0.5 * S + 0.5, d.push(w.x, w.y), g++;
      }
      for (let O = 0; O < r; O++) {
        const F = T + O, W = P + O;
        x === !0 ? u.push(W, W + 1, F) : u.push(W + 1, W, F), L += 3;
      }
      c.addGroup(p, L, x === !0 ? 1 : 2), p += L;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {CylinderGeometry} A new instance.
   */
  static fromJSON(e) {
    return new sr(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class on {
  /**
   * Constructs a new curve.
   */
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor.
   *
   * @abstract
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor. Unlike {@link Curve#getPoint}, this method honors the length
   * of the curve which equidistant samples.
   *
   * @param {number} u - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPointAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getPoint(n, t);
  }
  /**
   * This method samples the curve via {@link Curve#getPoint} and returns an array of points representing
   * the curve shape.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++)
      t.push(this.getPoint(n / e));
    return t;
  }
  // Get sequence of points using getPointAt( u )
  /**
   * This method samples the curve via {@link Curve#getPointAt} and returns an array of points representing
   * the curve shape. Unlike {@link Curve#getPoints}, this method returns equi-spaced points across the entire
   * curve.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getSpacedPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++)
      t.push(this.getPointAt(n / e));
    return t;
  }
  /**
   * Returns the total arc length of the curve.
   *
   * @return {number} The length of the curve.
   */
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  /**
   * Returns an array of cumulative segment lengths of the curve.
   *
   * @param {number} [divisions=this.arcLengthDivisions] - The number of divisions.
   * @return {Array<number>} An array holding the cumulative segment lengths.
   */
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const t = [];
    let n, r = this.getPoint(0), s = 0;
    t.push(0);
    for (let o = 1; o <= e; o++)
      n = this.getPoint(o / e), s += n.distanceTo(r), t.push(s), r = n;
    return this.cacheArcLengths = t, t;
  }
  /**
   * Update the cumulative segment distance cache. The method must be called
   * every time curve parameters are changed. If an updated curve is part of a
   * composed curve like {@link CurvePath}, this method must be called on the
   * composed curve, too.
   */
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  /**
   * Given an interpolation factor in the range `[0,1]`, this method returns an updated
   * interpolation factor in the same range that can be ued to sample equidistant points
   * from a curve.
   *
   * @param {number} u - The interpolation factor.
   * @param {?number} distance - An optional distance on the curve.
   * @return {number} The updated interpolation factor.
   */
  getUtoTmapping(e, t = null) {
    const n = this.getLengths();
    let r = 0;
    const s = n.length;
    let o;
    t ? o = t : o = e * n[s - 1];
    let a = 0, l = s - 1, c;
    for (; a <= l; )
      if (r = Math.floor(a + (l - a) / 2), c = n[r] - o, c < 0)
        a = r + 1;
      else if (c > 0)
        l = r - 1;
      else {
        l = r;
        break;
      }
    if (r = l, n[r] === o)
      return r / (s - 1);
    const u = n[r], f = n[r + 1] - u, d = (o - u) / f;
    return (r + d) / (s - 1);
  }
  /**
   * Returns a unit vector tangent for the given interpolation factor.
   * If the derived curve does not implement its tangent derivation,
   * two points a small delta apart will be used to find its gradient
   * which seems to give a reasonable approximation.
   *
   * @param {number} t - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   */
  getTangent(e, t) {
    let r = e - 1e-4, s = e + 1e-4;
    r < 0 && (r = 0), s > 1 && (s = 1);
    const o = this.getPoint(r), a = this.getPoint(s), l = t || (o.isVector2 ? new be() : new D());
    return l.copy(a).sub(o).normalize(), l;
  }
  /**
   * Same as {@link Curve#getTangent} but with equidistant samples.
   *
   * @param {number} u - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   * @see {@link Curve#getPointAt}
   */
  getTangentAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  /**
   * Generates the Frenet Frames. Requires a curve definition in 3D space. Used
   * in geometries like {@link TubeGeometry} or {@link ExtrudeGeometry}.
   *
   * @param {number} segments - The number of segments.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @return {{tangents: Array<Vector3>, normals: Array<Vector3>, binormals: Array<Vector3>}} The Frenet Frames.
   */
  computeFrenetFrames(e, t = !1) {
    const n = new D(), r = [], s = [], o = [], a = new D(), l = new Ye();
    for (let d = 0; d <= e; d++) {
      const g = d / e;
      r[d] = this.getTangentAt(g, new D());
    }
    s[0] = new D(), o[0] = new D();
    let c = Number.MAX_VALUE;
    const u = Math.abs(r[0].x), h = Math.abs(r[0].y), f = Math.abs(r[0].z);
    u <= c && (c = u, n.set(1, 0, 0)), h <= c && (c = h, n.set(0, 1, 0)), f <= c && n.set(0, 0, 1), a.crossVectors(r[0], n).normalize(), s[0].crossVectors(r[0], a), o[0].crossVectors(r[0], s[0]);
    for (let d = 1; d <= e; d++) {
      if (s[d] = s[d - 1].clone(), o[d] = o[d - 1].clone(), a.crossVectors(r[d - 1], r[d]), a.length() > Number.EPSILON) {
        a.normalize();
        const g = Math.acos(He(r[d - 1].dot(r[d]), -1, 1));
        s[d].applyMatrix4(l.makeRotationAxis(a, g));
      }
      o[d].crossVectors(r[d], s[d]);
    }
    if (t === !0) {
      let d = Math.acos(He(s[0].dot(s[e]), -1, 1));
      d /= e, r[0].dot(a.crossVectors(s[0], s[e])) > 0 && (d = -d);
      for (let g = 1; g <= e; g++)
        s[g].applyMatrix4(l.makeRotationAxis(r[g], d * g)), o[g].crossVectors(r[g], s[g]);
    }
    return {
      tangents: r,
      normals: s,
      binormals: o
    };
  }
  /**
   * Returns a new curve with copied values from this instance.
   *
   * @return {Curve} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given curve to this instance.
   *
   * @param {Curve} source - The curve to copy.
   * @return {Curve} A reference to this curve.
   */
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
  /**
   * Serializes the curve into JSON.
   *
   * @return {Object} A JSON object representing the serialized curve.
   * @see {@link ObjectLoader#parse}
   */
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  /**
   * Deserializes the curve from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized curve.
   * @return {Curve} A reference to this curve.
   */
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
}
class Io extends on {
  /**
   * Constructs a new ellipse curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [xRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [yRadius=1] - The radius of the ellipse in the y direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   */
  constructor(e = 0, t = 0, n = 1, r = 1, s = 0, o = Math.PI * 2, a = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = s, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new be()) {
    const n = t, r = Math.PI * 2;
    let s = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(s) < Number.EPSILON;
    for (; s < 0; ) s += r;
    for (; s > r; ) s -= r;
    s < Number.EPSILON && (o ? s = 0 : s = r), this.aClockwise === !0 && !o && (s === r ? s = -r : s = s - r);
    const a = this.aStartAngle + e * s;
    let l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const u = Math.cos(this.aRotation), h = Math.sin(this.aRotation), f = l - this.aX, d = c - this.aY;
      l = f * u - d * h + this.aX, c = f * h + d * u + this.aY;
    }
    return n.set(l, c);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}
class il extends Io {
  /**
   * Constructs a new arc curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [aRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   */
  constructor(e, t, n, r, s, o) {
    super(e, t, n, n, r, s, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function ns() {
  let i = 0, e = 0, t = 0, n = 0;
  function r(s, o, a, l) {
    i = s, e = a, t = -3 * s + 3 * o - 2 * a - l, n = 2 * s - 2 * o + a + l;
  }
  return {
    initCatmullRom: function(s, o, a, l, c) {
      r(o, a, c * (a - s), c * (l - o));
    },
    initNonuniformCatmullRom: function(s, o, a, l, c, u, h) {
      let f = (o - s) / c - (a - s) / (c + u) + (a - o) / u, d = (a - o) / u - (l - o) / (u + h) + (l - a) / h;
      f *= u, d *= u, r(o, a, f, d);
    },
    calc: function(s) {
      const o = s * s, a = o * s;
      return i + e * s + t * o + n * a;
    }
  };
}
const Wi = /* @__PURE__ */ new D(), Ur = /* @__PURE__ */ new ns(), Fr = /* @__PURE__ */ new ns(), Ir = /* @__PURE__ */ new ns();
class rl extends on {
  /**
   * Constructs a new Catmull-Rom curve.
   *
   * @param {Array<Vector3>} [points] - An array of 3D points defining the curve.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @param {('centripetal'|'chordal'|'catmullrom')} [curveType='centripetal'] - The curve type.
   * @param {number} [tension=0.5] - Tension of the curve.
   */
  constructor(e = [], t = !1, n = "centripetal", r = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new D()) {
    const n = t, r = this.points, s = r.length, o = (s - (this.closed ? 0 : 1)) * e;
    let a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / s) + 1) * s : l === 0 && a === s - 1 && (a = s - 2, l = 1);
    let c, u;
    this.closed || a > 0 ? c = r[(a - 1) % s] : (Wi.subVectors(r[0], r[1]).add(r[0]), c = Wi);
    const h = r[a % s], f = r[(a + 1) % s];
    if (this.closed || a + 2 < s ? u = r[(a + 2) % s] : (Wi.subVectors(r[s - 1], r[s - 2]).add(r[s - 1]), u = Wi), this.curveType === "centripetal" || this.curveType === "chordal") {
      const d = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(h), d), v = Math.pow(h.distanceToSquared(f), d), m = Math.pow(f.distanceToSquared(u), d);
      v < 1e-4 && (v = 1), g < 1e-4 && (g = v), m < 1e-4 && (m = v), Ur.initNonuniformCatmullRom(c.x, h.x, f.x, u.x, g, v, m), Fr.initNonuniformCatmullRom(c.y, h.y, f.y, u.y, g, v, m), Ir.initNonuniformCatmullRom(c.z, h.z, f.z, u.z, g, v, m);
    } else this.curveType === "catmullrom" && (Ur.initCatmullRom(c.x, h.x, f.x, u.x, this.tension), Fr.initCatmullRom(c.y, h.y, f.y, u.y, this.tension), Ir.initCatmullRom(c.z, h.z, f.z, u.z, this.tension));
    return n.set(
      Ur.calc(l),
      Fr.calc(l),
      Ir.calc(l)
    ), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(new D().fromArray(r));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
}
function ks(i, e, t, n, r) {
  const s = (n - e) * 0.5, o = (r - t) * 0.5, a = i * i, l = i * a;
  return (2 * t - 2 * n + s + o) * l + (-3 * t + 3 * n - 2 * s - o) * a + s * i + t;
}
function sl(i, e) {
  const t = 1 - i;
  return t * t * e;
}
function ol(i, e) {
  return 2 * (1 - i) * i * e;
}
function al(i, e) {
  return i * i * e;
}
function mi(i, e, t, n) {
  return sl(i, e) + ol(i, t) + al(i, n);
}
function ll(i, e) {
  const t = 1 - i;
  return t * t * t * e;
}
function cl(i, e) {
  const t = 1 - i;
  return 3 * t * t * i * e;
}
function ul(i, e) {
  return 3 * (1 - i) * i * i * e;
}
function hl(i, e) {
  return i * i * i * e;
}
function gi(i, e, t, n, r) {
  return ll(i, e) + cl(i, t) + ul(i, n) + hl(i, r);
}
class fl extends on {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The first control point.
   * @param {Vector2} [v2] - The second control point.
   * @param {Vector2} [v3] - The end point.
   */
  constructor(e = new be(), t = new be(), n = new be(), r = new be()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new be()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return n.set(
      gi(e, r.x, s.x, o.x, a.x),
      gi(e, r.y, s.y, o.y, a.y)
    ), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class dl extends on {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The first control point.
   * @param {Vector3} [v2] - The second control point.
   * @param {Vector3} [v3] - The end point.
   */
  constructor(e = new D(), t = new D(), n = new D(), r = new D()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new D()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return n.set(
      gi(e, r.x, s.x, o.x, a.x),
      gi(e, r.y, s.y, o.y, a.y),
      gi(e, r.z, s.z, o.z, a.z)
    ), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class pl extends on {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector2} [v1] - The start point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(e = new be(), t = new be()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the line.
   */
  getPoint(e, t = new be()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new be()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class ml extends on {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector3} [v1] - The start point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(e = new D(), t = new D()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the line.
   */
  getPoint(e, t = new D()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new D()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class gl extends on {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The control point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(e = new be(), t = new be(), n = new be()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new be()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2;
    return n.set(
      mi(e, r.x, s.x, o.x),
      mi(e, r.y, s.y, o.y)
    ), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class No extends on {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The control point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(e = new D(), t = new D(), n = new D()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new D()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2;
    return n.set(
      mi(e, r.x, s.x, o.x),
      mi(e, r.y, s.y, o.y),
      mi(e, r.z, s.z, o.z)
    ), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class vl extends on {
  /**
   * Constructs a new 2D spline curve.
   *
   * @param {Array<Vector2>} [points] -  An array of 2D points defining the curve.
   */
  constructor(e = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new be()) {
    const n = t, r = this.points, s = (r.length - 1) * e, o = Math.floor(s), a = s - o, l = r[o === 0 ? o : o - 1], c = r[o], u = r[o > r.length - 2 ? r.length - 1 : o + 1], h = r[o > r.length - 3 ? r.length - 1 : o + 2];
    return n.set(
      ks(a, l.x, c.x, u.x, h.x),
      ks(a, l.y, c.y, u.y, h.y)
    ), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(new be().fromArray(r));
    }
    return this;
  }
}
var _l = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: il,
  CatmullRomCurve3: rl,
  CubicBezierCurve: fl,
  CubicBezierCurve3: dl,
  EllipseCurve: Io,
  LineCurve: pl,
  LineCurve3: ml,
  QuadraticBezierCurve: gl,
  QuadraticBezierCurve3: No,
  SplineCurve: vl
});
class sn extends gt {
  /**
   * Constructs a new plane geometry.
   *
   * @param {number} [width=1] - The width along the X axis.
   * @param {number} [height=1] - The height along the Y axis
   * @param {number} [widthSegments=1] - The number of segments along the X axis.
   * @param {number} [heightSegments=1] - The number of segments along the Y axis.
   */
  constructor(e = 1, t = 1, n = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: t,
      widthSegments: n,
      heightSegments: r
    };
    const s = e / 2, o = t / 2, a = Math.floor(n), l = Math.floor(r), c = a + 1, u = l + 1, h = e / a, f = t / l, d = [], g = [], v = [], m = [];
    for (let p = 0; p < u; p++) {
      const E = p * f - o;
      for (let M = 0; M < c; M++) {
        const x = M * h - s;
        g.push(x, -E, 0), v.push(0, 0, 1), m.push(M / a), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++)
      for (let E = 0; E < a; E++) {
        const M = E + c * p, x = E + c * (p + 1), T = E + 1 + c * (p + 1), w = E + 1 + c * p;
        d.push(M, x, w), d.push(x, T, w);
      }
    this.setIndex(d), this.setAttribute("position", new ut(g, 3)), this.setAttribute("normal", new ut(v, 3)), this.setAttribute("uv", new ut(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {PlaneGeometry} A new instance.
   */
  static fromJSON(e) {
    return new sn(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class Zi extends gt {
  /**
   * Constructs a new sphere geometry.
   *
   * @param {number} [radius=1] - The sphere radius.
   * @param {number} [widthSegments=32] - The number of horizontal segments. Minimum value is `3`.
   * @param {number} [heightSegments=16] - The number of vertical segments. Minimum value is `2`.
   * @param {number} [phiStart=0] - The horizontal starting angle in radians.
   * @param {number} [phiLength=Math.PI*2] - The horizontal sweep angle size.
   * @param {number} [thetaStart=0] - The vertical starting angle in radians.
   * @param {number} [thetaLength=Math.PI] - The vertical sweep angle size.
   */
  constructor(e = 1, t = 32, n = 16, r = 0, s = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: e,
      widthSegments: t,
      heightSegments: n,
      phiStart: r,
      phiLength: s,
      thetaStart: o,
      thetaLength: a
    }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
    const l = Math.min(o + a, Math.PI);
    let c = 0;
    const u = [], h = new D(), f = new D(), d = [], g = [], v = [], m = [];
    for (let p = 0; p <= n; p++) {
      const E = [], M = p / n;
      let x = 0;
      p === 0 && o === 0 ? x = 0.5 / t : p === n && l === Math.PI && (x = -0.5 / t);
      for (let T = 0; T <= t; T++) {
        const w = T / t;
        h.x = -e * Math.cos(r + w * s) * Math.sin(o + M * a), h.y = e * Math.cos(o + M * a), h.z = e * Math.sin(r + w * s) * Math.sin(o + M * a), g.push(h.x, h.y, h.z), f.copy(h).normalize(), v.push(f.x, f.y, f.z), m.push(w + x, 1 - M), E.push(c++);
      }
      u.push(E);
    }
    for (let p = 0; p < n; p++)
      for (let E = 0; E < t; E++) {
        const M = u[p][E + 1], x = u[p][E], T = u[p + 1][E], w = u[p + 1][E + 1];
        (p !== 0 || o > 0) && d.push(M, x, w), (p !== n - 1 || l < Math.PI) && d.push(x, T, w);
      }
    this.setIndex(d), this.setAttribute("position", new ut(g, 3)), this.setAttribute("normal", new ut(v, 3)), this.setAttribute("uv", new ut(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {SphereGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Zi(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
}
class Qi extends gt {
  /**
   * Constructs a new torus geometry.
   *
   * @param {number} [radius=1] - Radius of the torus, from the center of the torus to the center of the tube.
   * @param {number} [tube=0.4] - Radius of the tube. Must be smaller than `radius`.
   * @param {number} [radialSegments=12] - The number of radial segments.
   * @param {number} [tubularSegments=48] - The number of tubular segments.
   * @param {number} [arc=Math.PI*2] - Central angle in radians.
   */
  constructor(e = 1, t = 0.4, n = 12, r = 48, s = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: e,
      tube: t,
      radialSegments: n,
      tubularSegments: r,
      arc: s
    }, n = Math.floor(n), r = Math.floor(r);
    const o = [], a = [], l = [], c = [], u = new D(), h = new D(), f = new D();
    for (let d = 0; d <= n; d++)
      for (let g = 0; g <= r; g++) {
        const v = g / r * s, m = d / n * Math.PI * 2;
        h.x = (e + t * Math.cos(m)) * Math.cos(v), h.y = (e + t * Math.cos(m)) * Math.sin(v), h.z = t * Math.sin(m), a.push(h.x, h.y, h.z), u.x = e * Math.cos(v), u.y = e * Math.sin(v), f.subVectors(h, u).normalize(), l.push(f.x, f.y, f.z), c.push(g / r), c.push(d / n);
      }
    for (let d = 1; d <= n; d++)
      for (let g = 1; g <= r; g++) {
        const v = (r + 1) * d + g - 1, m = (r + 1) * (d - 1) + g - 1, p = (r + 1) * (d - 1) + g, E = (r + 1) * d + g;
        o.push(v, m, E), o.push(m, p, E);
      }
    this.setIndex(o), this.setAttribute("position", new ut(a, 3)), this.setAttribute("normal", new ut(l, 3)), this.setAttribute("uv", new ut(c, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {TorusGeometry} A new instance.
   */
  static fromJSON(e) {
    return new Qi(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
  }
}
class is extends gt {
  /**
   * Constructs a new tube geometry.
   *
   * @param {Curve} [path=QuadraticBezierCurve3] - A 3D curve defining the path of the tube.
   * @param {number} [tubularSegments=64] - The number of segments that make up the tube.
   * @param {number} [radius=1] -The radius of the tube.
   * @param {number} [radialSegments=8] - The number of segments that make up the cross-section.
   * @param {boolean} [closed=false] - Whether the tube is closed or not.
   */
  constructor(e = new No(new D(-1, -1, 0), new D(-1, 1, 0), new D(1, 1, 0)), t = 64, n = 1, r = 8, s = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: e,
      tubularSegments: t,
      radius: n,
      radialSegments: r,
      closed: s
    };
    const o = e.computeFrenetFrames(t, s);
    this.tangents = o.tangents, this.normals = o.normals, this.binormals = o.binormals;
    const a = new D(), l = new D(), c = new be();
    let u = new D();
    const h = [], f = [], d = [], g = [];
    v(), this.setIndex(g), this.setAttribute("position", new ut(h, 3)), this.setAttribute("normal", new ut(f, 3)), this.setAttribute("uv", new ut(d, 2));
    function v() {
      for (let M = 0; M < t; M++)
        m(M);
      m(s === !1 ? t : 0), E(), p();
    }
    function m(M) {
      u = e.getPointAt(M / t, u);
      const x = o.normals[M], T = o.binormals[M];
      for (let w = 0; w <= r; w++) {
        const R = w / r * Math.PI * 2, L = Math.sin(R), b = -Math.cos(R);
        l.x = b * x.x + L * T.x, l.y = b * x.y + L * T.y, l.z = b * x.z + L * T.z, l.normalize(), f.push(l.x, l.y, l.z), a.x = u.x + n * l.x, a.y = u.y + n * l.y, a.z = u.z + n * l.z, h.push(a.x, a.y, a.z);
      }
    }
    function p() {
      for (let M = 1; M <= t; M++)
        for (let x = 1; x <= r; x++) {
          const T = (r + 1) * (M - 1) + (x - 1), w = (r + 1) * M + (x - 1), R = (r + 1) * M + x, L = (r + 1) * (M - 1) + x;
          g.push(T, w, L), g.push(w, R, L);
        }
    }
    function E() {
      for (let M = 0; M <= t; M++)
        for (let x = 0; x <= r; x++)
          c.x = M / t, c.y = x / r, d.push(c.x, c.y);
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.path = this.parameters.path.toJSON(), e;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {TubeGeometry} A new instance.
   */
  static fromJSON(e) {
    return new is(
      new _l[e.path.type]().fromJSON(e.path),
      e.tubularSegments,
      e.radius,
      e.radialSegments,
      e.closed
    );
  }
}
class xl extends Qn {
  /**
   * Constructs a new mesh depth material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class yl extends Qn {
  /**
   * Constructs a new mesh distance material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const Nr = {
  /**
   * Whether caching is enabled or not.
   *
   * @static
   * @type {boolean}
   * @default false
   */
  enabled: !1,
  /**
   * A dictionary that holds cached files.
   *
   * @static
   * @type {Object<string,Object>}
   */
  files: {},
  /**
   * Adds a cache entry with a key to reference the file. If this key already
   * holds a file, it is overwritten.
   *
   * @static
   * @param {string} key - The key to reference the cached file.
   * @param {Object} file -  The file to be cached.
   */
  add: function(i, e) {
    this.enabled !== !1 && (this.files[i] = e);
  },
  /**
   * Gets the cached value for the given key.
   *
   * @static
   * @param {string} key - The key to reference the cached file.
   * @return {Object|undefined} The cached file. If the key does not exist `undefined` is returned.
   */
  get: function(i) {
    if (this.enabled !== !1)
      return this.files[i];
  },
  /**
   * Removes the cached file associated with the given key.
   *
   * @static
   * @param {string} key - The key to reference the cached file.
   */
  remove: function(i) {
    delete this.files[i];
  },
  /**
   * Remove all values from the cache.
   *
   * @static
   */
  clear: function() {
    this.files = {};
  }
};
class Ml {
  /**
   * Constructs a new loading manager.
   *
   * @param {Function} [onLoad] - Executes when all items have been loaded.
   * @param {Function} [onProgress] - Executes when single items have been loaded.
   * @param {Function} [onError] - Executes when an error occurs.
   */
  constructor(e, t, n) {
    const r = this;
    let s = !1, o = 0, a = 0, l;
    const c = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(u) {
      a++, s === !1 && r.onStart !== void 0 && r.onStart(u, o, a), s = !0;
    }, this.itemEnd = function(u) {
      o++, r.onProgress !== void 0 && r.onProgress(u, o, a), o === a && (s = !1, r.onLoad !== void 0 && r.onLoad());
    }, this.itemError = function(u) {
      r.onError !== void 0 && r.onError(u);
    }, this.resolveURL = function(u) {
      return l ? l(u) : u;
    }, this.setURLModifier = function(u) {
      return l = u, this;
    }, this.addHandler = function(u, h) {
      return c.push(u, h), this;
    }, this.removeHandler = function(u) {
      const h = c.indexOf(u);
      return h !== -1 && c.splice(h, 2), this;
    }, this.getHandler = function(u) {
      for (let h = 0, f = c.length; h < f; h += 2) {
        const d = c[h], g = c[h + 1];
        if (d.global && (d.lastIndex = 0), d.test(u))
          return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}
const Sl = /* @__PURE__ */ new Ml();
class rs {
  /**
   * Constructs a new loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(e) {
    this.manager = e !== void 0 ? e : Sl, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  /**
   * This method needs to be implemented by all concrete loaders. It holds the
   * logic for loading assets from the backend.
   *
   * @abstract
   * @param {string} url - The path/URL of the file to be loaded.
   * @param {Function} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
   * @param {onErrorCallback} [onError] - Executed when errors occur.
   */
  load() {
  }
  /**
   * A async version of {@link Loader#load}.
   *
   * @param {string} url - The path/URL of the file to be loaded.
   * @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
   * @return {Promise} A Promise that resolves when the asset has been loaded.
   */
  loadAsync(e, t) {
    const n = this;
    return new Promise(function(r, s) {
      n.load(e, r, t, s);
    });
  }
  /**
   * This method needs to be implemented by all concrete loaders. It holds the
   * logic for parsing the asset into three.js entities.
   *
   * @abstract
   * @param {any} data - The data to parse.
   */
  parse() {
  }
  /**
   * Sets the `crossOrigin` String to implement CORS for loading the URL
   * from a different domain that allows CORS.
   *
   * @param {string} crossOrigin - The `crossOrigin` value.
   * @return {Loader} A reference to this instance.
   */
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  /**
   * Whether the XMLHttpRequest uses credentials such as cookies, authorization
   * headers or TLS client certificates, see [XMLHttpRequest.withCredentials]{@link https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/withCredentials}.
   *
   * Note: This setting has no effect if you are loading files locally or from the same domain.
   *
   * @param {boolean} value - The `withCredentials` value.
   * @return {Loader} A reference to this instance.
   */
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  /**
   * Sets the base path for the asset.
   *
   * @param {string} path - The base path.
   * @return {Loader} A reference to this instance.
   */
  setPath(e) {
    return this.path = e, this;
  }
  /**
   * Sets the base path for dependent resources like textures.
   *
   * @param {string} resourcePath - The resource path.
   * @return {Loader} A reference to this instance.
   */
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  /**
   * Sets the given request header.
   *
   * @param {Object} requestHeader - A [request header]{@link https://developer.mozilla.org/en-US/docs/Glossary/Request_header}
   * for configuring the HTTP request.
   * @return {Loader} A reference to this instance.
   */
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  /**
   * This method can be implemented in loaders for aborting ongoing requests.
   *
   * @abstract
   * @return {Loader} A reference to this instance.
   */
  abort() {
    return this;
  }
}
rs.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const Vn = /* @__PURE__ */ new WeakMap();
class bl extends rs {
  /**
   * Constructs a new image loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(e) {
    super(e);
  }
  /**
   * Starts loading from the given URL and passes the loaded image
   * to the `onLoad()` callback. The method also returns a new `Image` object which can
   * directly be used for texture creation. If you do it this way, the texture
   * may pop up in your scene once the respective loading process is finished.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(Image)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Unsupported in this loader.
   * @param {onErrorCallback} onError - Executed when errors occur.
   * @return {Image} The image.
   */
  load(e, t, n, r) {
    this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const s = this, o = Nr.get(`image:${e}`);
    if (o !== void 0) {
      if (o.complete === !0)
        s.manager.itemStart(e), setTimeout(function() {
          t && t(o), s.manager.itemEnd(e);
        }, 0);
      else {
        let h = Vn.get(o);
        h === void 0 && (h = [], Vn.set(o, h)), h.push({ onLoad: t, onError: r });
      }
      return o;
    }
    const a = _i("img");
    function l() {
      u(), t && t(this);
      const h = Vn.get(this) || [];
      for (let f = 0; f < h.length; f++) {
        const d = h[f];
        d.onLoad && d.onLoad(this);
      }
      Vn.delete(this), s.manager.itemEnd(e);
    }
    function c(h) {
      u(), r && r(h), Nr.remove(`image:${e}`);
      const f = Vn.get(this) || [];
      for (let d = 0; d < f.length; d++) {
        const g = f[d];
        g.onError && g.onError(h);
      }
      Vn.delete(this), s.manager.itemError(e), s.manager.itemEnd(e);
    }
    function u() {
      a.removeEventListener("load", l, !1), a.removeEventListener("error", c, !1);
    }
    return a.addEventListener("load", l, !1), a.addEventListener("error", c, !1), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), Nr.add(`image:${e}`, a), s.manager.itemStart(e), a.src = e, a;
  }
}
class El extends rs {
  /**
   * Constructs a new texture loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(e) {
    super(e);
  }
  /**
   * Starts loading from the given URL and pass the fully loaded texture
   * to the `onLoad()` callback. The method also returns a new texture object which can
   * directly be used for material creation. If you do it this way, the texture
   * may pop up in your scene once the respective loading process is finished.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(Texture)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Unsupported in this loader.
   * @param {onErrorCallback} onError - Executed when errors occur.
   * @return {Texture} The texture.
   */
  load(e, t, n, r) {
    const s = new bt(), o = new bl(this.manager);
    return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(e, function(a) {
      s.image = a, s.needsUpdate = !0, t !== void 0 && t(s);
    }, n, r), s;
  }
}
class Oo extends Lo {
  /**
   * Constructs a new orthographic camera.
   *
   * @param {number} [left=-1] - The left plane of the camera's frustum.
   * @param {number} [right=1] - The right plane of the camera's frustum.
   * @param {number} [top=1] - The top plane of the camera's frustum.
   * @param {number} [bottom=-1] - The bottom plane of the camera's frustum.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = -1, t = 1, n = 1, r = -1, s = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = s, this.far = o, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   * @see {@link PerspectiveCamera#setViewOffset}
   */
  setViewOffset(e, t, n, r, s, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = n - e, o = n + e, a = r + t, l = r - t;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += c * this.view.offsetX, o = s + c * this.view.width, a -= u * this.view.offsetY, l = a - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, o, a, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
class Tl extends Gt {
  /**
   * Constructs a new array camera.
   *
   * @param {Array<PerspectiveCamera>} [array=[]] - An array of perspective sub cameras.
   */
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e;
  }
}
function Gs(i, e, t, n) {
  const r = wl(n);
  switch (t) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case 1021:
      return i * e;
    case 1028:
      return i * e / r.components * r.byteLength;
    case 1029:
      return i * e / r.components * r.byteLength;
    case 1030:
      return i * e * 2 / r.components * r.byteLength;
    case 1031:
      return i * e * 2 / r.components * r.byteLength;
    case 1022:
      return i * e * 3 / r.components * r.byteLength;
    case 1023:
      return i * e * 4 / r.components * r.byteLength;
    case 1033:
      return i * e * 4 / r.components * r.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case 33776:
    case 33777:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case 33778:
    case 33779:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case 35841:
    case 35843:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case 36196:
    case 37492:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case 37496:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case 37808:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case 37809:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case 37810:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case 37811:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case 37812:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case 37813:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case 37814:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case 37815:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case 37816:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case 37817:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case 37818:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case 37819:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case 37820:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case 37821:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case 36492:
    case 36494:
    case 36495:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case 36283:
    case 36284:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case 36285:
    case 36286:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${t} format.`
  );
}
function wl(i) {
  switch (i) {
    case 1009:
    case 1010:
      return { byteLength: 1, components: 1 };
    case 1012:
    case 1011:
    case 1016:
      return { byteLength: 2, components: 1 };
    case 1017:
    case 1018:
      return { byteLength: 2, components: 4 };
    case 1014:
    case 1013:
    case 1015:
      return { byteLength: 4, components: 1 };
    case 35902:
    case 35899:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "180"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function Bo() {
  let i = null, e = !1, t = null, n = null;
  function r(s, o) {
    t(s, o), n = i.requestAnimationFrame(r);
  }
  return {
    start: function() {
      e !== !0 && t !== null && (n = i.requestAnimationFrame(r), e = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), e = !1;
    },
    setAnimationLoop: function(s) {
      t = s;
    },
    setContext: function(s) {
      i = s;
    }
  };
}
function Al(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(a, l) {
    const c = a.array, u = a.usage, h = c.byteLength, f = i.createBuffer();
    i.bindBuffer(l, f), i.bufferData(l, c, u), a.onUploadCallback();
    let d;
    if (c instanceof Float32Array)
      d = i.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array)
      d = i.HALF_FLOAT;
    else if (c instanceof Uint16Array)
      a.isFloat16BufferAttribute ? d = i.HALF_FLOAT : d = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      d = i.SHORT;
    else if (c instanceof Uint32Array)
      d = i.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      d = i.INT;
    else if (c instanceof Int8Array)
      d = i.BYTE;
    else if (c instanceof Uint8Array)
      d = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      d = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: f,
      type: d,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: a.version,
      size: h
    };
  }
  function n(a, l, c) {
    const u = l.array, h = l.updateRanges;
    if (i.bindBuffer(c, a), h.length === 0)
      i.bufferSubData(c, 0, u);
    else {
      h.sort((d, g) => d.start - g.start);
      let f = 0;
      for (let d = 1; d < h.length; d++) {
        const g = h[f], v = h[d];
        v.start <= g.start + g.count + 1 ? g.count = Math.max(
          g.count,
          v.start + v.count - g.start
        ) : (++f, h[f] = v);
      }
      h.length = f + 1;
      for (let d = 0, g = h.length; d < g; d++) {
        const v = h[d];
        i.bufferSubData(
          c,
          v.start * u.BYTES_PER_ELEMENT,
          u,
          v.start,
          v.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function r(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
  }
  function s(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = e.get(a);
    l && (i.deleteBuffer(l.buffer), e.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const u = e.get(a);
      (!u || u.version < a.version) && e.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const c = e.get(a);
    if (c === void 0)
      e.set(a, t(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, a, l), c.version = a.version;
    }
  }
  return {
    get: r,
    remove: s,
    update: o
  };
}
var Rl = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Cl = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Pl = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Dl = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Ll = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Ul = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Fl = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Il = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Nl = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Ol = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Bl = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, zl = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, kl = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Gl = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Vl = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Hl = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Wl = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Xl = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, ql = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Yl = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, jl = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, $l = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Kl = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Jl = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Zl = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Ql = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, ec = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, tc = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, nc = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, ic = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, rc = "gl_FragColor = linearToOutputTexel( gl_FragColor );", sc = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, oc = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, ac = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, lc = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, cc = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, uc = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, hc = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, fc = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, dc = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, pc = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, mc = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, gc = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, vc = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, _c = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, xc = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, yc = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Mc = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Sc = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, bc = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Ec = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Tc = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, wc = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Ac = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Rc = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Cc = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Pc = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Dc = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Lc = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Uc = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Fc = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Ic = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Nc = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Oc = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Bc = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, zc = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, kc = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Gc = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Vc = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Hc = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Wc = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Xc = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, qc = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Yc = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, jc = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, $c = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Kc = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Jc = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Zc = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Qc = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, eu = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, tu = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, nu = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, iu = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, ru = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, su = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, ou = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, au = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, lu = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, cu = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, uu = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, hu = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, fu = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, du = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, pu = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, mu = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, gu = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, vu = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, _u = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, xu = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, yu = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Mu = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, Su = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, bu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Eu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Tu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, wu = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Au = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Ru = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Cu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Pu = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Du = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Lu = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Uu = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Fu = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Iu = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Nu = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Ou = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Bu = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, zu = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, ku = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Gu = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Vu = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Hu = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Wu = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Xu = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, qu = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Yu = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, ju = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, $u = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ku = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Ju = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Zu = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Qu = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, eh = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, th = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, nh = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, ih = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, rh = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, sh = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, oh = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ge = {
  alphahash_fragment: Rl,
  alphahash_pars_fragment: Cl,
  alphamap_fragment: Pl,
  alphamap_pars_fragment: Dl,
  alphatest_fragment: Ll,
  alphatest_pars_fragment: Ul,
  aomap_fragment: Fl,
  aomap_pars_fragment: Il,
  batching_pars_vertex: Nl,
  batching_vertex: Ol,
  begin_vertex: Bl,
  beginnormal_vertex: zl,
  bsdfs: kl,
  iridescence_fragment: Gl,
  bumpmap_pars_fragment: Vl,
  clipping_planes_fragment: Hl,
  clipping_planes_pars_fragment: Wl,
  clipping_planes_pars_vertex: Xl,
  clipping_planes_vertex: ql,
  color_fragment: Yl,
  color_pars_fragment: jl,
  color_pars_vertex: $l,
  color_vertex: Kl,
  common: Jl,
  cube_uv_reflection_fragment: Zl,
  defaultnormal_vertex: Ql,
  displacementmap_pars_vertex: ec,
  displacementmap_vertex: tc,
  emissivemap_fragment: nc,
  emissivemap_pars_fragment: ic,
  colorspace_fragment: rc,
  colorspace_pars_fragment: sc,
  envmap_fragment: oc,
  envmap_common_pars_fragment: ac,
  envmap_pars_fragment: lc,
  envmap_pars_vertex: cc,
  envmap_physical_pars_fragment: yc,
  envmap_vertex: uc,
  fog_vertex: hc,
  fog_pars_vertex: fc,
  fog_fragment: dc,
  fog_pars_fragment: pc,
  gradientmap_pars_fragment: mc,
  lightmap_pars_fragment: gc,
  lights_lambert_fragment: vc,
  lights_lambert_pars_fragment: _c,
  lights_pars_begin: xc,
  lights_toon_fragment: Mc,
  lights_toon_pars_fragment: Sc,
  lights_phong_fragment: bc,
  lights_phong_pars_fragment: Ec,
  lights_physical_fragment: Tc,
  lights_physical_pars_fragment: wc,
  lights_fragment_begin: Ac,
  lights_fragment_maps: Rc,
  lights_fragment_end: Cc,
  logdepthbuf_fragment: Pc,
  logdepthbuf_pars_fragment: Dc,
  logdepthbuf_pars_vertex: Lc,
  logdepthbuf_vertex: Uc,
  map_fragment: Fc,
  map_pars_fragment: Ic,
  map_particle_fragment: Nc,
  map_particle_pars_fragment: Oc,
  metalnessmap_fragment: Bc,
  metalnessmap_pars_fragment: zc,
  morphinstance_vertex: kc,
  morphcolor_vertex: Gc,
  morphnormal_vertex: Vc,
  morphtarget_pars_vertex: Hc,
  morphtarget_vertex: Wc,
  normal_fragment_begin: Xc,
  normal_fragment_maps: qc,
  normal_pars_fragment: Yc,
  normal_pars_vertex: jc,
  normal_vertex: $c,
  normalmap_pars_fragment: Kc,
  clearcoat_normal_fragment_begin: Jc,
  clearcoat_normal_fragment_maps: Zc,
  clearcoat_pars_fragment: Qc,
  iridescence_pars_fragment: eu,
  opaque_fragment: tu,
  packing: nu,
  premultiplied_alpha_fragment: iu,
  project_vertex: ru,
  dithering_fragment: su,
  dithering_pars_fragment: ou,
  roughnessmap_fragment: au,
  roughnessmap_pars_fragment: lu,
  shadowmap_pars_fragment: cu,
  shadowmap_pars_vertex: uu,
  shadowmap_vertex: hu,
  shadowmask_pars_fragment: fu,
  skinbase_vertex: du,
  skinning_pars_vertex: pu,
  skinning_vertex: mu,
  skinnormal_vertex: gu,
  specularmap_fragment: vu,
  specularmap_pars_fragment: _u,
  tonemapping_fragment: xu,
  tonemapping_pars_fragment: yu,
  transmission_fragment: Mu,
  transmission_pars_fragment: Su,
  uv_pars_fragment: bu,
  uv_pars_vertex: Eu,
  uv_vertex: Tu,
  worldpos_vertex: wu,
  background_vert: Au,
  background_frag: Ru,
  backgroundCube_vert: Cu,
  backgroundCube_frag: Pu,
  cube_vert: Du,
  cube_frag: Lu,
  depth_vert: Uu,
  depth_frag: Fu,
  distanceRGBA_vert: Iu,
  distanceRGBA_frag: Nu,
  equirect_vert: Ou,
  equirect_frag: Bu,
  linedashed_vert: zu,
  linedashed_frag: ku,
  meshbasic_vert: Gu,
  meshbasic_frag: Vu,
  meshlambert_vert: Hu,
  meshlambert_frag: Wu,
  meshmatcap_vert: Xu,
  meshmatcap_frag: qu,
  meshnormal_vert: Yu,
  meshnormal_frag: ju,
  meshphong_vert: $u,
  meshphong_frag: Ku,
  meshphysical_vert: Ju,
  meshphysical_frag: Zu,
  meshtoon_vert: Qu,
  meshtoon_frag: eh,
  points_vert: th,
  points_frag: nh,
  shadow_vert: ih,
  shadow_frag: rh,
  sprite_vert: sh,
  sprite_frag: oh
}, oe = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Ve(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new ke() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ke() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new ke() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new ke() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new ke() },
    normalScale: { value: /* @__PURE__ */ new be(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new ke() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new ke() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Ve(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Ve(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ke() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new ke() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Ve(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new be(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new ke() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new ke() },
    alphaTest: { value: 0 }
  }
}, Yt = {
  basic: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.specularmap,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.fog
    ]),
    vertexShader: Ge.meshbasic_vert,
    fragmentShader: Ge.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.specularmap,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Ve(0) }
      }
    ]),
    vertexShader: Ge.meshlambert_vert,
    fragmentShader: Ge.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.specularmap,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Ve(0) },
        specular: { value: /* @__PURE__ */ new Ve(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Ge.meshphong_vert,
    fragmentShader: Ge.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.envmap,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.roughnessmap,
      oe.metalnessmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Ve(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Ge.meshphysical_vert,
    fragmentShader: Ge.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.aomap,
      oe.lightmap,
      oe.emissivemap,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.gradientmap,
      oe.fog,
      oe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Ve(0) }
      }
    ]),
    vertexShader: Ge.meshtoon_vert,
    fragmentShader: Ge.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      oe.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Ge.meshmatcap_vert,
    fragmentShader: Ge.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ wt([
      oe.points,
      oe.fog
    ]),
    vertexShader: Ge.points_vert,
    fragmentShader: Ge.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Ge.linedashed_vert,
    fragmentShader: Ge.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.displacementmap
    ]),
    vertexShader: Ge.depth_vert,
    fragmentShader: Ge.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.bumpmap,
      oe.normalmap,
      oe.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ge.meshnormal_vert,
    fragmentShader: Ge.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ wt([
      oe.sprite,
      oe.fog
    ]),
    vertexShader: Ge.sprite_vert,
    fragmentShader: Ge.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new ke() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Ge.background_vert,
    fragmentShader: Ge.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new ke() }
    },
    vertexShader: Ge.backgroundCube_vert,
    fragmentShader: Ge.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Ge.cube_vert,
    fragmentShader: Ge.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Ge.equirect_vert,
    fragmentShader: Ge.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ wt([
      oe.common,
      oe.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new D() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Ge.distanceRGBA_vert,
    fragmentShader: Ge.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ wt([
      oe.lights,
      oe.fog,
      {
        color: { value: /* @__PURE__ */ new Ve(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Ge.shadow_vert,
    fragmentShader: Ge.shadow_frag
  }
};
Yt.physical = {
  uniforms: /* @__PURE__ */ wt([
    Yt.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new ke() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new ke() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new be(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new ke() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new ke() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new ke() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Ve(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new ke() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new ke() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new ke() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new be() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new ke() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Ve(0) },
      specularColor: { value: /* @__PURE__ */ new Ve(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new ke() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new ke() },
      anisotropyVector: { value: /* @__PURE__ */ new be() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new ke() }
    }
  ]),
  vertexShader: Ge.meshphysical_vert,
  fragmentShader: Ge.meshphysical_frag
};
const Xi = { r: 0, b: 0, g: 0 }, yn = /* @__PURE__ */ new jt(), ah = /* @__PURE__ */ new Ye();
function lh(i, e, t, n, r, s, o) {
  const a = new Ve(0);
  let l = s === !0 ? 0 : 1, c, u, h = null, f = 0, d = null;
  function g(M) {
    let x = M.isScene === !0 ? M.background : null;
    return x && x.isTexture && (x = (M.backgroundBlurriness > 0 ? t : e).get(x)), x;
  }
  function v(M) {
    let x = !1;
    const T = g(M);
    T === null ? p(a, l) : T && T.isColor && (p(T, 1), x = !0);
    const w = i.xr.getEnvironmentBlendMode();
    w === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : w === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || x) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function m(M, x) {
    const T = g(x);
    T && (T.isCubeTexture || T.mapping === 306) ? (u === void 0 && (u = new ht(
      new ei(1, 1, 1),
      new st({
        name: "BackgroundCubeMaterial",
        uniforms: jn(Yt.backgroundCube.uniforms),
        vertexShader: Yt.backgroundCube.vertexShader,
        fragmentShader: Yt.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), u.geometry.deleteAttribute("normal"), u.geometry.deleteAttribute("uv"), u.onBeforeRender = function(w, R, L) {
      this.matrixWorld.copyPosition(L.matrixWorld);
    }, Object.defineProperty(u.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), r.update(u)), yn.copy(x.backgroundRotation), yn.x *= -1, yn.y *= -1, yn.z *= -1, T.isCubeTexture && T.isRenderTargetTexture === !1 && (yn.y *= -1, yn.z *= -1), u.material.uniforms.envMap.value = T, u.material.uniforms.flipEnvMap.value = T.isCubeTexture && T.isRenderTargetTexture === !1 ? -1 : 1, u.material.uniforms.backgroundBlurriness.value = x.backgroundBlurriness, u.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, u.material.uniforms.backgroundRotation.value.setFromMatrix4(ah.makeRotationFromEuler(yn)), u.material.toneMapped = Ke.getTransfer(T.colorSpace) !== nt, (h !== T || f !== T.version || d !== i.toneMapping) && (u.material.needsUpdate = !0, h = T, f = T.version, d = i.toneMapping), u.layers.enableAll(), M.unshift(u, u.geometry, u.material, 0, 0, null)) : T && T.isTexture && (c === void 0 && (c = new ht(
      new sn(2, 2),
      new st({
        name: "BackgroundMaterial",
        uniforms: jn(Yt.background.uniforms),
        vertexShader: Yt.background.vertexShader,
        fragmentShader: Yt.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), r.update(c)), c.material.uniforms.t2D.value = T, c.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, c.material.toneMapped = Ke.getTransfer(T.colorSpace) !== nt, T.matrixAutoUpdate === !0 && T.updateMatrix(), c.material.uniforms.uvTransform.value.copy(T.matrix), (h !== T || f !== T.version || d !== i.toneMapping) && (c.material.needsUpdate = !0, h = T, f = T.version, d = i.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(M, x) {
    M.getRGB(Xi, Do(i)), n.buffers.color.setClear(Xi.r, Xi.g, Xi.b, x, o);
  }
  function E() {
    u !== void 0 && (u.geometry.dispose(), u.material.dispose(), u = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(M, x = 1) {
      a.set(M), l = x, p(a, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(M) {
      l = M, p(a, l);
    },
    render: v,
    addToRenderList: m,
    dispose: E
  };
}
function ch(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, r = f(null);
  let s = r, o = !1;
  function a(S, P, O, F, W) {
    let X = !1;
    const H = h(F, O, P);
    s !== H && (s = H, c(s.object)), X = d(S, F, O, W), X && g(S, F, O, W), W !== null && e.update(W, i.ELEMENT_ARRAY_BUFFER), (X || o) && (o = !1, x(S, P, O, F), W !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(W).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(S) {
    return i.bindVertexArray(S);
  }
  function u(S) {
    return i.deleteVertexArray(S);
  }
  function h(S, P, O) {
    const F = O.wireframe === !0;
    let W = n[S.id];
    W === void 0 && (W = {}, n[S.id] = W);
    let X = W[P.id];
    X === void 0 && (X = {}, W[P.id] = X);
    let H = X[F];
    return H === void 0 && (H = f(l()), X[F] = H), H;
  }
  function f(S) {
    const P = [], O = [], F = [];
    for (let W = 0; W < t; W++)
      P[W] = 0, O[W] = 0, F[W] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: P,
      enabledAttributes: O,
      attributeDivisors: F,
      object: S,
      attributes: {},
      index: null
    };
  }
  function d(S, P, O, F) {
    const W = s.attributes, X = P.attributes;
    let H = 0;
    const ne = O.getAttributes();
    for (const V in ne)
      if (ne[V].location >= 0) {
        const ce = W[V];
        let Ee = X[V];
        if (Ee === void 0 && (V === "instanceMatrix" && S.instanceMatrix && (Ee = S.instanceMatrix), V === "instanceColor" && S.instanceColor && (Ee = S.instanceColor)), ce === void 0 || ce.attribute !== Ee || Ee && ce.data !== Ee.data) return !0;
        H++;
      }
    return s.attributesNum !== H || s.index !== F;
  }
  function g(S, P, O, F) {
    const W = {}, X = P.attributes;
    let H = 0;
    const ne = O.getAttributes();
    for (const V in ne)
      if (ne[V].location >= 0) {
        let ce = X[V];
        ce === void 0 && (V === "instanceMatrix" && S.instanceMatrix && (ce = S.instanceMatrix), V === "instanceColor" && S.instanceColor && (ce = S.instanceColor));
        const Ee = {};
        Ee.attribute = ce, ce && ce.data && (Ee.data = ce.data), W[V] = Ee, H++;
      }
    s.attributes = W, s.attributesNum = H, s.index = F;
  }
  function v() {
    const S = s.newAttributes;
    for (let P = 0, O = S.length; P < O; P++)
      S[P] = 0;
  }
  function m(S) {
    p(S, 0);
  }
  function p(S, P) {
    const O = s.newAttributes, F = s.enabledAttributes, W = s.attributeDivisors;
    O[S] = 1, F[S] === 0 && (i.enableVertexAttribArray(S), F[S] = 1), W[S] !== P && (i.vertexAttribDivisor(S, P), W[S] = P);
  }
  function E() {
    const S = s.newAttributes, P = s.enabledAttributes;
    for (let O = 0, F = P.length; O < F; O++)
      P[O] !== S[O] && (i.disableVertexAttribArray(O), P[O] = 0);
  }
  function M(S, P, O, F, W, X, H) {
    H === !0 ? i.vertexAttribIPointer(S, P, O, W, X) : i.vertexAttribPointer(S, P, O, F, W, X);
  }
  function x(S, P, O, F) {
    v();
    const W = F.attributes, X = O.getAttributes(), H = P.defaultAttributeValues;
    for (const ne in X) {
      const V = X[ne];
      if (V.location >= 0) {
        let re = W[ne];
        if (re === void 0 && (ne === "instanceMatrix" && S.instanceMatrix && (re = S.instanceMatrix), ne === "instanceColor" && S.instanceColor && (re = S.instanceColor)), re !== void 0) {
          const ce = re.normalized, Ee = re.itemSize, Re = e.get(re);
          if (Re === void 0) continue;
          const Oe = Re.buffer, Je = Re.type, We = Re.bytesPerElement, Y = Je === i.INT || Je === i.UNSIGNED_INT || re.gpuType === 1013;
          if (re.isInterleavedBufferAttribute) {
            const $ = re.data, de = $.stride, Ae = re.offset;
            if ($.isInstancedInterleavedBuffer) {
              for (let me = 0; me < V.locationSize; me++)
                p(V.location + me, $.meshPerAttribute);
              S.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = $.meshPerAttribute * $.count);
            } else
              for (let me = 0; me < V.locationSize; me++)
                m(V.location + me);
            i.bindBuffer(i.ARRAY_BUFFER, Oe);
            for (let me = 0; me < V.locationSize; me++)
              M(
                V.location + me,
                Ee / V.locationSize,
                Je,
                ce,
                de * We,
                (Ae + Ee / V.locationSize * me) * We,
                Y
              );
          } else {
            if (re.isInstancedBufferAttribute) {
              for (let $ = 0; $ < V.locationSize; $++)
                p(V.location + $, re.meshPerAttribute);
              S.isInstancedMesh !== !0 && F._maxInstanceCount === void 0 && (F._maxInstanceCount = re.meshPerAttribute * re.count);
            } else
              for (let $ = 0; $ < V.locationSize; $++)
                m(V.location + $);
            i.bindBuffer(i.ARRAY_BUFFER, Oe);
            for (let $ = 0; $ < V.locationSize; $++)
              M(
                V.location + $,
                Ee / V.locationSize,
                Je,
                ce,
                Ee * We,
                Ee / V.locationSize * $ * We,
                Y
              );
          }
        } else if (H !== void 0) {
          const ce = H[ne];
          if (ce !== void 0)
            switch (ce.length) {
              case 2:
                i.vertexAttrib2fv(V.location, ce);
                break;
              case 3:
                i.vertexAttrib3fv(V.location, ce);
                break;
              case 4:
                i.vertexAttrib4fv(V.location, ce);
                break;
              default:
                i.vertexAttrib1fv(V.location, ce);
            }
        }
      }
    }
    E();
  }
  function T() {
    L();
    for (const S in n) {
      const P = n[S];
      for (const O in P) {
        const F = P[O];
        for (const W in F)
          u(F[W].object), delete F[W];
        delete P[O];
      }
      delete n[S];
    }
  }
  function w(S) {
    if (n[S.id] === void 0) return;
    const P = n[S.id];
    for (const O in P) {
      const F = P[O];
      for (const W in F)
        u(F[W].object), delete F[W];
      delete P[O];
    }
    delete n[S.id];
  }
  function R(S) {
    for (const P in n) {
      const O = n[P];
      if (O[S.id] === void 0) continue;
      const F = O[S.id];
      for (const W in F)
        u(F[W].object), delete F[W];
      delete O[S.id];
    }
  }
  function L() {
    b(), o = !0, s !== r && (s = r, c(s.object));
  }
  function b() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return {
    setup: a,
    reset: L,
    resetDefaultState: b,
    dispose: T,
    releaseStatesOfGeometry: w,
    releaseStatesOfProgram: R,
    initAttributes: v,
    enableAttribute: m,
    disableUnusedAttributes: E
  };
}
function uh(i, e, t) {
  let n;
  function r(c) {
    n = c;
  }
  function s(c, u) {
    i.drawArrays(n, c, u), t.update(u, n, 1);
  }
  function o(c, u, h) {
    h !== 0 && (i.drawArraysInstanced(n, c, u, h), t.update(u, n, h));
  }
  function a(c, u, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, u, 0, h);
    let d = 0;
    for (let g = 0; g < h; g++)
      d += u[g];
    t.update(d, n, 1);
  }
  function l(c, u, h, f) {
    if (h === 0) return;
    const d = e.get("WEBGL_multi_draw");
    if (d === null)
      for (let g = 0; g < c.length; g++)
        o(c[g], u[g], f[g]);
    else {
      d.multiDrawArraysInstancedWEBGL(n, c, 0, u, 0, f, 0, h);
      let g = 0;
      for (let v = 0; v < h; v++)
        g += u[v] * f[v];
      t.update(g, n, 1);
    }
  }
  this.setMode = r, this.render = s, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function hh(i, e, t, n) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const R = e.get("EXT_texture_filter_anisotropic");
      r = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function o(R) {
    return !(R !== 1023 && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(R) {
    const L = R === 1016 && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(R !== 1009 && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    R !== 1015 && !L);
  }
  function l(R) {
    if (R === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      R = "mediump";
    }
    return R === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp";
  const u = l(c);
  u !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", u, "instead."), c = u);
  const h = t.logarithmicDepthBuffer === !0, f = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control"), d = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), p = i.getParameter(i.MAX_VERTEX_ATTRIBS), E = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), M = i.getParameter(i.MAX_VARYING_VECTORS), x = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), T = g > 0, w = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: s,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: c,
    logarithmicDepthBuffer: h,
    reversedDepthBuffer: f,
    maxTextures: d,
    maxVertexTextures: g,
    maxTextureSize: v,
    maxCubemapSize: m,
    maxAttributes: p,
    maxVertexUniforms: E,
    maxVaryings: M,
    maxFragmentUniforms: x,
    vertexTextures: T,
    maxSamples: w
  };
}
function fh(i) {
  const e = this;
  let t = null, n = 0, r = !1, s = !1;
  const o = new Sn(), a = new ke(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(h, f) {
    const d = h.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || r;
    return r = f, n = h.length, d;
  }, this.beginShadows = function() {
    s = !0, u(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(h, f) {
    t = u(h, f, 0);
  }, this.setState = function(h, f, d) {
    const g = h.clippingPlanes, v = h.clipIntersection, m = h.clipShadows, p = i.get(h);
    if (!r || g === null || g.length === 0 || s && !m)
      s ? u(null) : c();
    else {
      const E = s ? 0 : n, M = E * 4;
      let x = p.clippingState || null;
      l.value = x, x = u(g, f, M, d);
      for (let T = 0; T !== M; ++T)
        x[T] = t[T];
      p.clippingState = x, this.numIntersection = v ? this.numPlanes : 0, this.numPlanes += E;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function u(h, f, d, g) {
    const v = h !== null ? h.length : 0;
    let m = null;
    if (v !== 0) {
      if (m = l.value, g !== !0 || m === null) {
        const p = d + v * 4, E = f.matrixWorldInverse;
        a.getNormalMatrix(E), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let M = 0, x = d; M !== v; ++M, x += 4)
          o.copy(h[M]).applyMatrix4(E, a), o.normal.toArray(m, x), m[x + 3] = o.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return e.numPlanes = v, e.numIntersection = 0, m;
  }
}
function dh(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, a) {
    return a === 303 ? o.mapping = 301 : a === 304 && (o.mapping = 302), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === 303 || a === 304)
        if (e.has(o)) {
          const l = e.get(o).texture;
          return t(l, o.mapping);
        } else {
          const l = o.image;
          if (l && l.height > 0) {
            const c = new qa(l.height);
            return c.fromEquirectangularTexture(i, o), e.set(o, c), o.addEventListener("dispose", r), t(c.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function r(o) {
    const a = o.target;
    a.removeEventListener("dispose", r);
    const l = e.get(a);
    l !== void 0 && (e.delete(a), l.dispose());
  }
  function s() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: s
  };
}
const Xn = 4, Vs = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], En = 20, Or = /* @__PURE__ */ new Oo(), Hs = /* @__PURE__ */ new Ve();
let Br = null, zr = 0, kr = 0, Gr = !1;
const bn = (1 + Math.sqrt(5)) / 2, Hn = 1 / bn, Ws = [
  /* @__PURE__ */ new D(-bn, Hn, 0),
  /* @__PURE__ */ new D(bn, Hn, 0),
  /* @__PURE__ */ new D(-Hn, 0, bn),
  /* @__PURE__ */ new D(Hn, 0, bn),
  /* @__PURE__ */ new D(0, bn, -Hn),
  /* @__PURE__ */ new D(0, bn, Hn),
  /* @__PURE__ */ new D(-1, 1, -1),
  /* @__PURE__ */ new D(1, 1, -1),
  /* @__PURE__ */ new D(-1, 1, 1),
  /* @__PURE__ */ new D(1, 1, 1)
], ph = /* @__PURE__ */ new D();
class Xs {
  /**
   * Constructs a new PMREM generator.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   */
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety.
   *
   * @param {Scene} scene - The scene to be captured.
   * @param {number} [sigma=0] - The blur radius in radians.
   * @param {number} [near=0.1] - The near plane distance.
   * @param {number} [far=100] - The far plane distance.
   * @param {Object} [options={}] - The configuration options.
   * @param {number} [options.size=256] - The texture size of the PMREM.
   * @param {Vector3} [options.renderTarget=origin] - The position of the internal cube camera that renders the scene.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromScene(e, t = 0, n = 0.1, r = 100, s = {}) {
    const {
      size: o = 256,
      position: a = ph
    } = s;
    Br = this._renderer.getRenderTarget(), zr = this._renderer.getActiveCubeFace(), kr = this._renderer.getActiveMipmapLevel(), Gr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(o);
    const l = this._allocateTargets();
    return l.depthBuffer = !0, this._sceneToCubeUV(e, n, r, l, a), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l), l;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   *
   * @param {Texture} equirectangular - The equirectangular texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   *
   * @param {Texture} cubemap - The cubemap texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = js(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Ys(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodPlanes.length; e++)
      this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(Br, zr, kr), this._renderer.xr.enabled = Gr, e.scissorTest = !1, qi(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === 301 || e.mapping === 302 ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Br = this._renderer.getRenderTarget(), zr = this._renderer.getActiveCubeFace(), kr = this._renderer.getActiveMipmapLevel(), Gr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
      magFilter: 1006,
      minFilter: 1006,
      generateMipmaps: !1,
      type: 1016,
      format: 1023,
      colorSpace: Yn,
      depthBuffer: !1
    }, r = qs(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = qs(e, t, n);
      const { _lodMax: s } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = mh(s)), this._blurMaterial = gh(s, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new ht(this._lodPlanes[0], e);
    this._renderer.compile(t, Or);
  }
  _sceneToCubeUV(e, t, n, r, s) {
    const l = new Gt(90, 1, t, n), c = [1, -1, 1, 1, 1, 1], u = [1, 1, 1, -1, -1, -1], h = this._renderer, f = h.autoClear, d = h.toneMapping;
    h.getClearColor(Hs), h.toneMapping = 0, h.autoClear = !1, h.state.buffers.depth.getReversed() && (h.setRenderTarget(r), h.clearDepth(), h.setRenderTarget(null));
    const v = new Ro({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), m = new ht(new ei(), v);
    let p = !1;
    const E = e.background;
    E ? E.isColor && (v.color.copy(E), e.background = null, p = !0) : (v.color.copy(Hs), p = !0);
    for (let M = 0; M < 6; M++) {
      const x = M % 3;
      x === 0 ? (l.up.set(0, c[M], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x + u[M], s.y, s.z)) : x === 1 ? (l.up.set(0, 0, c[M]), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y + u[M], s.z)) : (l.up.set(0, c[M], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y, s.z + u[M]));
      const T = this._cubeSize;
      qi(r, x * T, M > 2 ? T : 0, T, T), h.setRenderTarget(r), p && h.render(m, l), h.render(e, l);
    }
    m.geometry.dispose(), m.material.dispose(), h.toneMapping = d, h.autoClear = f, e.background = E;
  }
  _textureToCubeUV(e, t) {
    const n = this._renderer, r = e.mapping === 301 || e.mapping === 302;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = js()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Ys());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, o = new ht(this._lodPlanes[0], s), a = s.uniforms;
    a.envMap.value = e;
    const l = this._cubeSize;
    qi(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(o, Or);
  }
  _applyPMREM(e) {
    const t = this._renderer, n = t.autoClear;
    t.autoClear = !1;
    const r = this._lodPlanes.length;
    for (let s = 1; s < r; s++) {
      const o = Math.sqrt(this._sigmas[s] * this._sigmas[s] - this._sigmas[s - 1] * this._sigmas[s - 1]), a = Ws[(r - s - 1) % Ws.length];
      this._blur(e, s - 1, s, o, a);
    }
    t.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   *
   * @private
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn
   * @param {number} lodOut
   * @param {number} sigma
   * @param {Vector3} [poleAxis]
   */
  _blur(e, t, n, r, s) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      e,
      o,
      t,
      n,
      r,
      "latitudinal",
      s
    ), this._halfBlur(
      o,
      e,
      n,
      n,
      r,
      "longitudinal",
      s
    );
  }
  _halfBlur(e, t, n, r, s, o, a) {
    const l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const u = 3, h = new ht(this._lodPlanes[r], c), f = c.uniforms, d = this._sizeLods[n] - 1, g = isFinite(s) ? Math.PI / (2 * d) : 2 * Math.PI / (2 * En - 1), v = s / g, m = isFinite(s) ? 1 + Math.floor(u * v) : En;
    m > En && console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${En}`);
    const p = [];
    let E = 0;
    for (let R = 0; R < En; ++R) {
      const L = R / v, b = Math.exp(-L * L / 2);
      p.push(b), R === 0 ? E += b : R < m && (E += 2 * b);
    }
    for (let R = 0; R < p.length; R++)
      p[R] = p[R] / E;
    f.envMap.value = e.texture, f.samples.value = m, f.weights.value = p, f.latitudinal.value = o === "latitudinal", a && (f.poleAxis.value = a);
    const { _lodMax: M } = this;
    f.dTheta.value = g, f.mipInt.value = M - n;
    const x = this._sizeLods[r], T = 3 * x * (r > M - Xn ? r - M + Xn : 0), w = 4 * (this._cubeSize - x);
    qi(t, T, w, 3 * x, 2 * x), l.setRenderTarget(t), l.render(h, Or);
  }
}
function mh(i) {
  const e = [], t = [], n = [];
  let r = i;
  const s = i - Xn + 1 + Vs.length;
  for (let o = 0; o < s; o++) {
    const a = Math.pow(2, r);
    t.push(a);
    let l = 1 / a;
    o > i - Xn ? l = Vs[o - i + Xn - 1] : o === 0 && (l = 0), n.push(l);
    const c = 1 / (a - 2), u = -c, h = 1 + c, f = [u, u, h, u, h, h, u, u, h, h, u, h], d = 6, g = 6, v = 3, m = 2, p = 1, E = new Float32Array(v * g * d), M = new Float32Array(m * g * d), x = new Float32Array(p * g * d);
    for (let w = 0; w < d; w++) {
      const R = w % 3 * 2 / 3 - 1, L = w > 2 ? 0 : -1, b = [
        R,
        L,
        0,
        R + 2 / 3,
        L,
        0,
        R + 2 / 3,
        L + 1,
        0,
        R,
        L,
        0,
        R + 2 / 3,
        L + 1,
        0,
        R,
        L + 1,
        0
      ];
      E.set(b, v * g * w), M.set(f, m * g * w);
      const S = [w, w, w, w, w, w];
      x.set(S, p * g * w);
    }
    const T = new gt();
    T.setAttribute("position", new Rt(E, v)), T.setAttribute("uv", new Rt(M, m)), T.setAttribute("faceIndex", new Rt(x, p)), e.push(T), r > Xn && r--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function qs(i, e, t) {
  const n = new Dt(i, e, t);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function qi(i, e, t, n, r) {
  i.viewport.set(e, t, n, r), i.scissor.set(e, t, n, r);
}
function gh(i, e, t) {
  const n = new Float32Array(En), r = new D(0, 1, 0);
  return new st({
    name: "SphericalGaussianBlur",
    defines: {
      n: En,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: r }
    },
    vertexShader: ss(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function Ys() {
  return new st({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: ss(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function js() {
  return new st({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: ss(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function ss() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function vh(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === 303 || l === 304, u = l === 301 || l === 302;
      if (c || u) {
        let h = e.get(a);
        const f = h !== void 0 ? h.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== f)
          return t === null && (t = new Xs(i)), h = c ? t.fromEquirectangular(a, h) : t.fromCubemap(a, h), h.texture.pmremVersion = a.pmremVersion, e.set(a, h), h.texture;
        if (h !== void 0)
          return h.texture;
        {
          const d = a.image;
          return c && d && d.height > 0 || u && d && r(d) ? (t === null && (t = new Xs(i)), h = c ? t.fromEquirectangular(a) : t.fromCubemap(a), h.texture.pmremVersion = a.pmremVersion, e.set(a, h), a.addEventListener("dispose", s), h.texture) : null;
        }
      }
    }
    return a;
  }
  function r(a) {
    let l = 0;
    const c = 6;
    for (let u = 0; u < c; u++)
      a[u] !== void 0 && l++;
    return l === c;
  }
  function s(a) {
    const l = a.target;
    l.removeEventListener("dispose", s);
    const c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function o() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return {
    get: n,
    dispose: o
  };
}
function _h(i) {
  const e = {};
  function t(n) {
    if (e[n] !== void 0)
      return e[n];
    let r;
    switch (n) {
      case "WEBGL_depth_texture":
        r = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        r = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        r = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        r = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        r = i.getExtension(n);
    }
    return e[n] = r, r;
  }
  return {
    has: function(n) {
      return t(n) !== null;
    },
    init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const r = t(n);
      return r === null && xi("THREE.WebGLRenderer: " + n + " extension not supported."), r;
    }
  };
}
function xh(i, e, t, n) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function o(h) {
    const f = h.target;
    f.index !== null && e.remove(f.index);
    for (const g in f.attributes)
      e.remove(f.attributes[g]);
    f.removeEventListener("dispose", o), delete r[f.id];
    const d = s.get(f);
    d && (e.remove(d), s.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, t.memory.geometries--;
  }
  function a(h, f) {
    return r[f.id] === !0 || (f.addEventListener("dispose", o), r[f.id] = !0, t.memory.geometries++), f;
  }
  function l(h) {
    const f = h.attributes;
    for (const d in f)
      e.update(f[d], i.ARRAY_BUFFER);
  }
  function c(h) {
    const f = [], d = h.index, g = h.attributes.position;
    let v = 0;
    if (d !== null) {
      const E = d.array;
      v = d.version;
      for (let M = 0, x = E.length; M < x; M += 3) {
        const T = E[M + 0], w = E[M + 1], R = E[M + 2];
        f.push(T, w, w, R, R, T);
      }
    } else if (g !== void 0) {
      const E = g.array;
      v = g.version;
      for (let M = 0, x = E.length / 3 - 1; M < x; M += 3) {
        const T = M + 0, w = M + 1, R = M + 2;
        f.push(T, w, w, R, R, T);
      }
    } else
      return;
    const m = new (Eo(f) ? Po : Co)(f, 1);
    m.version = v;
    const p = s.get(h);
    p && e.remove(p), s.set(h, m);
  }
  function u(h) {
    const f = s.get(h);
    if (f) {
      const d = h.index;
      d !== null && f.version < d.version && c(h);
    } else
      c(h);
    return s.get(h);
  }
  return {
    get: a,
    update: l,
    getWireframeAttribute: u
  };
}
function yh(i, e, t) {
  let n;
  function r(f) {
    n = f;
  }
  let s, o;
  function a(f) {
    s = f.type, o = f.bytesPerElement;
  }
  function l(f, d) {
    i.drawElements(n, d, s, f * o), t.update(d, n, 1);
  }
  function c(f, d, g) {
    g !== 0 && (i.drawElementsInstanced(n, d, s, f * o, g), t.update(d, n, g));
  }
  function u(f, d, g) {
    if (g === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, d, 0, s, f, 0, g);
    let m = 0;
    for (let p = 0; p < g; p++)
      m += d[p];
    t.update(m, n, 1);
  }
  function h(f, d, g, v) {
    if (g === 0) return;
    const m = e.get("WEBGL_multi_draw");
    if (m === null)
      for (let p = 0; p < f.length; p++)
        c(f[p] / o, d[p], v[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, d, 0, s, f, 0, v, 0, g);
      let p = 0;
      for (let E = 0; E < g; E++)
        p += d[E] * v[E];
      t.update(p, n, 1);
    }
  }
  this.setMode = r, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = u, this.renderMultiDrawInstances = h;
}
function Mh(i) {
  const e = {
    geometries: 0,
    textures: 0
  }, t = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(s, o, a) {
    switch (t.calls++, o) {
      case i.TRIANGLES:
        t.triangles += a * (s / 3);
        break;
      case i.LINES:
        t.lines += a * (s / 2);
        break;
      case i.LINE_STRIP:
        t.lines += a * (s - 1);
        break;
      case i.LINE_LOOP:
        t.lines += a * s;
        break;
      case i.POINTS:
        t.points += a * s;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return {
    memory: e,
    render: t,
    programs: null,
    autoReset: !0,
    reset: r,
    update: n
  };
}
function Sh(i, e, t) {
  const n = /* @__PURE__ */ new WeakMap(), r = new Qe();
  function s(o, a, l) {
    const c = o.morphTargetInfluences, u = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, h = u !== void 0 ? u.length : 0;
    let f = n.get(a);
    if (f === void 0 || f.count !== h) {
      let b = function() {
        R.dispose(), n.delete(a), a.removeEventListener("dispose", b);
      };
      f !== void 0 && f.texture.dispose();
      const d = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, v = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [], p = a.morphAttributes.normal || [], E = a.morphAttributes.color || [];
      let M = 0;
      d === !0 && (M = 1), g === !0 && (M = 2), v === !0 && (M = 3);
      let x = a.attributes.position.count * M, T = 1;
      x > e.maxTextureSize && (T = Math.ceil(x / e.maxTextureSize), x = e.maxTextureSize);
      const w = new Float32Array(x * T * 4 * h), R = new To(w, x, T, h);
      R.type = 1015, R.needsUpdate = !0;
      const L = M * 4;
      for (let S = 0; S < h; S++) {
        const P = m[S], O = p[S], F = E[S], W = x * T * 4 * S;
        for (let X = 0; X < P.count; X++) {
          const H = X * L;
          d === !0 && (r.fromBufferAttribute(P, X), w[W + H + 0] = r.x, w[W + H + 1] = r.y, w[W + H + 2] = r.z, w[W + H + 3] = 0), g === !0 && (r.fromBufferAttribute(O, X), w[W + H + 4] = r.x, w[W + H + 5] = r.y, w[W + H + 6] = r.z, w[W + H + 7] = 0), v === !0 && (r.fromBufferAttribute(F, X), w[W + H + 8] = r.x, w[W + H + 9] = r.y, w[W + H + 10] = r.z, w[W + H + 11] = F.itemSize === 4 ? r.w : 1);
        }
      }
      f = {
        count: h,
        texture: R,
        size: new be(x, T)
      }, n.set(a, f), a.addEventListener("dispose", b);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", o.morphTexture, t);
    else {
      let d = 0;
      for (let v = 0; v < c.length; v++)
        d += c[v];
      const g = a.morphTargetsRelative ? 1 : 1 - d;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", g), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", f.texture, t), l.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return {
    update: s
  };
}
function bh(i, e, t, n) {
  let r = /* @__PURE__ */ new WeakMap();
  function s(l) {
    const c = n.render.frame, u = l.geometry, h = e.get(l, u);
    if (r.get(h) !== c && (e.update(h), r.set(h, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), r.get(l) !== c && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), r.set(l, c))), l.isSkinnedMesh) {
      const f = l.skeleton;
      r.get(f) !== c && (f.update(), r.set(f, c));
    }
    return h;
  }
  function o() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    const c = l.target;
    c.removeEventListener("dispose", a), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return {
    update: s,
    dispose: o
  };
}
const zo = /* @__PURE__ */ new bt(), $s = /* @__PURE__ */ new rr(1, 1), ko = /* @__PURE__ */ new To(), Go = /* @__PURE__ */ new Zr(), Vo = /* @__PURE__ */ new Uo(), Ks = [], Js = [], Zs = new Float32Array(16), Qs = new Float32Array(9), eo = new Float32Array(4);
function ti(i, e, t) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const r = e * t;
  let s = Ks[r];
  if (s === void 0 && (s = new Float32Array(r), Ks[r] = s), e !== 0) {
    n.toArray(s, 0);
    for (let o = 1, a = 0; o !== e; ++o)
      a += t, i[o].toArray(s, a);
  }
  return s;
}
function pt(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++)
    if (i[t] !== e[t]) return !1;
  return !0;
}
function mt(i, e) {
  for (let t = 0, n = e.length; t < n; t++)
    i[t] = e[t];
}
function or(i, e) {
  let t = Js[e];
  t === void 0 && (t = new Int32Array(e), Js[e] = t);
  for (let n = 0; n !== e; ++n)
    t[n] = i.allocateTextureUnit();
  return t;
}
function Eh(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function Th(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (pt(t, e)) return;
    i.uniform2fv(this.addr, e), mt(t, e);
  }
}
function wh(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (pt(t, e)) return;
    i.uniform3fv(this.addr, e), mt(t, e);
  }
}
function Ah(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (pt(t, e)) return;
    i.uniform4fv(this.addr, e), mt(t, e);
  }
}
function Rh(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (pt(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), mt(t, e);
  } else {
    if (pt(t, n)) return;
    eo.set(n), i.uniformMatrix2fv(this.addr, !1, eo), mt(t, n);
  }
}
function Ch(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (pt(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), mt(t, e);
  } else {
    if (pt(t, n)) return;
    Qs.set(n), i.uniformMatrix3fv(this.addr, !1, Qs), mt(t, n);
  }
}
function Ph(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (pt(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), mt(t, e);
  } else {
    if (pt(t, n)) return;
    Zs.set(n), i.uniformMatrix4fv(this.addr, !1, Zs), mt(t, n);
  }
}
function Dh(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function Lh(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (pt(t, e)) return;
    i.uniform2iv(this.addr, e), mt(t, e);
  }
}
function Uh(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (pt(t, e)) return;
    i.uniform3iv(this.addr, e), mt(t, e);
  }
}
function Fh(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (pt(t, e)) return;
    i.uniform4iv(this.addr, e), mt(t, e);
  }
}
function Ih(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function Nh(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (pt(t, e)) return;
    i.uniform2uiv(this.addr, e), mt(t, e);
  }
}
function Oh(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (pt(t, e)) return;
    i.uniform3uiv(this.addr, e), mt(t, e);
  }
}
function Bh(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (pt(t, e)) return;
    i.uniform4uiv(this.addr, e), mt(t, e);
  }
}
function zh(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? ($s.compareFunction = 515, s = $s) : s = zo, t.setTexture2D(e || s, r);
}
function kh(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture3D(e || Go, r);
}
function Gh(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTextureCube(e || Vo, r);
}
function Vh(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture2DArray(e || ko, r);
}
function Hh(i) {
  switch (i) {
    case 5126:
      return Eh;
    // FLOAT
    case 35664:
      return Th;
    // _VEC2
    case 35665:
      return wh;
    // _VEC3
    case 35666:
      return Ah;
    // _VEC4
    case 35674:
      return Rh;
    // _MAT2
    case 35675:
      return Ch;
    // _MAT3
    case 35676:
      return Ph;
    // _MAT4
    case 5124:
    case 35670:
      return Dh;
    // INT, BOOL
    case 35667:
    case 35671:
      return Lh;
    // _VEC2
    case 35668:
    case 35672:
      return Uh;
    // _VEC3
    case 35669:
    case 35673:
      return Fh;
    // _VEC4
    case 5125:
      return Ih;
    // UINT
    case 36294:
      return Nh;
    // _VEC2
    case 36295:
      return Oh;
    // _VEC3
    case 36296:
      return Bh;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return zh;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return kh;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Gh;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Vh;
  }
}
function Wh(i, e) {
  i.uniform1fv(this.addr, e);
}
function Xh(i, e) {
  const t = ti(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function qh(i, e) {
  const t = ti(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function Yh(i, e) {
  const t = ti(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function jh(i, e) {
  const t = ti(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function $h(i, e) {
  const t = ti(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function Kh(i, e) {
  const t = ti(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function Jh(i, e) {
  i.uniform1iv(this.addr, e);
}
function Zh(i, e) {
  i.uniform2iv(this.addr, e);
}
function Qh(i, e) {
  i.uniform3iv(this.addr, e);
}
function ef(i, e) {
  i.uniform4iv(this.addr, e);
}
function tf(i, e) {
  i.uniform1uiv(this.addr, e);
}
function nf(i, e) {
  i.uniform2uiv(this.addr, e);
}
function rf(i, e) {
  i.uniform3uiv(this.addr, e);
}
function sf(i, e) {
  i.uniform4uiv(this.addr, e);
}
function of(i, e, t) {
  const n = this.cache, r = e.length, s = or(t, r);
  pt(n, s) || (i.uniform1iv(this.addr, s), mt(n, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture2D(e[o] || zo, s[o]);
}
function af(i, e, t) {
  const n = this.cache, r = e.length, s = or(t, r);
  pt(n, s) || (i.uniform1iv(this.addr, s), mt(n, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture3D(e[o] || Go, s[o]);
}
function lf(i, e, t) {
  const n = this.cache, r = e.length, s = or(t, r);
  pt(n, s) || (i.uniform1iv(this.addr, s), mt(n, s));
  for (let o = 0; o !== r; ++o)
    t.setTextureCube(e[o] || Vo, s[o]);
}
function cf(i, e, t) {
  const n = this.cache, r = e.length, s = or(t, r);
  pt(n, s) || (i.uniform1iv(this.addr, s), mt(n, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture2DArray(e[o] || ko, s[o]);
}
function uf(i) {
  switch (i) {
    case 5126:
      return Wh;
    // FLOAT
    case 35664:
      return Xh;
    // _VEC2
    case 35665:
      return qh;
    // _VEC3
    case 35666:
      return Yh;
    // _VEC4
    case 35674:
      return jh;
    // _MAT2
    case 35675:
      return $h;
    // _MAT3
    case 35676:
      return Kh;
    // _MAT4
    case 5124:
    case 35670:
      return Jh;
    // INT, BOOL
    case 35667:
    case 35671:
      return Zh;
    // _VEC2
    case 35668:
    case 35672:
      return Qh;
    // _VEC3
    case 35669:
    case 35673:
      return ef;
    // _VEC4
    case 5125:
      return tf;
    // UINT
    case 36294:
      return nf;
    // _VEC2
    case 36295:
      return rf;
    // _VEC3
    case 36296:
      return sf;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return of;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return af;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return lf;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return cf;
  }
}
class hf {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Hh(t.type);
  }
}
class ff {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = uf(t.type);
  }
}
class df {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const r = this.seq;
    for (let s = 0, o = r.length; s !== o; ++s) {
      const a = r[s];
      a.setValue(e, t[a.id], n);
    }
  }
}
const Vr = /(\w+)(\])?(\[|\.)?/g;
function to(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function pf(i, e, t) {
  const n = i.name, r = n.length;
  for (Vr.lastIndex = 0; ; ) {
    const s = Vr.exec(n), o = Vr.lastIndex;
    let a = s[1];
    const l = s[2] === "]", c = s[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === r) {
      to(t, c === void 0 ? new hf(a, i, e) : new ff(a, i, e));
      break;
    } else {
      let h = t.map[a];
      h === void 0 && (h = new df(a), to(t, h)), t = h;
    }
  }
}
class ji {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let r = 0; r < n; ++r) {
      const s = e.getActiveUniform(t, r), o = e.getUniformLocation(t, s.name);
      pf(s, o, this);
    }
  }
  setValue(e, t, n, r) {
    const s = this.map[t];
    s !== void 0 && s.setValue(e, n, r);
  }
  setOptional(e, t, n) {
    const r = t[n];
    r !== void 0 && this.setValue(e, n, r);
  }
  static upload(e, t, n, r) {
    for (let s = 0, o = t.length; s !== o; ++s) {
      const a = t[s], l = n[a.id];
      l.needsUpdate !== !1 && a.setValue(e, l.value, r);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      const o = e[r];
      o.id in t && n.push(o);
    }
    return n;
  }
}
function no(i, e, t) {
  const n = i.createShader(e);
  return i.shaderSource(n, t), i.compileShader(n), n;
}
const mf = 37297;
let gf = 0;
function vf(i, e) {
  const t = i.split(`
`), n = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let o = r; o < s; o++) {
    const a = o + 1;
    n.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
  }
  return n.join(`
`);
}
const io = /* @__PURE__ */ new ke();
function _f(i) {
  Ke._getMatrix(io, Ke.workingColorSpace, i);
  const e = `mat3( ${io.elements.map((t) => t.toFixed(4))} )`;
  switch (Ke.getTransfer(i)) {
    case $i:
      return [e, "LinearTransferOETF"];
    case nt:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function ro(i, e, t) {
  const n = i.getShaderParameter(e, i.COMPILE_STATUS), s = (i.getShaderInfoLog(e) || "").trim();
  if (n && s === "") return "";
  const o = /ERROR: 0:(\d+)/.exec(s);
  if (o) {
    const a = parseInt(o[1]);
    return t.toUpperCase() + `

` + s + `

` + vf(i.getShaderSource(e), a);
  } else
    return s;
}
function xf(i, e) {
  const t = _f(e);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function yf(i, e) {
  let t;
  switch (e) {
    case 1:
      t = "Linear";
      break;
    case 2:
      t = "Reinhard";
      break;
    case 3:
      t = "Cineon";
      break;
    case 4:
      t = "ACESFilmic";
      break;
    case 6:
      t = "AgX";
      break;
    case 7:
      t = "Neutral";
      break;
    case 5:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const Yi = /* @__PURE__ */ new D();
function Mf() {
  Ke.getLuminanceCoefficients(Yi);
  const i = Yi.x.toFixed(4), e = Yi.y.toFixed(4), t = Yi.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Sf(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(fi).join(`
`);
}
function bf(i) {
  const e = [];
  for (const t in i) {
    const n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function Ef(i, e) {
  const t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < n; r++) {
    const s = i.getActiveAttrib(e, r), o = s.name;
    let a = 1;
    s.type === i.FLOAT_MAT2 && (a = 2), s.type === i.FLOAT_MAT3 && (a = 3), s.type === i.FLOAT_MAT4 && (a = 4), t[o] = {
      type: s.type,
      location: i.getAttribLocation(e, o),
      locationSize: a
    };
  }
  return t;
}
function fi(i) {
  return i !== "";
}
function so(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function oo(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const Tf = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Yr(i) {
  return i.replace(Tf, Af);
}
const wf = /* @__PURE__ */ new Map();
function Af(i, e) {
  let t = Ge[e];
  if (t === void 0) {
    const n = wf.get(e);
    if (n !== void 0)
      t = Ge[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else
      throw new Error("Can not resolve #include <" + e + ">");
  }
  return Yr(t);
}
const Rf = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ao(i) {
  return i.replace(Rf, Cf);
}
function Cf(i, e, t, n) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++)
    r += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function lo(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function Pf(i) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === 1 ? e = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === 2 ? e = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === 3 && (e = "SHADOWMAP_TYPE_VSM"), e;
}
function Df(i) {
  let e = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case 301:
      case 302:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case 306:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}
function Lf(i) {
  let e = "ENVMAP_MODE_REFLECTION";
  return i.envMap && i.envMapMode === 302 && (e = "ENVMAP_MODE_REFRACTION"), e;
}
function Uf(i) {
  let e = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case 0:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case 1:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case 2:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}
function Ff(i) {
  const e = i.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function If(i, e, t, n) {
  const r = i.getContext(), s = t.defines;
  let o = t.vertexShader, a = t.fragmentShader;
  const l = Pf(t), c = Df(t), u = Lf(t), h = Uf(t), f = Ff(t), d = Sf(t), g = bf(s), v = r.createProgram();
  let m, p, E = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g
  ].filter(fi).join(`
`), m.length > 0 && (m += `
`), p = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g
  ].filter(fi).join(`
`), p.length > 0 && (p += `
`)) : (m = [
    lo(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g,
    t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    t.batching ? "#define USE_BATCHING" : "",
    t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    t.instancing ? "#define USE_INSTANCING" : "",
    t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.map ? "#define USE_MAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + u : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    t.mapUv ? "#define MAP_UV " + t.mapUv : "",
    t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
    t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
    t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
    t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
    t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
    t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
    t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
    t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
    t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
    t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
    t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
    t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
    t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
    t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
    t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
    t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
    t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
    t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
    t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
    t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
    t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
    t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
    //
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.skinning ? "#define USE_SKINNING" : "",
    t.morphTargets ? "#define USE_MORPHTARGETS" : "",
    t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    t.morphColors ? "#define USE_MORPHCOLORS" : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(fi).join(`
`), p = [
    lo(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    g,
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    t.map ? "#define USE_MAP" : "",
    t.matcap ? "#define USE_MATCAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + c : "",
    t.envMap ? "#define " + u : "",
    t.envMap ? "#define " + h : "",
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoat ? "#define USE_CLEARCOAT" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.dispersion ? "#define USE_DISPERSION" : "",
    t.iridescence ? "#define USE_IRIDESCENCE" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaTest ? "#define USE_ALPHATEST" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.sheen ? "#define USE_SHEEN" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.gradientMap ? "#define USE_GRADIENTMAP" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + l : "",
    t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    t.toneMapping !== 0 ? "#define TONE_MAPPING" : "",
    t.toneMapping !== 0 ? Ge.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    t.toneMapping !== 0 ? yf("toneMapping", t.toneMapping) : "",
    t.dithering ? "#define DITHERING" : "",
    t.opaque ? "#define OPAQUE" : "",
    Ge.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    xf("linearToOutputTexel", t.outputColorSpace),
    Mf(),
    t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
    `
`
  ].filter(fi).join(`
`)), o = Yr(o), o = so(o, t), o = oo(o, t), a = Yr(a), a = so(a, t), a = oo(a, t), o = ao(o), a = ao(a), t.isRawShaderMaterial !== !0 && (E = `#version 300 es
`, m = [
    d,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, p = [
    "#define varying in",
    t.glslVersion === hs ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    t.glslVersion === hs ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + p);
  const M = E + m + o, x = E + p + a, T = no(r, r.VERTEX_SHADER, M), w = no(r, r.FRAGMENT_SHADER, x);
  r.attachShader(v, T), r.attachShader(v, w), t.index0AttributeName !== void 0 ? r.bindAttribLocation(v, 0, t.index0AttributeName) : t.morphTargets === !0 && r.bindAttribLocation(v, 0, "position"), r.linkProgram(v);
  function R(P) {
    if (i.debug.checkShaderErrors) {
      const O = r.getProgramInfoLog(v) || "", F = r.getShaderInfoLog(T) || "", W = r.getShaderInfoLog(w) || "", X = O.trim(), H = F.trim(), ne = W.trim();
      let V = !0, re = !0;
      if (r.getProgramParameter(v, r.LINK_STATUS) === !1)
        if (V = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(r, v, T, w);
        else {
          const ce = ro(r, T, "vertex"), Ee = ro(r, w, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(v, r.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + X + `
` + ce + `
` + Ee
          );
        }
      else X !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", X) : (H === "" || ne === "") && (re = !1);
      re && (P.diagnostics = {
        runnable: V,
        programLog: X,
        vertexShader: {
          log: H,
          prefix: m
        },
        fragmentShader: {
          log: ne,
          prefix: p
        }
      });
    }
    r.deleteShader(T), r.deleteShader(w), L = new ji(r, v), b = Ef(r, v);
  }
  let L;
  this.getUniforms = function() {
    return L === void 0 && R(this), L;
  };
  let b;
  this.getAttributes = function() {
    return b === void 0 && R(this), b;
  };
  let S = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = r.getProgramParameter(v, mf)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), r.deleteProgram(v), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = gf++, this.cacheKey = e, this.usedTimes = 1, this.program = v, this.vertexShader = T, this.fragmentShader = w, this;
}
let Nf = 0;
class Of {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    const t = e.vertexShader, n = e.fragmentShader, r = this._getShaderStage(t), s = this._getShaderStage(n), o = this._getShaderCacheForMaterial(e);
    return o.has(r) === !1 && (o.add(r), r.usedTimes++), o.has(s) === !1 && (o.add(s), s.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const n of t)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let n = t.get(e);
    return n === void 0 && (n = new Bf(e), t.set(e, n)), n;
  }
}
class Bf {
  constructor(e) {
    this.id = Nf++, this.code = e, this.usedTimes = 0;
  }
}
function zf(i, e, t, n, r, s, o) {
  const a = new wo(), l = new Of(), c = /* @__PURE__ */ new Set(), u = [], h = r.logarithmicDepthBuffer, f = r.vertexTextures;
  let d = r.precision;
  const g = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function v(b) {
    return c.add(b), b === 0 ? "uv" : `uv${b}`;
  }
  function m(b, S, P, O, F) {
    const W = O.fog, X = F.geometry, H = b.isMeshStandardMaterial ? O.environment : null, ne = (b.isMeshStandardMaterial ? t : e).get(b.envMap || H), V = ne && ne.mapping === 306 ? ne.image.height : null, re = g[b.type];
    b.precision !== null && (d = r.getMaxPrecision(b.precision), d !== b.precision && console.warn("THREE.WebGLProgram.getParameters:", b.precision, "not supported, using", d, "instead."));
    const ce = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, Ee = ce !== void 0 ? ce.length : 0;
    let Re = 0;
    X.morphAttributes.position !== void 0 && (Re = 1), X.morphAttributes.normal !== void 0 && (Re = 2), X.morphAttributes.color !== void 0 && (Re = 3);
    let Oe, Je, We, Y;
    if (re) {
      const Le = Yt[re];
      Oe = Le.vertexShader, Je = Le.fragmentShader;
    } else
      Oe = b.vertexShader, Je = b.fragmentShader, l.update(b), We = l.getVertexShaderID(b), Y = l.getFragmentShaderID(b);
    const $ = i.getRenderTarget(), de = i.state.buffers.depth.getReversed(), Ae = F.isInstancedMesh === !0, me = F.isBatchedMesh === !0, Xe = !!b.map, Te = !!b.matcap, C = !!ne, Ze = !!b.aoMap, Fe = !!b.lightMap, Ce = !!b.bumpMap, _e = !!b.normalMap, et = !!b.displacementMap, he = !!b.emissiveMap, Be = !!b.metalnessMap, lt = !!b.roughnessMap, je = b.anisotropy > 0, A = b.clearcoat > 0, _ = b.dispersion > 0, B = b.iridescence > 0, q = b.sheen > 0, K = b.transmission > 0, z = je && !!b.anisotropyMap, ge = A && !!b.clearcoatMap, J = A && !!b.clearcoatNormalMap, xe = A && !!b.clearcoatRoughnessMap, ye = B && !!b.iridescenceMap, ee = B && !!b.iridescenceThicknessMap, ae = q && !!b.sheenColorMap, De = q && !!b.sheenRoughnessMap, Se = !!b.specularMap, se = !!b.specularColorMap, ze = !!b.specularIntensityMap, U = K && !!b.transmissionMap, Q = K && !!b.thicknessMap, ie = !!b.gradientMap, fe = !!b.alphaMap, Z = b.alphaTest > 0, j = !!b.alphaHash, ve = !!b.extensions;
    let Ne = 0;
    b.toneMapped && ($ === null || $.isXRRenderTarget === !0) && (Ne = i.toneMapping);
    const ue = {
      shaderID: re,
      shaderType: b.type,
      shaderName: b.name,
      vertexShader: Oe,
      fragmentShader: Je,
      defines: b.defines,
      customVertexShaderID: We,
      customFragmentShaderID: Y,
      isRawShaderMaterial: b.isRawShaderMaterial === !0,
      glslVersion: b.glslVersion,
      precision: d,
      batching: me,
      batchingColor: me && F._colorsTexture !== null,
      instancing: Ae,
      instancingColor: Ae && F.instanceColor !== null,
      instancingMorph: Ae && F.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace: $ === null ? i.outputColorSpace : $.isXRRenderTarget === !0 ? $.texture.colorSpace : Yn,
      alphaToCoverage: !!b.alphaToCoverage,
      map: Xe,
      matcap: Te,
      envMap: C,
      envMapMode: C && ne.mapping,
      envMapCubeUVHeight: V,
      aoMap: Ze,
      lightMap: Fe,
      bumpMap: Ce,
      normalMap: _e,
      displacementMap: f && et,
      emissiveMap: he,
      normalMapObjectSpace: _e && b.normalMapType === 1,
      normalMapTangentSpace: _e && b.normalMapType === 0,
      metalnessMap: Be,
      roughnessMap: lt,
      anisotropy: je,
      anisotropyMap: z,
      clearcoat: A,
      clearcoatMap: ge,
      clearcoatNormalMap: J,
      clearcoatRoughnessMap: xe,
      dispersion: _,
      iridescence: B,
      iridescenceMap: ye,
      iridescenceThicknessMap: ee,
      sheen: q,
      sheenColorMap: ae,
      sheenRoughnessMap: De,
      specularMap: Se,
      specularColorMap: se,
      specularIntensityMap: ze,
      transmission: K,
      transmissionMap: U,
      thicknessMap: Q,
      gradientMap: ie,
      opaque: b.transparent === !1 && b.blending === 1 && b.alphaToCoverage === !1,
      alphaMap: fe,
      alphaTest: Z,
      alphaHash: j,
      combine: b.combine,
      //
      mapUv: Xe && v(b.map.channel),
      aoMapUv: Ze && v(b.aoMap.channel),
      lightMapUv: Fe && v(b.lightMap.channel),
      bumpMapUv: Ce && v(b.bumpMap.channel),
      normalMapUv: _e && v(b.normalMap.channel),
      displacementMapUv: et && v(b.displacementMap.channel),
      emissiveMapUv: he && v(b.emissiveMap.channel),
      metalnessMapUv: Be && v(b.metalnessMap.channel),
      roughnessMapUv: lt && v(b.roughnessMap.channel),
      anisotropyMapUv: z && v(b.anisotropyMap.channel),
      clearcoatMapUv: ge && v(b.clearcoatMap.channel),
      clearcoatNormalMapUv: J && v(b.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: xe && v(b.clearcoatRoughnessMap.channel),
      iridescenceMapUv: ye && v(b.iridescenceMap.channel),
      iridescenceThicknessMapUv: ee && v(b.iridescenceThicknessMap.channel),
      sheenColorMapUv: ae && v(b.sheenColorMap.channel),
      sheenRoughnessMapUv: De && v(b.sheenRoughnessMap.channel),
      specularMapUv: Se && v(b.specularMap.channel),
      specularColorMapUv: se && v(b.specularColorMap.channel),
      specularIntensityMapUv: ze && v(b.specularIntensityMap.channel),
      transmissionMapUv: U && v(b.transmissionMap.channel),
      thicknessMapUv: Q && v(b.thicknessMap.channel),
      alphaMapUv: fe && v(b.alphaMap.channel),
      //
      vertexTangents: !!X.attributes.tangent && (_e || je),
      vertexColors: b.vertexColors,
      vertexAlphas: b.vertexColors === !0 && !!X.attributes.color && X.attributes.color.itemSize === 4,
      pointsUvs: F.isPoints === !0 && !!X.attributes.uv && (Xe || fe),
      fog: !!W,
      useFog: b.fog === !0,
      fogExp2: !!W && W.isFogExp2,
      flatShading: b.flatShading === !0 && b.wireframe === !1,
      sizeAttenuation: b.sizeAttenuation === !0,
      logarithmicDepthBuffer: h,
      reversedDepthBuffer: de,
      skinning: F.isSkinnedMesh === !0,
      morphTargets: X.morphAttributes.position !== void 0,
      morphNormals: X.morphAttributes.normal !== void 0,
      morphColors: X.morphAttributes.color !== void 0,
      morphTargetsCount: Ee,
      morphTextureStride: Re,
      numDirLights: S.directional.length,
      numPointLights: S.point.length,
      numSpotLights: S.spot.length,
      numSpotLightMaps: S.spotLightMap.length,
      numRectAreaLights: S.rectArea.length,
      numHemiLights: S.hemi.length,
      numDirLightShadows: S.directionalShadowMap.length,
      numPointLightShadows: S.pointShadowMap.length,
      numSpotLightShadows: S.spotShadowMap.length,
      numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
      numLightProbes: S.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: b.dithering,
      shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: Ne,
      decodeVideoTexture: Xe && b.map.isVideoTexture === !0 && Ke.getTransfer(b.map.colorSpace) === nt,
      decodeVideoTextureEmissive: he && b.emissiveMap.isVideoTexture === !0 && Ke.getTransfer(b.emissiveMap.colorSpace) === nt,
      premultipliedAlpha: b.premultipliedAlpha,
      doubleSided: b.side === 2,
      flipSided: b.side === 1,
      useDepthPacking: b.depthPacking >= 0,
      depthPacking: b.depthPacking || 0,
      index0AttributeName: b.index0AttributeName,
      extensionClipCullDistance: ve && b.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (ve && b.extensions.multiDraw === !0 || me) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: b.customProgramCacheKey()
    };
    return ue.vertexUv1s = c.has(1), ue.vertexUv2s = c.has(2), ue.vertexUv3s = c.has(3), c.clear(), ue;
  }
  function p(b) {
    const S = [];
    if (b.shaderID ? S.push(b.shaderID) : (S.push(b.customVertexShaderID), S.push(b.customFragmentShaderID)), b.defines !== void 0)
      for (const P in b.defines)
        S.push(P), S.push(b.defines[P]);
    return b.isRawShaderMaterial === !1 && (E(S, b), M(S, b), S.push(i.outputColorSpace)), S.push(b.customProgramCacheKey), S.join();
  }
  function E(b, S) {
    b.push(S.precision), b.push(S.outputColorSpace), b.push(S.envMapMode), b.push(S.envMapCubeUVHeight), b.push(S.mapUv), b.push(S.alphaMapUv), b.push(S.lightMapUv), b.push(S.aoMapUv), b.push(S.bumpMapUv), b.push(S.normalMapUv), b.push(S.displacementMapUv), b.push(S.emissiveMapUv), b.push(S.metalnessMapUv), b.push(S.roughnessMapUv), b.push(S.anisotropyMapUv), b.push(S.clearcoatMapUv), b.push(S.clearcoatNormalMapUv), b.push(S.clearcoatRoughnessMapUv), b.push(S.iridescenceMapUv), b.push(S.iridescenceThicknessMapUv), b.push(S.sheenColorMapUv), b.push(S.sheenRoughnessMapUv), b.push(S.specularMapUv), b.push(S.specularColorMapUv), b.push(S.specularIntensityMapUv), b.push(S.transmissionMapUv), b.push(S.thicknessMapUv), b.push(S.combine), b.push(S.fogExp2), b.push(S.sizeAttenuation), b.push(S.morphTargetsCount), b.push(S.morphAttributeCount), b.push(S.numDirLights), b.push(S.numPointLights), b.push(S.numSpotLights), b.push(S.numSpotLightMaps), b.push(S.numHemiLights), b.push(S.numRectAreaLights), b.push(S.numDirLightShadows), b.push(S.numPointLightShadows), b.push(S.numSpotLightShadows), b.push(S.numSpotLightShadowsWithMaps), b.push(S.numLightProbes), b.push(S.shadowMapType), b.push(S.toneMapping), b.push(S.numClippingPlanes), b.push(S.numClipIntersection), b.push(S.depthPacking);
  }
  function M(b, S) {
    a.disableAll(), S.supportsVertexTextures && a.enable(0), S.instancing && a.enable(1), S.instancingColor && a.enable(2), S.instancingMorph && a.enable(3), S.matcap && a.enable(4), S.envMap && a.enable(5), S.normalMapObjectSpace && a.enable(6), S.normalMapTangentSpace && a.enable(7), S.clearcoat && a.enable(8), S.iridescence && a.enable(9), S.alphaTest && a.enable(10), S.vertexColors && a.enable(11), S.vertexAlphas && a.enable(12), S.vertexUv1s && a.enable(13), S.vertexUv2s && a.enable(14), S.vertexUv3s && a.enable(15), S.vertexTangents && a.enable(16), S.anisotropy && a.enable(17), S.alphaHash && a.enable(18), S.batching && a.enable(19), S.dispersion && a.enable(20), S.batchingColor && a.enable(21), S.gradientMap && a.enable(22), b.push(a.mask), a.disableAll(), S.fog && a.enable(0), S.useFog && a.enable(1), S.flatShading && a.enable(2), S.logarithmicDepthBuffer && a.enable(3), S.reversedDepthBuffer && a.enable(4), S.skinning && a.enable(5), S.morphTargets && a.enable(6), S.morphNormals && a.enable(7), S.morphColors && a.enable(8), S.premultipliedAlpha && a.enable(9), S.shadowMapEnabled && a.enable(10), S.doubleSided && a.enable(11), S.flipSided && a.enable(12), S.useDepthPacking && a.enable(13), S.dithering && a.enable(14), S.transmission && a.enable(15), S.sheen && a.enable(16), S.opaque && a.enable(17), S.pointsUvs && a.enable(18), S.decodeVideoTexture && a.enable(19), S.decodeVideoTextureEmissive && a.enable(20), S.alphaToCoverage && a.enable(21), b.push(a.mask);
  }
  function x(b) {
    const S = g[b.type];
    let P;
    if (S) {
      const O = Yt[S];
      P = Va.clone(O.uniforms);
    } else
      P = b.uniforms;
    return P;
  }
  function T(b, S) {
    let P;
    for (let O = 0, F = u.length; O < F; O++) {
      const W = u[O];
      if (W.cacheKey === S) {
        P = W, ++P.usedTimes;
        break;
      }
    }
    return P === void 0 && (P = new If(i, S, b, s), u.push(P)), P;
  }
  function w(b) {
    if (--b.usedTimes === 0) {
      const S = u.indexOf(b);
      u[S] = u[u.length - 1], u.pop(), b.destroy();
    }
  }
  function R(b) {
    l.remove(b);
  }
  function L() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: p,
    getUniforms: x,
    acquireProgram: T,
    releaseProgram: w,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: u,
    dispose: L
  };
}
function kf() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(o) {
    return i.has(o);
  }
  function t(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function r(o, a, l) {
    i.get(o)[a] = l;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: e,
    get: t,
    remove: n,
    update: r,
    dispose: s
  };
}
function Gf(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function co(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function uo() {
  const i = [];
  let e = 0;
  const t = [], n = [], r = [];
  function s() {
    e = 0, t.length = 0, n.length = 0, r.length = 0;
  }
  function o(h, f, d, g, v, m) {
    let p = i[e];
    return p === void 0 ? (p = {
      id: h.id,
      object: h,
      geometry: f,
      material: d,
      groupOrder: g,
      renderOrder: h.renderOrder,
      z: v,
      group: m
    }, i[e] = p) : (p.id = h.id, p.object = h, p.geometry = f, p.material = d, p.groupOrder = g, p.renderOrder = h.renderOrder, p.z = v, p.group = m), e++, p;
  }
  function a(h, f, d, g, v, m) {
    const p = o(h, f, d, g, v, m);
    d.transmission > 0 ? n.push(p) : d.transparent === !0 ? r.push(p) : t.push(p);
  }
  function l(h, f, d, g, v, m) {
    const p = o(h, f, d, g, v, m);
    d.transmission > 0 ? n.unshift(p) : d.transparent === !0 ? r.unshift(p) : t.unshift(p);
  }
  function c(h, f) {
    t.length > 1 && t.sort(h || Gf), n.length > 1 && n.sort(f || co), r.length > 1 && r.sort(f || co);
  }
  function u() {
    for (let h = e, f = i.length; h < f; h++) {
      const d = i[h];
      if (d.id === null) break;
      d.id = null, d.object = null, d.geometry = null, d.material = null, d.group = null;
    }
  }
  return {
    opaque: t,
    transmissive: n,
    transparent: r,
    init: s,
    push: a,
    unshift: l,
    finish: u,
    sort: c
  };
}
function Vf() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n, r) {
    const s = i.get(n);
    let o;
    return s === void 0 ? (o = new uo(), i.set(n, [o])) : r >= s.length ? (o = new uo(), s.push(o)) : o = s[r], o;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: t
  };
}
function Hf() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            direction: new D(),
            color: new Ve()
          };
          break;
        case "SpotLight":
          t = {
            position: new D(),
            direction: new D(),
            color: new Ve(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          t = {
            position: new D(),
            color: new Ve(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          t = {
            direction: new D(),
            skyColor: new Ve(),
            groundColor: new Ve()
          };
          break;
        case "RectAreaLight":
          t = {
            color: new Ve(),
            position: new D(),
            halfWidth: new D(),
            halfHeight: new D()
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
function Wf() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new be()
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new be()
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new be(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
let Xf = 0;
function qf(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Yf(i) {
  const e = new Hf(), t = Wf(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let c = 0; c < 9; c++) n.probe.push(new D());
  const r = new D(), s = new Ye(), o = new Ye();
  function a(c) {
    let u = 0, h = 0, f = 0;
    for (let b = 0; b < 9; b++) n.probe[b].set(0, 0, 0);
    let d = 0, g = 0, v = 0, m = 0, p = 0, E = 0, M = 0, x = 0, T = 0, w = 0, R = 0;
    c.sort(qf);
    for (let b = 0, S = c.length; b < S; b++) {
      const P = c[b], O = P.color, F = P.intensity, W = P.distance, X = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight)
        u += O.r * F, h += O.g * F, f += O.b * F;
      else if (P.isLightProbe) {
        for (let H = 0; H < 9; H++)
          n.probe[H].addScaledVector(P.sh.coefficients[H], F);
        R++;
      } else if (P.isDirectionalLight) {
        const H = e.get(P);
        if (H.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          const ne = P.shadow, V = t.get(P);
          V.shadowIntensity = ne.intensity, V.shadowBias = ne.bias, V.shadowNormalBias = ne.normalBias, V.shadowRadius = ne.radius, V.shadowMapSize = ne.mapSize, n.directionalShadow[d] = V, n.directionalShadowMap[d] = X, n.directionalShadowMatrix[d] = P.shadow.matrix, E++;
        }
        n.directional[d] = H, d++;
      } else if (P.isSpotLight) {
        const H = e.get(P);
        H.position.setFromMatrixPosition(P.matrixWorld), H.color.copy(O).multiplyScalar(F), H.distance = W, H.coneCos = Math.cos(P.angle), H.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), H.decay = P.decay, n.spot[v] = H;
        const ne = P.shadow;
        if (P.map && (n.spotLightMap[T] = P.map, T++, ne.updateMatrices(P), P.castShadow && w++), n.spotLightMatrix[v] = ne.matrix, P.castShadow) {
          const V = t.get(P);
          V.shadowIntensity = ne.intensity, V.shadowBias = ne.bias, V.shadowNormalBias = ne.normalBias, V.shadowRadius = ne.radius, V.shadowMapSize = ne.mapSize, n.spotShadow[v] = V, n.spotShadowMap[v] = X, x++;
        }
        v++;
      } else if (P.isRectAreaLight) {
        const H = e.get(P);
        H.color.copy(O).multiplyScalar(F), H.halfWidth.set(P.width * 0.5, 0, 0), H.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[m] = H, m++;
      } else if (P.isPointLight) {
        const H = e.get(P);
        if (H.color.copy(P.color).multiplyScalar(P.intensity), H.distance = P.distance, H.decay = P.decay, P.castShadow) {
          const ne = P.shadow, V = t.get(P);
          V.shadowIntensity = ne.intensity, V.shadowBias = ne.bias, V.shadowNormalBias = ne.normalBias, V.shadowRadius = ne.radius, V.shadowMapSize = ne.mapSize, V.shadowCameraNear = ne.camera.near, V.shadowCameraFar = ne.camera.far, n.pointShadow[g] = V, n.pointShadowMap[g] = X, n.pointShadowMatrix[g] = P.shadow.matrix, M++;
        }
        n.point[g] = H, g++;
      } else if (P.isHemisphereLight) {
        const H = e.get(P);
        H.skyColor.copy(P.color).multiplyScalar(F), H.groundColor.copy(P.groundColor).multiplyScalar(F), n.hemi[p] = H, p++;
      }
    }
    m > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = oe.LTC_FLOAT_1, n.rectAreaLTC2 = oe.LTC_FLOAT_2) : (n.rectAreaLTC1 = oe.LTC_HALF_1, n.rectAreaLTC2 = oe.LTC_HALF_2)), n.ambient[0] = u, n.ambient[1] = h, n.ambient[2] = f;
    const L = n.hash;
    (L.directionalLength !== d || L.pointLength !== g || L.spotLength !== v || L.rectAreaLength !== m || L.hemiLength !== p || L.numDirectionalShadows !== E || L.numPointShadows !== M || L.numSpotShadows !== x || L.numSpotMaps !== T || L.numLightProbes !== R) && (n.directional.length = d, n.spot.length = v, n.rectArea.length = m, n.point.length = g, n.hemi.length = p, n.directionalShadow.length = E, n.directionalShadowMap.length = E, n.pointShadow.length = M, n.pointShadowMap.length = M, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = E, n.pointShadowMatrix.length = M, n.spotLightMatrix.length = x + T - w, n.spotLightMap.length = T, n.numSpotLightShadowsWithMaps = w, n.numLightProbes = R, L.directionalLength = d, L.pointLength = g, L.spotLength = v, L.rectAreaLength = m, L.hemiLength = p, L.numDirectionalShadows = E, L.numPointShadows = M, L.numSpotShadows = x, L.numSpotMaps = T, L.numLightProbes = R, n.version = Xf++);
  }
  function l(c, u) {
    let h = 0, f = 0, d = 0, g = 0, v = 0;
    const m = u.matrixWorldInverse;
    for (let p = 0, E = c.length; p < E; p++) {
      const M = c[p];
      if (M.isDirectionalLight) {
        const x = n.directional[h];
        x.direction.setFromMatrixPosition(M.matrixWorld), r.setFromMatrixPosition(M.target.matrixWorld), x.direction.sub(r), x.direction.transformDirection(m), h++;
      } else if (M.isSpotLight) {
        const x = n.spot[d];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(m), x.direction.setFromMatrixPosition(M.matrixWorld), r.setFromMatrixPosition(M.target.matrixWorld), x.direction.sub(r), x.direction.transformDirection(m), d++;
      } else if (M.isRectAreaLight) {
        const x = n.rectArea[g];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(m), o.identity(), s.copy(M.matrixWorld), s.premultiply(m), o.extractRotation(s), x.halfWidth.set(M.width * 0.5, 0, 0), x.halfHeight.set(0, M.height * 0.5, 0), x.halfWidth.applyMatrix4(o), x.halfHeight.applyMatrix4(o), g++;
      } else if (M.isPointLight) {
        const x = n.point[f];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(m), f++;
      } else if (M.isHemisphereLight) {
        const x = n.hemi[v];
        x.direction.setFromMatrixPosition(M.matrixWorld), x.direction.transformDirection(m), v++;
      }
    }
  }
  return {
    setup: a,
    setupView: l,
    state: n
  };
}
function ho(i) {
  const e = new Yf(i), t = [], n = [];
  function r(u) {
    c.camera = u, t.length = 0, n.length = 0;
  }
  function s(u) {
    t.push(u);
  }
  function o(u) {
    n.push(u);
  }
  function a() {
    e.setup(t);
  }
  function l(u) {
    e.setupView(t, u);
  }
  const c = {
    lightsArray: t,
    shadowsArray: n,
    camera: null,
    lights: e,
    transmissionRenderTarget: {}
  };
  return {
    init: r,
    state: c,
    setupLights: a,
    setupLightsView: l,
    pushLight: s,
    pushShadow: o
  };
}
function jf(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    const o = e.get(r);
    let a;
    return o === void 0 ? (a = new ho(i), e.set(r, [a])) : s >= o.length ? (a = new ho(i), o.push(a)) : a = o[s], a;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: n
  };
}
const $f = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Kf = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Jf(i, e, t) {
  let n = new ts();
  const r = new be(), s = new be(), o = new Qe(), a = new xl({ depthPacking: 3201 }), l = new yl(), c = {}, u = t.maxTextureSize, h = { 0: 1, 1: 0, 2: 2 }, f = new st({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new be() },
      radius: { value: 4 }
    },
    vertexShader: $f,
    fragmentShader: Kf
  }), d = f.clone();
  d.defines.HORIZONTAL_PASS = 1;
  const g = new gt();
  g.setAttribute(
    "position",
    new Rt(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const v = new ht(g, f), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let p = this.type;
  this.render = function(w, R, L) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || w.length === 0) return;
    const b = i.getRenderTarget(), S = i.getActiveCubeFace(), P = i.getActiveMipmapLevel(), O = i.state;
    O.setBlending(0), O.buffers.depth.getReversed() === !0 ? O.buffers.color.setClear(0, 0, 0, 0) : O.buffers.color.setClear(1, 1, 1, 1), O.buffers.depth.setTest(!0), O.setScissorTest(!1);
    const F = p !== 3 && this.type === 3, W = p === 3 && this.type !== 3;
    for (let X = 0, H = w.length; X < H; X++) {
      const ne = w[X], V = ne.shadow;
      if (V === void 0) {
        console.warn("THREE.WebGLShadowMap:", ne, "has no shadow.");
        continue;
      }
      if (V.autoUpdate === !1 && V.needsUpdate === !1) continue;
      r.copy(V.mapSize);
      const re = V.getFrameExtents();
      if (r.multiply(re), s.copy(V.mapSize), (r.x > u || r.y > u) && (r.x > u && (s.x = Math.floor(u / re.x), r.x = s.x * re.x, V.mapSize.x = s.x), r.y > u && (s.y = Math.floor(u / re.y), r.y = s.y * re.y, V.mapSize.y = s.y)), V.map === null || F === !0 || W === !0) {
        const Ee = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        V.map !== null && V.map.dispose(), V.map = new Dt(r.x, r.y, Ee), V.map.texture.name = ne.name + ".shadowMap", V.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(V.map), i.clear();
      const ce = V.getViewportCount();
      for (let Ee = 0; Ee < ce; Ee++) {
        const Re = V.getViewport(Ee);
        o.set(
          s.x * Re.x,
          s.y * Re.y,
          s.x * Re.z,
          s.y * Re.w
        ), O.viewport(o), V.updateMatrices(ne, Ee), n = V.getFrustum(), x(R, L, V.camera, ne, this.type);
      }
      V.isPointLightShadow !== !0 && this.type === 3 && E(V, L), V.needsUpdate = !1;
    }
    p = this.type, m.needsUpdate = !1, i.setRenderTarget(b, S, P);
  };
  function E(w, R) {
    const L = e.update(v);
    f.defines.VSM_SAMPLES !== w.blurSamples && (f.defines.VSM_SAMPLES = w.blurSamples, d.defines.VSM_SAMPLES = w.blurSamples, f.needsUpdate = !0, d.needsUpdate = !0), w.mapPass === null && (w.mapPass = new Dt(r.x, r.y)), f.uniforms.shadow_pass.value = w.map.texture, f.uniforms.resolution.value = w.mapSize, f.uniforms.radius.value = w.radius, i.setRenderTarget(w.mapPass), i.clear(), i.renderBufferDirect(R, null, L, f, v, null), d.uniforms.shadow_pass.value = w.mapPass.texture, d.uniforms.resolution.value = w.mapSize, d.uniforms.radius.value = w.radius, i.setRenderTarget(w.map), i.clear(), i.renderBufferDirect(R, null, L, d, v, null);
  }
  function M(w, R, L, b) {
    let S = null;
    const P = L.isPointLight === !0 ? w.customDistanceMaterial : w.customDepthMaterial;
    if (P !== void 0)
      S = P;
    else if (S = L.isPointLight === !0 ? l : a, i.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0 || R.alphaToCoverage === !0) {
      const O = S.uuid, F = R.uuid;
      let W = c[O];
      W === void 0 && (W = {}, c[O] = W);
      let X = W[F];
      X === void 0 && (X = S.clone(), W[F] = X, R.addEventListener("dispose", T)), S = X;
    }
    if (S.visible = R.visible, S.wireframe = R.wireframe, b === 3 ? S.side = R.shadowSide !== null ? R.shadowSide : R.side : S.side = R.shadowSide !== null ? R.shadowSide : h[R.side], S.alphaMap = R.alphaMap, S.alphaTest = R.alphaToCoverage === !0 ? 0.5 : R.alphaTest, S.map = R.map, S.clipShadows = R.clipShadows, S.clippingPlanes = R.clippingPlanes, S.clipIntersection = R.clipIntersection, S.displacementMap = R.displacementMap, S.displacementScale = R.displacementScale, S.displacementBias = R.displacementBias, S.wireframeLinewidth = R.wireframeLinewidth, S.linewidth = R.linewidth, L.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const O = i.properties.get(S);
      O.light = L;
    }
    return S;
  }
  function x(w, R, L, b, S) {
    if (w.visible === !1) return;
    if (w.layers.test(R.layers) && (w.isMesh || w.isLine || w.isPoints) && (w.castShadow || w.receiveShadow && S === 3) && (!w.frustumCulled || n.intersectsObject(w))) {
      w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, w.matrixWorld);
      const F = e.update(w), W = w.material;
      if (Array.isArray(W)) {
        const X = F.groups;
        for (let H = 0, ne = X.length; H < ne; H++) {
          const V = X[H], re = W[V.materialIndex];
          if (re && re.visible) {
            const ce = M(w, re, b, S);
            w.onBeforeShadow(i, w, R, L, F, ce, V), i.renderBufferDirect(L, null, F, ce, w, V), w.onAfterShadow(i, w, R, L, F, ce, V);
          }
        }
      } else if (W.visible) {
        const X = M(w, W, b, S);
        w.onBeforeShadow(i, w, R, L, F, X, null), i.renderBufferDirect(L, null, F, X, w, null), w.onAfterShadow(i, w, R, L, F, X, null);
      }
    }
    const O = w.children;
    for (let F = 0, W = O.length; F < W; F++)
      x(O[F], R, L, b, S);
  }
  function T(w) {
    w.target.removeEventListener("dispose", T);
    for (const L in c) {
      const b = c[L], S = w.target.uuid;
      S in b && (b[S].dispose(), delete b[S]);
    }
  }
}
const Zf = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Qf(i, e) {
  function t() {
    let U = !1;
    const Q = new Qe();
    let ie = null;
    const fe = new Qe(0, 0, 0, 0);
    return {
      setMask: function(Z) {
        ie !== Z && !U && (i.colorMask(Z, Z, Z, Z), ie = Z);
      },
      setLocked: function(Z) {
        U = Z;
      },
      setClear: function(Z, j, ve, Ne, ue) {
        ue === !0 && (Z *= Ne, j *= Ne, ve *= Ne), Q.set(Z, j, ve, Ne), fe.equals(Q) === !1 && (i.clearColor(Z, j, ve, Ne), fe.copy(Q));
      },
      reset: function() {
        U = !1, ie = null, fe.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let U = !1, Q = !1, ie = null, fe = null, Z = null;
    return {
      setReversed: function(j) {
        if (Q !== j) {
          const ve = e.get("EXT_clip_control");
          j ? ve.clipControlEXT(ve.LOWER_LEFT_EXT, ve.ZERO_TO_ONE_EXT) : ve.clipControlEXT(ve.LOWER_LEFT_EXT, ve.NEGATIVE_ONE_TO_ONE_EXT), Q = j;
          const Ne = Z;
          Z = null, this.setClear(Ne);
        }
      },
      getReversed: function() {
        return Q;
      },
      setTest: function(j) {
        j ? $(i.DEPTH_TEST) : de(i.DEPTH_TEST);
      },
      setMask: function(j) {
        ie !== j && !U && (i.depthMask(j), ie = j);
      },
      setFunc: function(j) {
        if (Q && (j = Zf[j]), fe !== j) {
          switch (j) {
            case 0:
              i.depthFunc(i.NEVER);
              break;
            case 1:
              i.depthFunc(i.ALWAYS);
              break;
            case 2:
              i.depthFunc(i.LESS);
              break;
            case 3:
              i.depthFunc(i.LEQUAL);
              break;
            case 4:
              i.depthFunc(i.EQUAL);
              break;
            case 5:
              i.depthFunc(i.GEQUAL);
              break;
            case 6:
              i.depthFunc(i.GREATER);
              break;
            case 7:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          fe = j;
        }
      },
      setLocked: function(j) {
        U = j;
      },
      setClear: function(j) {
        Z !== j && (Q && (j = 1 - j), i.clearDepth(j), Z = j);
      },
      reset: function() {
        U = !1, ie = null, fe = null, Z = null, Q = !1;
      }
    };
  }
  function r() {
    let U = !1, Q = null, ie = null, fe = null, Z = null, j = null, ve = null, Ne = null, ue = null;
    return {
      setTest: function(Le) {
        U || (Le ? $(i.STENCIL_TEST) : de(i.STENCIL_TEST));
      },
      setMask: function(Le) {
        Q !== Le && !U && (i.stencilMask(Le), Q = Le);
      },
      setFunc: function(Le, vt, dt) {
        (ie !== Le || fe !== vt || Z !== dt) && (i.stencilFunc(Le, vt, dt), ie = Le, fe = vt, Z = dt);
      },
      setOp: function(Le, vt, dt) {
        (j !== Le || ve !== vt || Ne !== dt) && (i.stencilOp(Le, vt, dt), j = Le, ve = vt, Ne = dt);
      },
      setLocked: function(Le) {
        U = Le;
      },
      setClear: function(Le) {
        ue !== Le && (i.clearStencil(Le), ue = Le);
      },
      reset: function() {
        U = !1, Q = null, ie = null, fe = null, Z = null, j = null, ve = null, Ne = null, ue = null;
      }
    };
  }
  const s = new t(), o = new n(), a = new r(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let u = {}, h = {}, f = /* @__PURE__ */ new WeakMap(), d = [], g = null, v = !1, m = null, p = null, E = null, M = null, x = null, T = null, w = null, R = new Ve(0, 0, 0), L = 0, b = !1, S = null, P = null, O = null, F = null, W = null;
  const X = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let H = !1, ne = 0;
  const V = i.getParameter(i.VERSION);
  V.indexOf("WebGL") !== -1 ? (ne = parseFloat(/^WebGL (\d)/.exec(V)[1]), H = ne >= 1) : V.indexOf("OpenGL ES") !== -1 && (ne = parseFloat(/^OpenGL ES (\d)/.exec(V)[1]), H = ne >= 2);
  let re = null, ce = {};
  const Ee = i.getParameter(i.SCISSOR_BOX), Re = i.getParameter(i.VIEWPORT), Oe = new Qe().fromArray(Ee), Je = new Qe().fromArray(Re);
  function We(U, Q, ie, fe) {
    const Z = new Uint8Array(4), j = i.createTexture();
    i.bindTexture(U, j), i.texParameteri(U, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(U, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let ve = 0; ve < ie; ve++)
      U === i.TEXTURE_3D || U === i.TEXTURE_2D_ARRAY ? i.texImage3D(Q, 0, i.RGBA, 1, 1, fe, 0, i.RGBA, i.UNSIGNED_BYTE, Z) : i.texImage2D(Q + ve, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, Z);
    return j;
  }
  const Y = {};
  Y[i.TEXTURE_2D] = We(i.TEXTURE_2D, i.TEXTURE_2D, 1), Y[i.TEXTURE_CUBE_MAP] = We(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Y[i.TEXTURE_2D_ARRAY] = We(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Y[i.TEXTURE_3D] = We(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), $(i.DEPTH_TEST), o.setFunc(3), Ce(!1), _e(1), $(i.CULL_FACE), Ze(0);
  function $(U) {
    u[U] !== !0 && (i.enable(U), u[U] = !0);
  }
  function de(U) {
    u[U] !== !1 && (i.disable(U), u[U] = !1);
  }
  function Ae(U, Q) {
    return h[U] !== Q ? (i.bindFramebuffer(U, Q), h[U] = Q, U === i.DRAW_FRAMEBUFFER && (h[i.FRAMEBUFFER] = Q), U === i.FRAMEBUFFER && (h[i.DRAW_FRAMEBUFFER] = Q), !0) : !1;
  }
  function me(U, Q) {
    let ie = d, fe = !1;
    if (U) {
      ie = f.get(Q), ie === void 0 && (ie = [], f.set(Q, ie));
      const Z = U.textures;
      if (ie.length !== Z.length || ie[0] !== i.COLOR_ATTACHMENT0) {
        for (let j = 0, ve = Z.length; j < ve; j++)
          ie[j] = i.COLOR_ATTACHMENT0 + j;
        ie.length = Z.length, fe = !0;
      }
    } else
      ie[0] !== i.BACK && (ie[0] = i.BACK, fe = !0);
    fe && i.drawBuffers(ie);
  }
  function Xe(U) {
    return g !== U ? (i.useProgram(U), g = U, !0) : !1;
  }
  const Te = {
    100: i.FUNC_ADD,
    101: i.FUNC_SUBTRACT,
    102: i.FUNC_REVERSE_SUBTRACT
  };
  Te[103] = i.MIN, Te[104] = i.MAX;
  const C = {
    200: i.ZERO,
    201: i.ONE,
    202: i.SRC_COLOR,
    204: i.SRC_ALPHA,
    210: i.SRC_ALPHA_SATURATE,
    208: i.DST_COLOR,
    206: i.DST_ALPHA,
    203: i.ONE_MINUS_SRC_COLOR,
    205: i.ONE_MINUS_SRC_ALPHA,
    209: i.ONE_MINUS_DST_COLOR,
    207: i.ONE_MINUS_DST_ALPHA,
    211: i.CONSTANT_COLOR,
    212: i.ONE_MINUS_CONSTANT_COLOR,
    213: i.CONSTANT_ALPHA,
    214: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function Ze(U, Q, ie, fe, Z, j, ve, Ne, ue, Le) {
    if (U === 0) {
      v === !0 && (de(i.BLEND), v = !1);
      return;
    }
    if (v === !1 && ($(i.BLEND), v = !0), U !== 5) {
      if (U !== m || Le !== b) {
        if ((p !== 100 || x !== 100) && (i.blendEquation(i.FUNC_ADD), p = 100, x = 100), Le)
          switch (U) {
            case 1:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case 3:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case 4:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
        else
          switch (U) {
            case 1:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case 3:
              console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case 4:
              console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", U);
              break;
          }
        E = null, M = null, T = null, w = null, R.set(0, 0, 0), L = 0, m = U, b = Le;
      }
      return;
    }
    Z = Z || Q, j = j || ie, ve = ve || fe, (Q !== p || Z !== x) && (i.blendEquationSeparate(Te[Q], Te[Z]), p = Q, x = Z), (ie !== E || fe !== M || j !== T || ve !== w) && (i.blendFuncSeparate(C[ie], C[fe], C[j], C[ve]), E = ie, M = fe, T = j, w = ve), (Ne.equals(R) === !1 || ue !== L) && (i.blendColor(Ne.r, Ne.g, Ne.b, ue), R.copy(Ne), L = ue), m = U, b = !1;
  }
  function Fe(U, Q) {
    U.side === 2 ? de(i.CULL_FACE) : $(i.CULL_FACE);
    let ie = U.side === 1;
    Q && (ie = !ie), Ce(ie), U.blending === 1 && U.transparent === !1 ? Ze(0) : Ze(U.blending, U.blendEquation, U.blendSrc, U.blendDst, U.blendEquationAlpha, U.blendSrcAlpha, U.blendDstAlpha, U.blendColor, U.blendAlpha, U.premultipliedAlpha), o.setFunc(U.depthFunc), o.setTest(U.depthTest), o.setMask(U.depthWrite), s.setMask(U.colorWrite);
    const fe = U.stencilWrite;
    a.setTest(fe), fe && (a.setMask(U.stencilWriteMask), a.setFunc(U.stencilFunc, U.stencilRef, U.stencilFuncMask), a.setOp(U.stencilFail, U.stencilZFail, U.stencilZPass)), he(U.polygonOffset, U.polygonOffsetFactor, U.polygonOffsetUnits), U.alphaToCoverage === !0 ? $(i.SAMPLE_ALPHA_TO_COVERAGE) : de(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Ce(U) {
    S !== U && (U ? i.frontFace(i.CW) : i.frontFace(i.CCW), S = U);
  }
  function _e(U) {
    U !== 0 ? ($(i.CULL_FACE), U !== P && (U === 1 ? i.cullFace(i.BACK) : U === 2 ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : de(i.CULL_FACE), P = U;
  }
  function et(U) {
    U !== O && (H && i.lineWidth(U), O = U);
  }
  function he(U, Q, ie) {
    U ? ($(i.POLYGON_OFFSET_FILL), (F !== Q || W !== ie) && (i.polygonOffset(Q, ie), F = Q, W = ie)) : de(i.POLYGON_OFFSET_FILL);
  }
  function Be(U) {
    U ? $(i.SCISSOR_TEST) : de(i.SCISSOR_TEST);
  }
  function lt(U) {
    U === void 0 && (U = i.TEXTURE0 + X - 1), re !== U && (i.activeTexture(U), re = U);
  }
  function je(U, Q, ie) {
    ie === void 0 && (re === null ? ie = i.TEXTURE0 + X - 1 : ie = re);
    let fe = ce[ie];
    fe === void 0 && (fe = { type: void 0, texture: void 0 }, ce[ie] = fe), (fe.type !== U || fe.texture !== Q) && (re !== ie && (i.activeTexture(ie), re = ie), i.bindTexture(U, Q || Y[U]), fe.type = U, fe.texture = Q);
  }
  function A() {
    const U = ce[re];
    U !== void 0 && U.type !== void 0 && (i.bindTexture(U.type, null), U.type = void 0, U.texture = void 0);
  }
  function _() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function B() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function q() {
    try {
      i.texSubImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function K() {
    try {
      i.texSubImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function z() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ge() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function J() {
    try {
      i.texStorage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function xe() {
    try {
      i.texStorage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ye() {
    try {
      i.texImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ee() {
    try {
      i.texImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ae(U) {
    Oe.equals(U) === !1 && (i.scissor(U.x, U.y, U.z, U.w), Oe.copy(U));
  }
  function De(U) {
    Je.equals(U) === !1 && (i.viewport(U.x, U.y, U.z, U.w), Je.copy(U));
  }
  function Se(U, Q) {
    let ie = c.get(Q);
    ie === void 0 && (ie = /* @__PURE__ */ new WeakMap(), c.set(Q, ie));
    let fe = ie.get(U);
    fe === void 0 && (fe = i.getUniformBlockIndex(Q, U.name), ie.set(U, fe));
  }
  function se(U, Q) {
    const fe = c.get(Q).get(U);
    l.get(Q) !== fe && (i.uniformBlockBinding(Q, fe, U.__bindingPointIndex), l.set(Q, fe));
  }
  function ze() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), u = {}, re = null, ce = {}, h = {}, f = /* @__PURE__ */ new WeakMap(), d = [], g = null, v = !1, m = null, p = null, E = null, M = null, x = null, T = null, w = null, R = new Ve(0, 0, 0), L = 0, b = !1, S = null, P = null, O = null, F = null, W = null, Oe.set(0, 0, i.canvas.width, i.canvas.height), Je.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: s,
      depth: o,
      stencil: a
    },
    enable: $,
    disable: de,
    bindFramebuffer: Ae,
    drawBuffers: me,
    useProgram: Xe,
    setBlending: Ze,
    setMaterial: Fe,
    setFlipSided: Ce,
    setCullFace: _e,
    setLineWidth: et,
    setPolygonOffset: he,
    setScissorTest: Be,
    activeTexture: lt,
    bindTexture: je,
    unbindTexture: A,
    compressedTexImage2D: _,
    compressedTexImage3D: B,
    texImage2D: ye,
    texImage3D: ee,
    updateUBOMapping: Se,
    uniformBlockBinding: se,
    texStorage2D: J,
    texStorage3D: xe,
    texSubImage2D: q,
    texSubImage3D: K,
    compressedTexSubImage2D: z,
    compressedTexSubImage3D: ge,
    scissor: ae,
    viewport: De,
    reset: ze
  };
}
function ed(i, e, t, n, r, s, o) {
  const a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new be(), u = /* @__PURE__ */ new WeakMap();
  let h;
  const f = /* @__PURE__ */ new WeakMap();
  let d = !1;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(A, _) {
    return d ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, _)
    ) : _i("canvas");
  }
  function v(A, _, B) {
    let q = 1;
    const K = je(A);
    if ((K.width > B || K.height > B) && (q = B / Math.max(K.width, K.height)), q < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const z = Math.floor(q * K.width), ge = Math.floor(q * K.height);
        h === void 0 && (h = g(z, ge));
        const J = _ ? g(z, ge) : h;
        return J.width = z, J.height = ge, J.getContext("2d").drawImage(A, 0, 0, z, ge), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + K.width + "x" + K.height + ") to (" + z + "x" + ge + ")."), J;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + K.width + "x" + K.height + ")."), A;
    return A;
  }
  function m(A) {
    return A.generateMipmaps;
  }
  function p(A) {
    i.generateMipmap(A);
  }
  function E(A) {
    return A.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? i.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function M(A, _, B, q, K = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let z = _;
    if (_ === i.RED && (B === i.FLOAT && (z = i.R32F), B === i.HALF_FLOAT && (z = i.R16F), B === i.UNSIGNED_BYTE && (z = i.R8)), _ === i.RED_INTEGER && (B === i.UNSIGNED_BYTE && (z = i.R8UI), B === i.UNSIGNED_SHORT && (z = i.R16UI), B === i.UNSIGNED_INT && (z = i.R32UI), B === i.BYTE && (z = i.R8I), B === i.SHORT && (z = i.R16I), B === i.INT && (z = i.R32I)), _ === i.RG && (B === i.FLOAT && (z = i.RG32F), B === i.HALF_FLOAT && (z = i.RG16F), B === i.UNSIGNED_BYTE && (z = i.RG8)), _ === i.RG_INTEGER && (B === i.UNSIGNED_BYTE && (z = i.RG8UI), B === i.UNSIGNED_SHORT && (z = i.RG16UI), B === i.UNSIGNED_INT && (z = i.RG32UI), B === i.BYTE && (z = i.RG8I), B === i.SHORT && (z = i.RG16I), B === i.INT && (z = i.RG32I)), _ === i.RGB_INTEGER && (B === i.UNSIGNED_BYTE && (z = i.RGB8UI), B === i.UNSIGNED_SHORT && (z = i.RGB16UI), B === i.UNSIGNED_INT && (z = i.RGB32UI), B === i.BYTE && (z = i.RGB8I), B === i.SHORT && (z = i.RGB16I), B === i.INT && (z = i.RGB32I)), _ === i.RGBA_INTEGER && (B === i.UNSIGNED_BYTE && (z = i.RGBA8UI), B === i.UNSIGNED_SHORT && (z = i.RGBA16UI), B === i.UNSIGNED_INT && (z = i.RGBA32UI), B === i.BYTE && (z = i.RGBA8I), B === i.SHORT && (z = i.RGBA16I), B === i.INT && (z = i.RGBA32I)), _ === i.RGB && (B === i.UNSIGNED_INT_5_9_9_9_REV && (z = i.RGB9_E5), B === i.UNSIGNED_INT_10F_11F_11F_REV && (z = i.R11F_G11F_B10F)), _ === i.RGBA) {
      const ge = K ? $i : Ke.getTransfer(q);
      B === i.FLOAT && (z = i.RGBA32F), B === i.HALF_FLOAT && (z = i.RGBA16F), B === i.UNSIGNED_BYTE && (z = ge === nt ? i.SRGB8_ALPHA8 : i.RGBA8), B === i.UNSIGNED_SHORT_4_4_4_4 && (z = i.RGBA4), B === i.UNSIGNED_SHORT_5_5_5_1 && (z = i.RGB5_A1);
    }
    return (z === i.R16F || z === i.R32F || z === i.RG16F || z === i.RG32F || z === i.RGBA16F || z === i.RGBA32F) && e.get("EXT_color_buffer_float"), z;
  }
  function x(A, _) {
    let B;
    return A ? _ === null || _ === 1014 || _ === 1020 ? B = i.DEPTH24_STENCIL8 : _ === 1015 ? B = i.DEPTH32F_STENCIL8 : _ === 1012 && (B = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : _ === null || _ === 1014 || _ === 1020 ? B = i.DEPTH_COMPONENT24 : _ === 1015 ? B = i.DEPTH_COMPONENT32F : _ === 1012 && (B = i.DEPTH_COMPONENT16), B;
  }
  function T(A, _) {
    return m(A) === !0 || A.isFramebufferTexture && A.minFilter !== 1003 && A.minFilter !== 1006 ? Math.log2(Math.max(_.width, _.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? _.mipmaps.length : 1;
  }
  function w(A) {
    const _ = A.target;
    _.removeEventListener("dispose", w), L(_), _.isVideoTexture && u.delete(_);
  }
  function R(A) {
    const _ = A.target;
    _.removeEventListener("dispose", R), S(_);
  }
  function L(A) {
    const _ = n.get(A);
    if (_.__webglInit === void 0) return;
    const B = A.source, q = f.get(B);
    if (q) {
      const K = q[_.__cacheKey];
      K.usedTimes--, K.usedTimes === 0 && b(A), Object.keys(q).length === 0 && f.delete(B);
    }
    n.remove(A);
  }
  function b(A) {
    const _ = n.get(A);
    i.deleteTexture(_.__webglTexture);
    const B = A.source, q = f.get(B);
    delete q[_.__cacheKey], o.memory.textures--;
  }
  function S(A) {
    const _ = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let q = 0; q < 6; q++) {
        if (Array.isArray(_.__webglFramebuffer[q]))
          for (let K = 0; K < _.__webglFramebuffer[q].length; K++) i.deleteFramebuffer(_.__webglFramebuffer[q][K]);
        else
          i.deleteFramebuffer(_.__webglFramebuffer[q]);
        _.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer[q]);
      }
    else {
      if (Array.isArray(_.__webglFramebuffer))
        for (let q = 0; q < _.__webglFramebuffer.length; q++) i.deleteFramebuffer(_.__webglFramebuffer[q]);
      else
        i.deleteFramebuffer(_.__webglFramebuffer);
      if (_.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer), _.__webglMultisampledFramebuffer && i.deleteFramebuffer(_.__webglMultisampledFramebuffer), _.__webglColorRenderbuffer)
        for (let q = 0; q < _.__webglColorRenderbuffer.length; q++)
          _.__webglColorRenderbuffer[q] && i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);
      _.__webglDepthRenderbuffer && i.deleteRenderbuffer(_.__webglDepthRenderbuffer);
    }
    const B = A.textures;
    for (let q = 0, K = B.length; q < K; q++) {
      const z = n.get(B[q]);
      z.__webglTexture && (i.deleteTexture(z.__webglTexture), o.memory.textures--), n.remove(B[q]);
    }
    n.remove(A);
  }
  let P = 0;
  function O() {
    P = 0;
  }
  function F() {
    const A = P;
    return A >= r.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + r.maxTextures), P += 1, A;
  }
  function W(A) {
    const _ = [];
    return _.push(A.wrapS), _.push(A.wrapT), _.push(A.wrapR || 0), _.push(A.magFilter), _.push(A.minFilter), _.push(A.anisotropy), _.push(A.internalFormat), _.push(A.format), _.push(A.type), _.push(A.generateMipmaps), _.push(A.premultiplyAlpha), _.push(A.flipY), _.push(A.unpackAlignment), _.push(A.colorSpace), _.join();
  }
  function X(A, _) {
    const B = n.get(A);
    if (A.isVideoTexture && Be(A), A.isRenderTargetTexture === !1 && A.isExternalTexture !== !0 && A.version > 0 && B.__version !== A.version) {
      const q = A.image;
      if (q === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (q.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Y(B, A, _);
        return;
      }
    } else A.isExternalTexture && (B.__webglTexture = A.sourceTexture ? A.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, B.__webglTexture, i.TEXTURE0 + _);
  }
  function H(A, _) {
    const B = n.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && B.__version !== A.version) {
      Y(B, A, _);
      return;
    }
    t.bindTexture(i.TEXTURE_2D_ARRAY, B.__webglTexture, i.TEXTURE0 + _);
  }
  function ne(A, _) {
    const B = n.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && B.__version !== A.version) {
      Y(B, A, _);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, B.__webglTexture, i.TEXTURE0 + _);
  }
  function V(A, _) {
    const B = n.get(A);
    if (A.version > 0 && B.__version !== A.version) {
      $(B, A, _);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, B.__webglTexture, i.TEXTURE0 + _);
  }
  const re = {
    1e3: i.REPEAT,
    1001: i.CLAMP_TO_EDGE,
    1002: i.MIRRORED_REPEAT
  }, ce = {
    1003: i.NEAREST,
    1004: i.NEAREST_MIPMAP_NEAREST,
    1005: i.NEAREST_MIPMAP_LINEAR,
    1006: i.LINEAR,
    1007: i.LINEAR_MIPMAP_NEAREST,
    1008: i.LINEAR_MIPMAP_LINEAR
  }, Ee = {
    512: i.NEVER,
    519: i.ALWAYS,
    513: i.LESS,
    515: i.LEQUAL,
    514: i.EQUAL,
    518: i.GEQUAL,
    516: i.GREATER,
    517: i.NOTEQUAL
  };
  function Re(A, _) {
    if (_.type === 1015 && e.has("OES_texture_float_linear") === !1 && (_.magFilter === 1006 || _.magFilter === 1007 || _.magFilter === 1005 || _.magFilter === 1008 || _.minFilter === 1006 || _.minFilter === 1007 || _.minFilter === 1005 || _.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(A, i.TEXTURE_WRAP_S, re[_.wrapS]), i.texParameteri(A, i.TEXTURE_WRAP_T, re[_.wrapT]), (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) && i.texParameteri(A, i.TEXTURE_WRAP_R, re[_.wrapR]), i.texParameteri(A, i.TEXTURE_MAG_FILTER, ce[_.magFilter]), i.texParameteri(A, i.TEXTURE_MIN_FILTER, ce[_.minFilter]), _.compareFunction && (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, Ee[_.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (_.magFilter === 1003 || _.minFilter !== 1005 && _.minFilter !== 1008 || _.type === 1015 && e.has("OES_texture_float_linear") === !1) return;
      if (_.anisotropy > 1 || n.get(_).__currentAnisotropy) {
        const B = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(A, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(_.anisotropy, r.getMaxAnisotropy())), n.get(_).__currentAnisotropy = _.anisotropy;
      }
    }
  }
  function Oe(A, _) {
    let B = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, _.addEventListener("dispose", w));
    const q = _.source;
    let K = f.get(q);
    K === void 0 && (K = {}, f.set(q, K));
    const z = W(_);
    if (z !== A.__cacheKey) {
      K[z] === void 0 && (K[z] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, B = !0), K[z].usedTimes++;
      const ge = K[A.__cacheKey];
      ge !== void 0 && (K[A.__cacheKey].usedTimes--, ge.usedTimes === 0 && b(_)), A.__cacheKey = z, A.__webglTexture = K[z].texture;
    }
    return B;
  }
  function Je(A, _, B) {
    return Math.floor(Math.floor(A / B) / _);
  }
  function We(A, _, B, q) {
    const z = A.updateRanges;
    if (z.length === 0)
      t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, _.width, _.height, B, q, _.data);
    else {
      z.sort((ee, ae) => ee.start - ae.start);
      let ge = 0;
      for (let ee = 1; ee < z.length; ee++) {
        const ae = z[ge], De = z[ee], Se = ae.start + ae.count, se = Je(De.start, _.width, 4), ze = Je(ae.start, _.width, 4);
        De.start <= Se + 1 && se === ze && Je(De.start + De.count - 1, _.width, 4) === se ? ae.count = Math.max(
          ae.count,
          De.start + De.count - ae.start
        ) : (++ge, z[ge] = De);
      }
      z.length = ge + 1;
      const J = i.getParameter(i.UNPACK_ROW_LENGTH), xe = i.getParameter(i.UNPACK_SKIP_PIXELS), ye = i.getParameter(i.UNPACK_SKIP_ROWS);
      i.pixelStorei(i.UNPACK_ROW_LENGTH, _.width);
      for (let ee = 0, ae = z.length; ee < ae; ee++) {
        const De = z[ee], Se = Math.floor(De.start / 4), se = Math.ceil(De.count / 4), ze = Se % _.width, U = Math.floor(Se / _.width), Q = se, ie = 1;
        i.pixelStorei(i.UNPACK_SKIP_PIXELS, ze), i.pixelStorei(i.UNPACK_SKIP_ROWS, U), t.texSubImage2D(i.TEXTURE_2D, 0, ze, U, Q, ie, B, q, _.data);
      }
      A.clearUpdateRanges(), i.pixelStorei(i.UNPACK_ROW_LENGTH, J), i.pixelStorei(i.UNPACK_SKIP_PIXELS, xe), i.pixelStorei(i.UNPACK_SKIP_ROWS, ye);
    }
  }
  function Y(A, _, B) {
    let q = i.TEXTURE_2D;
    (_.isDataArrayTexture || _.isCompressedArrayTexture) && (q = i.TEXTURE_2D_ARRAY), _.isData3DTexture && (q = i.TEXTURE_3D);
    const K = Oe(A, _), z = _.source;
    t.bindTexture(q, A.__webglTexture, i.TEXTURE0 + B);
    const ge = n.get(z);
    if (z.version !== ge.__version || K === !0) {
      t.activeTexture(i.TEXTURE0 + B);
      const J = Ke.getPrimaries(Ke.workingColorSpace), xe = _.colorSpace === "" ? null : Ke.getPrimaries(_.colorSpace), ye = _.colorSpace === "" || J === xe ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, ye);
      let ee = v(_.image, !1, r.maxTextureSize);
      ee = lt(_, ee);
      const ae = s.convert(_.format, _.colorSpace), De = s.convert(_.type);
      let Se = M(_.internalFormat, ae, De, _.colorSpace, _.isVideoTexture);
      Re(q, _);
      let se;
      const ze = _.mipmaps, U = _.isVideoTexture !== !0, Q = ge.__version === void 0 || K === !0, ie = z.dataReady, fe = T(_, ee);
      if (_.isDepthTexture)
        Se = x(_.format === 1027, _.type), Q && (U ? t.texStorage2D(i.TEXTURE_2D, 1, Se, ee.width, ee.height) : t.texImage2D(i.TEXTURE_2D, 0, Se, ee.width, ee.height, 0, ae, De, null));
      else if (_.isDataTexture)
        if (ze.length > 0) {
          U && Q && t.texStorage2D(i.TEXTURE_2D, fe, Se, ze[0].width, ze[0].height);
          for (let Z = 0, j = ze.length; Z < j; Z++)
            se = ze[Z], U ? ie && t.texSubImage2D(i.TEXTURE_2D, Z, 0, 0, se.width, se.height, ae, De, se.data) : t.texImage2D(i.TEXTURE_2D, Z, Se, se.width, se.height, 0, ae, De, se.data);
          _.generateMipmaps = !1;
        } else
          U ? (Q && t.texStorage2D(i.TEXTURE_2D, fe, Se, ee.width, ee.height), ie && We(_, ee, ae, De)) : t.texImage2D(i.TEXTURE_2D, 0, Se, ee.width, ee.height, 0, ae, De, ee.data);
      else if (_.isCompressedTexture)
        if (_.isCompressedArrayTexture) {
          U && Q && t.texStorage3D(i.TEXTURE_2D_ARRAY, fe, Se, ze[0].width, ze[0].height, ee.depth);
          for (let Z = 0, j = ze.length; Z < j; Z++)
            if (se = ze[Z], _.format !== 1023)
              if (ae !== null)
                if (U) {
                  if (ie)
                    if (_.layerUpdates.size > 0) {
                      const ve = Gs(se.width, se.height, _.format, _.type);
                      for (const Ne of _.layerUpdates) {
                        const ue = se.data.subarray(
                          Ne * ve / se.data.BYTES_PER_ELEMENT,
                          (Ne + 1) * ve / se.data.BYTES_PER_ELEMENT
                        );
                        t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, Z, 0, 0, Ne, se.width, se.height, 1, ae, ue);
                      }
                      _.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, Z, 0, 0, 0, se.width, se.height, ee.depth, ae, se.data);
                } else
                  t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, Z, Se, se.width, se.height, ee.depth, 0, se.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              U ? ie && t.texSubImage3D(i.TEXTURE_2D_ARRAY, Z, 0, 0, 0, se.width, se.height, ee.depth, ae, De, se.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, Z, Se, se.width, se.height, ee.depth, 0, ae, De, se.data);
        } else {
          U && Q && t.texStorage2D(i.TEXTURE_2D, fe, Se, ze[0].width, ze[0].height);
          for (let Z = 0, j = ze.length; Z < j; Z++)
            se = ze[Z], _.format !== 1023 ? ae !== null ? U ? ie && t.compressedTexSubImage2D(i.TEXTURE_2D, Z, 0, 0, se.width, se.height, ae, se.data) : t.compressedTexImage2D(i.TEXTURE_2D, Z, Se, se.width, se.height, 0, se.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : U ? ie && t.texSubImage2D(i.TEXTURE_2D, Z, 0, 0, se.width, se.height, ae, De, se.data) : t.texImage2D(i.TEXTURE_2D, Z, Se, se.width, se.height, 0, ae, De, se.data);
        }
      else if (_.isDataArrayTexture)
        if (U) {
          if (Q && t.texStorage3D(i.TEXTURE_2D_ARRAY, fe, Se, ee.width, ee.height, ee.depth), ie)
            if (_.layerUpdates.size > 0) {
              const Z = Gs(ee.width, ee.height, _.format, _.type);
              for (const j of _.layerUpdates) {
                const ve = ee.data.subarray(
                  j * Z / ee.data.BYTES_PER_ELEMENT,
                  (j + 1) * Z / ee.data.BYTES_PER_ELEMENT
                );
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, j, ee.width, ee.height, 1, ae, De, ve);
              }
              _.clearLayerUpdates();
            } else
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ee.width, ee.height, ee.depth, ae, De, ee.data);
        } else
          t.texImage3D(i.TEXTURE_2D_ARRAY, 0, Se, ee.width, ee.height, ee.depth, 0, ae, De, ee.data);
      else if (_.isData3DTexture)
        U ? (Q && t.texStorage3D(i.TEXTURE_3D, fe, Se, ee.width, ee.height, ee.depth), ie && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, ee.width, ee.height, ee.depth, ae, De, ee.data)) : t.texImage3D(i.TEXTURE_3D, 0, Se, ee.width, ee.height, ee.depth, 0, ae, De, ee.data);
      else if (_.isFramebufferTexture) {
        if (Q)
          if (U)
            t.texStorage2D(i.TEXTURE_2D, fe, Se, ee.width, ee.height);
          else {
            let Z = ee.width, j = ee.height;
            for (let ve = 0; ve < fe; ve++)
              t.texImage2D(i.TEXTURE_2D, ve, Se, Z, j, 0, ae, De, null), Z >>= 1, j >>= 1;
          }
      } else if (ze.length > 0) {
        if (U && Q) {
          const Z = je(ze[0]);
          t.texStorage2D(i.TEXTURE_2D, fe, Se, Z.width, Z.height);
        }
        for (let Z = 0, j = ze.length; Z < j; Z++)
          se = ze[Z], U ? ie && t.texSubImage2D(i.TEXTURE_2D, Z, 0, 0, ae, De, se) : t.texImage2D(i.TEXTURE_2D, Z, Se, ae, De, se);
        _.generateMipmaps = !1;
      } else if (U) {
        if (Q) {
          const Z = je(ee);
          t.texStorage2D(i.TEXTURE_2D, fe, Se, Z.width, Z.height);
        }
        ie && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ae, De, ee);
      } else
        t.texImage2D(i.TEXTURE_2D, 0, Se, ae, De, ee);
      m(_) && p(q), ge.__version = z.version, _.onUpdate && _.onUpdate(_);
    }
    A.__version = _.version;
  }
  function $(A, _, B) {
    if (_.image.length !== 6) return;
    const q = Oe(A, _), K = _.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + B);
    const z = n.get(K);
    if (K.version !== z.__version || q === !0) {
      t.activeTexture(i.TEXTURE0 + B);
      const ge = Ke.getPrimaries(Ke.workingColorSpace), J = _.colorSpace === "" ? null : Ke.getPrimaries(_.colorSpace), xe = _.colorSpace === "" || ge === J ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, xe);
      const ye = _.isCompressedTexture || _.image[0].isCompressedTexture, ee = _.image[0] && _.image[0].isDataTexture, ae = [];
      for (let j = 0; j < 6; j++)
        !ye && !ee ? ae[j] = v(_.image[j], !0, r.maxCubemapSize) : ae[j] = ee ? _.image[j].image : _.image[j], ae[j] = lt(_, ae[j]);
      const De = ae[0], Se = s.convert(_.format, _.colorSpace), se = s.convert(_.type), ze = M(_.internalFormat, Se, se, _.colorSpace), U = _.isVideoTexture !== !0, Q = z.__version === void 0 || q === !0, ie = K.dataReady;
      let fe = T(_, De);
      Re(i.TEXTURE_CUBE_MAP, _);
      let Z;
      if (ye) {
        U && Q && t.texStorage2D(i.TEXTURE_CUBE_MAP, fe, ze, De.width, De.height);
        for (let j = 0; j < 6; j++) {
          Z = ae[j].mipmaps;
          for (let ve = 0; ve < Z.length; ve++) {
            const Ne = Z[ve];
            _.format !== 1023 ? Se !== null ? U ? ie && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve, 0, 0, Ne.width, Ne.height, Se, Ne.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve, ze, Ne.width, Ne.height, 0, Ne.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : U ? ie && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve, 0, 0, Ne.width, Ne.height, Se, se, Ne.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve, ze, Ne.width, Ne.height, 0, Se, se, Ne.data);
          }
        }
      } else {
        if (Z = _.mipmaps, U && Q) {
          Z.length > 0 && fe++;
          const j = je(ae[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, fe, ze, j.width, j.height);
        }
        for (let j = 0; j < 6; j++)
          if (ee) {
            U ? ie && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, 0, 0, ae[j].width, ae[j].height, Se, se, ae[j].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, ze, ae[j].width, ae[j].height, 0, Se, se, ae[j].data);
            for (let ve = 0; ve < Z.length; ve++) {
              const ue = Z[ve].image[j].image;
              U ? ie && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve + 1, 0, 0, ue.width, ue.height, Se, se, ue.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve + 1, ze, ue.width, ue.height, 0, Se, se, ue.data);
            }
          } else {
            U ? ie && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, 0, 0, Se, se, ae[j]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, ze, Se, se, ae[j]);
            for (let ve = 0; ve < Z.length; ve++) {
              const Ne = Z[ve];
              U ? ie && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve + 1, 0, 0, Se, se, Ne.image[j]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, ve + 1, ze, Se, se, Ne.image[j]);
            }
          }
      }
      m(_) && p(i.TEXTURE_CUBE_MAP), z.__version = K.version, _.onUpdate && _.onUpdate(_);
    }
    A.__version = _.version;
  }
  function de(A, _, B, q, K, z) {
    const ge = s.convert(B.format, B.colorSpace), J = s.convert(B.type), xe = M(B.internalFormat, ge, J, B.colorSpace), ye = n.get(_), ee = n.get(B);
    if (ee.__renderTarget = _, !ye.__hasExternalTextures) {
      const ae = Math.max(1, _.width >> z), De = Math.max(1, _.height >> z);
      K === i.TEXTURE_3D || K === i.TEXTURE_2D_ARRAY ? t.texImage3D(K, z, xe, ae, De, _.depth, 0, ge, J, null) : t.texImage2D(K, z, xe, ae, De, 0, ge, J, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, A), he(_) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, q, K, ee.__webglTexture, 0, et(_)) : (K === i.TEXTURE_2D || K >= i.TEXTURE_CUBE_MAP_POSITIVE_X && K <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, q, K, ee.__webglTexture, z), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ae(A, _, B) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, A), _.depthBuffer) {
      const q = _.depthTexture, K = q && q.isDepthTexture ? q.type : null, z = x(_.stencilBuffer, K), ge = _.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, J = et(_);
      he(_) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, J, z, _.width, _.height) : B ? i.renderbufferStorageMultisample(i.RENDERBUFFER, J, z, _.width, _.height) : i.renderbufferStorage(i.RENDERBUFFER, z, _.width, _.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, ge, i.RENDERBUFFER, A);
    } else {
      const q = _.textures;
      for (let K = 0; K < q.length; K++) {
        const z = q[K], ge = s.convert(z.format, z.colorSpace), J = s.convert(z.type), xe = M(z.internalFormat, ge, J, z.colorSpace), ye = et(_);
        B && he(_) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ye, xe, _.width, _.height) : he(_) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ye, xe, _.width, _.height) : i.renderbufferStorage(i.RENDERBUFFER, xe, _.width, _.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function me(A, _) {
    if (_ && _.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(i.FRAMEBUFFER, A), !(_.depthTexture && _.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const q = n.get(_.depthTexture);
    q.__renderTarget = _, (!q.__webglTexture || _.depthTexture.image.width !== _.width || _.depthTexture.image.height !== _.height) && (_.depthTexture.image.width = _.width, _.depthTexture.image.height = _.height, _.depthTexture.needsUpdate = !0), X(_.depthTexture, 0);
    const K = q.__webglTexture, z = et(_);
    if (_.depthTexture.format === 1026)
      he(_) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, K, 0, z) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, K, 0);
    else if (_.depthTexture.format === 1027)
      he(_) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, K, 0, z) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, K, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Xe(A) {
    const _ = n.get(A), B = A.isWebGLCubeRenderTarget === !0;
    if (_.__boundDepthTexture !== A.depthTexture) {
      const q = A.depthTexture;
      if (_.__depthDisposeCallback && _.__depthDisposeCallback(), q) {
        const K = () => {
          delete _.__boundDepthTexture, delete _.__depthDisposeCallback, q.removeEventListener("dispose", K);
        };
        q.addEventListener("dispose", K), _.__depthDisposeCallback = K;
      }
      _.__boundDepthTexture = q;
    }
    if (A.depthTexture && !_.__autoAllocateDepthBuffer) {
      if (B) throw new Error("target.depthTexture not supported in Cube render targets");
      const q = A.texture.mipmaps;
      q && q.length > 0 ? me(_.__webglFramebuffer[0], A) : me(_.__webglFramebuffer, A);
    } else if (B) {
      _.__webglDepthbuffer = [];
      for (let q = 0; q < 6; q++)
        if (t.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer[q]), _.__webglDepthbuffer[q] === void 0)
          _.__webglDepthbuffer[q] = i.createRenderbuffer(), Ae(_.__webglDepthbuffer[q], A, !1);
        else {
          const K = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, z = _.__webglDepthbuffer[q];
          i.bindRenderbuffer(i.RENDERBUFFER, z), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, z);
        }
    } else {
      const q = A.texture.mipmaps;
      if (q && q.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer), _.__webglDepthbuffer === void 0)
        _.__webglDepthbuffer = i.createRenderbuffer(), Ae(_.__webglDepthbuffer, A, !1);
      else {
        const K = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, z = _.__webglDepthbuffer;
        i.bindRenderbuffer(i.RENDERBUFFER, z), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, z);
      }
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Te(A, _, B) {
    const q = n.get(A);
    _ !== void 0 && de(q.__webglFramebuffer, A, A.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), B !== void 0 && Xe(A);
  }
  function C(A) {
    const _ = A.texture, B = n.get(A), q = n.get(_);
    A.addEventListener("dispose", R);
    const K = A.textures, z = A.isWebGLCubeRenderTarget === !0, ge = K.length > 1;
    if (ge || (q.__webglTexture === void 0 && (q.__webglTexture = i.createTexture()), q.__version = _.version, o.memory.textures++), z) {
      B.__webglFramebuffer = [];
      for (let J = 0; J < 6; J++)
        if (_.mipmaps && _.mipmaps.length > 0) {
          B.__webglFramebuffer[J] = [];
          for (let xe = 0; xe < _.mipmaps.length; xe++)
            B.__webglFramebuffer[J][xe] = i.createFramebuffer();
        } else
          B.__webglFramebuffer[J] = i.createFramebuffer();
    } else {
      if (_.mipmaps && _.mipmaps.length > 0) {
        B.__webglFramebuffer = [];
        for (let J = 0; J < _.mipmaps.length; J++)
          B.__webglFramebuffer[J] = i.createFramebuffer();
      } else
        B.__webglFramebuffer = i.createFramebuffer();
      if (ge)
        for (let J = 0, xe = K.length; J < xe; J++) {
          const ye = n.get(K[J]);
          ye.__webglTexture === void 0 && (ye.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (A.samples > 0 && he(A) === !1) {
        B.__webglMultisampledFramebuffer = i.createFramebuffer(), B.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
        for (let J = 0; J < K.length; J++) {
          const xe = K[J];
          B.__webglColorRenderbuffer[J] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, B.__webglColorRenderbuffer[J]);
          const ye = s.convert(xe.format, xe.colorSpace), ee = s.convert(xe.type), ae = M(xe.internalFormat, ye, ee, xe.colorSpace, A.isXRRenderTarget === !0), De = et(A);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, De, ae, A.width, A.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + J, i.RENDERBUFFER, B.__webglColorRenderbuffer[J]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), A.depthBuffer && (B.__webglDepthRenderbuffer = i.createRenderbuffer(), Ae(B.__webglDepthRenderbuffer, A, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (z) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, q.__webglTexture), Re(i.TEXTURE_CUBE_MAP, _);
      for (let J = 0; J < 6; J++)
        if (_.mipmaps && _.mipmaps.length > 0)
          for (let xe = 0; xe < _.mipmaps.length; xe++)
            de(B.__webglFramebuffer[J][xe], A, _, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + J, xe);
        else
          de(B.__webglFramebuffer[J], A, _, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + J, 0);
      m(_) && p(i.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (ge) {
      for (let J = 0, xe = K.length; J < xe; J++) {
        const ye = K[J], ee = n.get(ye);
        let ae = i.TEXTURE_2D;
        (A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (ae = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(ae, ee.__webglTexture), Re(ae, ye), de(B.__webglFramebuffer, A, ye, i.COLOR_ATTACHMENT0 + J, ae, 0), m(ye) && p(ae);
      }
      t.unbindTexture();
    } else {
      let J = i.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (J = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(J, q.__webglTexture), Re(J, _), _.mipmaps && _.mipmaps.length > 0)
        for (let xe = 0; xe < _.mipmaps.length; xe++)
          de(B.__webglFramebuffer[xe], A, _, i.COLOR_ATTACHMENT0, J, xe);
      else
        de(B.__webglFramebuffer, A, _, i.COLOR_ATTACHMENT0, J, 0);
      m(_) && p(J), t.unbindTexture();
    }
    A.depthBuffer && Xe(A);
  }
  function Ze(A) {
    const _ = A.textures;
    for (let B = 0, q = _.length; B < q; B++) {
      const K = _[B];
      if (m(K)) {
        const z = E(A), ge = n.get(K).__webglTexture;
        t.bindTexture(z, ge), p(z), t.unbindTexture();
      }
    }
  }
  const Fe = [], Ce = [];
  function _e(A) {
    if (A.samples > 0) {
      if (he(A) === !1) {
        const _ = A.textures, B = A.width, q = A.height;
        let K = i.COLOR_BUFFER_BIT;
        const z = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ge = n.get(A), J = _.length > 1;
        if (J)
          for (let ye = 0; ye < _.length; ye++)
            t.bindFramebuffer(i.FRAMEBUFFER, ge.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ye, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, ge.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ye, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, ge.__webglMultisampledFramebuffer);
        const xe = A.texture.mipmaps;
        xe && xe.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ge.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ge.__webglFramebuffer);
        for (let ye = 0; ye < _.length; ye++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (K |= i.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (K |= i.STENCIL_BUFFER_BIT)), J) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, ge.__webglColorRenderbuffer[ye]);
            const ee = n.get(_[ye]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, ee, 0);
          }
          i.blitFramebuffer(0, 0, B, q, 0, 0, B, q, K, i.NEAREST), l === !0 && (Fe.length = 0, Ce.length = 0, Fe.push(i.COLOR_ATTACHMENT0 + ye), A.depthBuffer && A.resolveDepthBuffer === !1 && (Fe.push(z), Ce.push(z), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, Ce)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, Fe));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), J)
          for (let ye = 0; ye < _.length; ye++) {
            t.bindFramebuffer(i.FRAMEBUFFER, ge.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ye, i.RENDERBUFFER, ge.__webglColorRenderbuffer[ye]);
            const ee = n.get(_[ye]).__webglTexture;
            t.bindFramebuffer(i.FRAMEBUFFER, ge.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ye, i.TEXTURE_2D, ee, 0);
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ge.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const _ = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [_]);
      }
    }
  }
  function et(A) {
    return Math.min(r.maxSamples, A.samples);
  }
  function he(A) {
    const _ = n.get(A);
    return A.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && _.__useRenderToTexture !== !1;
  }
  function Be(A) {
    const _ = o.render.frame;
    u.get(A) !== _ && (u.set(A, _), A.update());
  }
  function lt(A, _) {
    const B = A.colorSpace, q = A.format, K = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || B !== Yn && B !== "" && (Ke.getTransfer(B) === nt ? (q !== 1023 || K !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", B)), _;
  }
  function je(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = F, this.resetTextureUnits = O, this.setTexture2D = X, this.setTexture2DArray = H, this.setTexture3D = ne, this.setTextureCube = V, this.rebindTextures = Te, this.setupRenderTarget = C, this.updateRenderTargetMipmap = Ze, this.updateMultisampleRenderTarget = _e, this.setupDepthRenderbuffer = Xe, this.setupFrameBufferTexture = de, this.useMultisampledRTT = he;
}
function td(i, e) {
  function t(n, r = "") {
    let s;
    const o = Ke.getTransfer(r);
    if (n === 1009) return i.UNSIGNED_BYTE;
    if (n === 1017) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === 1018) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === 35902) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === 35899) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === 1010) return i.BYTE;
    if (n === 1011) return i.SHORT;
    if (n === 1012) return i.UNSIGNED_SHORT;
    if (n === 1013) return i.INT;
    if (n === 1014) return i.UNSIGNED_INT;
    if (n === 1015) return i.FLOAT;
    if (n === 1016) return i.HALF_FLOAT;
    if (n === 1021) return i.ALPHA;
    if (n === 1022) return i.RGB;
    if (n === 1023) return i.RGBA;
    if (n === 1026) return i.DEPTH_COMPONENT;
    if (n === 1027) return i.DEPTH_STENCIL;
    if (n === 1028) return i.RED;
    if (n === 1029) return i.RED_INTEGER;
    if (n === 1030) return i.RG;
    if (n === 1031) return i.RG_INTEGER;
    if (n === 1033) return i.RGBA_INTEGER;
    if (n === 33776 || n === 33777 || n === 33778 || n === 33779)
      if (o === nt)
        if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
          if (n === 33776) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === 33777) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === 33778) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === 33779) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
        if (n === 33776) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === 33777) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === 33778) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === 33779) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === 35840 || n === 35841 || n === 35842 || n === 35843)
      if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
        if (n === 35840) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === 35841) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === 35842) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === 35843) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === 36196 || n === 37492 || n === 37496)
      if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
        if (n === 36196 || n === 37492) return o === nt ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
        if (n === 37808) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return o === nt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
        if (n === 36492) return o === nt ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === 36494) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === 36495) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === 36283 || n === 36284 || n === 36285 || n === 36286)
      if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
        if (n === 36283) return s.COMPRESSED_RED_RGTC1_EXT;
        if (n === 36284) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === 36285) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === 36286) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === 1020 ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
const nd = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, id = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class rd {
  /**
   * Constructs a new depth sensing module.
   */
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  /**
   * Inits the depth sensing module
   *
   * @param {XRWebGLDepthInformation} depthData - The XR depth data.
   * @param {XRRenderState} renderState - The XR render state.
   */
  init(e, t) {
    if (this.texture === null) {
      const n = new Fo(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  /**
   * Returns a plane mesh that visualizes the depth texture.
   *
   * @param {ArrayCamera} cameraXR - The XR camera.
   * @return {?Mesh} The plane mesh.
   */
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new st({
        vertexShader: nd,
        fragmentShader: id,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: t.z },
          depthHeight: { value: t.w }
        }
      });
      this.mesh = new ht(new sn(20, 20), n);
    }
    return this.mesh;
  }
  /**
   * Resets the module
   */
  reset() {
    this.texture = null, this.mesh = null;
  }
  /**
   * Returns a texture representing the depth of the user's environment.
   *
   * @return {?ExternalTexture} The depth texture.
   */
  getDepthTexture() {
    return this.texture;
  }
}
class sd extends Kn {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {WebGL2RenderingContext} gl - The rendering context.
   */
  constructor(e, t) {
    super();
    const n = this;
    let r = null, s = 1, o = null, a = "local-floor", l = 1, c = null, u = null, h = null, f = null, d = null, g = null;
    const v = typeof XRWebGLBinding < "u", m = new rd(), p = {}, E = t.getContextAttributes();
    let M = null, x = null;
    const T = [], w = [], R = new be();
    let L = null;
    const b = new Gt();
    b.viewport = new Qe();
    const S = new Gt();
    S.viewport = new Qe();
    const P = [b, S], O = new Tl();
    let F = null, W = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Y) {
      let $ = T[Y];
      return $ === void 0 && ($ = new Cr(), T[Y] = $), $.getTargetRaySpace();
    }, this.getControllerGrip = function(Y) {
      let $ = T[Y];
      return $ === void 0 && ($ = new Cr(), T[Y] = $), $.getGripSpace();
    }, this.getHand = function(Y) {
      let $ = T[Y];
      return $ === void 0 && ($ = new Cr(), T[Y] = $), $.getHandSpace();
    };
    function X(Y) {
      const $ = w.indexOf(Y.inputSource);
      if ($ === -1)
        return;
      const de = T[$];
      de !== void 0 && (de.update(Y.inputSource, Y.frame, c || o), de.dispatchEvent({ type: Y.type, data: Y.inputSource }));
    }
    function H() {
      r.removeEventListener("select", X), r.removeEventListener("selectstart", X), r.removeEventListener("selectend", X), r.removeEventListener("squeeze", X), r.removeEventListener("squeezestart", X), r.removeEventListener("squeezeend", X), r.removeEventListener("end", H), r.removeEventListener("inputsourceschange", ne);
      for (let Y = 0; Y < T.length; Y++) {
        const $ = w[Y];
        $ !== null && (w[Y] = null, T[Y].disconnect($));
      }
      F = null, W = null, m.reset();
      for (const Y in p)
        delete p[Y];
      e.setRenderTarget(M), d = null, f = null, h = null, r = null, x = null, We.stop(), n.isPresenting = !1, e.setPixelRatio(L), e.setSize(R.width, R.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Y) {
      s = Y, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Y) {
      a = Y, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(Y) {
      c = Y;
    }, this.getBaseLayer = function() {
      return f !== null ? f : d;
    }, this.getBinding = function() {
      return h === null && v && (h = new XRWebGLBinding(r, t)), h;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(Y) {
      if (r = Y, r !== null) {
        if (M = e.getRenderTarget(), r.addEventListener("select", X), r.addEventListener("selectstart", X), r.addEventListener("selectend", X), r.addEventListener("squeeze", X), r.addEventListener("squeezestart", X), r.addEventListener("squeezeend", X), r.addEventListener("end", H), r.addEventListener("inputsourceschange", ne), E.xrCompatible !== !0 && await t.makeXRCompatible(), L = e.getPixelRatio(), e.getSize(R), v && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let de = null, Ae = null, me = null;
          E.depth && (me = E.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, de = E.stencil ? 1027 : 1026, Ae = E.stencil ? 1020 : 1014);
          const Xe = {
            colorFormat: t.RGBA8,
            depthFormat: me,
            scaleFactor: s
          };
          h = this.getBinding(), f = h.createProjectionLayer(Xe), r.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth, f.textureHeight, !1), x = new Dt(
            f.textureWidth,
            f.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new rr(f.textureWidth, f.textureHeight, Ae, void 0, void 0, void 0, void 0, void 0, void 0, de),
              stencilBuffer: E.stencil,
              colorSpace: e.outputColorSpace,
              samples: E.antialias ? 4 : 0,
              resolveDepthBuffer: f.ignoreDepthValues === !1,
              resolveStencilBuffer: f.ignoreDepthValues === !1
            }
          );
        } else {
          const de = {
            antialias: E.antialias,
            alpha: !0,
            depth: E.depth,
            stencil: E.stencil,
            framebufferScaleFactor: s
          };
          d = new XRWebGLLayer(r, t, de), r.updateRenderState({ baseLayer: d }), e.setPixelRatio(1), e.setSize(d.framebufferWidth, d.framebufferHeight, !1), x = new Dt(
            d.framebufferWidth,
            d.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: e.outputColorSpace,
              stencilBuffer: E.stencil,
              resolveDepthBuffer: d.ignoreDepthValues === !1,
              resolveStencilBuffer: d.ignoreDepthValues === !1
            }
          );
        }
        x.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await r.requestReferenceSpace(a), We.setContext(r), We.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function ne(Y) {
      for (let $ = 0; $ < Y.removed.length; $++) {
        const de = Y.removed[$], Ae = w.indexOf(de);
        Ae >= 0 && (w[Ae] = null, T[Ae].disconnect(de));
      }
      for (let $ = 0; $ < Y.added.length; $++) {
        const de = Y.added[$];
        let Ae = w.indexOf(de);
        if (Ae === -1) {
          for (let Xe = 0; Xe < T.length; Xe++)
            if (Xe >= w.length) {
              w.push(de), Ae = Xe;
              break;
            } else if (w[Xe] === null) {
              w[Xe] = de, Ae = Xe;
              break;
            }
          if (Ae === -1) break;
        }
        const me = T[Ae];
        me && me.connect(de);
      }
    }
    const V = new D(), re = new D();
    function ce(Y, $, de) {
      V.setFromMatrixPosition($.matrixWorld), re.setFromMatrixPosition(de.matrixWorld);
      const Ae = V.distanceTo(re), me = $.projectionMatrix.elements, Xe = de.projectionMatrix.elements, Te = me[14] / (me[10] - 1), C = me[14] / (me[10] + 1), Ze = (me[9] + 1) / me[5], Fe = (me[9] - 1) / me[5], Ce = (me[8] - 1) / me[0], _e = (Xe[8] + 1) / Xe[0], et = Te * Ce, he = Te * _e, Be = Ae / (-Ce + _e), lt = Be * -Ce;
      if ($.matrixWorld.decompose(Y.position, Y.quaternion, Y.scale), Y.translateX(lt), Y.translateZ(Be), Y.matrixWorld.compose(Y.position, Y.quaternion, Y.scale), Y.matrixWorldInverse.copy(Y.matrixWorld).invert(), me[10] === -1)
        Y.projectionMatrix.copy($.projectionMatrix), Y.projectionMatrixInverse.copy($.projectionMatrixInverse);
      else {
        const je = Te + Be, A = C + Be, _ = et - lt, B = he + (Ae - lt), q = Ze * C / A * je, K = Fe * C / A * je;
        Y.projectionMatrix.makePerspective(_, B, q, K, je, A), Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert();
      }
    }
    function Ee(Y, $) {
      $ === null ? Y.matrixWorld.copy(Y.matrix) : Y.matrixWorld.multiplyMatrices($.matrixWorld, Y.matrix), Y.matrixWorldInverse.copy(Y.matrixWorld).invert();
    }
    this.updateCamera = function(Y) {
      if (r === null) return;
      let $ = Y.near, de = Y.far;
      m.texture !== null && (m.depthNear > 0 && ($ = m.depthNear), m.depthFar > 0 && (de = m.depthFar)), O.near = S.near = b.near = $, O.far = S.far = b.far = de, (F !== O.near || W !== O.far) && (r.updateRenderState({
        depthNear: O.near,
        depthFar: O.far
      }), F = O.near, W = O.far), O.layers.mask = Y.layers.mask | 6, b.layers.mask = O.layers.mask & 3, S.layers.mask = O.layers.mask & 5;
      const Ae = Y.parent, me = O.cameras;
      Ee(O, Ae);
      for (let Xe = 0; Xe < me.length; Xe++)
        Ee(me[Xe], Ae);
      me.length === 2 ? ce(O, b, S) : O.projectionMatrix.copy(b.projectionMatrix), Re(Y, O, Ae);
    };
    function Re(Y, $, de) {
      de === null ? Y.matrix.copy($.matrixWorld) : (Y.matrix.copy(de.matrixWorld), Y.matrix.invert(), Y.matrix.multiply($.matrixWorld)), Y.matrix.decompose(Y.position, Y.quaternion, Y.scale), Y.updateMatrixWorld(!0), Y.projectionMatrix.copy($.projectionMatrix), Y.projectionMatrixInverse.copy($.projectionMatrixInverse), Y.isPerspectiveCamera && (Y.fov = vi * 2 * Math.atan(1 / Y.projectionMatrix.elements[5]), Y.zoom = 1);
    }
    this.getCamera = function() {
      return O;
    }, this.getFoveation = function() {
      if (!(f === null && d === null))
        return l;
    }, this.setFoveation = function(Y) {
      l = Y, f !== null && (f.fixedFoveation = Y), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = Y);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(O);
    }, this.getCameraTexture = function(Y) {
      return p[Y];
    };
    let Oe = null;
    function Je(Y, $) {
      if (u = $.getViewerPose(c || o), g = $, u !== null) {
        const de = u.views;
        d !== null && (e.setRenderTargetFramebuffer(x, d.framebuffer), e.setRenderTarget(x));
        let Ae = !1;
        de.length !== O.cameras.length && (O.cameras.length = 0, Ae = !0);
        for (let C = 0; C < de.length; C++) {
          const Ze = de[C];
          let Fe = null;
          if (d !== null)
            Fe = d.getViewport(Ze);
          else {
            const _e = h.getViewSubImage(f, Ze);
            Fe = _e.viewport, C === 0 && (e.setRenderTargetTextures(
              x,
              _e.colorTexture,
              _e.depthStencilTexture
            ), e.setRenderTarget(x));
          }
          let Ce = P[C];
          Ce === void 0 && (Ce = new Gt(), Ce.layers.enable(C), Ce.viewport = new Qe(), P[C] = Ce), Ce.matrix.fromArray(Ze.transform.matrix), Ce.matrix.decompose(Ce.position, Ce.quaternion, Ce.scale), Ce.projectionMatrix.fromArray(Ze.projectionMatrix), Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(), Ce.viewport.set(Fe.x, Fe.y, Fe.width, Fe.height), C === 0 && (O.matrix.copy(Ce.matrix), O.matrix.decompose(O.position, O.quaternion, O.scale)), Ae === !0 && O.cameras.push(Ce);
        }
        const me = r.enabledFeatures;
        if (me && me.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && v) {
          h = n.getBinding();
          const C = h.getDepthInformation(de[0]);
          C && C.isValid && C.texture && m.init(C, r.renderState);
        }
        if (me && me.includes("camera-access") && v) {
          e.state.unbindTexture(), h = n.getBinding();
          for (let C = 0; C < de.length; C++) {
            const Ze = de[C].camera;
            if (Ze) {
              let Fe = p[Ze];
              Fe || (Fe = new Fo(), p[Ze] = Fe);
              const Ce = h.getCameraImage(Ze);
              Fe.sourceTexture = Ce;
            }
          }
        }
      }
      for (let de = 0; de < T.length; de++) {
        const Ae = w[de], me = T[de];
        Ae !== null && me !== void 0 && me.update(Ae, $, c || o);
      }
      Oe && Oe(Y, $), $.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: $ }), g = null;
    }
    const We = new Bo();
    We.setAnimationLoop(Je), this.setAnimationLoop = function(Y) {
      Oe = Y;
    }, this.dispose = function() {
    };
  }
}
const Mn = /* @__PURE__ */ new jt(), od = /* @__PURE__ */ new Ye();
function ad(i, e) {
  function t(m, p) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, Do(i)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function r(m, p, E, M, x) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? s(m, p) : p.isMeshToonMaterial ? (s(m, p), h(m, p)) : p.isMeshPhongMaterial ? (s(m, p), u(m, p)) : p.isMeshStandardMaterial ? (s(m, p), f(m, p), p.isMeshPhysicalMaterial && d(m, p, x)) : p.isMeshMatcapMaterial ? (s(m, p), g(m, p)) : p.isMeshDepthMaterial ? s(m, p) : p.isMeshDistanceMaterial ? (s(m, p), v(m, p)) : p.isMeshNormalMaterial ? s(m, p) : p.isLineBasicMaterial ? (o(m, p), p.isLineDashedMaterial && a(m, p)) : p.isPointsMaterial ? l(m, p, E, M) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1);
  }
  function s(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === 1 && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === 1 && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    const E = e.get(p), M = E.envMap, x = E.envMapRotation;
    M && (m.envMap.value = M, Mn.copy(x), Mn.x *= -1, Mn.y *= -1, Mn.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (Mn.y *= -1, Mn.z *= -1), m.envMapRotation.value.setFromMatrix4(od.makeRotationFromEuler(Mn)), m.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, t(p.aoMap, m.aoMapTransform));
  }
  function o(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, t(p.map, m.mapTransform));
  }
  function a(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, E, M) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * E, m.scale.value = M * 0.5, p.map && (m.map.value = p.map, t(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function u(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function h(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function f(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function d(m, p, E) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === 1 && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = E.texture, m.transmissionSamplerSize.value.set(E.width, E.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, t(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function v(m, p) {
    const E = e.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(E.matrixWorld), m.nearDistance.value = E.shadow.camera.near, m.farDistance.value = E.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: r
  };
}
function ld(i, e, t, n) {
  let r = {}, s = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(E, M) {
    const x = M.program;
    n.uniformBlockBinding(E, x);
  }
  function c(E, M) {
    let x = r[E.id];
    x === void 0 && (g(E), x = u(E), r[E.id] = x, E.addEventListener("dispose", m));
    const T = M.program;
    n.updateUBOMapping(E, T);
    const w = e.render.frame;
    s[E.id] !== w && (f(E), s[E.id] = w);
  }
  function u(E) {
    const M = h();
    E.__bindingPointIndex = M;
    const x = i.createBuffer(), T = E.__size, w = E.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, x), i.bufferData(i.UNIFORM_BUFFER, T, w), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, M, x), x;
  }
  function h() {
    for (let E = 0; E < a; E++)
      if (o.indexOf(E) === -1)
        return o.push(E), E;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(E) {
    const M = r[E.id], x = E.uniforms, T = E.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, M);
    for (let w = 0, R = x.length; w < R; w++) {
      const L = Array.isArray(x[w]) ? x[w] : [x[w]];
      for (let b = 0, S = L.length; b < S; b++) {
        const P = L[b];
        if (d(P, w, b, T) === !0) {
          const O = P.__offset, F = Array.isArray(P.value) ? P.value : [P.value];
          let W = 0;
          for (let X = 0; X < F.length; X++) {
            const H = F[X], ne = v(H);
            typeof H == "number" || typeof H == "boolean" ? (P.__data[0] = H, i.bufferSubData(i.UNIFORM_BUFFER, O + W, P.__data)) : H.isMatrix3 ? (P.__data[0] = H.elements[0], P.__data[1] = H.elements[1], P.__data[2] = H.elements[2], P.__data[3] = 0, P.__data[4] = H.elements[3], P.__data[5] = H.elements[4], P.__data[6] = H.elements[5], P.__data[7] = 0, P.__data[8] = H.elements[6], P.__data[9] = H.elements[7], P.__data[10] = H.elements[8], P.__data[11] = 0) : (H.toArray(P.__data, W), W += ne.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, O, P.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function d(E, M, x, T) {
    const w = E.value, R = M + "_" + x;
    if (T[R] === void 0)
      return typeof w == "number" || typeof w == "boolean" ? T[R] = w : T[R] = w.clone(), !0;
    {
      const L = T[R];
      if (typeof w == "number" || typeof w == "boolean") {
        if (L !== w)
          return T[R] = w, !0;
      } else if (L.equals(w) === !1)
        return L.copy(w), !0;
    }
    return !1;
  }
  function g(E) {
    const M = E.uniforms;
    let x = 0;
    const T = 16;
    for (let R = 0, L = M.length; R < L; R++) {
      const b = Array.isArray(M[R]) ? M[R] : [M[R]];
      for (let S = 0, P = b.length; S < P; S++) {
        const O = b[S], F = Array.isArray(O.value) ? O.value : [O.value];
        for (let W = 0, X = F.length; W < X; W++) {
          const H = F[W], ne = v(H), V = x % T, re = V % ne.boundary, ce = V + re;
          x += re, ce !== 0 && T - ce < ne.storage && (x += T - ce), O.__data = new Float32Array(ne.storage / Float32Array.BYTES_PER_ELEMENT), O.__offset = x, x += ne.storage;
        }
      }
    }
    const w = x % T;
    return w > 0 && (x += T - w), E.__size = x, E.__cache = {}, this;
  }
  function v(E) {
    const M = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof E == "number" || typeof E == "boolean" ? (M.boundary = 4, M.storage = 4) : E.isVector2 ? (M.boundary = 8, M.storage = 8) : E.isVector3 || E.isColor ? (M.boundary = 16, M.storage = 12) : E.isVector4 ? (M.boundary = 16, M.storage = 16) : E.isMatrix3 ? (M.boundary = 48, M.storage = 48) : E.isMatrix4 ? (M.boundary = 64, M.storage = 64) : E.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", E), M;
  }
  function m(E) {
    const M = E.target;
    M.removeEventListener("dispose", m);
    const x = o.indexOf(M.__bindingPointIndex);
    o.splice(x, 1), i.deleteBuffer(r[M.id]), delete r[M.id], delete s[M.id];
  }
  function p() {
    for (const E in r)
      i.deleteBuffer(r[E]);
    o = [], r = {}, s = {};
  }
  return {
    bind: l,
    update: c,
    dispose: p
  };
}
class cd {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer~Options} [parameters] - The configuration parameter.
   */
  constructor(e = {}) {
    const {
      canvas: t = ba(),
      context: n = null,
      depth: r = !0,
      stencil: s = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: u = "default",
      failIfMajorPerformanceCaveat: h = !1,
      reversedDepthBuffer: f = !1
    } = e;
    this.isWebGLRenderer = !0;
    let d;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      d = n.getContextAttributes().alpha;
    } else
      d = o;
    const g = new Uint32Array(4), v = new Int32Array(4);
    let m = null, p = null;
    const E = [], M = [];
    this.domElement = t, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled.
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const x = this;
    let T = !1;
    this._outputColorSpace = kt;
    let w = 0, R = 0, L = null, b = -1, S = null;
    const P = new Qe(), O = new Qe();
    let F = null;
    const W = new Ve(0);
    let X = 0, H = t.width, ne = t.height, V = 1, re = null, ce = null;
    const Ee = new Qe(0, 0, H, ne), Re = new Qe(0, 0, H, ne);
    let Oe = !1;
    const Je = new ts();
    let We = !1, Y = !1;
    const $ = new Ye(), de = new D(), Ae = new Qe(), me = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Xe = !1;
    function Te() {
      return L === null ? V : 1;
    }
    let C = n;
    function Ze(y, I) {
      return t.getContext(y, I);
    }
    try {
      const y = {
        alpha: !0,
        depth: r,
        stencil: s,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: u,
        failIfMajorPerformanceCaveat: h
      };
      if ("setAttribute" in t && t.setAttribute("data-engine", "three.js r180"), t.addEventListener("webglcontextlost", ie, !1), t.addEventListener("webglcontextrestored", fe, !1), t.addEventListener("webglcontextcreationerror", Z, !1), C === null) {
        const I = "webgl2";
        if (C = Ze(I, y), C === null)
          throw Ze(I) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (y) {
      throw console.error("THREE.WebGLRenderer: " + y.message), y;
    }
    let Fe, Ce, _e, et, he, Be, lt, je, A, _, B, q, K, z, ge, J, xe, ye, ee, ae, De, Se, se, ze;
    function U() {
      Fe = new _h(C), Fe.init(), Se = new td(C, Fe), Ce = new hh(C, Fe, e, Se), _e = new Qf(C, Fe), Ce.reversedDepthBuffer && f && _e.buffers.depth.setReversed(!0), et = new Mh(C), he = new kf(), Be = new ed(C, Fe, _e, he, Ce, Se, et), lt = new dh(x), je = new vh(x), A = new Al(C), se = new ch(C, A), _ = new xh(C, A, et, se), B = new bh(C, _, A, et), ee = new Sh(C, Ce, Be), J = new fh(he), q = new zf(x, lt, je, Fe, Ce, se, J), K = new ad(x, he), z = new Vf(), ge = new jf(Fe), ye = new lh(x, lt, je, _e, B, d, l), xe = new Jf(x, B, Ce), ze = new ld(C, et, Ce, _e), ae = new uh(C, Fe, et), De = new yh(C, Fe, et), et.programs = q.programs, x.capabilities = Ce, x.extensions = Fe, x.properties = he, x.renderLists = z, x.shadowMap = xe, x.state = _e, x.info = et;
    }
    U();
    const Q = new sd(x, C);
    this.xr = Q, this.getContext = function() {
      return C;
    }, this.getContextAttributes = function() {
      return C.getContextAttributes();
    }, this.forceContextLoss = function() {
      const y = Fe.get("WEBGL_lose_context");
      y && y.loseContext();
    }, this.forceContextRestore = function() {
      const y = Fe.get("WEBGL_lose_context");
      y && y.restoreContext();
    }, this.getPixelRatio = function() {
      return V;
    }, this.setPixelRatio = function(y) {
      y !== void 0 && (V = y, this.setSize(H, ne, !1));
    }, this.getSize = function(y) {
      return y.set(H, ne);
    }, this.setSize = function(y, I, k = !0) {
      if (Q.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      H = y, ne = I, t.width = Math.floor(y * V), t.height = Math.floor(I * V), k === !0 && (t.style.width = y + "px", t.style.height = I + "px"), this.setViewport(0, 0, y, I);
    }, this.getDrawingBufferSize = function(y) {
      return y.set(H * V, ne * V).floor();
    }, this.setDrawingBufferSize = function(y, I, k) {
      H = y, ne = I, V = k, t.width = Math.floor(y * k), t.height = Math.floor(I * k), this.setViewport(0, 0, y, I);
    }, this.getCurrentViewport = function(y) {
      return y.copy(P);
    }, this.getViewport = function(y) {
      return y.copy(Ee);
    }, this.setViewport = function(y, I, k, G) {
      y.isVector4 ? Ee.set(y.x, y.y, y.z, y.w) : Ee.set(y, I, k, G), _e.viewport(P.copy(Ee).multiplyScalar(V).round());
    }, this.getScissor = function(y) {
      return y.copy(Re);
    }, this.setScissor = function(y, I, k, G) {
      y.isVector4 ? Re.set(y.x, y.y, y.z, y.w) : Re.set(y, I, k, G), _e.scissor(O.copy(Re).multiplyScalar(V).round());
    }, this.getScissorTest = function() {
      return Oe;
    }, this.setScissorTest = function(y) {
      _e.setScissorTest(Oe = y);
    }, this.setOpaqueSort = function(y) {
      re = y;
    }, this.setTransparentSort = function(y) {
      ce = y;
    }, this.getClearColor = function(y) {
      return y.copy(ye.getClearColor());
    }, this.setClearColor = function() {
      ye.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return ye.getClearAlpha();
    }, this.setClearAlpha = function() {
      ye.setClearAlpha(...arguments);
    }, this.clear = function(y = !0, I = !0, k = !0) {
      let G = 0;
      if (y) {
        let N = !1;
        if (L !== null) {
          const te = L.texture.format;
          N = te === 1033 || te === 1031 || te === 1029;
        }
        if (N) {
          const te = L.texture.type, le = te === 1009 || te === 1014 || te === 1012 || te === 1020 || te === 1017 || te === 1018, Me = ye.getClearColor(), pe = ye.getClearAlpha(), Ue = Me.r, Ie = Me.g, we = Me.b;
          le ? (g[0] = Ue, g[1] = Ie, g[2] = we, g[3] = pe, C.clearBufferuiv(C.COLOR, 0, g)) : (v[0] = Ue, v[1] = Ie, v[2] = we, v[3] = pe, C.clearBufferiv(C.COLOR, 0, v));
        } else
          G |= C.COLOR_BUFFER_BIT;
      }
      I && (G |= C.DEPTH_BUFFER_BIT), k && (G |= C.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), C.clear(G);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", ie, !1), t.removeEventListener("webglcontextrestored", fe, !1), t.removeEventListener("webglcontextcreationerror", Z, !1), ye.dispose(), z.dispose(), ge.dispose(), he.dispose(), lt.dispose(), je.dispose(), B.dispose(), se.dispose(), ze.dispose(), q.dispose(), Q.dispose(), Q.removeEventListener("sessionstart", dt), Q.removeEventListener("sessionend", Ct), qt.stop();
    };
    function ie(y) {
      y.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), T = !0;
    }
    function fe() {
      console.log("THREE.WebGLRenderer: Context Restored."), T = !1;
      const y = et.autoReset, I = xe.enabled, k = xe.autoUpdate, G = xe.needsUpdate, N = xe.type;
      U(), et.autoReset = y, xe.enabled = I, xe.autoUpdate = k, xe.needsUpdate = G, xe.type = N;
    }
    function Z(y) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", y.statusMessage);
    }
    function j(y) {
      const I = y.target;
      I.removeEventListener("dispose", j), ve(I);
    }
    function ve(y) {
      Ne(y), he.remove(y);
    }
    function Ne(y) {
      const I = he.get(y).programs;
      I !== void 0 && (I.forEach(function(k) {
        q.releaseProgram(k);
      }), y.isShaderMaterial && q.releaseShaderCache(y));
    }
    this.renderBufferDirect = function(y, I, k, G, N, te) {
      I === null && (I = me);
      const le = N.isMesh && N.matrixWorld.determinant() < 0, Me = ta(y, I, k, G, N);
      _e.setMaterial(G, le);
      let pe = k.index, Ue = 1;
      if (G.wireframe === !0) {
        if (pe = _.getWireframeAttribute(k), pe === void 0) return;
        Ue = 2;
      }
      const Ie = k.drawRange, we = k.attributes.position;
      let qe = Ie.start * Ue, tt = (Ie.start + Ie.count) * Ue;
      te !== null && (qe = Math.max(qe, te.start * Ue), tt = Math.min(tt, (te.start + te.count) * Ue)), pe !== null ? (qe = Math.max(qe, 0), tt = Math.min(tt, pe.count)) : we != null && (qe = Math.max(qe, 0), tt = Math.min(tt, we.count));
      const ct = tt - qe;
      if (ct < 0 || ct === 1 / 0) return;
      se.setup(N, G, Me, k, pe);
      let rt, it = ae;
      if (pe !== null && (rt = A.get(pe), it = De, it.setIndex(rt)), N.isMesh)
        G.wireframe === !0 ? (_e.setLineWidth(G.wireframeLinewidth * Te()), it.setMode(C.LINES)) : it.setMode(C.TRIANGLES);
      else if (N.isLine) {
        let Pe = G.linewidth;
        Pe === void 0 && (Pe = 1), _e.setLineWidth(Pe * Te()), N.isLineSegments ? it.setMode(C.LINES) : N.isLineLoop ? it.setMode(C.LINE_LOOP) : it.setMode(C.LINE_STRIP);
      } else N.isPoints ? it.setMode(C.POINTS) : N.isSprite && it.setMode(C.TRIANGLES);
      if (N.isBatchedMesh)
        if (N._multiDrawInstances !== null)
          xi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), it.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
        else if (Fe.get("WEBGL_multi_draw"))
          it.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
        else {
          const Pe = N._multiDrawStarts, ot = N._multiDrawCounts, $e = N._multiDrawCount, Lt = pe ? A.get(pe).bytesPerElement : 1, Rn = he.get(G).currentProgram.getUniforms();
          for (let Ut = 0; Ut < $e; Ut++)
            Rn.setValue(C, "_gl_DrawID", Ut), it.render(Pe[Ut] / Lt, ot[Ut]);
        }
      else if (N.isInstancedMesh)
        it.renderInstances(qe, ct, N.count);
      else if (k.isInstancedBufferGeometry) {
        const Pe = k._maxInstanceCount !== void 0 ? k._maxInstanceCount : 1 / 0, ot = Math.min(k.instanceCount, Pe);
        it.renderInstances(qe, ct, ot);
      } else
        it.render(qe, ct);
    };
    function ue(y, I, k) {
      y.transparent === !0 && y.side === 2 && y.forceSinglePass === !1 ? (y.side = 1, y.needsUpdate = !0, An(y, I, k), y.side = 0, y.needsUpdate = !0, An(y, I, k), y.side = 2) : An(y, I, k);
    }
    this.compile = function(y, I, k = null) {
      k === null && (k = y), p = ge.get(k), p.init(I), M.push(p), k.traverseVisible(function(N) {
        N.isLight && N.layers.test(I.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N));
      }), y !== k && y.traverseVisible(function(N) {
        N.isLight && N.layers.test(I.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N));
      }), p.setupLights();
      const G = /* @__PURE__ */ new Set();
      return y.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite))
          return;
        const te = N.material;
        if (te)
          if (Array.isArray(te))
            for (let le = 0; le < te.length; le++) {
              const Me = te[le];
              ue(Me, k, N), G.add(Me);
            }
          else
            ue(te, k, N), G.add(te);
      }), p = M.pop(), G;
    }, this.compileAsync = function(y, I, k = null) {
      const G = this.compile(y, I, k);
      return new Promise((N) => {
        function te() {
          if (G.forEach(function(le) {
            he.get(le).currentProgram.isReady() && G.delete(le);
          }), G.size === 0) {
            N(y);
            return;
          }
          setTimeout(te, 10);
        }
        Fe.get("KHR_parallel_shader_compile") !== null ? te() : setTimeout(te, 10);
      });
    };
    let Le = null;
    function vt(y) {
      Le && Le(y);
    }
    function dt() {
      qt.stop();
    }
    function Ct() {
      qt.start();
    }
    const qt = new Bo();
    qt.setAnimationLoop(vt), typeof self < "u" && qt.setContext(self), this.setAnimationLoop = function(y) {
      Le = y, Q.setAnimationLoop(y), y === null ? qt.stop() : qt.start();
    }, Q.addEventListener("sessionstart", dt), Q.addEventListener("sessionend", Ct), this.render = function(y, I) {
      if (I !== void 0 && I.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (T === !0) return;
      if (y.matrixWorldAutoUpdate === !0 && y.updateMatrixWorld(), I.parent === null && I.matrixWorldAutoUpdate === !0 && I.updateMatrixWorld(), Q.enabled === !0 && Q.isPresenting === !0 && (Q.cameraAutoUpdate === !0 && Q.updateCamera(I), I = Q.getCamera()), y.isScene === !0 && y.onBeforeRender(x, y, I, L), p = ge.get(y, M.length), p.init(I), M.push(p), $.multiplyMatrices(I.projectionMatrix, I.matrixWorldInverse), Je.setFromProjectionMatrix($, 2e3, I.reversedDepth), Y = this.localClippingEnabled, We = J.init(this.clippingPlanes, Y), m = z.get(y, E.length), m.init(), E.push(m), Q.enabled === !0 && Q.isPresenting === !0) {
        const te = x.xr.getDepthSensingMesh();
        te !== null && $t(te, I, -1 / 0, x.sortObjects);
      }
      $t(y, I, 0, x.sortObjects), m.finish(), x.sortObjects === !0 && m.sort(re, ce), Xe = Q.enabled === !1 || Q.isPresenting === !1 || Q.hasDepthSensing() === !1, Xe && ye.addToRenderList(m, y), this.info.render.frame++, We === !0 && J.beginShadows();
      const k = p.state.shadowsArray;
      xe.render(k, y, I), We === !0 && J.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const G = m.opaque, N = m.transmissive;
      if (p.setupLights(), I.isArrayCamera) {
        const te = I.cameras;
        if (N.length > 0)
          for (let le = 0, Me = te.length; le < Me; le++) {
            const pe = te[le];
            yt(G, N, y, pe);
          }
        Xe && ye.render(y);
        for (let le = 0, Me = te.length; le < Me; le++) {
          const pe = te[le];
          an(m, y, pe, pe.viewport);
        }
      } else
        N.length > 0 && yt(G, N, y, I), Xe && ye.render(y), an(m, y, I);
      L !== null && R === 0 && (Be.updateMultisampleRenderTarget(L), Be.updateRenderTargetMipmap(L)), y.isScene === !0 && y.onAfterRender(x, y, I), se.resetDefaultState(), b = -1, S = null, M.pop(), M.length > 0 ? (p = M[M.length - 1], We === !0 && J.setGlobalState(x.clippingPlanes, p.state.camera)) : p = null, E.pop(), E.length > 0 ? m = E[E.length - 1] : m = null;
    };
    function $t(y, I, k, G) {
      if (y.visible === !1) return;
      if (y.layers.test(I.layers)) {
        if (y.isGroup)
          k = y.renderOrder;
        else if (y.isLOD)
          y.autoUpdate === !0 && y.update(I);
        else if (y.isLight)
          p.pushLight(y), y.castShadow && p.pushShadow(y);
        else if (y.isSprite) {
          if (!y.frustumCulled || Je.intersectsSprite(y)) {
            G && Ae.setFromMatrixPosition(y.matrixWorld).applyMatrix4($);
            const le = B.update(y), Me = y.material;
            Me.visible && m.push(y, le, Me, k, Ae.z, null);
          }
        } else if ((y.isMesh || y.isLine || y.isPoints) && (!y.frustumCulled || Je.intersectsObject(y))) {
          const le = B.update(y), Me = y.material;
          if (G && (y.boundingSphere !== void 0 ? (y.boundingSphere === null && y.computeBoundingSphere(), Ae.copy(y.boundingSphere.center)) : (le.boundingSphere === null && le.computeBoundingSphere(), Ae.copy(le.boundingSphere.center)), Ae.applyMatrix4(y.matrixWorld).applyMatrix4($)), Array.isArray(Me)) {
            const pe = le.groups;
            for (let Ue = 0, Ie = pe.length; Ue < Ie; Ue++) {
              const we = pe[Ue], qe = Me[we.materialIndex];
              qe && qe.visible && m.push(y, le, qe, k, Ae.z, we);
            }
          } else Me.visible && m.push(y, le, Me, k, Ae.z, null);
        }
      }
      const te = y.children;
      for (let le = 0, Me = te.length; le < Me; le++)
        $t(te[le], I, k, G);
    }
    function an(y, I, k, G) {
      const N = y.opaque, te = y.transmissive, le = y.transparent;
      p.setupLightsView(k), We === !0 && J.setGlobalState(x.clippingPlanes, k), G && _e.viewport(P.copy(G)), N.length > 0 && _t(N, I, k), te.length > 0 && _t(te, I, k), le.length > 0 && _t(le, I, k), _e.buffers.depth.setTest(!0), _e.buffers.depth.setMask(!0), _e.buffers.color.setMask(!0), _e.setPolygonOffset(!1);
    }
    function yt(y, I, k, G) {
      if ((k.isScene === !0 ? k.overrideMaterial : null) !== null)
        return;
      p.state.transmissionRenderTarget[G.id] === void 0 && (p.state.transmissionRenderTarget[G.id] = new Dt(1, 1, {
        generateMipmaps: !0,
        type: Fe.has("EXT_color_buffer_half_float") || Fe.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: s,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: Ke.workingColorSpace
      }));
      const te = p.state.transmissionRenderTarget[G.id], le = G.viewport || P;
      te.setSize(le.z * x.transmissionResolutionScale, le.w * x.transmissionResolutionScale);
      const Me = x.getRenderTarget(), pe = x.getActiveCubeFace(), Ue = x.getActiveMipmapLevel();
      x.setRenderTarget(te), x.getClearColor(W), X = x.getClearAlpha(), X < 1 && x.setClearColor(16777215, 0.5), x.clear(), Xe && ye.render(k);
      const Ie = x.toneMapping;
      x.toneMapping = 0;
      const we = G.viewport;
      if (G.viewport !== void 0 && (G.viewport = void 0), p.setupLightsView(G), We === !0 && J.setGlobalState(x.clippingPlanes, G), _t(y, k, G), Be.updateMultisampleRenderTarget(te), Be.updateRenderTargetMipmap(te), Fe.has("WEBGL_multisampled_render_to_texture") === !1) {
        let qe = !1;
        for (let tt = 0, ct = I.length; tt < ct; tt++) {
          const rt = I[tt], it = rt.object, Pe = rt.geometry, ot = rt.material, $e = rt.group;
          if (ot.side === 2 && it.layers.test(G.layers)) {
            const Lt = ot.side;
            ot.side = 1, ot.needsUpdate = !0, pn(it, k, G, Pe, ot, $e), ot.side = Lt, ot.needsUpdate = !0, qe = !0;
          }
        }
        qe === !0 && (Be.updateMultisampleRenderTarget(te), Be.updateRenderTargetMipmap(te));
      }
      x.setRenderTarget(Me, pe, Ue), x.setClearColor(W, X), we !== void 0 && (G.viewport = we), x.toneMapping = Ie;
    }
    function _t(y, I, k) {
      const G = I.isScene === !0 ? I.overrideMaterial : null;
      for (let N = 0, te = y.length; N < te; N++) {
        const le = y[N], Me = le.object, pe = le.geometry, Ue = le.group;
        let Ie = le.material;
        Ie.allowOverride === !0 && G !== null && (Ie = G), Me.layers.test(k.layers) && pn(Me, I, k, pe, Ie, Ue);
      }
    }
    function pn(y, I, k, G, N, te) {
      y.onBeforeRender(x, I, k, G, N, te), y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse, y.matrixWorld), y.normalMatrix.getNormalMatrix(y.modelViewMatrix), N.onBeforeRender(x, I, k, G, y, te), N.transparent === !0 && N.side === 2 && N.forceSinglePass === !1 ? (N.side = 1, N.needsUpdate = !0, x.renderBufferDirect(k, I, G, N, y, te), N.side = 0, N.needsUpdate = !0, x.renderBufferDirect(k, I, G, N, y, te), N.side = 2) : x.renderBufferDirect(k, I, G, N, y, te), y.onAfterRender(x, I, k, G, N, te);
    }
    function An(y, I, k) {
      I.isScene !== !0 && (I = me);
      const G = he.get(y), N = p.state.lights, te = p.state.shadowsArray, le = N.state.version, Me = q.getParameters(y, N.state, te, I, k), pe = q.getProgramCacheKey(Me);
      let Ue = G.programs;
      G.environment = y.isMeshStandardMaterial ? I.environment : null, G.fog = I.fog, G.envMap = (y.isMeshStandardMaterial ? je : lt).get(y.envMap || G.environment), G.envMapRotation = G.environment !== null && y.envMap === null ? I.environmentRotation : y.envMapRotation, Ue === void 0 && (y.addEventListener("dispose", j), Ue = /* @__PURE__ */ new Map(), G.programs = Ue);
      let Ie = Ue.get(pe);
      if (Ie !== void 0) {
        if (G.currentProgram === Ie && G.lightsStateVersion === le)
          return us(y, Me), Ie;
      } else
        Me.uniforms = q.getUniforms(y), y.onBeforeCompile(Me, x), Ie = q.acquireProgram(Me, pe), Ue.set(pe, Ie), G.uniforms = Me.uniforms;
      const we = G.uniforms;
      return (!y.isShaderMaterial && !y.isRawShaderMaterial || y.clipping === !0) && (we.clippingPlanes = J.uniform), us(y, Me), G.needsLights = ia(y), G.lightsStateVersion = le, G.needsLights && (we.ambientLightColor.value = N.state.ambient, we.lightProbe.value = N.state.probe, we.directionalLights.value = N.state.directional, we.directionalLightShadows.value = N.state.directionalShadow, we.spotLights.value = N.state.spot, we.spotLightShadows.value = N.state.spotShadow, we.rectAreaLights.value = N.state.rectArea, we.ltc_1.value = N.state.rectAreaLTC1, we.ltc_2.value = N.state.rectAreaLTC2, we.pointLights.value = N.state.point, we.pointLightShadows.value = N.state.pointShadow, we.hemisphereLights.value = N.state.hemi, we.directionalShadowMap.value = N.state.directionalShadowMap, we.directionalShadowMatrix.value = N.state.directionalShadowMatrix, we.spotShadowMap.value = N.state.spotShadowMap, we.spotLightMatrix.value = N.state.spotLightMatrix, we.spotLightMap.value = N.state.spotLightMap, we.pointShadowMap.value = N.state.pointShadowMap, we.pointShadowMatrix.value = N.state.pointShadowMatrix), G.currentProgram = Ie, G.uniformsList = null, Ie;
    }
    function cs(y) {
      if (y.uniformsList === null) {
        const I = y.currentProgram.getUniforms();
        y.uniformsList = ji.seqWithValue(I.seq, y.uniforms);
      }
      return y.uniformsList;
    }
    function us(y, I) {
      const k = he.get(y);
      k.outputColorSpace = I.outputColorSpace, k.batching = I.batching, k.batchingColor = I.batchingColor, k.instancing = I.instancing, k.instancingColor = I.instancingColor, k.instancingMorph = I.instancingMorph, k.skinning = I.skinning, k.morphTargets = I.morphTargets, k.morphNormals = I.morphNormals, k.morphColors = I.morphColors, k.morphTargetsCount = I.morphTargetsCount, k.numClippingPlanes = I.numClippingPlanes, k.numIntersection = I.numClipIntersection, k.vertexAlphas = I.vertexAlphas, k.vertexTangents = I.vertexTangents, k.toneMapping = I.toneMapping;
    }
    function ta(y, I, k, G, N) {
      I.isScene !== !0 && (I = me), Be.resetTextureUnits();
      const te = I.fog, le = G.isMeshStandardMaterial ? I.environment : null, Me = L === null ? x.outputColorSpace : L.isXRRenderTarget === !0 ? L.texture.colorSpace : Yn, pe = (G.isMeshStandardMaterial ? je : lt).get(G.envMap || le), Ue = G.vertexColors === !0 && !!k.attributes.color && k.attributes.color.itemSize === 4, Ie = !!k.attributes.tangent && (!!G.normalMap || G.anisotropy > 0), we = !!k.morphAttributes.position, qe = !!k.morphAttributes.normal, tt = !!k.morphAttributes.color;
      let ct = 0;
      G.toneMapped && (L === null || L.isXRRenderTarget === !0) && (ct = x.toneMapping);
      const rt = k.morphAttributes.position || k.morphAttributes.normal || k.morphAttributes.color, it = rt !== void 0 ? rt.length : 0, Pe = he.get(G), ot = p.state.lights;
      if (We === !0 && (Y === !0 || y !== S)) {
        const Et = y === S && G.id === b;
        J.setState(G, y, Et);
      }
      let $e = !1;
      G.version === Pe.__version ? (Pe.needsLights && Pe.lightsStateVersion !== ot.state.version || Pe.outputColorSpace !== Me || N.isBatchedMesh && Pe.batching === !1 || !N.isBatchedMesh && Pe.batching === !0 || N.isBatchedMesh && Pe.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && Pe.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && Pe.instancing === !1 || !N.isInstancedMesh && Pe.instancing === !0 || N.isSkinnedMesh && Pe.skinning === !1 || !N.isSkinnedMesh && Pe.skinning === !0 || N.isInstancedMesh && Pe.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && Pe.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && Pe.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && Pe.instancingMorph === !1 && N.morphTexture !== null || Pe.envMap !== pe || G.fog === !0 && Pe.fog !== te || Pe.numClippingPlanes !== void 0 && (Pe.numClippingPlanes !== J.numPlanes || Pe.numIntersection !== J.numIntersection) || Pe.vertexAlphas !== Ue || Pe.vertexTangents !== Ie || Pe.morphTargets !== we || Pe.morphNormals !== qe || Pe.morphColors !== tt || Pe.toneMapping !== ct || Pe.morphTargetsCount !== it) && ($e = !0) : ($e = !0, Pe.__version = G.version);
      let Lt = Pe.currentProgram;
      $e === !0 && (Lt = An(G, I, N));
      let Rn = !1, Ut = !1, ii = !1;
      const at = Lt.getUniforms(), Nt = Pe.uniforms;
      if (_e.useProgram(Lt.program) && (Rn = !0, Ut = !0, ii = !0), G.id !== b && (b = G.id, Ut = !0), Rn || S !== y) {
        _e.buffers.depth.getReversed() && y.reversedDepth !== !0 && (y._reversedDepth = !0, y.updateProjectionMatrix()), at.setValue(C, "projectionMatrix", y.projectionMatrix), at.setValue(C, "viewMatrix", y.matrixWorldInverse);
        const Pt = at.map.cameraPosition;
        Pt !== void 0 && Pt.setValue(C, de.setFromMatrixPosition(y.matrixWorld)), Ce.logarithmicDepthBuffer && at.setValue(
          C,
          "logDepthBufFC",
          2 / (Math.log(y.far + 1) / Math.LN2)
        ), (G.isMeshPhongMaterial || G.isMeshToonMaterial || G.isMeshLambertMaterial || G.isMeshBasicMaterial || G.isMeshStandardMaterial || G.isShaderMaterial) && at.setValue(C, "isOrthographic", y.isOrthographicCamera === !0), S !== y && (S = y, Ut = !0, ii = !0);
      }
      if (N.isSkinnedMesh) {
        at.setOptional(C, N, "bindMatrix"), at.setOptional(C, N, "bindMatrixInverse");
        const Et = N.skeleton;
        Et && (Et.boneTexture === null && Et.computeBoneTexture(), at.setValue(C, "boneTexture", Et.boneTexture, Be));
      }
      N.isBatchedMesh && (at.setOptional(C, N, "batchingTexture"), at.setValue(C, "batchingTexture", N._matricesTexture, Be), at.setOptional(C, N, "batchingIdTexture"), at.setValue(C, "batchingIdTexture", N._indirectTexture, Be), at.setOptional(C, N, "batchingColorTexture"), N._colorsTexture !== null && at.setValue(C, "batchingColorTexture", N._colorsTexture, Be));
      const Ot = k.morphAttributes;
      if ((Ot.position !== void 0 || Ot.normal !== void 0 || Ot.color !== void 0) && ee.update(N, k, Lt), (Ut || Pe.receiveShadow !== N.receiveShadow) && (Pe.receiveShadow = N.receiveShadow, at.setValue(C, "receiveShadow", N.receiveShadow)), G.isMeshGouraudMaterial && G.envMap !== null && (Nt.envMap.value = pe, Nt.flipEnvMap.value = pe.isCubeTexture && pe.isRenderTargetTexture === !1 ? -1 : 1), G.isMeshStandardMaterial && G.envMap === null && I.environment !== null && (Nt.envMapIntensity.value = I.environmentIntensity), Ut && (at.setValue(C, "toneMappingExposure", x.toneMappingExposure), Pe.needsLights && na(Nt, ii), te && G.fog === !0 && K.refreshFogUniforms(Nt, te), K.refreshMaterialUniforms(Nt, G, V, ne, p.state.transmissionRenderTarget[y.id]), ji.upload(C, cs(Pe), Nt, Be)), G.isShaderMaterial && G.uniformsNeedUpdate === !0 && (ji.upload(C, cs(Pe), Nt, Be), G.uniformsNeedUpdate = !1), G.isSpriteMaterial && at.setValue(C, "center", N.center), at.setValue(C, "modelViewMatrix", N.modelViewMatrix), at.setValue(C, "normalMatrix", N.normalMatrix), at.setValue(C, "modelMatrix", N.matrixWorld), G.isShaderMaterial || G.isRawShaderMaterial) {
        const Et = G.uniformsGroups;
        for (let Pt = 0, lr = Et.length; Pt < lr; Pt++) {
          const mn = Et[Pt];
          ze.update(mn, Lt), ze.bind(mn, Lt);
        }
      }
      return Lt;
    }
    function na(y, I) {
      y.ambientLightColor.needsUpdate = I, y.lightProbe.needsUpdate = I, y.directionalLights.needsUpdate = I, y.directionalLightShadows.needsUpdate = I, y.pointLights.needsUpdate = I, y.pointLightShadows.needsUpdate = I, y.spotLights.needsUpdate = I, y.spotLightShadows.needsUpdate = I, y.rectAreaLights.needsUpdate = I, y.hemisphereLights.needsUpdate = I;
    }
    function ia(y) {
      return y.isMeshLambertMaterial || y.isMeshToonMaterial || y.isMeshPhongMaterial || y.isMeshStandardMaterial || y.isShadowMaterial || y.isShaderMaterial && y.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return w;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return L;
    }, this.setRenderTargetTextures = function(y, I, k) {
      const G = he.get(y);
      G.__autoAllocateDepthBuffer = y.resolveDepthBuffer === !1, G.__autoAllocateDepthBuffer === !1 && (G.__useRenderToTexture = !1), he.get(y.texture).__webglTexture = I, he.get(y.depthTexture).__webglTexture = G.__autoAllocateDepthBuffer ? void 0 : k, G.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(y, I) {
      const k = he.get(y);
      k.__webglFramebuffer = I, k.__useDefaultFramebuffer = I === void 0;
    };
    const ra = C.createFramebuffer();
    this.setRenderTarget = function(y, I = 0, k = 0) {
      L = y, w = I, R = k;
      let G = !0, N = null, te = !1, le = !1;
      if (y) {
        const pe = he.get(y);
        if (pe.__useDefaultFramebuffer !== void 0)
          _e.bindFramebuffer(C.FRAMEBUFFER, null), G = !1;
        else if (pe.__webglFramebuffer === void 0)
          Be.setupRenderTarget(y);
        else if (pe.__hasExternalTextures)
          Be.rebindTextures(y, he.get(y.texture).__webglTexture, he.get(y.depthTexture).__webglTexture);
        else if (y.depthBuffer) {
          const we = y.depthTexture;
          if (pe.__boundDepthTexture !== we) {
            if (we !== null && he.has(we) && (y.width !== we.image.width || y.height !== we.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            Be.setupDepthRenderbuffer(y);
          }
        }
        const Ue = y.texture;
        (Ue.isData3DTexture || Ue.isDataArrayTexture || Ue.isCompressedArrayTexture) && (le = !0);
        const Ie = he.get(y).__webglFramebuffer;
        y.isWebGLCubeRenderTarget ? (Array.isArray(Ie[I]) ? N = Ie[I][k] : N = Ie[I], te = !0) : y.samples > 0 && Be.useMultisampledRTT(y) === !1 ? N = he.get(y).__webglMultisampledFramebuffer : Array.isArray(Ie) ? N = Ie[k] : N = Ie, P.copy(y.viewport), O.copy(y.scissor), F = y.scissorTest;
      } else
        P.copy(Ee).multiplyScalar(V).floor(), O.copy(Re).multiplyScalar(V).floor(), F = Oe;
      if (k !== 0 && (N = ra), _e.bindFramebuffer(C.FRAMEBUFFER, N) && G && _e.drawBuffers(y, N), _e.viewport(P), _e.scissor(O), _e.setScissorTest(F), te) {
        const pe = he.get(y.texture);
        C.framebufferTexture2D(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_CUBE_MAP_POSITIVE_X + I, pe.__webglTexture, k);
      } else if (le) {
        const pe = I;
        for (let Ue = 0; Ue < y.textures.length; Ue++) {
          const Ie = he.get(y.textures[Ue]);
          C.framebufferTextureLayer(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0 + Ue, Ie.__webglTexture, k, pe);
        }
      } else if (y !== null && k !== 0) {
        const pe = he.get(y.texture);
        C.framebufferTexture2D(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, pe.__webglTexture, k);
      }
      b = -1;
    }, this.readRenderTargetPixels = function(y, I, k, G, N, te, le, Me = 0) {
      if (!(y && y.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let pe = he.get(y).__webglFramebuffer;
      if (y.isWebGLCubeRenderTarget && le !== void 0 && (pe = pe[le]), pe) {
        _e.bindFramebuffer(C.FRAMEBUFFER, pe);
        try {
          const Ue = y.textures[Me], Ie = Ue.format, we = Ue.type;
          if (!Ce.textureFormatReadable(Ie)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Ce.textureTypeReadable(we)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          I >= 0 && I <= y.width - G && k >= 0 && k <= y.height - N && (y.textures.length > 1 && C.readBuffer(C.COLOR_ATTACHMENT0 + Me), C.readPixels(I, k, G, N, Se.convert(Ie), Se.convert(we), te));
        } finally {
          const Ue = L !== null ? he.get(L).__webglFramebuffer : null;
          _e.bindFramebuffer(C.FRAMEBUFFER, Ue);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(y, I, k, G, N, te, le, Me = 0) {
      if (!(y && y.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let pe = he.get(y).__webglFramebuffer;
      if (y.isWebGLCubeRenderTarget && le !== void 0 && (pe = pe[le]), pe)
        if (I >= 0 && I <= y.width - G && k >= 0 && k <= y.height - N) {
          _e.bindFramebuffer(C.FRAMEBUFFER, pe);
          const Ue = y.textures[Me], Ie = Ue.format, we = Ue.type;
          if (!Ce.textureFormatReadable(Ie))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!Ce.textureTypeReadable(we))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const qe = C.createBuffer();
          C.bindBuffer(C.PIXEL_PACK_BUFFER, qe), C.bufferData(C.PIXEL_PACK_BUFFER, te.byteLength, C.STREAM_READ), y.textures.length > 1 && C.readBuffer(C.COLOR_ATTACHMENT0 + Me), C.readPixels(I, k, G, N, Se.convert(Ie), Se.convert(we), 0);
          const tt = L !== null ? he.get(L).__webglFramebuffer : null;
          _e.bindFramebuffer(C.FRAMEBUFFER, tt);
          const ct = C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return C.flush(), await Ea(C, ct, 4), C.bindBuffer(C.PIXEL_PACK_BUFFER, qe), C.getBufferSubData(C.PIXEL_PACK_BUFFER, 0, te), C.deleteBuffer(qe), C.deleteSync(ct), te;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(y, I = null, k = 0) {
      const G = Math.pow(2, -k), N = Math.floor(y.image.width * G), te = Math.floor(y.image.height * G), le = I !== null ? I.x : 0, Me = I !== null ? I.y : 0;
      Be.setTexture2D(y, 0), C.copyTexSubImage2D(C.TEXTURE_2D, k, 0, 0, le, Me, N, te), _e.unbindTexture();
    };
    const sa = C.createFramebuffer(), oa = C.createFramebuffer();
    this.copyTextureToTexture = function(y, I, k = null, G = null, N = 0, te = null) {
      te === null && (N !== 0 ? (xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), te = N, N = 0) : te = 0);
      let le, Me, pe, Ue, Ie, we, qe, tt, ct;
      const rt = y.isCompressedTexture ? y.mipmaps[te] : y.image;
      if (k !== null)
        le = k.max.x - k.min.x, Me = k.max.y - k.min.y, pe = k.isBox3 ? k.max.z - k.min.z : 1, Ue = k.min.x, Ie = k.min.y, we = k.isBox3 ? k.min.z : 0;
      else {
        const Ot = Math.pow(2, -N);
        le = Math.floor(rt.width * Ot), Me = Math.floor(rt.height * Ot), y.isDataArrayTexture ? pe = rt.depth : y.isData3DTexture ? pe = Math.floor(rt.depth * Ot) : pe = 1, Ue = 0, Ie = 0, we = 0;
      }
      G !== null ? (qe = G.x, tt = G.y, ct = G.z) : (qe = 0, tt = 0, ct = 0);
      const it = Se.convert(I.format), Pe = Se.convert(I.type);
      let ot;
      I.isData3DTexture ? (Be.setTexture3D(I, 0), ot = C.TEXTURE_3D) : I.isDataArrayTexture || I.isCompressedArrayTexture ? (Be.setTexture2DArray(I, 0), ot = C.TEXTURE_2D_ARRAY) : (Be.setTexture2D(I, 0), ot = C.TEXTURE_2D), C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL, I.flipY), C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL, I.premultiplyAlpha), C.pixelStorei(C.UNPACK_ALIGNMENT, I.unpackAlignment);
      const $e = C.getParameter(C.UNPACK_ROW_LENGTH), Lt = C.getParameter(C.UNPACK_IMAGE_HEIGHT), Rn = C.getParameter(C.UNPACK_SKIP_PIXELS), Ut = C.getParameter(C.UNPACK_SKIP_ROWS), ii = C.getParameter(C.UNPACK_SKIP_IMAGES);
      C.pixelStorei(C.UNPACK_ROW_LENGTH, rt.width), C.pixelStorei(C.UNPACK_IMAGE_HEIGHT, rt.height), C.pixelStorei(C.UNPACK_SKIP_PIXELS, Ue), C.pixelStorei(C.UNPACK_SKIP_ROWS, Ie), C.pixelStorei(C.UNPACK_SKIP_IMAGES, we);
      const at = y.isDataArrayTexture || y.isData3DTexture, Nt = I.isDataArrayTexture || I.isData3DTexture;
      if (y.isDepthTexture) {
        const Ot = he.get(y), Et = he.get(I), Pt = he.get(Ot.__renderTarget), lr = he.get(Et.__renderTarget);
        _e.bindFramebuffer(C.READ_FRAMEBUFFER, Pt.__webglFramebuffer), _e.bindFramebuffer(C.DRAW_FRAMEBUFFER, lr.__webglFramebuffer);
        for (let mn = 0; mn < pe; mn++)
          at && (C.framebufferTextureLayer(C.READ_FRAMEBUFFER, C.COLOR_ATTACHMENT0, he.get(y).__webglTexture, N, we + mn), C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER, C.COLOR_ATTACHMENT0, he.get(I).__webglTexture, te, ct + mn)), C.blitFramebuffer(Ue, Ie, le, Me, qe, tt, le, Me, C.DEPTH_BUFFER_BIT, C.NEAREST);
        _e.bindFramebuffer(C.READ_FRAMEBUFFER, null), _e.bindFramebuffer(C.DRAW_FRAMEBUFFER, null);
      } else if (N !== 0 || y.isRenderTargetTexture || he.has(y)) {
        const Ot = he.get(y), Et = he.get(I);
        _e.bindFramebuffer(C.READ_FRAMEBUFFER, sa), _e.bindFramebuffer(C.DRAW_FRAMEBUFFER, oa);
        for (let Pt = 0; Pt < pe; Pt++)
          at ? C.framebufferTextureLayer(C.READ_FRAMEBUFFER, C.COLOR_ATTACHMENT0, Ot.__webglTexture, N, we + Pt) : C.framebufferTexture2D(C.READ_FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, Ot.__webglTexture, N), Nt ? C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER, C.COLOR_ATTACHMENT0, Et.__webglTexture, te, ct + Pt) : C.framebufferTexture2D(C.DRAW_FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, Et.__webglTexture, te), N !== 0 ? C.blitFramebuffer(Ue, Ie, le, Me, qe, tt, le, Me, C.COLOR_BUFFER_BIT, C.NEAREST) : Nt ? C.copyTexSubImage3D(ot, te, qe, tt, ct + Pt, Ue, Ie, le, Me) : C.copyTexSubImage2D(ot, te, qe, tt, Ue, Ie, le, Me);
        _e.bindFramebuffer(C.READ_FRAMEBUFFER, null), _e.bindFramebuffer(C.DRAW_FRAMEBUFFER, null);
      } else
        Nt ? y.isDataTexture || y.isData3DTexture ? C.texSubImage3D(ot, te, qe, tt, ct, le, Me, pe, it, Pe, rt.data) : I.isCompressedArrayTexture ? C.compressedTexSubImage3D(ot, te, qe, tt, ct, le, Me, pe, it, rt.data) : C.texSubImage3D(ot, te, qe, tt, ct, le, Me, pe, it, Pe, rt) : y.isDataTexture ? C.texSubImage2D(C.TEXTURE_2D, te, qe, tt, le, Me, it, Pe, rt.data) : y.isCompressedTexture ? C.compressedTexSubImage2D(C.TEXTURE_2D, te, qe, tt, rt.width, rt.height, it, rt.data) : C.texSubImage2D(C.TEXTURE_2D, te, qe, tt, le, Me, it, Pe, rt);
      C.pixelStorei(C.UNPACK_ROW_LENGTH, $e), C.pixelStorei(C.UNPACK_IMAGE_HEIGHT, Lt), C.pixelStorei(C.UNPACK_SKIP_PIXELS, Rn), C.pixelStorei(C.UNPACK_SKIP_ROWS, Ut), C.pixelStorei(C.UNPACK_SKIP_IMAGES, ii), te === 0 && I.generateMipmaps && C.generateMipmap(ot), _e.unbindTexture();
    }, this.initRenderTarget = function(y) {
      he.get(y).__webglFramebuffer === void 0 && Be.setupRenderTarget(y);
    }, this.initTexture = function(y) {
      y.isCubeTexture ? Be.setTextureCube(y, 0) : y.isData3DTexture ? Be.setTexture3D(y, 0) : y.isDataArrayTexture || y.isCompressedArrayTexture ? Be.setTexture2DArray(y, 0) : Be.setTexture2D(y, 0), _e.unbindTexture();
    }, this.resetState = function() {
      w = 0, R = 0, L = null, _e.reset(), se.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  /**
   * Defines the coordinate system of the renderer.
   *
   * In `WebGLRenderer`, the value is always `WebGLCoordinateSystem`.
   *
   * @type {WebGLCoordinateSystem|WebGPUCoordinateSystem}
   * @default WebGLCoordinateSystem
   * @readonly
   */
  get coordinateSystem() {
    return 2e3;
  }
  /**
   * Defines the output color space of the renderer.
   *
   * @type {SRGBColorSpace|LinearSRGBColorSpace}
   * @default SRGBColorSpace
   */
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = Ke._getDrawingBufferColorSpace(e), t.unpackColorSpace = Ke._getUnpackColorSpace();
  }
}
const fo = {
  clear: { cloud: 0.035, turbidity: 2.25, wetness: 0, coverage: 0, rain: 0 },
  afterRain: {
    cloud: 0.19,
    turbidity: 3.1,
    wetness: 0.89,
    coverage: 0.53,
    rain: 0
  },
  overcast: {
    cloud: 0.83,
    turbidity: 4.2,
    wetness: 0.21,
    coverage: 0.08,
    rain: 0
  },
  rain: { cloud: 0.93, turbidity: 5.8, wetness: 1, coverage: 0.69, rain: 1 }
};
function Hr(i) {
  if (!Object.hasOwn(fo, i))
    throw Error("Unknown weather preset");
  return { ...fo[i] };
}
function ud({
  preset: i = "afterRain",
  animated: e = !0
} = {}) {
  if (typeof e != "boolean")
    throw Error("Invalid weather animation flag");
  let t = i, n = Hr(i), r = n, s = 0, o = 0;
  const a = /* @__PURE__ */ new Set();
  function l() {
    a.forEach((u) => u());
  }
  function c(u, h = 1.6) {
    const f = Hr(u);
    if (!Number.isFinite(h) || h < 0)
      throw Error("Invalid weather duration");
    t = u, r = n, s = 0, o = e ? h : 0, o || (n = f), l();
  }
  return {
    set: c,
    read: () => ({ ...n }),
    get target() {
      return t;
    },
    get transitioning() {
      return s < o;
    },
    get raining() {
      return e && n.rain > 0.01;
    },
    setAnimated(u) {
      e = u, c(t, 0);
    },
    advance(u) {
      if (s >= o || u <= 0 || !Number.isFinite(u))
        return;
      s = Math.min(o, s + u);
      const h = s / o, f = h * h * (3 - 2 * h), d = Hr(t), g = { ...d };
      if (h < 1)
        for (const v of Object.keys(g))
          g[v] = r[v] + (d[v] - r[v]) * f;
      n = g, l();
    },
    subscribe(u) {
      return a.add(u), () => a.delete(u);
    }
  };
}
function hd(i, e, t) {
  const n = t ? 900 : 2600, r = new Float32Array(n * 6);
  let s = 102;
  for (let h = 0; h < n; h++)
    for (let f = 0; f < 3; f++)
      s = Math.imul(1664525, s) + 1013904223 >>> 0, r[6 * h + f] = r[6 * h + f + 3] = s / 4294967296;
  const o = new gt();
  o.setAttribute("position", new Rt(r, 3));
  const a = { value: 0 }, l = { value: 0 }, c = new st({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      clock: a,
      strength: l,
      resolution: e.resolution,
      viewScale: e.viewScale,
      backdropDepth: e.backdropDepth
    },
    vertexShader: `
   uniform float clock;
   varying float alpha;
   void main(){
     vec3 wind=vec3(2.,-12.,0.);
     vec3 p=mod(position*20.+wind*clock-cameraPosition+10.,20.)-10.;
     alpha=(1.-smoothstep(7.,10.,length(p)))*smoothstep(.5,2.,length(p));
     p+=float(gl_VertexID%2)*wind*.016;
     gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.);
   }`,
    fragmentShader: `
   uniform float strength;
   uniform vec2 resolution,viewScale;
   uniform sampler2D backdropDepth;
   varying float alpha;
   void main(){
     if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;
     gl_FragColor=vec4(.82,.89,.95,.35*strength*alpha);
   }`
  }), u = new el(o, c);
  return u.frustumCulled = !1, u.renderOrder = 5, i.add(u), {
    sync(h, f, d) {
      u.visible = h > 0.01, a.value = f % 10, l.value = h, o.setDrawRange(0, 2 * Math.ceil(n * (d ? 0.42 : 1) * h));
    },
    dispose() {
      i.remove(u), o.dispose(), c.dispose();
    }
  };
}
function po(i = {}) {
  const e = { occlusion: 0.52, bounce: 0.18, radius: 2.6, ...i };
  for (const [t, n] of Object.entries(e))
    if (!["occlusion", "bounce", "radius"].includes(t) || !Number.isFinite(n) || (t === "radius" ? n < 0.1 || n > 10 : n < 0 || n > 1))
      throw Error("Invalid screen light " + t);
  return e;
}
const fd = `
#ifdef SCREEN_TAPS
uniform vec3 screenLight;
vec4 gatherLight(vec2 uv,vec3 point,float z){
 vec3 dx=dFdx(point),dy=dFdy(point);
 vec3 n=cross(dx,dy);
 float area=length(n);
 vec2 footprint=vec2(length(dx)/dFdx(uv.x),length(dy)/dFdy(uv.y));
 if(fine<.5||z>=1.||area<.000001||max(length(dx),length(dy))>screenLight.z)return vec4(0.,0.,0.,1.);
 n*=sign(dot(-point,n))/area;
 float radius=screenLight.z;
 vec2 size=min(vec2(.12),radius/max(footprint,vec2(.01)));
 float ao=0.;
 vec3 bounce=vec3(0.);
 vec2 dir=vec2(.8,.6);
 for(int i=0;i<SCREEN_TAPS;i++){
  dir=mat2(-.737,.676,-.676,-.737)*dir;
  vec2 q=uv+dir*size*(float(i)+.65)/float(SCREEN_TAPS);
  if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))continue;
  float depth=texture2D(backdropDepth,q*viewScale).r;
  if(depth>=1.)continue;
  vec4 wp=inverseVP*vec4(q*2.-1.,depth*2.-1.,1.);
  vec3 d=(wp.xyz/wp.w-cameraPosition)-point;
  float len=length(d);
  float w=max(0.,(dot(d,n)-.024)/max(len,.001))*(1.-smoothstep(.08*radius,radius,len));
  if(w>0.){
    vec3 radiance=readLight(texture2D(roomColor,q*viewScale).rgb);
    bounce+=min(radiance,vec3(1.6))*w;
    ao+=w;
  }
 }
 return vec4(bounce*(screenLight.y/float(SCREEN_TAPS)),1.-min(.48,ao*screenLight.x*2.6/float(SCREEN_TAPS)));
}
#endif
`, dd = `
#ifdef URBAN
uniform sampler2D urbanMap;
vec3 roomBehindPane(vec3 n,vec3 v,vec3 env,vec3 lit,float nv){
 float id=floor(st.x*.5);
 vec2 uv=vec2(st.x-2.*id,st.y);
 vec3 seed=fract(id*vec3(.75487766,.56984,.382));
 vec3 right=cross(vec3(0.,1.,0.),n);
 vec3 dir=vec3(-dot(right,v),-v.y,max(.035,nv));
 dir.z*=.58+.23*seed.y;
 vec3 origin=vec3(uv,0.);
 vec3 t=abs(step(vec3(0.),dir)-origin)/max(vec3(.0001),abs(dir));
 float entry=min(t.x,min(t.y,t.z));
 vec3 hit=origin+entry*dir;
 vec3 wall=mix(vec3(.164,.12,.093),vec3(.11,.145,.15),seed.x);
 float floorHit=step(t.y,min(t.x,t.z))*step(dir.y,0.);
 float back=step(t.z,min(t.x,t.y));
 float poster=step(max(abs(hit.x-.47)*1.76,abs(hit.y-.62)),.161)*back;
 float frame=step(max(abs(hit.x-.47)*1.76,abs(hit.y-.62)),.13);
 wall*=mix(.93,1.62,back)*mix(1.,.31,floorHit);
 wall=mix(wall,vec3(.03)+vec3(.21,.098,.028)*frame,poster);
 vec2 curtain=uv+dir.xy*.087/dir.z;
 float fold=.75+.22*sin(curtain.x*75.);
 float cloth=1.-smoothstep(.08,.105,curtain.x-seed.z*.17);
 float blind=smoothstep(.95-.32*seed.x,.97-.32*seed.x,curtain.y);
 wall=mix(wall,vec3(.36,.31,.245)*fold,max(cloth,blind));
 vec3 incoming=skyRGB*(.35+.47*seed.z)+lampScale*step(.46,seed.y)*vec3(2.4,1.27,.53);
 vec3 interior=wall*incoming*(.98-.54*hit.z);
 float fresnel=.083+.73*pow5(1.-nv);
 vec3 glazing=mix(interior,env*vec3(.65,.84,.94),fresnel);
 return mix(lit,glazing,urbanWeights.z*(1.-smoothstep(26.,61.,length(P-cameraPosition))));
}
#endif
`, Ho = `
uniform vec4 pbrBase[7],pbrSurface[7],pbrLayer[7],pbrOptics[7];
uniform sampler2D surfaceMap;
uniform float studioStrength;
#ifdef LOCAL_RADIANCE
uniform sampler2D localProbe;
uniform vec3 probeOrigin,probeRadius;
uniform float localGain;
// Parallax-correct a local equirectangular probe against a finite box.
// Outside it blend to the sky approximation, avoiding clamped wall streaks.
vec3 localReflection(vec3 r,float rough,vec3 fallback){
 if(fine<.5||clipWater> -10.)return fallback;
 vec3 offset=P-probeOrigin;
 vec3 relative=abs(offset/probeRadius);
 float edge=max(relative.x,max(relative.y,relative.z));
 float weight=(1.-smoothstep(.75,1.36,edge))*(1.-smoothstep(.36,.76,rough))*localGain;
 if(weight<.001)return fallback;
 vec3 side=mix(vec3(-1.),vec3(1.),step(vec3(0.),r));
 vec3 t=(probeRadius-side*clamp(offset,-probeRadius,probeRadius))/max(abs(r),vec3(.0001));
 vec3 d=normalize(offset+r*max(.2,min(t.x,min(t.y,t.z))));
 vec2 coord=vec2(atan(d.x,d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
 vec3 encoded=textureLod(localProbe,coord,rough*rough*10.).rgb;
 return mix(fallback,6.*encoded*encoded*skyRGB,weight);
}
#endif
#ifdef GROUND_CONTACT
uniform sampler2D contactMap;
uniform vec2 contactSettings;
#endif
float pow5(float v){float vv=v*v;return vv*vv*v;}
vec3 schlick(vec3 f0,float c){return mix(f0,vec3(1.),pow5(1.-sat(c)));}
// GGX distribution with height-correlated Smith visibility.
float specularDV(float nh,float nl,float nv,float rough){
 float a=rough*rough,a2=a*a;
 float den=nh*nh*(a2-1.)+1.;
 float visibility=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 return min(64.,a2*visibility/max(.00000001,3.141593*den*den));
}
// Analytic sky and ground lobes plus optional softbox reflections. The white
// strips are studio lighting, separate from the sun and the planar mirror.
vec3 specularEnvironment(vec3 r,float rough){
 float blur=rough*rough;
 float above=smoothstep(-.055-blur,.075+blur,r.y);
 vec3 ground=vec3(.048,.054,.059)+.085*max(0.,1.+r.y);
 vec3 dome=mix(vec3(1.08,1.04,.99),vec3(.21,.375,.62),smoothstep(0.,.83,r.y));
 vec3 radiance=mix(ground,dome,above)*skyRGB;
 if(studioStrength>0.){
  float side=abs(dot(r,vec3(.916,0.,.401)));
  float panel=1.-smoothstep(.052,.068+blur*.34,abs(side-.69));
  float rim=1.-smoothstep(.011,.026+blur*.34,abs(r.y-.38));
  radiance+=studioStrength*(panel*2.7*max(r.y,0.)+rim*.82)*vec3(1.,.92,.78);
 }
 return mix(radiance,skyRGB*.31,rough*.72);
}
`, Wo = Ho + dd + `
uniform sampler2D pavementMirror;
uniform vec2 mirrorScale,roadWater;
#ifdef CANOPY
uniform sampler2D canopyMap;
#endif
uniform float planarActive,planarLevel;
vec3 pbrShade(int k,vec3 geometric,vec3 v,vec2 uv){
 int i=k-13;
 vec4 base=pbrBase[i],props=pbrSurface[i],layer=pbrLayer[i],opt=pbrOptics[i];
 float metal=props.x,scale=props.y,relief=props.z,age=props.w;
 float rough=base.a,wet=layer.x,coat=layer.z,coatR=layer.w;
 vec3 albedo=mat.rgb*base.rgb;
 bool road=k==13||k==14;
 bool leaf=k==19;
 vec2 q=uv*scale;
 vec2 footprint=fwidth(q);
 float fineDetail=1.-smoothstep(.006,.085,max(footprint.x,footprint.y));
 bool detailed=fine>.5&&clipWater< -10.;
 vec3 sampleData=texture2D(surfaceMap,q).rgb;
 float pattern=sampleData.b;
 vec2 grainNormal=sampleData.rg*2.-1.;
 float film=0.;
 vec3 n=geometric;
 if(road){
   float coverage=layer.y;
   if(roadWater.x>=0.){wet=roadWater.x;coverage=roadWater.y;}
   #ifdef URBAN
   // Metre coordinates are authored in each road's local frame.
   vec3 wear=texture2D(urbanMap,st/8.6).rgb;
   float lane=abs(st.x);
   float tracks=1.-smoothstep(.11,.48,abs(abs(lane-1.91)-.735));
   float edge=smoothstep(4.72,5.76,lane);
   float tire=tracks*(.15+.33*wear.g);
   float slick=smoothstep(.62,.89,wear.g);
   float grime=urbanWeights.y;
   albedo*=1.-grime*clamp(tire+.36*slick+.62*wear.b+.15*edge,.0,.85);
   albedo+=vec3(.056,.036,.016)*edge*wear.g*grime;
   wet*=1.-grime*.44*(1.-wear.g);
   rough+=grime*(.14*wear.b-.105*slick-.09*tire);
   #endif
   float water=texture2D(surfaceMap,q*.27).b;
   float wetEdge=water+.105*(pattern-.5);
   float aa=max(.026,fwidth(wetEdge)*.64);
   film=smoothstep(1.-coverage-aa,1.-coverage+aa,wetEdge)*smoothstep(0.,.06,coverage)*wet;
   float gravel=dot(grainNormal,vec2(.42,-.65));
   float pits=smoothstep(.34,.56,abs(gravel));
   albedo*=max(.16,.86+gravel*.83+pattern*.34-pits*age*.68);
   rough+=age*gravel*.18;
   n=bump(n,grainNormal*(.71-.69*film)*relief);
 }else if(k==15){
   // Metallic flake is filtered out before it becomes subpixel.
   float flakes=abs(grainNormal.x-grainNormal.y)*fineDetail;
   albedo*=.86+flakes*.41+age*(pattern-.62)*.7;
   n=bump(n,grainNormal*relief*.10);
   rough+=age*(.7-.45*pattern)*.32;
 }else if(k==17){
   float brush=detailed?texture2D(surfaceMap,q*vec2(.13,2.7)).r-.5:grainNormal.x*.18;
   float oxide=age*smoothstep(.43,.72,pattern+brush*.17);
   metal*=1.-oxide;
   albedo=mix(albedo*(1.+brush*.36),vec3(.18,.056,.022),oxide);
   rough+=oxide*.28+brush*.08;
   n=bump(n,vec2(.08*grainNormal.x,brush*.52)*relief);
 }else if(k==18){
   #ifdef URBAN
   vec3 erosion=texture2D(urbanMap,uv/6.35).rgb;
   float vertical=1.-abs(geometric.y);
   float foot=1.-smoothstep(.12,1.5,P.y+.41*(erosion.g-.5));
   float runs=smoothstep(.52,.88,erosion.r)*(.48+.52*erosion.g);
   float dirt=vertical*(.39*runs+.42*foot);
   dirt+=.38*erosion.b+.37*smoothstep(.54,.94,erosion.g);
   // Roof bleaching and flaking road paint use the same filtered atlas.
   float chips=smoothstep(.56,.82,erosion.g+.12*(pattern-.5));
   float fade=clamp(dirt*urbanWeights.x,0.,.84);
   if(P.y<.04&&geometric.y>.9)fade=urbanWeights.y*(.54*chips+.34*erosion.b+.095);
   albedo*=1.-vec3(.92,.97,1.)*fade;
   rough+=.11*fade;
   if(st.y>=2.&&vertical>.9){
     bool brick=st.y<4.;
     vec2 block=uv/(brick?vec2(.27,.088):vec2(1.2,.54));
     vec2 pitch=fwidth(block);
     float resolved=1.-smoothstep(.22,1.,max(pitch.x,pitch.y));
     block.x+=mod(floor(block.y),2.)*.5;
     float joint=grout(block,brick?.066:.019);
     float tint=fract(dot(fract(floor(block)*vec2(.1031,.11369)),vec2(37.7,67.3)));
     albedo*=mix(vec3(1.),mix(brick?vec3(1.04,.84,.72):vec3(1.),vec3(.62),joint)
         *(.88+.24*tint),resolved);
     rough+=.12*joint*resolved;
   }
   #endif
   float streak=detailed?texture2D(surfaceMap,q*vec2(1.34,.26)).b:pattern;
   float holes=smoothstep(.52,.69,dot(grainNormal,grainNormal));
   albedo*=max(.16,.76+pattern*.4+age*((streak-.44)*.82-.55*holes));
   n=bump(n,grainNormal*.62*relief);
 }else if(leaf){
   #ifdef URBAN
   float mottling=texture2D(urbanMap,(P.xz+P.y*.31)*.48).g;
   albedo*=mix(vec3(.51,.68,.56),vec3(1.25,1.12,.81),mottling);
   #endif
   float mid=abs(st.x-.5);
   float blade=st.y;
   #ifdef CANOPY
   if(st.y<-.5){
     blade=-st.y-1.;
     float pinna=blade*23.-mid*2.6;
     float weight=1.-smoothstep(.37,1.08,fwidth(pinna));
     float ridge=abs(fract(pinna)-.5);
     if(detailed&&ridge>.50-weight*mid*.42&&mid>.055)discard;
     albedo*=1.+weight*(.19-.78*ridge);
   }else if(st.y>1.5){
     blade=st.y-2.;
     // Leaf cutouts converge to the uncut crown as the footprint grows.
     vec2 tile=(uv+vec2(P.y*.37,P.x*.21+P.z*.28))*.66;
     vec3 leaves=texture2D(canopyMap,tile).rgb;
     vec2 dx=fwidth(tile);
     float weight=1.-smoothstep(.022,.135,max(dx.x,dx.y));
     if(detailed&&leaves.r<.41*weight)discard;
     albedo*=mix(1.,.41+1.05*leaves.g,weight);
     grainNormal+=vec2(leaves.b-.5,leaves.g-.45)*6.*weight;
   }
   #endif
   float w=max(.001,fwidth(st.x));
   float rib=1.-smoothstep(.015,.026+w,mid);
   float wave=(blade-mid*.24)*120.;
   float veins=sin(wave)*(1.-smoothstep(.7,3.1,fwidth(wave)));
   albedo*=.68+blade*.42+rib*.33+veins*.081+pattern*.26;
   albedo=mix(albedo,vec3(.34,.16,.025),age*smoothstep(.62,1.,blade+pattern*.17));
   n=bump(n,relief*(grainNormal*.085+vec2(veins*.07,0.)));
 }
 albedo*=mix(1.,.51,wet);
 rough=mix(rough,max(.09,rough*.49),wet);
 rough=mix(rough,.064,film);
 float variance=detailed?min(.08,.08*(dot(dFdx(geometric),dFdx(geometric))+dot(dFdy(geometric),dFdy(geometric)))):.003;
 rough=clamp(sqrt(rough*rough+variance+(.012-.011*film)*(1.-fineDetail)),.055,1.);
 coatR=clamp(sqrt(coatR*coatR+variance),.055,1.);
 float nv=max(.001,dot(n,v)),nl=sat(dot(n,light));
 vec3 h=normalize(v+light);
 float nh=sat(dot(n,h)),vh=sat(dot(v,h));
 float dielectric=mix(opt.y,.0204,film);
 vec3 f0=mix(vec3(dielectric),albedo,metal);
 vec3 F=schlick(f0,vh);
 float sunlight=shadow(P+geometric*.018)*sunPower;
 vec3 direct=solarTint()*sunlight;
 vec3 diffuse=albedo*(1.-metal);
 vec3 directBRDF=diffuse*(1.-F)+F*specularDV(nh,nl,nv,rough);
 vec3 reflected=reflect(-v,n);
 vec3 env=specularEnvironment(reflected,rough);
 if(road&&planarActive>.5&&abs(P.y-planarLevel)<.035&&geometric.y>.98){
   vec2 coord=gl_FragCoord.xy/(viewScale*resolution);
   coord.y=1.-coord.y;
   coord+=grainNormal*relief*mix(.021,.001,film)*fineDetail;
   vec3 mirrorLight=readLight(texture2D(pavementMirror,clamp(coord,.002,.998)*mirrorScale).rgb);
   #ifdef URBAN
   // Reflections break up on wet aggregate and sharpen on standing water.
   if(detailed&&wet>.05){
     vec2 spread=vec2(.004,.009)*rough*(1.-film);
     vec3 soft=readLight(texture2D(pavementMirror,clamp(coord+spread,.002,.998)*mirrorScale).rgb)
       +readLight(texture2D(pavementMirror,clamp(coord-spread,.002,.998)*mirrorScale).rgb);
     mirrorLight=.5*mirrorLight+.25*soft;
   }
   #endif
   env=mix(env,mirrorLight,sat(film+.78*wet*(1.-rough)));
 }
 #ifdef LOCAL_RADIANCE
 else if(road||k==15||k==17){
  float probeR=k==15?mix(rough,coatR,coat):rough;
  env=localReflection(reflected,probeR,env);
 }
 #endif
 vec3 giLight=skyRGB*skyTint*(.19+.33*max(n.y,0.));
 if(gi>.5){
   vec3 pos=(P+.13*geometric-vec3(0.,roomSize.y*.5,0.))/extent+.5;
   vec3 bounce=texture(probes,pos).rgb;
   if(directionality>0.&&detailed)bounce*=clamp(1.+directionality*dot(texture(momentMap,pos).xyz*2.-1.,n),.48,1.62);
   giLight+=bounce*bounceStrength*probeTint;
 }
 float ao=1.;
 if(occlusion>.5)ao=mix(.36,1.,smoothstep(.14,.88,texture(openSky,(P+.17*geometric)/roomSize+vec3(.5,0.,.5)).r));
 float contact=1.;
 #ifdef GROUND_CONTACT
 if(P.y<.52){
   vec2 p=P.xz*contactSettings.x;
   float fade=(1.-smoothstep(.44,.5,max(abs(p.x),abs(p.y))))*(1.-smoothstep(.21,.52,P.y));
   contact=mix(1.,texture2D(contactMap,p+.5).r,fade*contactSettings.y);
   // Keep direct light at open edges while anchoring dark tyre contacts.
   direct*=mix(.58,1.,contact);
 }
 #endif
 vec3 indirect=(diffuse*giLight*ambient*ao+env*schlick(f0,nv)*(1.-rough*.71))*contact;
 vec3 lit=indirect+direct*nl*directBRDF;
 if(coat>.001){
   float Fc=coat*(.04+.96*pow5(1.-nv));
   bool separateCoat=detailed;
   #ifdef LOCAL_RADIANCE
   separateCoat=separateCoat&&k!=15&&!road;
   #endif
   vec3 sheen=separateCoat?specularEnvironment(reflected,coatR):env;
   lit=lit*(1.-Fc)+Fc*sheen*(1.-coatR*.58);
   lit+=direct*nl*coat*(.04+.96*pow5(1.-vh))*specularDV(nh,nl,nv,coatR);
 }
 if(leaf)lit+=albedo*opt.x*direct*max(0.,dot(-n,light))*.78;
 #ifdef URBAN
 if(k==17&&st.x>=2.&&detailed&&urbanWeights.z>0.&&distance(P,cameraPosition)<61.)
   lit=roomBehindPane(geometric,v,env,lit,nv);
 #endif
 return lit;
}
`, pd = Ho + `
void main(){
 if(P.y<clipWater)discard;
 vec3 v=normalize(cameraPosition-P),n=normalize(N);
 vec4 b=pbrBase[3],s=pbrSurface[3],o=pbrOptics[3];
 vec2 uv=(abs(n.x)>.7?P.zy:P.xy)*s.y;
 vec3 dust=texture2D(surfaceMap,uv).rgb;
 n=normalize(n+vec3(dust.x-.5,dust.y-.5,0.)*s.z*.15);
 float nv=abs(dot(n,v));
 float F=o.y+(1.-o.y)*pow5(1.-nv);
 float opacity=clamp(1.-o.x*(1.-F)+s.w*dust.b*.22+b.w*.12,.015,1.);
 vec3 env=specularEnvironment(reflect(-v,n),b.w);
 #ifdef LOCAL_RADIANCE
 env=localReflection(reflect(-v,n),b.w,env);
 #endif
 float alpha=sat(F/opacity);
 vec3 color=mix(b.rgb*mat.rgb*(skyRGB*.55+.08),env,alpha);
 vec3 h=normalize(v+light);
 float nl=sat(dot(n,light));
 color+=solarTint()*sunPower*nl*shadow(P)*o.y*specularDV(sat(dot(h,n)),nl,nv,b.w)/opacity;
 gl_FragColor=vec4(storeLight(haze(color,P)),opacity);
}
`;
async function md(i, e) {
  const t = new Uint8Array(await (await fetch(i)).arrayBuffer());
  if (t.length !== e[0] * e[1] * e[2] * 4)
    throw Error("光照数据尺寸不符");
  const n = new Zr(t, ...e);
  return n.magFilter = n.minFilter = 1006, n.needsUpdate = !0, n;
}
function gd() {
  let i = 84211;
  const e = new Uint8Array(256 * 256 * 4);
  for (let n = 0; n < e.length; n++)
    i = Math.imul(i, 1664525) + 1013904223 >>> 0, e[n] = i >>> 24;
  const t = new es(e, 256, 256);
  return t.wrapS = t.wrapT = 1e3, t.magFilter = 1006, t.minFilter = 1008, t.generateMipmaps = !0, t.needsUpdate = !0, t;
}
function vd(i, e, t, n, r) {
  const s = Math.ceil(0.53 * r.length()), o = new Oo(
    -s,
    s,
    s,
    -s,
    0.1,
    3 * s
  ), a = new Dt(n, n, {
    depthTexture: new rr(n, n)
  });
  a.depthTexture.compareFunction = 515, a.depthTexture.minFilter = a.depthTexture.magFilter = 1006;
  const l = new st({
    side: 2,
    vertexShader: `attribute vec4 surface;varying float kind;
 void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: "varying float kind;void main(){if(abs(kind-5.)<.1 || abs(kind-7.)<.1 || abs(kind-16.)<.1)discard;gl_FragColor=vec4(1.);}"
  }), c = new ht(e.geometry, l), u = new Ye();
  function h() {
    o.position.copy(t).normalize().multiplyScalar(1.5 * s), o.position.y += r.y * 0.5, o.lookAt(0, r.y * 0.5, 0), o.updateMatrixWorld(), u.multiplyMatrices(o.projectionMatrix, o.matrixWorldInverse);
    const f = i.getRenderTarget();
    i.setRenderTarget(a), i.render(c, o), i.setRenderTarget(f);
  }
  return h(), {
    target: a,
    matrix: u,
    update: h,
    dispose() {
      l.dispose(), a.dispose();
    }
  };
}
function _d() {
  const t = new Uint8Array(262144), n = new Float32Array(65536);
  let r = 793;
  const s = () => (r = Math.imul(r, 16807) >>> 0, r / 4294967296);
  for (const c of [32, 16, 8, 4]) {
    const u = 256 / c, h = Float32Array.from({ length: u * u }, s), f = (g, v) => h[g % u + v % u * u], d = (g) => g * g * (3 - 2 * g);
    for (let g = 0; g < 256; g++)
      for (let v = 0; v < 256; v++) {
        const m = Math.floor(v / c), p = Math.floor(g / c), E = d(v / c - m), M = d(g / c - p);
        n[v + g * 256] += ((f(m, p) * (1 - E) + f(m + 1, p) * E) * (1 - M) + (f(m, p + 1) * (1 - E) + f(m + 1, p + 1) * E) * M) * Math.pow(c / 32, 0.91);
      }
  }
  const o = (c, u) => n[(c & 255) + (u & 255) * 256], a = (c) => Math.max(0, Math.min(255, 128 + 1280 * c));
  for (let c = 0; c < 256; c++)
    for (let u = 0; u < 256; u++) {
      const h = 4 * (u + c * 256);
      t[h] = a(o(u + 1, c) - o(u - 1, c)), t[h + 1] = a(o(u, c + 1) - o(u, c - 1)), t[h + 2] = 255 * Math.pow(Math.max(0, 1 - Math.abs(o(u, c) - 1) * 4), 4), t[h + 3] = 255;
    }
  const l = new es(t, 256, 256);
  return l.magFilter = 1006, l.minFilter = 1008, l.generateMipmaps = !0, l.wrapS = l.wrapT = 1e3, l.needsUpdate = !0, l;
}
async function $n(i) {
  const e = await new El().loadAsync(i);
  return e.wrapS = e.wrapT = 1e3, e.minFilter = 1008, e.colorSpace = "", e;
}
async function xd(i) {
  let e = new Uint8Array([255]), t = [1, 1, 1];
  if (typeof DecompressionStream < "u") {
    const r = await fetch(i);
    if (!r.ok || !r.body) throw new Error("无法读取遮蔽场");
    const s = r.body.pipeThrough(new DecompressionStream("gzip")), o = await new Response(s).arrayBuffer();
    if (o.byteLength !== 8192 * 256) throw new Error("遮蔽场尺寸错误");
    e = new Uint8Array(o), t = [128, 64, 256];
  }
  const n = new Zr(e, ...t);
  return n.format = 1028, n.minFilter = n.magFilter = 1006, n.needsUpdate = !0, n;
}
const Xo = {
  plain: 0,
  plaster: 1,
  tile: 2,
  deck: 3,
  metal: 4,
  glass: 5,
  lamp: 6,
  print: 7,
  wood: 8,
  skylight: 9,
  gilt: 10,
  grate: 11,
  ring: 12
};
async function yd(i, e = !1) {
  const [t, n] = e ? [null, null] : await Promise.all([
    $n(i.age),
    $n(i.relief)
  ]), r = gd();
  return {
    uniforms: {
      ageMap: { value: t },
      reliefMap: { value: n },
      signMap: { value: i.sign ?? null },
      grain: { value: r },
      finishStyles: {
        value: Array.from({ length: 13 }, () => new Qe(1, 1, 1, 0))
      },
      finishControls: {
        value: new D(
          i.wetness ?? 1,
          i.reliefStrength ?? 1,
          i.roughnessBias ?? 0
        )
      },
      textureMeters: {
        value: new be(...i.textureMeters ?? [2.48, 2.17])
      },
      weather: { value: i.weathering ?? 1 },
      tileScale: {
        value: new be(...i.tileMeters ?? [0.16, 1 / 2.72])
      }
    },
    filter(s) {
      const o = Math.max(1, Math.floor(s));
      for (const a of [t, n, i.sign])
        a && a.anisotropy !== o && (a.anisotropy = o, a.needsUpdate = !0);
    },
    dispose() {
      t?.dispose(), n?.dispose(), r.dispose(), i.sign?.dispose();
    }
  };
}
const os = `
vec3 bump(vec3 n,vec2 slope){
 vec3 a=abs(n);
 vec3 d=a.y>.7?vec3(slope.x,0.,slope.y):a.x>.7?vec3(0.,slope.y,slope.x):vec3(slope,0.);
 return normalize(n+d-n*dot(d,n));
}
`, Md = `
uniform sampler2D signMap,reliefMap,ageMap;
uniform vec2 tileScale,textureMeters;
uniform vec3 finishControls;
uniform vec4 finishStyles[13];
uniform float weather;
` + os + `
// Smooth masonry across the mip transition instead of dropping mortar
// when one pixel spans several tiles.
float checker(vec2 q){
 vec2 w=max(fwidth(q),vec2(.001));
 vec2 l=abs(fract((q-.5*w)*.5)*2.-1.);
 vec2 r=abs(fract((q+.5*w)*.5)*2.-1.);
 vec2 m=(r-l)/w;
 return .5-.5*m.x*m.y;
}

struct Finish {vec3 albedo;vec3 normal;float rough;float wet;float wear;float grit;float variation;};
Finish getFinish(int k,vec3 n,vec2 uv){
 vec3 ax=abs(n);
 vec3 albedo=mat.rgb;
 vec2 wallUV=uv/textureMeters.x;
 // Derivatives of the world position stay continuous at projection-axis seams.
 vec2 footprint=vec2(length(dFdx(P)),length(dFdy(P)));
 float span=max(footprint.x,footprint.y);
 float micro=1.-smoothstep(.013,.135,span);
 vec3 stone=texture2D(reliefMap,wallUV).rgb;
 vec2 ageUV=k==8?(ax.y>.7?P.zx:P.zy)/2.06:uv/textureMeters.y;
 vec3 damage=texture2D(ageMap,ageUV).rgb;
 vec4 fleck=texture2D(grain,uv*.39);
 bool fullDetail=fine>.5&&clipWater< -10.;
 float f=fullDetail?.58*noise(uv*1.14)+.42*stone.b:.29+.42*stone.b;
 float grit=fleck.r;
 float grime=fullDetail?noise(uv*vec2(5.1,.49)):fleck.g;
 float wear=weather*smoothstep(.49,.71,f*.51+grime*.28+grit*.21);
 float rough=.72, wet=0.;
 vec2 relief=(stone.rg*2.-1.)*finishControls.y*(.36+.64*micro);
 float baseDamp=1.-smoothstep(.15,1.2,P.y+.34*(f-.5));
 if(k==12){
   float local=abs(fract(st.x*4.+.5)-.5);
   float fw=clamp(fwidth(st.x)*2.,.001,.12);
   float stripe=1.-smoothstep(.104-fw,.104+fw,local);
   albedo=mix(albedo,vec3(.89,.81,.64),stripe);
   float scuff=weather*sat(damage.r+smoothstep(.56,.75,f)*.6);
   albedo=mix(albedo,vec3(.38,.19,.088),scuff*.7);
   albedo*=.73+.34*stone.b+.16*grit;
   rough=.54+scuff*.27;
 }else if(k==1||k==7){
   float streak=smoothstep(.43,.78,grime)*smoothstep(.11,.69,f);
   float broken=weather*sat(damage.r*(.45+1.8*wear)+wear*.39);
   float fissure=1.-smoothstep(.24,.41,stone.b);
   albedo=mix(albedo,vec3(.235,.176,.108)*(.47+stone.b),broken);
   albedo*=1.+weather*(.9*(stone.b-.44)-.34*streak-.37*fissure);
   n=bump(n,relief*(.56+broken*1.2));
   if(k==7){
    float ink=texture2D(signMap,st).a;
    albedo=mix(vec3(.64,.54,.39)*(.65+f*.6),albedo,ink*(1.-.48*wear));
   }
 }else if(k==2||k==3){
   vec2 t=uv/(k==2?tileScale.x:tileScale.y);
   vec2 width=fwidth(t);
   float farFade=smoothstep(.20,.87,max(width.x,width.y));
   vec2 cell=fract(t)-.5;
   vec2 dist=.5-abs(cell);
   float edge=min(dist.x,dist.y);
   float id=mix(texelFetch(grain,ivec2(floor(t))&255,0).g,.5,farFade);
   float seam=grout(t,.029);
   float chip=micro*weather*smoothstep(.60,.79,.36*grit+.25*grime+.39*id+damage.r*.22)
              *(1.-smoothstep(.02,.155,edge))*(1.-farFade);
   if(k==3){
    albedo=mix(vec3(.082,.145,.141),vec3(.56,.476,.321),checker(t));
    if(all(lessThan(abs(P.xz),basin.xy)))albedo=vec3(.09,.31,.33);
   }
   albedo*=.76+id*.45;
   wet=sat(finishControls.x*smoothstep(.31,.62,.57*f+.43*grime+.08*baseDamp));
   float deposits=weather*(.21*baseDamp+.24*wear);
   float scale=weather*smoothstep(.48,.79,grime*.56+f*.44+.13*baseDamp);
   albedo=mix(albedo,vec3(.36,.32,.21),scale*(.08+.31*seam+.16*baseDamp));
   albedo*=vec3(1.-deposits,1.-deposits*.82,1.-deposits*.9);
   albedo=mix(albedo,vec3(.12,.102,.07)*(.45+stone.b),sat(chip+.88*seam));
   albedo*=.92+.16*grit+.41*(stone.b-.43);
   rough=clamp(.38+.18*f-.27*wet+seam*.18+chip*.38,.16,.87);
   vec2 bevel=sign(cell)*(1.-smoothstep(vec2(.004),vec2(.065),dist))*(1.-farFade);
   n=bump(n,bevel*.19+relief*(.15+.45*chip)+vec2(id-.5,f-.43)*.058);
 }else if(k==4||k==10){
   float oxide=weather*sat(smoothstep(.78,.92,damage.g)*(.35+.65*grime)+damage.r*.64+.25*wear);
   wear=oxide;
   rough=clamp(.139+.42*oxide+.12*stone.b,.15,.76);
   albedo=mix(albedo,vec3(.18,.052,.014)*(.65+stone.b),oxide);
   n=bump(n,relief*(.11+.74*oxide));
 }else if(k==8){
   // Sun-bleached board edges and abrasion around the hardware.
   float boundary=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
   float rub=(1.-smoothstep(.0,.072,boundary))*(.24+.76*grit);
   albedo*=.12+2.31*damage.b;
   albedo=mix(albedo,vec3(.58,.364,.195),weather*rub*.52);
   albedo=mix(albedo,vec3(.25,.178,.109)*damage.b,wear*.88);
   rough=.43+wear*.29;
 }else {
   albedo*=.72+.38*stone.b+.15*grit;
   albedo=mix(albedo,vec3(.155,.103,.058),damage.r*weather*.48);
 }
 if(k==11){
   float slat=smoothstep(.22,.3,abs(fract(P.z/.085)-.5));
   albedo*=mix(.1+.9*slat,.54,smoothstep(.02,.12,fwidth(P.z)));
 }

 // Preserve specular energy as the microgeometry becomes subpixel.
 float variance=fullDetail?min(.12,.11*(dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n)))):.008;
 vec4 style=finishStyles[clamp(k,0,12)];
 albedo*=style.rgb;
 rough=clamp(sqrt(rough*rough+variance+(1.-micro)*.018)+finishControls.z+style.w,.13,.985);
 return Finish(albedo,n,rough,wet,wear,grit,f);
}
`;
function Sd(i, e) {
  const t = e.map((r) => {
    const s = Math.hypot(...r);
    if (!s || !Number.isFinite(s)) throw Error("无效的 GI 光线方向");
    const o = 1 - (i[0] * r[0] + i[1] * r[1] + i[2] * r[2]) / s;
    return 1 / Math.max(1e-4, o) ** 2;
  }), n = t.reduce((r, s) => r + s, 0);
  return t.map((r) => r / n);
}
function bd(i, e, t) {
  const { color: n, moment: r } = t;
  for (let s = 0; s < n.length; s += 4) {
    let o = 0, a = 0, l = 0, c = 0, u = 0, h = 0, f = 0;
    for (let d = 0; d < i.length; d++) {
      const g = i[d], v = e[d], m = g.color[s] * v[0], p = g.color[s + 1] * v[1], E = g.color[s + 2] * v[2], M = 0.2126 * m + 0.7152 * p + 0.0722 * E;
      o += m, a += p, l += E, c += M * g.moment[s], u += M * g.moment[s + 1], h += M * g.moment[s + 2], f += M;
    }
    n[s] = Math.min(255, Math.round(o)), n[s + 1] = Math.min(255, Math.round(a)), n[s + 2] = Math.min(255, Math.round(l)), n[s + 3] = 255, r[s] = f ? Math.round(c / f) : 128, r[s + 1] = f ? Math.round(u / f) : 128, r[s + 2] = f ? Math.round(h / f) : 128, r[s + 3] = 255;
  }
}
async function Ed(i) {
  const e = i.daylight;
  if (e && (!i.direction || !e.suns.length))
    throw Error("昼夜 GI 需要方向探针和太阳采样");
  const t = (l) => md(l, i.size), [n, r, ...s] = await Promise.all([
    t(i.url),
    i.direction ? t(i.direction) : null,
    ...e ? [e.lamps, ...e.suns].flatMap((l) => [
      t(l.url),
      t(l.direction)
    ]) : []
  ]), o = [], a = (l) => l.image.data;
  if (e && r) {
    o.push({
      color: a(n).slice(),
      moment: a(r).slice()
    });
    for (let l = 0; l < s.length; l += 2)
      o.push({ color: a(s[l]), moment: a(s[l + 1]) });
  }
  return {
    bounce: n,
    direction: r,
    update(l) {
      if (!e || !r) return;
      const c = Sd(l.sun, [
        ...e.suns.map((f) => f.sun),
        ...e.occluded ?? []
      ]), u = l.lamps, h = [
        l.sky,
        [u, u, u],
        ...c.slice(0, e.suns.length).map((f) => l.solar.map((d) => f * d))
      ];
      bd(o, h, {
        color: a(n),
        moment: a(r)
      }), n.needsUpdate = r.needsUpdate = !0;
    },
    dispose() {
      n.dispose(), r?.dispose();
      for (const l of s) l.dispose();
    }
  };
}
function Up(i, e, t, n, r = []) {
  const s = (o) => ({
    url: i + o + ".rgb",
    direction: i + o + ".dir"
  });
  return {
    ...s(""),
    size: e,
    extent: t,
    daylight: {
      occluded: r,
      lamps: s("-lamps"),
      suns: n.map((o, a) => ({ sun: o, ...s("-sun" + a) }))
    }
  };
}
const qo = `
uniform sampler2D meterMap;
uniform vec3 meterTime;
uniform float autoMeter;
float adaptedEV(){
 vec4 pair=texture2D(meterMap,vec2(.5));
 vec2 stops=8.*(pair.rb+pair.ga/255.)-4.;
 float duration=stops.x<stops.y?meterTime.y:meterTime.z;
 float t=min(meterTime.x/duration,1.);
 return mix(stops.x,stops.y,(1.-exp(-4.*t))/.98168436);
}
`;
function Td() {
  const i = [0, 1].map(
    () => new Dt(1, 1, {
      depthBuffer: !1,
      minFilter: 1003,
      magFilter: 1003
    })
  ), e = {
    autoMeter: { value: 0 },
    meterMap: { value: i[1].texture },
    meterTime: { value: new D(0, 0.55, 0.21) }
  }, t = new st({
    uniforms: {
      ...e,
      source: { value: null },
      scale: { value: new be() },
      limits: { value: new be() },
      packedLight: { value: 0 },
      first: { value: 1 }
    },
    vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: qo + `
 uniform sampler2D source;
 uniform vec2 scale,limits;
 uniform float packedLight,first;
 vec2 packEV(float ev){
   float x=clamp(ev*.125+.5,0.,1.)*255.;
   return vec2(floor(x)/255.,fract(x));
 }
 void main(){
   float sum=0.,weights=0.;
   for(int j=0;j<7;j++)for(int i=0;i<9;i++){
     vec2 p=(vec2(float(i),float(j))+.5)/vec2(9.,7.);
     vec4 tap=texture2D(source,p*scale);
     vec3 c=packedLight>.5?tap.rgb*tap.rgb*8.:tap.rgb;
     // Bound specular outliers and omit the water mask in the dry cache.
     float w=smoothstep(.5,1.,tap.a)*exp(-6.*dot(p-.5,p-.5));
     float l=dot(c,vec3(.2126,.7152,.0722));
     sum+=w*log2(clamp(l,.018,2.8));weights+=w;
   }
   float key=weights>.1?sum/weights:log2(.16);
   float target=clamp(.65*(log2(.16)-key),limits.x,limits.y);
   float start=first>.5?target:adaptedEV();
   gl_FragColor=vec4(packEV(start),packEV(target));
 }`,
    depthTest: !1,
    depthWrite: !1
  }), n = new ht(new sn(2, 2), t);
  n.frustumCulled = !1;
  let r = 0, s = !1, o = !1;
  const a = e.meterTime.value;
  function l() {
    s = o = !1, e.autoMeter.value = 0;
  }
  return {
    uniforms: e,
    reset: l,
    get pending() {
      return o;
    },
    step(c) {
      o && (a.x += Math.max(0, c), a.x >= Math.max(a.y, a.z) && (o = !1));
    },
    measure(c, u, h, f, d, g) {
      if (!g?.autoExposure) {
        l();
        return;
      }
      const v = t.uniforms;
      v.source.value = h, v.scale.value.copy(f), v.packedLight.value = d, v.limits.value.set(g.minEV, g.maxEV), v.first.value = s ? 0 : 1;
      const m = c.getRenderTarget();
      c.setRenderTarget(i[r]), c.render(n, u), c.setRenderTarget(m), e.autoMeter.value = 1, e.meterMap.value = i[r].texture, a.set(0, g.brighten, g.darken), o = s, s = !0, r = 1 - r;
    },
    dispose() {
      n.geometry.dispose(), t.dispose();
      for (const c of i) c.dispose();
    }
  };
}
const mo = {
  neutral: {
    shadows: [1, 1, 1],
    highlights: [1, 1, 1],
    shoulder: 0,
    vignette: 0
  },
  coast: {
    shadows: [0.79, 1.01, 1.13],
    highlights: [1.105, 1.016, 0.878],
    shoulder: 0.44,
    vignette: 0.28
  },
  amber: {
    shadows: [0.88, 0.94, 1.06],
    highlights: [1.21, 0.976, 0.78],
    shoulder: 0.54,
    vignette: 0.36
  }
};
function wd(i = {}) {
  const e = {
    filmShadow: { value: new D(1, 1, 1) },
    filmSun: { value: new D(1, 1, 1) },
    filmControls: { value: new D(1, 0, 0) },
    filmViewport: { value: new be(1, 1) },
    balance: { value: new D(1, 1, 1) },
    grade: { value: new be(1, 1) }
  };
  function t(n) {
    const { balance: r, contrast: s, saturation: o } = n;
    if (n.film !== void 0 && !Object.hasOwn(mo, n.film))
      throw Error("Unknown film look");
    if (n.filmIntensity !== void 0) {
      if (!Number.isFinite(n.filmIntensity) || !(n.filmIntensity >= 0 && n.filmIntensity <= 1))
        throw Error("Invalid film strength");
      e.filmControls.value.x = n.filmIntensity;
    }
    if (n.film !== void 0) {
      const a = mo[n.film];
      e.filmShadow.value.fromArray(a.shadows), e.filmSun.value.fromArray(a.highlights), e.filmControls.value.y = a.shoulder, e.filmControls.value.z = a.vignette;
    }
    r && e.balance.value.set(...r), s !== void 0 && (e.grade.value.x = s), o !== void 0 && (e.grade.value.y = o);
  }
  return t(i), { uniforms: e, apply: t };
}
function jr(i) {
  return qo + `
varying float displayGain;
` + i.replace(
    "void main(){",
    "void main(){displayGain=autoMeter>.5?exp2(adaptedEV()):1.;"
  );
}
const yi = `
uniform float ev, packedLight, bloom;
uniform vec3 balance;
uniform vec2 grade;
vec3 storeLight(vec3 c){
 c=clamp(c,0.,64.);
 return packedLight>.5?sqrt(c*.125):c;
}
vec3 readLight(vec3 c){return packedLight>.5?c*c*8.:c;}
`, ar = `
varying float displayGain;
uniform vec3 filmShadow,filmSun,filmControls;
uniform vec2 filmViewport;
vec3 displayLight(vec3 light){

 vec3 v=max(light*balance*displayGain*ev-.006,0.);
 if(filmControls.x*filmControls.y>0.){
   float luma=dot(v,vec3(.2126,.7152,.0722));
   vec3 split=mix(filmShadow,filmSun,smoothstep(.042,.65,luma));
   // Luminance-based shoulder maintains hue through bright, warm light.
   vec3 graded=v*split/(1.+filmControls.y*max(luma-.47,0.));
   vec2 uv=gl_FragCoord.xy*filmViewport-.5;
   graded*=1.-filmControls.z*smoothstep(.032,.49,dot(uv,uv));
   v=mix(v,graded,filmControls.x);
 }
 // Soft highlight shoulder with a small desaturation above diffuse white.
 float peak=max(v.r,max(v.g,v.b));
 v=mix(v,vec3(dot(v,vec3(.24,.68,.08))),.17*smoothstep(1.6,6.,peak));
 vec3 film=clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
 vec3 c=mix(vec3(.013,.029,.04),vec3(1.,.972,.942),sqrt(film));
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,grade.y);
 return clamp((c-.42)*grade.x+.42,0.,1.);
}
vec3 sceneColor(vec3 source,vec3 veil){
 return displayLight(readLight(source)+veil);
}
`, Yo = `
uniform vec3 sunRGB, skyRGB, skyDirection;
uniform vec4 weatherSky; // aerosol, cloud, daylight, twilight
uniform float lampScale, useSky;
vec3 skyRadiance(vec3 ray){
 float mu=clamp(dot(ray,skyDirection),-1.,1.);
 float h=max(ray.y,0.);
 float airMass=inversesqrt(h*h+.003);
 vec3 betaR=vec3(.047,.109,.264);
 float betaM=.028*(weatherSky.x-1.);
 float clouds=weatherSky.y;
 vec3 optical=betaR+betaM;
 vec3 trans=exp(-optical*airMass);
 float g=.76;
 float mie=(1.-g*g)/pow(max(.01,1.+g*g-2.*g*mu),1.5);
 vec3 phase=(betaR*(.75+.75*mu*mu)+betaM*mie)/optical;
 vec3 horizon=vec3(1.24,1.14,1.04);
 vec3 c=(1.-trans)*phase*skyRGB*1.67;
 c+=skyRGB*mix(horizon*1.12,vec3(.04,.12,.3),smoothstep(0.,.47,h));
 c+=weatherSky.w*vec3(2.45,.53,.10)*exp(-h*7.)*(.14+.86*pow(max(0.,mu),4.));
 // At low sun angles the long path to the scattering point selectively
 // extinguishes blue light. Limit the forward lobe before the display curve.
 float low=(1.-smoothstep(.015,.36,skyDirection.y))*smoothstep(-.18,.01,skyDirection.y);
 vec3 evening=mix(vec3(1.65,.46,.12),vec3(.11,.16,.32),smoothstep(0.,.64,h));
 evening*=.36+.64*pow(max(mu,0.),3.);
 evening+=min(c,vec3(3.))*vec3(.16,.079,.042);
 c=mix(c,evening,low);
 c=mix(c,skyRGB*(1.05+1.42*h),clouds*.92);
 float radius=length(ray-skyDirection);
 float aa=max(.0004,fwidth(radius)*.55);
 c+=sunRGB*(22.*(1.-smoothstep(.00465-aa,.00465+aa,radius))+.48*exp(-radius*10.));
 return mix(skyRGB*vec3(.09,.15,.2),c,smoothstep(-.23,0.,ray.y));
}
`;
function Ad(i) {
  const e = new st({
    uniforms: i,
    depthWrite: !1,
    depthFunc: 3,
    vertexShader: `varying vec3 direction;
 void main(){
 vec2 xy=(position.xy+vec2(projectionMatrix[2].x,projectionMatrix[2].y))/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
 direction=vec3(xy,-1.)*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
 }`,
    fragmentShader: yi + Yo + `varying vec3 direction;
 uniform sampler2D grain;
 float layer(vec2 x){
   vec2 f=fract(x);
   return texture2D(grain,(floor(x)+f*f*(3.-2.*f)+.5)/256.).r;
 }
 void main(){
   vec3 ray=normalize(direction);
   vec3 c=skyRadiance(ray);
   // A thin cloud layer on the sky dome. Reuse the existing mipmapped noise.
   vec2 q=ray.xz*vec2(2.7,3.5)/(.18+max(0.,ray.y));
   float n=.5*layer(q)+.28*layer(q*2.26)+.15*layer(q*5.3)+.07*layer(q*12.);
   float cloud=smoothstep(.69,.91,n+weatherSky.y*.33)*smoothstep(.008,.12,ray.y);
   float edge=pow(max(0.,dot(ray,skyDirection)),7.);
   vec3 lit=skyRGB*vec3(.67,.71,.8)+sunRGB*(.58+edge*2.);
   c=mix(c,lit,cloud*.74);
   c*=mix(.46,1.,smoothstep(-.18,.1,skyDirection.y));
   gl_FragColor=vec4(storeLight(c),1.);
 }`
  }), t = new gt();
  t.setAttribute(
    "position",
    new ut([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)
  );
  const n = new ht(t, e);
  return n.frustumCulled = !1, n.renderOrder = 10, n;
}
async function Rd(i, e, t, n) {
  const r = t.irradiance, [s, o] = await Promise.all([
    r ? Ed(r) : null,
    t.visibility ? xd(t.visibility) : null
  ]), a = s?.bounce ?? null, l = s?.direction ?? null, c = new D(...t.sun).normalize(), u = new D(...t.room), h = vd(i, e, c, n, u), f = {
    skyDirection: { value: c.clone() },
    sunRGB: { value: new D(1, 1, 1) },
    skyRGB: { value: new D(1, 1, 1) },
    weatherSky: { value: new Qe(2, 0, 1, 0) },
    lampScale: { value: 1 },
    useSky: { value: 0 },
    probeTint: { value: new D(1, 1, 1) },
    openSky: { value: o },
    occlusion: { value: o ? 1 : 0 },
    panel: { value: t.glass ?? null },
    glazing: { value: t.glass ? 1 : 0 },
    windows: {
      value: new Qe(...t.windows ?? [6, 4.6, 2.1, 6.08])
    },
    depthMap: { value: h.target.depthTexture },
    sunMatrix: { value: h.matrix },
    probes: { value: a },
    momentMap: { value: l },
    directionality: { value: l ? t.directionality ?? 1.28 : 0 },
    bounceStrength: { value: t.bounceStrength ?? 0.38 },
    warmth: { value: t.warmth ?? 0 },
    ambient: { value: t.ambient ?? 1 },
    skyTint: {
      value: new D(...t.skyTint ?? [0.44, 0.59, 0.72])
    },
    fogDensity: { value: t.fogDensity ?? 4e-3 },
    light: { value: c },
    roomSize: { value: u },
    extent: { value: new D(...r?.extent ?? t.room) },
    gi: { value: a ? 1 : 0 },
    air: { value: t.shafts ?? 0.45 },
    ev: { value: t.exposure ?? 1.02 },
    sunPower: { value: t.sunPower ?? 5.85 },
    bloom: { value: t.bloom ?? 0.085 },
    softness: { value: (t.shadowRadius ?? 0.54) / n }
  };
  return {
    uniforms: f,
    applySky(d) {
      const { sun: g, sky: v, solar: m, daylight: p, lamps: E, dusk: M, cloud: x, turbidity: T } = d;
      return f.skyDirection.value.set(...g), f.sunRGB.value.set(...m), f.skyRGB.value.set(...v), f.weatherSky.value.set(T, x, p, M), f.lampScale.value = E, f.useSky.value = 1, r?.daylight || f.probeTint.value.set(...v), s?.update(d), m[0] <= 0 || c.distanceToSquared(f.skyDirection.value) < 1e-10 ? !1 : (c.copy(f.skyDirection.value), h.update(), !0);
    },
    restore() {
      h.update();
    },
    dispose() {
      h.dispose(), s?.dispose(), o?.dispose(), t.glass?.dispose();
    }
  };
}
const Cd = Yo + `
uniform vec3 probeTint;
uniform highp sampler2DShadow depthMap;
uniform float fine;
uniform highp sampler3D probes,momentMap;
uniform float directionality,bounceStrength,fogDensity;
uniform vec3 skyTint;
uniform float warmth;
uniform float ambient;
vec3 solarTint(){return sunRGB*vec3(1.+.32*warmth,1.-.1*abs(warmth),1.-.47*warmth);}
uniform mat4 sunMatrix;
uniform vec3 light,extent;
uniform float clipWater,time,air,gi,softness,sunPower,glazing;

uniform highp sampler3D openSky;
uniform float occlusion;
uniform vec3 roomSize;
uniform vec4 windows;
float depthAt(vec3 coord){
 return texture(depthMap,vec3(coord.xy,coord.z-.00038));
}
vec3 shadowUV(vec3 p){return (sunMatrix*vec4(p,1.)).xyz*.5+.5;}
float shadow(vec3 p){
 vec3 q=shadowUV(p);
 if(fine<.5||clipWater> -10.)return depthAt(q);
 vec3 d=vec3(softness,softness,0.)*(.74+1.26*smoothstep(-.45*roomSize.x,.45*roomSize.x,p.x));
 return .25*(depthAt(q+d.xyz)+depthAt(q-d.xyz)+depthAt(q+vec3(d.x,-d.y,0.))+depthAt(q+vec3(-d.x,d.y,0.)));
}
uniform sampler2D panel,scatterMap;
uniform vec2 resolution,viewScale;
uniform sampler2D roomColor;
uniform vec3 basin;
vec2 windowUV(vec3 p){
 return vec2((mod(p.z+.5*roomSize.z,windows.x)-.5*windows.x)/windows.y+.5,(p.y-windows.z)/windows.w);
}
vec3 transmittedGlass(vec2 uv){
 vec3 t=textureLod(panel,uv,2.3).rgb;
 float strength=mix(.42,.98,smoothstep(.36,.66,uv.y));
 return mix(vec3(1.,.82,.57),t*t*1.57,strength);
}
vec3 transmission(vec3 p){
 if(glazing<.5||light.x>=-.001)return vec3(1.,.92,.8);
 vec3 w=p+light*((-.5*roomSize.x-p.x)/light.x);
 vec2 uv=windowUV(w);
 return transmittedGlass(uv);
}
#ifdef URBAN
uniform vec4 urbanWeights;
#endif
vec3 haze(vec3 color,vec3 p){
 #ifdef URBAN
 vec3 ray=p-cameraPosition;
 float d=max(.001,length(ray));
 float low=exp2(-.025*max(0.,(cameraPosition.y+p.y)*.5));
 float path=max(0.,d-24.)*smoothstep(26.,88.,d);
 float forward=max(0.,dot(ray/d,skyDirection));
 forward*=forward;
 float depth=fogDensity*path*(1.+low*(2.+weatherSky.x*.93));
 vec3 airColor=skyRGB*vec3(.31,.365,.428)+sunRGB*(.047+.62*forward*forward*forward);
 vec3 distant=mix(color,airColor,1.-exp(-depth));
 float baseFog=1.-exp(-fogDensity*d);
 return mix(mix(color,vec3(.25,.32,.36)*skyRGB,baseFog),distant,urbanWeights.w);
 #else
 float fog=1.-exp(-fogDensity*distance(p,cameraPosition));
 return mix(color,vec3(.25,.32,.36)*skyRGB,fog);
 #endif
}
float ggx(vec3 n,vec3 v,vec3 l,float rough){
 vec3 h=normalize(v+l);
 float nh=sat(dot(n,h)),nv=sat(dot(n,v)),nl=sat(dot(n,l));
 float a2=pow(rough,4.);
 float den=nh*nh*(a2-1.)+1.;
 float D=a2/(3.14159*den*den);
 float k=(rough+1.)*(rough+1.)*.125;
 float f=.04+.96*pow(1.-sat(dot(v,h)),5.);
 return D*f/max(.00001,4.*(nv*(1.-k)+k)*(nl*(1.-k)+k));
}
`, Pd = `
vec3 shade(Finish m,int k,vec3 geometric,vec3 v){
 vec3 ax=abs(geometric),n=m.normal,albedo=m.albedo;
 float rough=m.rough,wet=m.wet,wear=m.wear,grit=m.grit,f=m.variation;
 vec3 halfRoom=.5*roomSize;
 float sun=shadow(P+.024*geometric);
 // Bound the highlight frequency at distance on thin curved metal.
 rough=max(rough,.16+.34*smoothstep(.02,.57,length(fwidth(geometric))));
 float nl=sat(dot(n,light));
 vec3 probeUV=(P+.13*geometric-vec3(0,halfRoom.y,0))/extent+.5;
 vec3 bounce=texture(probes,probeUV).rgb;
 if(directionality>0.){
    vec3 moment=texture(momentMap,probeUV).xyz*2.-1.;
    bounce*=clamp(1.+directionality*dot(moment,n),.48,1.62);
 }
 float ao=mix(.46,1.,smoothstep(0.,.62,P.y+abs(n.y)));
 ao*=.45+.55*smoothstep(.0,.73,min(halfRoom.x-abs(P.x)+ax.x,halfRoom.z-abs(P.z)+ax.z));
 ao*=.47+.53*smoothstep(0.,1.2,roomSize.y-P.y+ax.y);
 if(basin.x>0. && ax.y>.86 && P.y<.12){
   // Local contact under benches and along raised coping.
   ao*=1.-.75*smoothstep(halfRoom.x-1.44,halfRoom.x-.58,abs(P.x));
   ao*=.7+.3*smoothstep(.02,.3,abs(abs(P.x)-basin.x-.23));
 }
 if(glazing>.5&&(k==1||k==2)){
   ao*=1.-.39*exp(-4.*abs(P.y-windows.z+.05));
   ao*=1.-.45*exp(-3.6*abs(P.y-windows.z-windows.w-.24));
 }
 // Offset into free space to avoid sampling the mesh's own voxel.
 float vis=texture(openSky,(P+.195*geometric)/roomSize+vec3(.5,0.,.5)).r;
 float contact=smoothstep(.17,.91,vis);
 ao*=mix(1.,.24+.76*contact,occlusion);
 float skylight=pow(sat(.85*n.x+.18*n.y+.18),2.)*exp(-.13*(P.x+halfRoom.x));
 vec3 indirect=bounce*gi*bounceStrength*probeTint+skyRGB*(vec3(.012,.018,.026)+skyTint*skylight+vec3(.102,.138,.15)*max(n.y,0.));
 if(glazing<.5&&useSky>.5)indirect+=skyRGB*skyTint*(.14+.31*max(n.y,0.));
 // Cool pool bounce below the sunny opening, warm light from the hanging shades.
 float poolSpill=step(.01,basin.x)*exp(-.67*abs(P.y-1.))*sat(-n.x*sign(P.x))*(1.-smoothstep(basin.y-2.,basin.y+1.,abs(P.z)));
 indirect+=vec3(.017,.124,.121)*poolSpill*gi*skyRGB;
 vec3 radiance=indirect*ambient*albedo*ao;
 if(sun*nl>0.)radiance+=sun*nl*sunPower*solarTint()*transmission(P)*(albedo+ggx(n,v,light,rough));
 if(clipWater < -10. && (k==2||k==3||k==4||k==10)){
  vec3 r=reflect(-v,n);
  float fres=pow(1.-sat(dot(n,v)),4.);
  float window=0.;
  if(glazing>.5&&r.x<-.01){
   vec3 hit=P+r*(-halfRoom.x-P.x)/r.x;
   vec2 w=vec2(mod(hit.z+halfRoom.z,windows.x)-.5*windows.x,max(0.,hit.y-windows.z-.625*windows.w));
   window=(1.-smoothstep(windows.y*.39,windows.y*.555,length(w)))*smoothstep(windows.z-.8,windows.z+.7,hit.y)*(1.-smoothstep(halfRoom.z-1.,halfRoom.z,abs(hit.z)));
  }
  float strip=smoothstep(.0,.26,r.y)*(1.-smoothstep(.3,.46,abs(r.x)))*smoothstep(-.5,.5,r.z);
  if(k==10){
   vec3 alloy=mix(vec3(.62,.28,.065),vec3(.063,.18,.13),.74*wear);
   float glint=pow(max(0.,r.y),12.)+pow(max(0.,r.x),18.);
   radiance+=skyRGB*alloy*(.16+window*1.2+strip+.43*fres+1.45*glint)*(.49+grit*.32+.43*f);
  }else{
   wet=k==4?.62:wet;
   float polished=(k==4?.33:.014)+fres*.36;
   float gloss=(.28+.95*wet)*(.94-.62*rough)*(.43+.57*ao);
   radiance+=skyRGB*vec3(.97,.96,.84)*polished*(.094+window*1.9+strip*.42)*(.67+grit*.41)*gloss;
   if(k==3 && r.x<-.08 && window>.0){
    vec2 hit=windowUV(P+r*(-halfRoom.x-P.x)/r.x);
    vec2 lattice=abs(fract(hit*8.)-.5);
    float sash=1.-smoothstep(.31,.49,max(lattice.x,lattice.y));
    radiance+=skyRGB*textureLod(panel,hit,4.).rgb*sash*window*gloss*(.07+fres*.62);
   }
  }
 }
 if(k==6)radiance=lampScale*vec3(3.16,1.62,.54);
 return radiance;
}
`, Wr = `
attribute vec4 surface;
varying vec4 mat;
varying vec2 st;
varying vec3 P,N;
void main(){
 mat=surface;st=uv;
 P=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 #ifdef OPAQUE_PBR
 // Reject glass here so it produces no fragments in the opaque pass.
 if(abs(surface.w-16.)<.1)gl_Position=vec4(2.,2.,2.,1.);
 #endif
}`, ni = `
varying vec3 P,N;
varying vec2 st;
varying vec4 mat;
uniform sampler2D grain;
float sat(float x){return clamp(x,0.,1.);}
float noise(vec2 q){return texture2D(grain,q/256.).r;}
float fbm(vec2 q){
 return .46*noise(q)+.28*noise(2.13*q)+.16*noise(5.31*q)+.1*noise(11.73*q);
}
float grout(vec2 u,float width){
 // Integrate a periodic mortar strip over the pixel footprint. Its
 // average coverage remains constant even when many tiles fit in a pixel.
 vec2 w=max(fwidth(u),vec2(.0002));
 vec2 x=u-.5*w+width*.5;
 vec2 y=x+w;
 vec2 coverage=((floor(y)-floor(x))*width+min(fract(y),width)-min(fract(x),width))/w;
 coverage=clamp(coverage,0.,1.);
 return 1.-(1.-coverage.x)*(1.-coverage.y);
}
` + yi + Cd;
function Dd(i, e = !1) {
  return ni + (e ? os : Md + Pd) + (i ? Wo : "") + `
void main(){
 if(P.y<clipWater)discard;
 // Alpha zero keeps the underwater backdrop out of the architecture history.
 if(basin.x>0.&&P.y<basin.z){gl_FragColor=vec4(0.);return;}
 vec3 n=normalize(N);
 vec3 v=normalize(cameraPosition-P);
 vec3 ax=abs(n);
 vec2 uv=ax.y>.7?P.xz:ax.x>.7?P.zy:P.xy;

 int k=int(mat.w+.5);
 ${e ? "if(k==6){gl_FragColor=vec4(storeLight(haze(lampScale*vec3(3.16,1.62,.54),P)),1.);return;}" : ""}
 ${i ? `
 if(k>=13&&k<=19){
  gl_FragColor=vec4(storeLight(haze(pbrShade(k,n,v,uv),P)),1.);
  return;
 }` : ""}
 ${e ? "" : Ld}
}`;
}
const Ld = `
 if(k==5||k==9){
   vec2 q=k==5?windowUV(P):vec2(P.x/7.76+.5,fract((P.z+.5*roomSize.z)/windows.x));
   vec3 pane=glazing>.5?texture2D(panel,q).rgb:vec3(1.);
   vec3 colored=skyRGB*pane*pane*vec3(1.53,1.61,1.65);
   if(k==5){
    float clear=1.-smoothstep(.42,.64,q.y);
    float trees=smoothstep(.38,.72,(fine>.5?fbm(uv*.69):noise(uv*.69))+.32*(3.55-P.y));
    vec3 sky=mix(useSky>.5?skyRadiance(-v):vec3(2.5,2.42,1.94),skyRGB*vec3(.14,.29,.15),trees);
    colored=mix(colored,sky,.84*clear);
   }
   if(fine>.5)colored*=.75+.44*noise(uv*65.)+.19*noise(uv*7.);
   gl_FragColor=vec4(storeLight(haze(colored,P)),1.);return;
 }
 vec3 geometric=n;

 vec3 radiance=shade(getFinish(k,n,uv),k,geometric,v);
 gl_FragColor=vec4(storeLight(haze(radiance,P)),1.);
`, Ud = ni + `
uniform sampler2D backdropDepth;
uniform mat4 inverseVP;
uniform int samples;
${fd}
void main(){
 vec2 uv=st;
 float depth=texture2D(backdropDepth,uv*viewScale).r;
 vec4 world=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
 vec3 ray=world.xyz/world.w-cameraPosition;
 if(ray.y<-.001){
   float t=(basin.z-cameraPosition.y)/ray.y;
   vec2 hit=abs(cameraPosition.xz+t*ray.xz);
   if(t>0.&&t<1.&&all(lessThan(hit,basin.xy)))ray*=t;
 }
 float len=length(ray);
 vec3 start=shadowUV(cameraPosition);
 vec3 delta=(shadowUV(cameraPosition+ray)-start)/float(samples);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 float lit=0.;
 if(air>.0&&sunRGB.r>0.){
  for(int i=0;i<samples;i++)lit+=depthAt(start+(float(i)+jitter)*delta);
 }
 float phase=.94+2.56*pow(max(dot(normalize(ray),light),0.),5.);
 vec3 shafts=(sunPower/5.85)*solarTint()*vec3(1.,.745,.415)*phase*lit/float(samples)*(1.-exp(-.064*len))*air;

 // Four taps at reduced resolution. Keep bright windows luminous without
 // letting tiny specular outliers overwhelm the light shafts.
 vec2 pixel=vec2(5.5)/resolution;
 vec3 glow=vec3(0.);
 for(int j=0;j<4;j++){
   vec2 dir=vec2((j&1)==1?1.:-1.,(j&2)==2?1.:-1.);
   vec4 tap=texture2D(roomColor,clamp(uv+dir*pixel,0.,.999)*viewScale);
   vec3 c=readLight(tap.rgb);
   float luminance=dot(c,vec3(.23,.68,.09));
   glow+=min(c,vec3(3.))*smoothstep(.62,1.85,luminance)*step(.99,tap.a);
 }
 vec4 fill=vec4(0.,0.,0.,1.);
 #ifdef SCREEN_TAPS
 fill=gatherLight(uv,ray,depth);
 #endif
 gl_FragColor=vec4(shafts*.42+glow*(.25*bloom)+fill.rgb,fill.a);
}`, Fd = yi + ar + `
varying vec2 st;
uniform sampler2D image,scatterMap;
uniform vec2 viewScale;
void main(){
 vec4 c=texture2D(image,st*viewScale);
 if(c.a<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec4 fill=texture2D(scatterMap,st);
 gl_FragColor=vec4(displayLight(readLight(c.rgb)*fill.a+fill.rgb),1.);
}`;
function go(i) {
  if (!Number.isFinite(i) || i < 0.1 || i > 3)
    throw Error("Traffic speed must be 0.1–3");
  return i;
}
function Id(i) {
  const { lanes: e, period: t } = i;
  if (i.playing !== void 0 && typeof i.playing != "boolean" || !Number.isFinite(t) || t <= 0 || !Array.isArray(e))
    throw Error("Invalid traffic plan");
  const n = e.flatMap(({ from: h, to: f, passes: d }) => {
    if (h.length !== 2 || f.length !== 2 || ![...h, ...f].every(Number.isFinite) || !Array.isArray(d))
      throw Error("Invalid lane");
    const g = f[0] - h[0], v = f[1] - h[1], m = Math.atan2(g, v);
    if (Math.hypot(g, v) < 5) throw Error("Lane too short");
    return d.map(({ at: p, color: E }) => {
      if (!Number.isFinite(p) || !/^#[a-f0-9]{6}$/i.test(E))
        throw Error("Invalid traffic pass");
      return { x: h[0], z: h[1], dx: g, dz: v, angle: m, at: p, color: E };
    });
  });
  if (!n.length || n.length > 128)
    throw Error("Expected 1–128 vehicles");
  let r = 0, s = i.playing ?? !0, o = go(i.speed ?? 1);
  const a = /* @__PURE__ */ new Set();
  function l() {
    for (const h of a) h();
  }
  const c = (h) => h - Math.floor(h);
  function u(h, f = { x: 0, z: 0, angle: 0 }) {
    const d = n[h], g = c((r - d.at) / t + 0.5);
    return f.x = d.x + d.dx * g, f.z = d.z + d.dz * g, f.angle = d.angle, f;
  }
  return {
    get playing() {
      return s;
    },
    get seconds() {
      return r;
    },
    get speed() {
      return o;
    },
    count: n.length,
    color: (h) => n[h].color,
    pose: u,
    play() {
      s = !0, l();
    },
    pause() {
      s = !1, l();
    },
    setSpeed(h) {
      o = go(h), l();
    },
    seek(h) {
      if (!Number.isFinite(h)) throw Error("Invalid traffic time");
      r = c(h / t) * t, l();
    },
    advance(h) {
      if (!Number.isFinite(h) || h < 0) throw Error("Invalid step");
      s && (r = (r + h * o) % t);
    },
    subscribe(h) {
      return a.add(h), () => a.delete(h);
    }
  };
}
const jo = "if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;", Nd = `
 attribute vec4 surface;
 varying vec3 P,N;
 varying vec4 mat;
 varying vec2 st;
 void main(){
  vec3 local=position,normalLocal=normal;
  // The kit wheels have a rolling radius of 345 mm. Rotate the hub and
  // tread around the axle using signed lane distance, also when seeking.
  vec2 axle=vec2(.345,position.z>0.?1.346:-1.357);
  if(abs(position.x)>.76&&length(position.yz-axle)<.346){
   float a=dot(instanceMatrix[3].xz,instanceMatrix[2].xz)/.345;
   mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
   local.yz=axle+spin*(position.yz-axle);
   normalLocal.yz=spin*normalLocal.yz;
  }
  P=(instanceMatrix*vec4(local,1.)).xyz;
  N=mat3(instanceMatrix)*normalLocal;
  st=uv;mat=surface;
  if(surface.w==15.&&surface.g>.15)mat.rgb*=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`, Od = ni + os + Wo + ar + `
 uniform sampler2D backdropDepth;
 void main(){
  ${jo}
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  vec3 axis=abs(n);
  vec2 uv=axis.y>.7?P.xz:axis.x>.7?P.zy:P.xy;
  int k=int(mat.w+.5);
  vec3 c=k==6?vec3(.91,.75,.53)*(.46+lampScale*3.):pbrShade(k,n,v,uv);
  gl_FragColor=vec4(displayLight(haze(c,P)+texture2D(scatterMap,gl_FragCoord.xy/resolution).rgb),1.);
 }`, vo = `
 #ifndef LIGHTS
 uniform vec3 light,sunRGB;
 uniform mat4 sunMatrix;
 uniform highp sampler2DShadow depthMap;
 #endif
 varying vec2 panelUV;
 varying vec3 tint;
 void main(){
  vec3 local=position;
  #ifdef LIGHTS
   panelUV=uv;
   tint=instanceColor;
  #else
   vec3 center=instanceMatrix[3].xyz;
   vec3 uvz=(sunMatrix*vec4(center+vec3(0.,.73,0.),1.)).xyz*.5+.5;
   float visibility=texture(depthMap,vec3(uvz.xy,uvz.z-.00038));
   vec2 projectionOffset=-vec2(dot(light,instanceMatrix[0].xyz),dot(light,instanceMatrix[1].xyz))*1.24/max(.32,light.y);
   local.xy+=.5*projectionOffset+sign(local.xy)*abs(projectionOffset)*.5;
   panelUV=local.xy;
   tint=vec3(projectionOffset,visibility*min(1.,sunRGB.r*1.5));
  #endif
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(local,1.);
 }`, _o = `
 uniform sampler2D backdropDepth;
 uniform vec2 resolution,viewScale;
 varying vec2 panelUV;
 varying vec3 tint;
 void main(){
  ${jo}
  vec2 q=abs(panelUV-.5);
  #ifdef LIGHTS
  gl_FragColor=vec4(mix(vec3(.039,.053,.061),tint,1.-smoothstep(.32,.44,length(q))),1.);
  #else
  vec2 body=abs(panelUV)/vec2(1.54,2.87);
  float a=1.-smoothstep(.54,1.,max(body.x,body.y)+.14*min(body.x,body.y));
  // Sweep a softened footprint along the projected sunlight direction.
  float t=clamp(dot(panelUV,tint.xy)/max(.001,dot(tint.xy,tint.xy)),0.,1.);
  vec2 hit=abs(panelUV-t*tint.xy);
  float silhouette=1.-smoothstep(-.21,.25,max(hit.x-.92,hit.y-1.96));
  gl_FragColor=vec4(.022,.027,.033,max(.72*a,.49*silhouette*tint.z));
  #endif
 }`;
function Bd(i, e, t, n) {
  const r = Id(i), s = new Ye(), o = new Ye().makeRotationX(-Math.PI / 2), a = new Pr(
    i.geometry,
    new st({
      uniforms: t,
      defines: n,
      vertexShader: jr(Nd),
      fragmentShader: Od
    }),
    r.count
  ), l = new Pr(
    new sn(3.16, 5.87),
    new st({
      uniforms: t,
      vertexShader: vo,
      fragmentShader: _o,
      transparent: !0,
      depthWrite: !1
    }),
    r.count
  ), c = i.signals ? new Pr(
    new sn(0.35, 0.35),
    new st({
      uniforms: t,
      defines: { LIGHTS: 1 },
      vertexShader: vo,
      fragmentShader: _o
    }),
    12
  ) : null, u = c ? [a, l, c] : [a, l];
  for (const m of u)
    m.frustumCulled = !1, e.add(m);
  for (let m = 0; m < r.count; m++)
    a.setColorAt(m, new Ve(r.color(m)));
  for (const m of [a, l])
    m.instanceMatrix.setUsage(35048);
  const h = new Ve(0.036, 0.046, 0.054), f = [
    new Ve(1, 0.043, 0.014),
    new Ve(1, 0.66, 0.04),
    new Ve(0.035, 0.9, 0.44)
  ];
  if (c)
    for (let m = 0; m < 4; m++) {
      const p = m * Math.PI / 2;
      for (let E = 0; E < 3; E++)
        s.makeRotationY(p).multiply(
          new Ye().makeTranslation(-4.33, 5.73 - 0.39 * E, -9.778)
        ), c.setMatrixAt(m * 3 + E, s);
    }
  const d = { x: 0, z: 0, angle: 0 };
  let g = -1;
  function v() {
    if (g !== r.seconds) {
      g = r.seconds;
      for (let m = 0; m < r.count; m++) {
        const { x: p, z: E, angle: M } = r.pose(m, d);
        s.makeRotationY(M).setPosition(p, 0.025, E), a.setMatrixAt(m, s), l.setMatrixAt(m, s.multiply(o).setPosition(p, 0.046, E));
      }
      if (a.instanceMatrix.needsUpdate = l.instanceMatrix.needsUpdate = !0, c) {
        for (let m = 0; m < 4; m++) {
          const p = (r.seconds / i.period + 0.125 + m % 2 * 0.5) % 1, E = p < 0.345 ? 2 : p < 0.41 ? 1 : 0;
          for (let M = 0; M < 3; M++)
            c.setColorAt(m * 3 + M, M === E ? f[M] : h);
        }
        c.instanceColor.needsUpdate = !0;
      }
    }
  }
  return v(), {
    control: r,
    sync: v,
    dispose() {
      for (const m of u)
        e.remove(m), m.dispose(), m.material.dispose(), m.geometry.dispose();
    }
  };
}
const xo = Object.freeze({
  aging: 0.85,
  grime: 0.9,
  interiors: 0.92,
  haze: 0.78
});
function zd(i = {}) {
  const e = { ...xo }, t = new Qe(), n = /* @__PURE__ */ new Set();
  function r(s) {
    for (const [o, a] of Object.entries(s))
      if (!Object.hasOwn(e, o) || !Number.isFinite(a) || a < 0 || a > 1)
        throw Error("Invalid urban parameter " + o);
    Object.assign(e, s), t.set(e.aging, e.grime, e.interiors, e.haze);
    for (const o of n) o();
  }
  return r(i), {
    read: () => ({ ...e }),
    set: r,
    reset: () => r(xo),
    weights: t,
    subscribe(s) {
      return n.add(s), () => n.delete(s);
    }
  };
}
async function kd(i) {
  const e = i ? zd(i.settings) : void 0, [t, n] = await Promise.all([
    i ? $n(i.map) : null,
    i?.canopy ? $n(i.canopy) : null
  ]), r = {};
  return i && (r.URBAN = 1), n && (r.CANOPY = 1), {
    controls: e,
    defines: r,
    uniforms: {
      urbanMap: { value: t },
      canopyMap: { value: n },
      urbanWeights: { value: e?.weights ?? new Qe() }
    },
    dispose() {
      t?.dispose(), n?.dispose();
    }
  };
}
const Gd = { color: "#47464a", roughness: 0.73, metalness: 0, scale: 1.65, relief: 1, wetness: 0.7, coverage: 0.34, coat: 0.14, coatRoughness: 0.19, transmission: 0, ior: 1.48, weathering: 0.72 }, Vd = { color: "#32393e", roughness: 0.52, metalness: 0, scale: 1.8, relief: 0.86, wetness: 1, coverage: 0.65, coat: 0.25, coatRoughness: 0.075, transmission: 0, ior: 1.333, weathering: 0.41 }, Hd = { color: "#d35029", roughness: 0.26, metalness: 0.58, scale: 0.54, relief: 0.24, wetness: 0, coverage: 0, coat: 1, coatRoughness: 0.095, transmission: 0, ior: 1.51, weathering: 0.06 }, Wd = { color: "#88c6ca", roughness: 0.09, metalness: 0, scale: 1.25, relief: 0.095, wetness: 0, coverage: 0, coat: 0, coatRoughness: 0.1, transmission: 0.78, ior: 1.52, weathering: 0.11 }, Xd = { color: "#bdc4c6", roughness: 0.25, metalness: 0.97, scale: 0.7, relief: 0.36, wetness: 0, coverage: 0, coat: 0.07, coatRoughness: 0.11, transmission: 0, ior: 1.5, weathering: 0.13 }, qd = { color: "#cbbda8", roughness: 0.78, metalness: 0, scale: 2.25, relief: 0.86, wetness: 0.06, coverage: 0, coat: 0, coatRoughness: 0.17, transmission: 0, ior: 1.46, weathering: 0.45 }, Yd = { color: "#669442", roughness: 0.49, metalness: 0, scale: 0.42, relief: 0.55, wetness: 0.16, coverage: 0, coat: 0.09, coatRoughness: 0.13, transmission: 0.52, ior: 1.42, weathering: 0.23 }, jd = {
  wetAsphalt: Gd,
  puddle: Vd,
  carPaint: Hd,
  glass: Wd,
  metal: Xd,
  concrete: qd,
  foliage: Yd
}, tn = Object.freeze({
  wetAsphalt: 13,
  puddle: 14,
  carPaint: 15,
  glass: 16,
  metal: 17,
  concrete: 18,
  foliage: 19
}), rn = Object.freeze(Object.keys(tn)), as = Object.freeze(jd);
for (const i of rn) Object.freeze(as[i]);
const er = {
  roughness: ["粗糙度", 0.04, 1, 0.01],
  metalness: ["金属度", 0, 1, 0.01],
  scale: ["贴图周期 · 米", 0.1, 12, 0.01],
  relief: ["法线强度", 0, 2, 0.01],
  wetness: ["湿润度", 0, 1, 0.01],
  coverage: ["积水覆盖", 0, 1, 0.01],
  coat: ["清漆强度", 0, 1, 0.01],
  coatRoughness: ["清漆粗糙度", 0.04, 1, 5e-3],
  transmission: ["透射率", 0, 1, 0.01],
  ior: ["折射率", 1, 2.5, 1e-3],
  weathering: ["风化", 0, 1, 0.01]
};
function ls(i) {
  const e = i;
  if (typeof e?.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color))
    throw Error("无效的 sRGB 颜色");
  const t = { color: e.color };
  for (const n of Object.keys(er)) {
    const [r, s, o] = er[n], a = e[n];
    if (!Number.isFinite(a) || a < s || a > o)
      throw Error(r + "超出范围");
    t[n] = a;
  }
  return t;
}
function tr(i) {
  const e = i;
  if (e?.version !== 1 || !e.surfaces || Object.keys(e.surfaces).length !== rn.length)
    throw Error("需要完整的 Atmos 材质库");
  const t = {};
  for (const n of rn)
    t[n] = ls(e.surfaces[n]);
  return { version: 1, surfaces: t };
}
function $d(i = { version: 1, surfaces: as }) {
  const e = tr(i);
  let t = structuredClone(e);
  const n = /* @__PURE__ */ new Set(), r = () => rn.map(() => new Qe()), s = r(), o = r(), a = r(), l = r(), c = new Ve();
  function u() {
    for (const f of rn) {
      const d = t.surfaces[f], g = tn[f] - 13;
      c.set(d.color), s[g].set(c.r, c.g, c.b, d.roughness), o[g].set(d.metalness, 1 / d.scale, d.relief, d.weathering), a[g].set(d.wetness, d.coverage, d.coat, d.coatRoughness), l[g].set(d.transmission, ((d.ior - 1) / (d.ior + 1)) ** 2, d.ior, 0);
    }
    for (const f of n) f();
  }
  u();
  function h(f, d) {
    if (!Object.hasOwn(tn, f)) throw Error("未知材质");
    t.surfaces[f] = ls({
      ...t.surfaces[f],
      ...d
    }), u();
  }
  return {
    uniforms: {
      pbrBase: { value: s },
      pbrSurface: { value: o },
      pbrLayer: { value: a },
      pbrOptics: { value: l }
    },
    read: () => structuredClone(t),
    set: h,
    replace(f) {
      t = tr(f), u();
    },
    reset(f) {
      f ? h(f, e.surfaces[f]) : (t = structuredClone(e), u());
    },
    subscribe(f) {
      return n.add(f), () => n.delete(f);
    }
  };
}
function Kd(i) {
  const e = i.attributes.surface, t = i.index, n = [];
  for (let s = 0; s < (t?.count ?? e.count); s += 3) {
    const o = t ? t.getX(s) : s;
    e.getW(o) === tn.glass && n.push(
      o,
      t ? t.getX(s + 1) : s + 1,
      t ? t.getX(s + 2) : s + 2
    );
  }
  if (!n.length) return;
  const r = new gt();
  for (const [s, o] of Object.entries(i.attributes))
    r.setAttribute(s, o);
  return r.setIndex(n), r;
}
function Fp(i = { version: 1, surfaces: as }) {
  const { surfaces: e } = tr(i), t = {};
  for (const n of rn) {
    const r = e[n], s = (1 - r.metalness) * (1 - 0.49 * r.wetness) * (n === "glass" ? 1 - r.transmission : 1), o = new Ve(r.color).multiplyScalar(s);
    t[tn[n]] = [o.r, o.g, o.b];
  }
  return t;
}
const Jd = {
  wetAsphalt: "湿润沥青",
  puddle: "积水",
  carPaint: "汽车漆",
  glass: "玻璃",
  metal: "金属",
  concrete: "混凝土",
  foliage: "植被"
};
function Ip(i, e, t = {}) {
  const n = i.shadowRoot ?? i.attachShadow({ mode: "open" }), r = Object.keys(er);
  let s = t.initial ?? "carPaint";
  const o = {
    coverage: ["wetAsphalt", "puddle"],
    transmission: ["glass", "foliage"]
  }, a = (T) => {
    const [w, R, L, b] = er[T];
    return `<div class="row"><label for="${T}">${w}</label><input id="${T}" type="range" min="${R}" max="${L}" step="${b}"><input id="${T}-n" aria-label="${w}数值" type="number" min="${R}" max="${L}" step="${b}"></div>`;
  };
  n.innerHTML = `<style>
 :host{display:block;--accent:var(--pbr-accent,#e7ff86);font:13px/1.4 system-ui,sans-serif;color:#ebefeb;color-scheme:dark}
 *{box-sizing:border-box}button,input,select{font:inherit;color:inherit;min-width:0;accent-color:var(--accent)}
 button,select{cursor:pointer}button,input:not([type=range]),select{background:#ffffff08;border:1px solid #ffffff1c;border-radius:7px}
 button,select{min-height:38px;padding:7px 10px}button:hover:not(:disabled){border-color:var(--accent)}
 button:disabled{opacity:.34;cursor:default}select{flex:1;font-size:16px;font-weight:550}
 option{background:#202422}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent)}
 .line,.tools{display:flex;gap:6px;align-items:center}.tools{margin:12px 0}.tools button{flex:1}
 .swatch{width:40px;height:40px;border:1px solid #ffffff30;border-radius:10px;box-shadow:inset 0 1px 4px #fff2}
 label{color:#c3cbc6}input[type=range]{margin:0;width:100%;height:32px;cursor:pointer}
 .row{display:grid;grid-template-columns:5.9em 1fr 54px;align-items:center;gap:10px;min-height:39px}
 input[type=number],input[type=text]{width:100%;font:12px ui-monospace,monospace;text-align:center;padding:6px 2px;appearance:textfield;font-variant-numeric:tabular-nums}
 input::-webkit-inner-spin-button,input::-webkit-outer-spin-button{appearance:none}
 input[type=color]{flex:1;height:32px;padding:1px;cursor:pointer}
 .color label{width:5.9em}input[type=text]{width:82px;text-transform:uppercase;height:32px}
 .section{margin:16px 0 10px;border-top:1px solid #ffffff17;padding-top:14px;display:flex;justify-content:space-between;align-items:center}
 .section b{font-weight:540}.section small{font:10px monospace;letter-spacing:.13em;color:#9aa6a0}
 .save{color:#19221c;background:var(--accent);font-weight:600}
 .upload{margin-top:14px}.upload button{flex:1}
 .status{font-size:12px;color:#bdc8bf;display:block;min-height:20px;padding:7px 0 0}
 [hidden]{display:none!important}
 </style>
 <div class="line"><span class="swatch"></span><select aria-label="当前材质" id="surfaceName">${rn.map((T) => '<option value="' + T + '">' + Jd[T] + "</option>").join("")}</select></div>
 <div class="tools"><button id="undo">撤销</button><button id="redo">重做</button><button id="restore">复位</button></div>
 <div class="section"><b>基础外观</b><small>SURFACE</small></div>
 <div class="line color"><label for="baseColor">底色</label><input type="color" id="baseColor"><input type="text" aria-label="十六进制颜色" maxlength="7" id="hex"></div>
 ${r.slice(0, 4).map(a).join("")}
 <div class="section"><b>表面与光学</b><small>OPTICS</small></div>
 ${r.slice(4).map(a).join("")}
 <div class="line upload"><button id="load">导入</button><button id="one">导出单项</button><button class="save" id="all">导出整库</button></div>
 <input id="file" hidden type="file" accept=".json,application/json"><small class="status" role="status"></small>`;
  const l = (T) => n.querySelector("#" + T), c = n.querySelector(".status"), u = [], h = [];
  let f;
  function d() {
    l("undo").disabled = !u.length, l("redo").disabled = !h.length;
  }
  function g() {
    f && (JSON.stringify(f) !== JSON.stringify(e.read()) && (u.push(f), u.length > 40 && u.shift(), h.length = 0), f = void 0, d());
  }
  function v() {
    const T = e.read().surfaces[s];
    l("surfaceName").value = s, n.querySelector(".swatch").style.backgroundColor = T.color, l("hex").value = l("baseColor").value = T.color;
    for (const w of r) {
      const R = l(w);
      R.parentElement.hidden = !!o[w] && !o[w].includes(s) || s === "glass" && ["wetness", "coat", "coatRoughness", "metalness"].includes(w), R.value = String(T[w]), l(w + "-n").value = String(T[w]);
    }
    d();
  }
  function m(T) {
    if (!rn.includes(T)) throw Error("未知材质");
    g(), s = T, v(), c.textContent = "", t.onSelect?.(T);
  }
  l("surfaceName").onchange = () => m(l("surfaceName").value);
  function p(T, w = !0) {
    f ??= e.read();
    try {
      T(), c.textContent = "";
    } catch {
      c.textContent = "参数无效，保留当前值", v();
    }
    w && g();
  }
  for (const T of r) {
    const w = l(T), R = l(T + "-n");
    w.oninput = () => p(() => e.set(s, { [T]: w.valueAsNumber }), !1), w.onchange = g, R.onchange = () => p(() => e.set(s, { [T]: R.valueAsNumber }));
  }
  l("baseColor").oninput = () => p(
    () => e.set(s, { color: l("baseColor").value }),
    !1
  ), l("baseColor").onchange = g, l("hex").onchange = () => p(() => e.set(s, { color: l("hex").value })), l("restore").onclick = () => p(() => e.reset(s));
  function E(T, w) {
    g();
    const R = T.pop();
    R && (w.push(e.read()), e.replace(R), c.textContent = "");
  }
  l("undo").onclick = () => E(u, h), l("redo").onclick = () => E(h, u);
  function M(T) {
    const w = e.read(), R = T ? { version: 1, name: s, material: w.surfaces[s] } : w, L = document.createElement("a");
    L.href = URL.createObjectURL(
      new Blob([JSON.stringify(R, null, 2)], { type: "application/json" })
    ), L.download = "atmos-" + (T ? s : "pbr") + ".json", L.click(), setTimeout(() => URL.revokeObjectURL(L.href), 1e3);
  }
  l("one").onclick = () => M(!0), l("all").onclick = () => M(!1), l("load").onclick = () => l("file").click(), l("file").onchange = async () => {
    const T = l("file").files?.[0];
    if (T) {
      try {
        if (T.size > 65536) throw Error();
        const w = JSON.parse(await T.text());
        if (w.version === 1 && rn.includes(w.name)) {
          const R = ls(w.material);
          p(() => e.set(w.name, R)), m(w.name);
        } else {
          const R = tr(w);
          p(() => e.replace(R));
        }
        c.textContent = "已导入材质";
      } catch {
        c.textContent = "材质文件无效，保留当前设置";
      }
      l("file").value = "";
    }
  };
  const x = e.subscribe(v);
  return v(), {
    select: m,
    get selected() {
      return s;
    },
    dispose() {
      x(), n.replaceChildren();
    }
  };
}
const Zd = { hour: 6.42, turbidity: 3.2, cloud: 0.18 }, Qd = { hour: 12, turbidity: 2.1, cloud: 0.04 }, ep = { hour: 15.75, turbidity: 2.45, cloud: 0.08 }, tp = { hour: 14, turbidity: 5.2, cloud: 0.91 }, np = { hour: 17.43, turbidity: 3.9, cloud: 0.13 }, ip = { hour: 18.4, turbidity: 2.7, cloud: 0.24 }, rp = { hour: 22, turbidity: 2.1, cloud: 0.05 }, $r = {
  dawn: Zd,
  coast: Qd,
  afternoon: ep,
  marine: tp,
  sunset: np,
  twilight: ip,
  night: rp
}, $o = {
  version: 1,
  ...$r.afternoon,
  latitude: 43.8,
  day: 81,
  north: 0,
  autoExposure: !0,
  minEV: -1.65,
  maxEV: 1.35,
  brighten: 0.55,
  darken: 0.21
}, yo = {
  hour: [0, 24],
  latitude: [-90, 90],
  day: [1, 365],
  north: [-180, 180],
  turbidity: [1, 10],
  cloud: [0, 1],
  minEV: [-4, 4],
  maxEV: [-4, 4],
  brighten: [0.04, 5],
  darken: [0.04, 5]
};
function nr(i) {
  const e = i;
  if (e?.version !== 1 || typeof e.autoExposure != "boolean" || e.minEV > e.maxEV || !Number.isInteger(e.day))
    throw Error("环境参数格式错误");
  const t = {
    version: 1,
    autoExposure: e.autoExposure
  };
  for (const n of Object.keys(yo)) {
    const [r, s] = yo[n];
    if (!Number.isFinite(e[n]) || e[n] < r || e[n] > s)
      throw Error("环境参数超出范围 " + n);
    t[n] = e[n];
  }
  return t;
}
const hi = Math.PI / 180, sp = (i) => Math.max(0, Math.min(1, i));
function Mo(i) {
  const e = sp(i);
  return e * e * (3 - 2 * e);
}
function Ko(i = {}) {
  const e = nr({ ...$o, ...i }), t = e.latitude * hi, n = (e.hour - 12) * 15 * hi, r = e.north * hi, s = 23.44 * hi * Math.sin((e.day - 81) * 2 * Math.PI / 365), o = -Math.cos(s) * Math.sin(n), a = Math.sin(t) * Math.sin(s) + Math.cos(t) * Math.cos(s) * Math.cos(n), l = Math.sin(t) * Math.cos(s) * Math.cos(n) - Math.cos(t) * Math.sin(s), c = [
    o * Math.cos(r) + l * Math.sin(r),
    a,
    l * Math.cos(r) - o * Math.sin(r)
  ], u = Math.asin(Math.max(-1, Math.min(1, a))) / hi, h = 1 / (Math.max(0, a) + 0.50572 * (Math.max(0, u) + 6.07995) ** -1.6364), f = 0.028 * (e.turbidity - 1), d = [0.047, 0.109, 0.264].map(
    (x, T) => Math.exp(-(x + f * (1 + T * 0.21)) * h)
  ), g = Mo((u + 8) / 18), v = Math.exp(-(((u - 1) / 6) ** 2)), m = Mo((u + 0.5) / 3.5) * (1 - 0.98 * e.cloud * e.cloud) * 1.23, p = (0.024 + 0.976 * g * (0.85 + 0.36 * Math.max(0, a))) * (1 - 0.22 * e.cloud), E = [
    p * (0.97 + 0.16 * e.cloud) + 0.34 * v,
    p + 0.055 * v,
    p * 1.06 + 0.023 * (1 - g) + 0.018 * v
  ], M = 0.6 + 1.65 * (1 - g);
  return {
    sun: c,
    elevation: u,
    solar: d.map((x) => x * m),
    sky: E,
    lamps: M,
    dusk: v,
    daylight: g,
    cloud: e.cloud,
    turbidity: e.turbidity
  };
}
function op(i = {}) {
  const e = nr({ ...$o, ...i });
  let t = e, n = 0, r = 0;
  const s = /* @__PURE__ */ new Set();
  function o() {
    for (const l of s) l();
  }
  function a(l) {
    t = nr({ ...t, ...l }), o();
  }
  return {
    read: () => ({ ...t }),
    set: a,
    reset() {
      n = r = 0, a(e);
    },
    sample: () => Ko(t),
    // Playback speed in simulated hours per real second. No background catch-up.
    play(l = 0.5) {
      if (!Number.isFinite(l) || l <= 0 || l > 24)
        throw Error("无效的播放速度");
      n = l, r = 0, o();
    },
    pause() {
      n = r = 0, o();
    },
    get playing() {
      return n > 0;
    },
    advance(l, c = 10) {
      if (!n || !Number.isFinite(l) || l <= 0 || (r += l, r < 1 / c)) return !1;
      const u = (t.hour + r * n) % 24;
      return r = 0, a({ hour: u }), !0;
    },
    subscribe(l) {
      return s.add(l), () => s.delete(l);
    }
  };
}
const ap = {
  dawn: "破晓",
  coast: "海岸正午",
  afternoon: "晴朗午后",
  marine: "海雾",
  sunset: "日落",
  twilight: "暮光",
  night: "夜晚"
}, Jo = {
  hour: ["当地太阳时", 0, 24, 1 / 60],
  cloud: ["云量", 0, 1, 0.01],
  turbidity: ["浑浊度", 1, 10, 0.1],
  latitude: ["纬度", -90, 90, 0.1],
  day: ["年内日序", 1, 365, 1],
  north: ["朝向", -180, 180, 1],
  brighten: ["暗处适应 · 秒", 0.04, 5, 0.01],
  darken: ["亮处适应 · 秒", 0.04, 5, 0.01]
}, Xr = Object.keys(Jo);
function Np(i, e) {
  const t = i.shadowRoot ?? i.attachShadow({ mode: "open" });
  t.innerHTML = `<style>
 :host{display:block;font:13px/1.4 system-ui;color:#fff9ea;--lit:#f0c588}
 *{box-sizing:border-box}
 input,button,select{font:inherit;accent-color:var(--lit);color:inherit;cursor:pointer;min-width:0}
 button,select{background:#1f3939;border:1px solid #fff3;border-radius:8px;padding:6px 9px;min-height:38px}
 button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--lit)}
 label,header,footer{display:flex;align-items:center;gap:7px;justify-content:space-between;min-height:42px}
 footer{margin-top:8px}footer button{flex:1}
 input[type=range]{width:40%;height:30px;margin:0}
 input[type=checkbox]{width:20px;height:20px}
 span{flex:1}
 output{font:12px monospace;color:var(--lit);text-align:right;width:42px}
 svg{display:block;width:100%;margin:8px 0 2px}
 summary{padding:10px 0;cursor:pointer;color:#ddd7c9}
 small{color:#ccdad2} #play{background:var(--lit);color:#152825}
 </style>
 <header><select aria-label="环境预设" id="climate"><option value="">自定义</option>${Object.entries(
    ap
  ).map(([u, h]) => '<option value="' + u + '">' + h + "</option>").join("")}</select>
 <small id="angle"></small><button id="play">播放</button></header>
 <svg viewBox="0 0 288 68" role="img" aria-label="太阳高度与昼夜">
 <rect width="288" height="68" rx="8" fill="#14242b"/>
 <path d="M0 38H288" stroke="#fffb" stroke-dasharray="2 4"/>
 <path id="arc" fill="none" stroke="#f0c588" stroke-width="1.5"/>
 <circle id="sun" r="4.5" fill="#ffda96"/>
 <g fill="#fff9" font-family="monospace" font-size="9"><text x="8" y="62">00</text><text x="66" y="62">06</text><text x="138" y="62">12</text><text x="210" y="62">18</text><text x="269" y="62">24</text></g></svg>
 ${Xr.map((u, h) => {
    const [f, d, g, v] = Jo[u];
    return (h === 3 ? '<label>自动曝光<input id="auto" type="checkbox"></label><details><summary>位置与适应速度</summary>' : "") + `<label><span>${f}</span><input type="range" id="${u}" min="${d}" max="${g}" step="${v}"><output></output></label>`;
  }).join("")}</details>
 <footer><button id="original">复位</button><button id="open">导入</button><button id="save">导出</button></footer>
 <input type="file" hidden accept=".json,application/json" id="profile"><small role="status"></small>`;
  const n = (u) => t.querySelector("#" + u), r = t.querySelector("small[role]"), s = Object.entries($r);
  let o = "";
  const a = (u) => 38 - (u > 0 ? 32 : 14) * Math.sin(u * Math.PI / 180);
  function l() {
    const u = e.read(), h = e.sample().elevation;
    n("angle").textContent = "太阳 " + h.toFixed(1) + "°", n("climate").value = s.find(
      ([, d]) => d.hour === u.hour && d.cloud === u.cloud && d.turbidity === u.turbidity
    )?.[0] ?? "", n("play").textContent = e.playing ? "暂停" : "播放", n("auto").checked = u.autoExposure;
    for (const d of Xr) {
      const g = n(d);
      g.value = String(u[d]);
      const v = Math.round(u.hour * 60);
      g.nextElementSibling.textContent = d === "hour" ? [Math.floor(v / 60), v % 60].map((m) => String(m).padStart(2, "0")).join(":") : String(u[d]);
    }
    const f = u.latitude + "-" + u.day;
    o !== f && (n("arc").setAttribute(
      "d",
      Array.from(
        { length: 97 },
        (d, g) => (g ? "L" : "M") + (6 + g * 2.875) + " " + a(Ko({ ...u, hour: g / 4 }).elevation).toFixed(2)
      ).join(" ")
    ), o = f), n("sun").setAttribute("cx", String(6 + u.hour * 11.5)), n("sun").setAttribute("cy", String(a(h))), n("sun").setAttribute("fill", h < 0 ? "#96caff" : "#ffda96");
  }
  n("play").onclick = () => e.playing ? e.pause() : e.play(0.5), n("climate").onchange = () => {
    const u = n("climate").value;
    u && (e.pause(), e.set($r[u]));
  }, n("auto").oninput = () => e.set({ autoExposure: n("auto").checked });
  for (const u of Xr)
    n(u).oninput = () => {
      const h = Number(n(u).value);
      u === "hour" && e.playing && e.pause(), e.set({ [u]: u === "hour" ? Math.min(24, h) : h });
    };
  n("original").onclick = () => {
    e.reset(), r.textContent = "";
  }, n("open").onclick = () => n("profile").click(), n("profile").onchange = async () => {
    const u = n("profile").files?.[0];
    if (u) {
      try {
        if (u.size > 65536) throw Error();
        const h = nr(JSON.parse(await u.text()));
        e.pause(), e.set(h), r.textContent = "已导入环境";
      } catch {
        r.textContent = "环境参数无效，保留当前设置";
      }
      n("profile").value = "";
    }
  }, n("save").onclick = () => {
    const u = document.createElement("a");
    u.href = URL.createObjectURL(
      new Blob([JSON.stringify(e.read(), null, 2)], {
        type: "application/json"
      })
    ), u.download = "atmos-environment.json", u.click(), setTimeout(() => URL.revokeObjectURL(u.href), 1e3);
  };
  const c = e.subscribe(l);
  return l(), {
    dispose() {
      c(), t.replaceChildren();
    }
  };
}
const lp = { sunPower: 5.85, warmth: 0, ambient: 1, bounceStrength: 0.38, fogDensity: 4e-3, air: 0.45, ev: 1.02, bloom: 0.085, saturation: 1, contrast: 1 }, cp = { sunPower: 6.4, warmth: 0.78, ambient: 0.82, bounceStrength: 0.34, fogDensity: 6e-3, air: 0.58, ev: 1.08, bloom: 0.14, saturation: 1.11, contrast: 1.06 }, up = { sunPower: 1.5, warmth: -0.23, ambient: 1.43, bounceStrength: 0.52, fogDensity: 9e-3, air: 0.15, ev: 1.09, bloom: 0.04, saturation: 0.82, contrast: 0.94 }, hp = { sunPower: 0.86, warmth: -0.8, ambient: 0.86, bounceStrength: 0.29, fogDensity: 7e-3, air: 0.23, ev: 0.79, bloom: 0.16, saturation: 1.12, contrast: 1.04 }, fp = {
  daylight: lp,
  golden: cp,
  overcast: up,
  blueHour: hp
}, ir = {
  sunPower: ["日光强度", 0, 12, 0.05],
  warmth: ["冷暖", -1, 1, 0.01],
  ambient: ["环境光", 0, 2.5, 0.01],
  bounceStrength: ["间接光", 0, 1, 0.01],
  fogDensity: ["空气透视", 0, 0.04, 5e-4],
  air: ["光束", 0, 1, 0.01],
  ev: ["曝光", 0.45, 1.9, 0.01],
  bloom: ["泛光", 0, 0.35, 5e-3],
  saturation: ["饱和度", 0, 2, 0.01],
  contrast: ["对比度", 0.65, 1.5, 0.01],
  weather: ["整体磨损", 0, 1, 0.01],
  wetness: ["瓷砖湿度", 0, 2, 0.01],
  relief: ["表面凹凸", 0, 2, 0.01],
  roughness: ["整体粗糙度偏移", -0.35, 0.35, 0.01]
}, dp = Object.keys(ir), Zo = Object.keys(Xo);
function Qo(i) {
  if (!i || typeof i != "object") throw Error("需要 JSON 对象");
  const e = i;
  if (e.version !== 1 || !e.materials || typeof e.materials != "object" || Array.isArray(e.materials))
    throw Error("不支持的参数格式");
  const t = { version: 1, materials: {} };
  for (const n of dp) {
    const [, r, s] = ir[n], o = e[n];
    if (!Number.isFinite(o) || o < r || o > s)
      throw Error("参数超出范围 · " + n);
    t[n] = o;
  }
  for (const n of Object.keys(e.materials)) {
    const r = e.materials[n];
    if (!Zo.includes(n) || !r || typeof r.tint != "string" || !/^#[0-9a-f]{6}$/i.test(r.tint) || !Number.isFinite(r.roughness) || Math.abs(r.roughness) > 0.5)
      throw Error("材质参数无效 · " + n);
    t.materials[n] = { tint: r.tint, roughness: r.roughness };
  }
  return t;
}
function pp(i, e) {
  const t = /* @__PURE__ */ new Set();
  let n = {};
  const r = () => ({
    version: 1,
    materials: structuredClone(n),
    sunPower: i.sunPower.value,
    warmth: i.warmth.value,
    ambient: i.ambient.value,
    fogDensity: i.fogDensity.value,
    air: i.air.value,
    bounceStrength: i.bounceStrength.value,
    ev: i.ev.value,
    bloom: i.bloom.value,
    saturation: i.grade.value.y,
    contrast: i.grade.value.x,
    weather: i.weather.value,
    wetness: i.finishControls.value.x,
    relief: i.finishControls.value.y,
    roughness: i.finishControls.value.z
  }), s = r();
  function o(a) {
    const l = Qo({ ...r(), ...a });
    for (const c of [
      "ev",
      "sunPower",
      "warmth",
      "ambient",
      "air",
      "fogDensity",
      "bounceStrength",
      "bloom",
      "weather"
    ])
      i[c].value = l[c];
    i.grade.value.set(l.contrast, l.saturation), i.finishControls.value.set(l.wetness, l.relief, l.roughness), n = l.materials;
    for (const c of Zo) {
      const u = n[c], h = i.finishStyles.value[Xo[c]];
      if (!u) {
        h.set(1, 1, 1, 0);
        continue;
      }
      const f = parseInt(u.tint.slice(1), 16), d = (g) => (g = (g & 255) / 255, g <= 0.04045 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4));
      h.set(d(f >> 16), d(f >> 8), d(f), u.roughness);
    }
    e();
    for (const c of t) c();
  }
  return {
    read: r,
    set: o,
    reset: () => o(s),
    subscribe(a) {
      return t.add(a), () => t.delete(a);
    }
  };
}
const mp = {
  daylight: "日光",
  golden: "金色时刻",
  overcast: "阴天",
  blueHour: "蓝调时刻"
}, gp = {
  plaster: "灰泥",
  tile: "墙砖",
  deck: "地砖",
  wood: "木材",
  metal: "金属",
  gilt: "黄铜",
  plain: "基础材质",
  grate: "格栅",
  ring: "织物"
};
function Op(i, e) {
  const t = i.shadowRoot ?? i.attachShadow({ mode: "open" });
  t.innerHTML = `<style>
 :host{display:block;font:13px/1.4 system-ui;color:#fffbef;--accent:#ebc388}
 *{box-sizing:border-box}button,input,select{font:inherit;accent-color:var(--accent)}
 button,select,.file{border:1px solid #fff3;background:#1c3735;color:inherit;border-radius:7px;min-height:38px;padding:7px;cursor:pointer;text-align:center}
 .tools,nav{display:flex;gap:5px}nav button,.tools>*{flex:1}button[aria-selected=true]{background:var(--accent);color:#162b2b}
 label{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:43px}
 input[type=range]{min-width:0;width:41%;margin:0;height:32px}
 input[type=color]{width:45px;height:33px;border:0;background:none}
 b{font-weight:400;flex:1}output{min-width:38px;text-align:right;font:11px monospace;color:var(--accent)}
 nav,.tools{margin:11px 0}select{max-width:64%;padding-right:12px}
 small{display:block;color:#fffc;margin-top:6px} [hidden]{display:none}
 button:focus-visible,input:focus-visible{outline:2px solid var(--accent)}
 </style>
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(
    mp
  ).map(([f, d]) => '<option value="' + f + '">' + d + "</option>").join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(
    gp
  ).map(([f, d]) => '<option value="' + f + '">' + d + "</option>").join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;
  const n = (f) => t.querySelector("#" + f), r = t.querySelectorAll("section"), s = t.querySelectorAll("nav button"), o = t.querySelector("small");
  function a(f) {
    r.forEach((d, g) => {
      d.hidden = f !== g, s[g].setAttribute("aria-selected", String(f === g));
    });
  }
  s.forEach((f, d) => f.addEventListener("click", () => a(d))), a(0);
  const l = Object.keys(ir), c = () => {
    n("presets").value = "", o.textContent = "";
  };
  for (const [f, d] of l.entries()) {
    const [g, v, m, p] = ir[d], E = document.createElement("label");
    E.innerHTML = `<b>${g}</b><input type="range" id="art-${d}" min="${v}" max="${m}" step="${p}"><output></output>`, r[f < 6 ? 0 : f < 10 ? 1 : 2].append(E), n("art-" + d).oninput = () => {
      c(), e.set({ [d]: Number(n("art-" + d).value) });
    };
  }
  function u() {
    const f = e.read();
    for (const v of l) {
      const m = n("art-" + v);
      m.value = String(f[v]), m.nextElementSibling.textContent = String(f[v]);
    }
    const d = f.materials[n("surface").value];
    n("tint").value = d?.tint ?? "#ffffff";
    const g = n("offset");
    g.value = String(d?.roughness ?? 0), g.nextElementSibling.textContent = g.value;
  }
  n("tint").oninput = n("offset").oninput = () => {
    c();
    const f = e.read().materials;
    f[n("surface").value] = {
      tint: n("tint").value,
      roughness: Number(n("offset").value)
    }, e.set({ materials: f });
  }, n("surface").onchange = u, n("presets").onchange = () => {
    const f = n("presets").value;
    f && e.set(fp[f]), o.textContent = "";
  }, n("reset").onclick = () => {
    c(), e.reset();
  }, n("import").onclick = () => n("file").click(), n("file").onchange = async () => {
    const f = n("file").files?.[0];
    if (f) {
      try {
        if (f.size > 65536) throw Error("参数文件过大");
        e.set(Qo(JSON.parse(await f.text()))), c(), o.textContent = "已应用参数";
      } catch {
        o.textContent = "无法读取，请使用 Atmos 导出的 JSON 文件";
      }
      n("file").value = "";
    }
  }, n("export").onclick = () => {
    const f = document.createElement("a");
    f.href = URL.createObjectURL(
      new Blob([JSON.stringify(e.read(), null, 2)], {
        type: "application/json"
      })
    ), f.download = "atmos-look.json", f.click(), setTimeout(() => URL.revokeObjectURL(f.href), 1e3);
  };
  const h = e.subscribe(u);
  return u(), {
    sync: u,
    dispose() {
      h(), t.replaceChildren();
    }
  };
}
class vp {
  constructor(e, t, n = {}) {
    this.options = n, this.focus.set(...t);
    const r = this.direction.set(...e).sub(this.focus);
    if (this.minPitch = zt.degToRad(n.elevation?.[0] ?? 4), this.maxPitch = zt.degToRad(n.elevation?.[1] ?? 88), [this.minDistance, this.maxDistance] = n.distance ?? [0.5, 80], !(this.minDistance > 0 && this.maxDistance >= this.minDistance && this.minPitch <= this.maxPitch && this.minPitch > -Math.PI / 2 && this.maxPitch < Math.PI / 2 && r.length() > 0))
      throw Error("Invalid orbit limits or camera");
    const s = n.bounds;
    if (s && t.some((o, a) => o < s.min[a] || o > s.max[a]))
      throw Error("Orbit focus outside bounds");
    if (n.azimuth) {
      const [o, a] = n.azimuth;
      if (!(o >= -180 && o <= a && a <= 180))
        throw Error("Invalid orbit azimuth");
      this.minYaw = zt.degToRad(o), this.maxYaw = zt.degToRad(a);
    }
    this.yaw = this.goalYaw = zt.clamp(
      Math.atan2(r.x, r.z),
      this.minYaw,
      this.maxYaw
    ), this.pitch = this.goalPitch = zt.clamp(
      Math.atan2(r.y, Math.hypot(r.x, r.z)),
      this.minPitch,
      this.maxPitch
    ), this.distance = this.goalDistance = zt.clamp(
      r.length(),
      this.minDistance,
      this.maxDistance
    ), this.initial = [this.yaw, this.pitch, this.distance];
  }
  options;
  focus = new D();
  direction = new D();
  yaw;
  pitch;
  distance;
  goalYaw;
  goalPitch;
  goalDistance;
  minYaw = -1 / 0;
  maxYaw = 1 / 0;
  minPitch;
  maxPitch;
  minDistance;
  maxDistance;
  initial;
  rotate(e, t) {
    this.options.onChange?.(), this.goalYaw = zt.clamp(this.goalYaw - e, this.minYaw, this.maxYaw), this.goalPitch = zt.clamp(
      this.goalPitch + t,
      this.minPitch,
      this.maxPitch
    );
  }
  zoom(e) {
    this.options.onChange?.(), !(!Number.isFinite(e) || e <= 0) && (this.goalDistance = zt.clamp(
      this.goalDistance * e,
      this.minDistance,
      this.maxDistance
    ));
  }
  reset() {
    this.options.onChange?.(), [this.goalYaw, this.goalPitch, this.goalDistance] = this.initial, this.options.azimuth || (this.goalYaw += Math.round((this.yaw - this.goalYaw) / (Math.PI * 2)) * Math.PI * 2);
  }
  step(e, t, n = !1) {
    if (!n && this.yaw === this.goalYaw && this.pitch === this.goalPitch && this.distance === this.goalDistance)
      return !1;
    const r = this.options.damping ?? 0.078, s = n || r <= 0 ? 1 : 1 - Math.exp(-Math.min(0.1, Math.max(0, t)) / r), o = (u, h) => Math.abs(u - h) < 8e-5 ? h : u + (h - u) * s;
    this.yaw = o(this.yaw, this.goalYaw), this.pitch = o(this.pitch, this.goalPitch), this.distance = o(this.distance, this.goalDistance);
    const a = this.direction.setFromSphericalCoords(
      1,
      Math.PI / 2 - this.pitch,
      this.yaw
    ), l = this.options.bounds;
    let c = this.distance;
    if (l)
      for (let u = 0; u < 3; u++) {
        const h = a.getComponent(u);
        Math.abs(h) > 1e-7 && (c = Math.min(
          c,
          ((h > 0 ? l.max : l.min)[u] - this.focus.getComponent(u)) / h
        ));
      }
    return e.position.copy(this.focus).addScaledVector(a, Math.max(1e-4, c)), e.lookAt(this.focus), !0;
  }
}
const ea = /* @__PURE__ */ new WeakMap();
function _p(i) {
  let e = 0, t = 0, n = 0;
  if (i instanceof sr) {
    const c = i.parameters;
    e = c.radialSegments, t = c.heightSegments, c.openEnded || (n = +(c.radiusTop > 0) + +(c.radiusBottom > 0));
  } else if (i instanceof Qi)
    e = i.parameters.tubularSegments, t = i.parameters.radialSegments;
  else if (i instanceof is)
    e = i.parameters.radialSegments, t = i.parameters.tubularSegments;
  else if (i instanceof Zi)
    e = i.parameters.widthSegments, t = i.parameters.heightSegments;
  else return [];
  const r = i.attributes.position;
  if ((e + 1) * (t + 1) + n * (e * 2 + 1) !== r.count)
    return [];
  const s = [], o = new D(), a = new D(), l = new D();
  for (const c of [2, 4]) {
    const u = e >= 4 * c ? c : 1, h = (i instanceof Qi || i instanceof Zi) && t >= 4 * c ? c : 1;
    if (u === 1 && h === 1) continue;
    const f = new Uint32Array(r.count);
    let d = 0, g = 0;
    const v = (E, M, x, T) => (o.fromBufferAttribute(r, E - M * x), a.fromBufferAttribute(r, E + (T - M) * x), l.fromBufferAttribute(r, E).distanceTo(o.lerp(a, M / T)));
    for (let E = 0; E <= t; E++)
      for (let M = 0; M <= e; M++) {
        const x = E * (e + 1) + M, T = M === e ? 0 : M % u, w = E === t ? 0 : E % h;
        f[x] = x - T - w * (e + 1), T && (d = Math.max(
          d,
          v(x, T, 1, Math.min(u, e - M + T))
        )), w && (g = Math.max(
          g,
          v(x, w, e + 1, Math.min(h, t - E + w))
        ));
      }
    for (let E = 0; E < n; E++) {
      const M = (e + 1) * (t + 1) + E * (e * 2 + 1);
      for (let x = 0; x < e; x++) f[M + x] = M;
      for (let x = 0; x <= e; x++)
        f[M + e + x] = M + e + x - (x === e ? 0 : x % u);
    }
    const m = i.index.array, p = [];
    for (let E = 0; E < m.length; E += 3) {
      const M = f[m[E]], x = f[m[E + 1]], T = f[m[E + 2]];
      M !== x && x !== T && T !== M && p.push(M, x, T);
    }
    p.length > 0 && p.length < (s.at(-1)?.indices.length ?? m.length) && s.push({ indices: p, errorMeters: d + g });
  }
  return s;
}
function xp(i, e, t) {
  let n = 0, r = 0;
  const s = [];
  for (const [o, a] of e.entries()) {
    a.computeBoundingSphere();
    const l = i.index.array.subarray(r, r + a.index.count), c = [{ indices: l, errorMeters: 0 }];
    for (const u of t[o] ?? _p(a)) {
      const { indices: h, errorMeters: f } = u;
      if (h.length % 3 || !h.length || h.length >= c.at(-1).indices.length || !Number.isFinite(f) || f < c.at(-1).errorMeters)
        throw Error("Invalid LOD level");
      const d = Uint32Array.from(h, (g) => {
        if (!Number.isInteger(g) || g < 0 || g >= a.attributes.position.count)
          throw Error("Invalid LOD index");
        return g + n;
      });
      c.push({ indices: d, errorMeters: f });
    }
    s.push({ bounds: a.boundingSphere, levels: c }), n += a.attributes.position.count, r += l.length;
  }
  ea.set(i, s);
}
function So(i, e = {}) {
  const t = ea.get(i);
  if (!t || !i.index) return;
  const n = new gt();
  for (const [h, f] of Object.entries(i.attributes))
    n.setAttribute(h, f);
  const r = i.index.clone().setUsage(35048);
  n.setIndex(r);
  const s = new Int16Array(t.length).fill(-2), o = new ts(), a = new Ye(), l = new D(), c = r.count / 3, u = { total: c, triangles: c, coarse: 0, culled: 0 };
  return {
    geometry: n,
    stats: u,
    update(h, f, d = e.errorPixels ?? 0.72, g = !0) {
      h.updateMatrixWorld(), a.copy(h.projectionMatrix), a.elements[0] *= 0.99, a.elements[5] *= 0.99, o.setFromProjectionMatrix(a.multiply(h.matrixWorldInverse));
      const v = 0.5 * f * h.projectionMatrix.elements[5];
      let m = !1;
      u.culled = u.coarse = 0;
      for (let p = 0; p < t.length; p++) {
        const { bounds: E, levels: M } = t[p];
        let x = 0;
        if (g && e.cull !== !1 && !o.intersectsSphere(E))
          x = -1, u.culled++;
        else if (g && M.length > 1 && d > 0) {
          l.copy(E.center).applyMatrix4(h.matrixWorldInverse);
          const T = Math.max(h.near, -l.z - E.radius), w = d * T / v;
          for (let R = 1; R < M.length && !(M[R].errorMeters > w * (s[p] >= R ? 1 : 0.82)); R++)
            x = R;
          x > 0 && u.coarse++;
        }
        x !== s[p] && (m = !0, s[p] = x);
      }
      if (m) {
        let p = 0;
        for (let E = 0; E < t.length; E++)
          if (s[E] >= 0) {
            const M = t[E].levels[s[E]].indices;
            r.array.set(M, p), p += M.length;
          }
        n.setDrawRange(0, p), r.clearUpdateRanges(), p && r.addUpdateRange(0, p), r.needsUpdate = !0, u.triangles = p / 3;
      }
      return m;
    },
    dispose() {
      n.dispose();
    }
  };
}
function yp(i, e = !1) {
  const t = i[0].index !== null, n = new Set(Object.keys(i[0].attributes)), r = new Set(Object.keys(i[0].morphAttributes)), s = {}, o = {}, a = i[0].morphTargetsRelative, l = new gt();
  let c = 0;
  for (let u = 0; u < i.length; ++u) {
    const h = i[u];
    let f = 0;
    if (t !== (h.index !== null))
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const d in h.attributes) {
      if (!n.has(d))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + '. All geometries must have compatible attributes; make sure "' + d + '" attribute exists among all geometries, or in none of them.'), null;
      s[d] === void 0 && (s[d] = []), s[d].push(h.attributes[d]), f++;
    }
    if (f !== n.size)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of attributes."), null;
    if (a !== h.morphTargetsRelative)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const d in h.morphAttributes) {
      if (!r.has(d))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ".  .morphAttributes must be consistent throughout all geometries."), null;
      o[d] === void 0 && (o[d] = []), o[d].push(h.morphAttributes[d]);
    }
    if (e) {
      let d;
      if (t)
        d = h.index.count;
      else if (h.attributes.position !== void 0)
        d = h.attributes.position.count;
      else
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(c, d, u), c += d;
    }
  }
  if (t) {
    let u = 0;
    const h = [];
    for (let f = 0; f < i.length; ++f) {
      const d = i[f].index;
      for (let g = 0; g < d.count; ++g)
        h.push(d.getX(g) + u);
      u += i[f].attributes.position.count;
    }
    l.setIndex(h);
  }
  for (const u in s) {
    const h = bo(s[u]);
    if (!h)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " attribute."), null;
    l.setAttribute(u, h);
  }
  for (const u in o) {
    const h = o[u][0].length;
    if (h === 0) break;
    l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[u] = [];
    for (let f = 0; f < h; ++f) {
      const d = [];
      for (let v = 0; v < o[u].length; ++v)
        d.push(o[u][v][f]);
      const g = bo(d);
      if (!g)
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " morphAttribute."), null;
      l.morphAttributes[u].push(g);
    }
  }
  return l;
}
function bo(i) {
  let e, t, n, r = -1, s = 0;
  for (let c = 0; c < i.length; ++c) {
    const u = i[c];
    if (e === void 0 && (e = u.array.constructor), e !== u.array.constructor)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (t === void 0 && (t = u.itemSize), t !== u.itemSize)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (n === void 0 && (n = u.normalized), n !== u.normalized)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (r === -1 && (r = u.gpuType), r !== u.gpuType)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    s += u.count * t;
  }
  const o = new e(s), a = new Rt(o, t, n);
  let l = 0;
  for (let c = 0; c < i.length; ++c) {
    const u = i[c];
    if (u.isInterleavedBufferAttribute) {
      const h = l / t;
      for (let f = 0, d = u.count; f < d; f++)
        for (let g = 0; g < t; g++) {
          const v = u.getComponent(f, g);
          a.setComponent(f + h, g, v);
        }
    } else
      o.set(u.array, l);
    l += u.count * t;
  }
  return r !== void 0 && (a.gpuType = r), a;
}
class Bp {
  details = [];
  parts = [];
  add(e, t, n, r = 0, s = [0, 0, 0], o) {
    if (e.rotateX(s[0]), e.rotateY(s[1]), e.rotateZ(s[2]), e.translate(...t), !e.attributes.position.array.every(Number.isFinite))
      throw Error(JSON.stringify([e.type, t, s]));
    const a = e.attributes.position.count, l = new Float32Array(a * 4), c = new Ve(n);
    for (let u = 0; u < a; u++) l.set([c.r, c.g, c.b, r], 4 * u);
    e.setAttribute("surface", new Rt(l, 4)), this.parts.push(e), this.details.push(o), e.index || e.setIndex(Array.from({ length: a }, (u, h) => h));
  }
  /** Append an already transformed, multi-material chunk. Batch owns it after this call. */
  addPacked(e, t) {
    const n = e.attributes;
    if (!e.index || !n.position?.count || e.index.count % 3 || Object.keys(n).length !== 4 || Object.entries({ position: 3, normal: 3, uv: 2, surface: 4 }).some(
      ([r, s]) => n[r]?.itemSize !== s || n[r]?.count !== n.position.count || !(n[r].array instanceof Float32Array) || !n[r].array.every(Number.isFinite)
    ) || !e.index.array.every((r) => r >= 0 && r < n.position.count))
      throw Error(
        "Expected an indexed Atmos mesh with position, normal, uv and surface"
      );
    this.parts.push(e), this.details.push(t);
  }
  box(e, t, n, r = 0, s) {
    this.add(new ei(...t), e, n, r, s);
  }
  bar(e, t, n, r, s = 0, o = 8) {
    const a = new D(...t).sub(new D(...e)), l = new sr(n, n, a.length(), o, 1, n < 0.095);
    l.applyQuaternion(
      new Zn().setFromUnitVectors(
        new D(0, 1, 0),
        a.normalize()
      )
    ), this.add(
      l,
      [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2, (e[2] + t[2]) / 2],
      r,
      s
    );
  }
  finish() {
    const e = yp(this.parts);
    return xp(e, this.parts, this.details), this.details = [], this.parts.forEach((t) => t.dispose()), this.parts = [], e;
  }
}
async function Mp(i = {}) {
  const { radiance: e, groundOcclusion: t } = i, n = (l = 1) => Number.isFinite(l) && l >= 0 && l <= 1;
  if (e && (!n(e.strength) || e.position.length !== 3 || e.halfSize.length !== 3 || !e.position.every(Number.isFinite) || !e.halfSize.every((l) => Number.isFinite(l) && l > 0)))
    throw Error("Invalid radiance probe");
  if (t && (!n(t.strength) || !(t.span > 0 && Number.isFinite(t.span))))
    throw Error("Invalid contact field");
  async function r(l, c) {
    const u = await $n(l);
    return u.flipY = !1, u.wrapT = 1001, c || (u.wrapS = 1001), u;
  }
  const [s, o] = await Promise.all([
    e ? r(e.url, !0) : null,
    t ? r(t.url, !1) : null
  ]), a = {};
  return e && (a.LOCAL_RADIANCE = 1), t && (a.GROUND_CONTACT = 1), {
    defines: a,
    uniforms: {
      localProbe: { value: s },
      probeOrigin: { value: new D(...e?.position ?? [0, 0, 0]) },
      probeRadius: { value: new D(...e?.halfSize ?? [1, 1, 1]) },
      localGain: { value: e?.strength ?? 1 },
      contactMap: { value: o },
      contactSettings: {
        value: new be(1 / (t?.span ?? 1), t?.strength ?? 1)
      }
    },
    dispose() {
      s?.dispose(), o?.dispose();
    }
  };
}
function Sp({
  width: i,
  length: e,
  level: t
}) {
  const n = new Ye(), r = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1]
  ].map(([a, l]) => new Qe(a * i / 2, t, l * e / 2, 1)), s = r.map((a) => a.clone()), o = new Qe();
  return (a, l) => {
    a.updateMatrixWorld(), n.multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse);
    let c = 1, u = 0, h = 1, f = 0;
    function d(x) {
      const T = 0.5 + 0.5 * x.x / x.w, w = 0.5 - 0.5 * x.y / x.w;
      c = Math.min(c, T), u = Math.max(u, T), h = Math.min(h, w), f = Math.max(f, w);
    }
    for (let x = 0; x < 4; x++) s[x].copy(r[x]).applyMatrix4(n);
    for (let x = 0; x < 4; x++) {
      const T = s[x], w = s[(x + 1) % 4];
      T.w >= a.near && d(T), T.w < a.near != w.w < a.near && d(o.lerpVectors(T, w, (a.near - T.w) / (w.w - T.w)));
    }
    if (c >= 1 || h >= 1 || u <= 0 || f <= 0 || u <= c || f <= h) return !1;
    const { z: g, w: v } = l.viewport, m = Math.max(0, Math.floor((c - 0.045) * g) - 2), p = Math.max(0, Math.floor((h - 0.065) * v) - 2), E = Math.min(g, Math.ceil((u + 0.045) * g) + 2), M = Math.min(v, Math.ceil((f + 0.065) * v) + 2);
    return l.scissor.set(m, p, E - m, M - p), l.scissorTest = !0, !0;
  };
}
const bp = [
  [-0.29, -0.22],
  [0.29, 0.22],
  [-0.22, 0.35],
  [0.22, -0.35],
  [0.46, -0.08],
  [-0.46, 0.08],
  [0.06, 0.46],
  [-0.06, -0.46],
  [0, 0]
];
function Ep(i, e) {
  return e ? 9 : i ? 3 : 5;
}
class Tp {
  targets = [0, 1].map(
    () => new Dt(1, 1, { depthBuffer: !1 })
  );
  next = 0;
  previous = new Ye();
  vp = new Ye();
  original = new Ye();
  valid = !1;
  phase = 0;
  count = 0;
  uniforms = {
    historyMap: { value: this.targets[1].texture },
    reprojection: { value: new Ye() },
    historyWeight: { value: 0 },
    reproject: { value: 0 },
    jitter: { value: new be() }
  };
  get pending() {
    return this.count > 0;
  }
  get target() {
    return this.targets[this.next];
  }
  reset(e = !1) {
    if (this.valid = !1, this.phase = this.count = 0, e) for (const t of this.targets) t.setSize(1, 1);
  }
  begin(e, t, n, r, s) {
    e.updateMatrixWorld(), this.original.copy(e.projectionMatrix), this.vp.multiplyMatrices(this.original, e.matrixWorldInverse);
    const o = this.uniforms, a = this.valid && !this.vp.equals(this.previous);
    o.reproject.value = a ? 1 : 0, o.historyWeight.value = this.valid ? a ? 0.72 : this.phase / (this.phase + 1) : 0, a && o.reprojection.value.copy(this.vp).invert().premultiply(this.previous), s ? this.count = r : this.count === 0 && (this.count = r);
    const l = s ? this.phase % (r - 1) : r - this.count, [c, u] = bp[l === r - 1 ? 8 : l];
    o.jitter.value.set(c / t, u / n), e.projectionMatrix.elements[8] += 2 * c / t, e.projectionMatrix.elements[9] += 2 * u / n, e.projectionMatrixInverse.copy(e.projectionMatrix).invert(), this.target.setSize(t, n), o.historyMap.value = this.targets[1 - this.next].texture, s || this.count--, this.phase = s ? (this.phase + 1) % (r - 1) : Math.min(r - 1, l + 1);
  }
  finish(e) {
    this.previous.copy(this.vp), this.valid = !0, this.next = 1 - this.next, e.projectionMatrix.copy(this.original), e.projectionMatrixInverse.copy(this.original).invert();
  }
  dispose() {
    for (const e of this.targets) e.dispose();
  }
}
const wp = yi + `
varying vec2 st;
uniform sampler2D image,scatterMap,historyMap,backdropDepth;
uniform mat4 reprojection;
uniform float historyWeight,reproject;
uniform vec2 resolution,jitter;
// Compress linear HDR for the 8-bit history. Tone map after reconstruction
// so that a changing eye adaptation never invalidates static geometry.
vec3 historyColor(vec3 c,vec4 veil){
 vec3 v=readLight(c)*veil.a+veil.rgb;
 return sqrt(v/(1.+v));
}
float logDepth(float d){return clamp(-log2(max(1.-d+.000556,.000556))/11.,0.,1.);}
void main(){
 vec4 center=texture2D(image,st);
 // Water has its own animated shader. Never accumulate underwater light data.
 if(center.a<.995){gl_FragColor=vec4(0.);return;}
 float z=texture2D(backdropDepth,st).r;
 vec4 veil=texture2D(scatterMap,st);
 vec3 color=historyColor(center.rgb,veil);
 float weight=historyWeight;
 vec2 prev=st;
 float expected=z;
 if(reproject>.5){
   vec4 p=reprojection*vec4((st+jitter)*2.-1.,z*2.-1.,1.);
   vec3 ndc=p.xyz/max(p.w,.00001);
   prev=ndc.xy*.5+.5;
   expected=ndc.z*.5+.5;
   if(p.w<=0.||any(greaterThan(abs(ndc),vec3(1.))))weight=0.;
 }
 if(weight>0.){
   vec4 old=texture2D(historyMap,prev);
   if(reproject>.5){
     weight*=1.-smoothstep(.004,.014,abs(logDepth(expected)-old.a));
     weight*=1.-smoothstep(.025,.19,length(prev-st));
     vec3 lo=color,hi=color;
     for(int i=0;i<4;i++){
       vec2 dir=i<2?vec2(i==0?1.:-1.,0.):vec2(0.,i==2?1.:-1.);
       vec4 tap=texture2D(image,st+dir/resolution);
       vec3 c=tap.a>.99?historyColor(tap.rgb,veil):color;
       lo=min(lo,c);hi=max(hi,c);
     }
     old.rgb=clamp(old.rgb,lo-.014,hi+.014);
   }
   color=mix(color,old.rgb,old.a>.001?weight:0.);
 }
 gl_FragColor=vec4(color,logDepth(z));
}`;
class Ap {
  elapsed = 0;
  times = [];
  reset() {
    this.elapsed = 0, this.times.length = 0;
  }
  sample(e) {
    if (e <= 0) {
      this.reset();
      return;
    }
    if (this.elapsed += e, this.times.push(e * 1e3), this.elapsed < 1.35) return;
    const t = this.times.length / this.elapsed;
    this.times.sort((r, s) => r - s);
    const n = this.times[Math.ceil(0.95 * this.times.length) - 1];
    return this.reset(), { fps: t, p95: n };
  }
}
function Rp(i, e) {
  const t = new Float32Array((e ? 640 : 1560) * 3);
  let n = 28;
  const r = () => (n = Math.imul(n, 1664525) + 1013904223 >>> 0, n / 4294967296);
  for (let a = 0; a < t.length; a += 3)
    t.set([r() * 16 - 8, r() * 6.6 + 0.56, r() * 34 - 17], a);
  const s = new gt();
  s.setAttribute("position", new Rt(t, 3));
  const o = new st({
    uniforms: i,
    transparent: !0,
    blending: 2,
    depthTest: !1,
    depthWrite: !1,
    vertexShader: `
    uniform float time,air;
    uniform vec2 resolution;
    uniform mat4 sunMatrix;
    uniform highp sampler2DShadow depthMap;
    varying float brightness;
    void main(){
      float phase=position.x*6.5+position.z*19.7;
      vec3 p=position+vec3(.18*sin(time*.25+phase),.36*cos(time*.18+phase),.19*sin(phase+time*.19));
      vec3 light=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
      float lit=texture(depthMap,light);
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(resolution.y*.008/max(1.,-view.z),1.15,5.);
      brightness=lit*air*(.56+.36*sin(time*.47+phase))*smoothstep(.4,1.2,-view.z)*(1.-smoothstep(7.,17.,-view.z));
    }`,
    fragmentShader: `
    uniform vec2 resolution,viewScale;
    uniform sampler2D backdropDepth;
    varying float brightness;
    void main(){
      if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;
      float fade=1.-smoothstep(.05,.48,length(gl_PointCoord-.5));
      gl_FragColor=vec4(1.,.89,.62,brightness*fade);
    }`
  });
  return new nl(s, o);
}
const Cp = ni + `
void main(){
 vec2 q=(st*2.-1.)*basin.xy;
 vec3 p=vec3(q.x,basin.z,q.y);
 float sun=shadow(p);
 gl_FragColor=vec4(sun*transmission(p)*.6,sun);
}`, Pp = ni + ar + `
uniform sampler2D mirror,backdropDepth,slopes,sunOnPool;
uniform vec2 mirrorScale,sunSlope;
uniform float reflections,refraction,waterDepth,ior,lanePitch;
uniform vec3 absorption;
void main(){
 vec2 screen=gl_FragCoord.xy/resolution;
 if(texture2D(backdropDepth,screen*viewScale).r<gl_FragCoord.z)discard;
 vec3 v=normalize(cameraPosition-P);
 vec2 u=P.xz;
 // Two independent travelling normal fields. The B channel stores light ridges.
 vec3 a=texture2D(slopes,u*vec2(.116,.205)+time*vec2(.009,-.025)).rgb;
 vec3 b=texture2D(slopes,u.yx*vec2(.372,.184)+time*vec2(.035,.013)).rgb;
 vec2 slope=(a.xy-.5)*.12+(b.yx-.5)*.062;
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 // First intersection of a refracted ray with the finite, open-topped basin.
 vec3 d=refract(-v,n,1./ior);
 d=mix(-v,d,refraction);
 vec2 sides=(basin.xy-sign(d.xz)*u)/max(abs(d.xz),vec2(.0001));
 float bottom=waterDepth/max(.001,-d.y);
 float path=max(0.,min(bottom,min(sides.x,sides.y)));
 vec3 hit=vec3(u.x,0.,u.y)+d*path;
 bool wall=path<bottom;
 vec2 tile=wall?vec2(sides.x<sides.y?hit.z:hit.x,hit.y):hit.xz;
 float seam=grout(tile*6.,.043);
 float end=basin.y-abs(hit.z);
 float x=abs(mod(hit.x,lanePitch)-.5*lanePitch);
 // End bars and lanes in metres. Derivatives stay continuous at tile seams.
 vec2 aa=clamp(fwidth(hit.xz)*.55,.007,.44);
 float lane=(1.-smoothstep(.096-aa.x,.096+aa.x,x))*smoothstep(1.52-aa.y,1.52+aa.y,end);
 float bar=(1.-smoothstep(.43-aa.x,.43+aa.x,x))*(1.-smoothstep(.08-aa.y,.08+aa.y,abs(end-1.58)));
 lane=wall?0.:max(lane,bar);

 float rim=min(basin.x-abs(u.x),basin.y-abs(u.y));
 // Light travelling from the sun to the hit point has its own entry position.
 vec2 entry=hit.xz-sunSlope*hit.y;
 entry+=slope*(.48*hit.y);
 vec2 border=basin.xy-abs(entry);
 vec4 incident=texture2D(sunOnPool,.5+.5*entry/basin.xy);
 vec3 tint=solarTint()*(sunPower/5.85)*incident.rgb*(smoothstep(.0,.065,min(border.x,border.y))/.6);

 float focus=a.b*b.b*2.85+.16*(a.b+b.b);
 #ifdef LIGHT_WATER
 float beam=incident.a;
 #else
 float beam=texture2D(sunOnPool,.5+.5*u/basin.xy).a;
 if(fine>.5){
   float c=texture2D(slopes,entry*.21+time*vec2(-.017,.024)).b;
   float e=texture2D(slopes,entry.yx*.32+time*vec2(.013,.019)).b;
   focus=.17*focus+2.9*c*e+.19*(c+e);
 }
 #endif
 float tileTone=wall?.71:1.;
 vec3 tileColor=mix(vec3(.051,.171,.168),vec3(.138,.302,.249),smoothstep(.05,.86,rim));
 vec3 floorLight=tileTone*tileColor*(.285*skyRGB+tint*(1.6+focus*1.7))*(1.-.76*lane-.21*seam);
 #ifdef LIGHT_WATER
 // Compact approximation of Beer attenuation over short paths.
 vec3 optical=absorption*path;
 vec3 through=1./(1.+optical*(1.+optical*(.5+.22*optical)));
 #else
 vec3 through=exp(-absorption*path);
 #endif
 vec3 under=mix(skyRGB*vec3(.011,.085,.096),floorLight,through);
 vec2 uv=vec2(screen.x,1.-screen.y)+slope*vec2(.29,.44)*(.48+v.y);
 vec3 reflected=mix(skyRGB*vec3(.07,.112,.138),readLight(texture2D(mirror,clamp(uv,.003,.997)*mirrorScale).rgb),reflections);
 float f0=(ior-1.)/(ior+1.);
 float grazing=1.-sat(dot(v,n));
 float g2=grazing*grazing;
 float fres=mix(f0*f0,1.,g2*g2*grazing);
 // Compensate for the finite distribution of wave slopes under a pixel.
 fres+=.068*(1.-fres)*(1.-smoothstep(.23,.85,v.y));
 float roughWater=mix(.19,.115,smoothstep(.03,.36,v.y));
 vec3 lightOut=mix(haze(under,P),reflected,fres);
 lightOut+=solarTint()*(sunPower/5.85)*beam*vec3(2.7,2.35,1.72)*min(4.,ggx(n,v,light,roughWater))*.42;
 gl_FragColor=vec4(displayLight(lightOut+texture2D(scatterMap,screen).rgb),1.);
}`;
async function Dp(i, e) {
  const {
    fov: t = 64,
    portraitFov: n = e.lens ? t : 78,
    far: r = 90
  } = e.lens ?? {};
  if (![t, n].every((ue) => ue > 0 && ue < 180 && Number.isFinite(ue)) || !(r > 0 && Number.isFinite(r)))
    throw Error("Invalid lens");
  const s = e.weather ? ud(e.weather) : void 0, o = po(e.screenLight), a = e.pbr?.reflection;
  if (a && (e.pool || !Number.isFinite(a.width) || !Number.isFinite(a.length) || !(a.width > 0 && a.length > 0 && Number.isFinite(a.level))))
    throw Error("需要单个有效水平反射面，不能与水池同时启用");
  if (e.traffic && !e.pbr) throw Error("Traffic requires PBR");
  const l = e.pbr ? $d(e.pbr.profile) : void 0, c = /* @__PURE__ */ new Set();
  if (l) {
    const ue = e.geometry.attributes.surface;
    for (let Le = 0; Le < ue.count; Le++) c.add(ue.getW(Le));
  }
  const u = !!l && [...c].every((ue) => ue === 6 || ue >= 13 && ue <= 19);
  function h() {
    if (s)
      return s.read().wetness > 0.1 && z !== "eco" && !U && !(f && s.transitioning) && (c.has(tn.wetAsphalt) || c.has(tn.puddle));
    const ue = l?.uniforms.pbrLayer.value;
    return ue && (c.has(tn.wetAsphalt) && ue[0].x > 0 || c.has(tn.puddle) && ue[1].x > 0);
  }
  const f = matchMedia("(pointer: coarse)").matches || innerWidth < 700, d = e.pool ?? { width: 0, length: 0, level: -100, depth: 1 }, g = new cd({
    canvas: i,
    powerPreference: "high-performance",
    alpha: !1,
    antialias: !1
  });
  g.info.autoReset = !1;
  const v = new Gt(t, 1, r / 1800, r), m = v.clone(), p = new Ps();
  p.background = new Ve(11389646);
  const E = new ht(e.geometry, new st()), M = op(e.environment), x = e.environment ? M.sample() : null, T = x && x.solar[0] > 0 ? { ...e.lighting, sun: x.sun } : e.lighting, [w, R, L, b, S] = await Promise.all([
    Rd(g, E, T, f ? 1536 : 3072),
    yd(e.materials, u && !!e.pbr?.map),
    e.pbr?.map ? $n(e.pbr.map) : null,
    Mp(e.pbr),
    kd(e.urban)
  ]), P = e.detail === !1 ? void 0 : So(e.geometry, e.detail), O = (e.pool || a) && e.detail !== !1 ? So(e.geometry, e.detail) : void 0;
  P && (E.geometry = P.geometry);
  const F = new Tp(), W = g.extensions.has("EXT_color_buffer_float") || g.extensions.has("EXT_color_buffer_half_float"), X = Td();
  let H = e.environment ? M.read() : null, ne = !!H;
  const V = wd(e.look), re = { value: 1 }, ce = Sp(a ?? d);
  let Ee = !1;
  const Re = new Dt(1, 1), Oe = new Dt(1, 1, {
    depthTexture: new rr(1, 1)
  }), Je = new Dt(1, 1, { depthBuffer: !1 }), We = new Ps(), Y = { value: new be(1, 1) }, $ = new ht(
    new sn(2, 2),
    new st({
      uniforms: {
        viewScale: Y,
        packedLight: re,
        ...V.uniforms,
        ...X.uniforms,
        ev: w.uniforms.ev,
        image: { value: Oe.texture },
        scatterMap: { value: Je.texture }
      },
      vertexShader: "varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: Fd,
      depthTest: !1,
      depthWrite: !1
    })
  );
  $.frustumCulled = !1, $.renderOrder = -1, We.add($);
  const de = new Dt(
    f ? 256 : 512,
    f ? 640 : 1280,
    {
      depthBuffer: !1,
      generateMipmaps: !0,
      minFilter: 1008
    }
  ), Ae = d.ior ?? 1.333;
  if (!(Ae > 1 && d.depth > 0))
    throw Error("Invalid water depth or refractive index");
  const me = w.uniforms.light.value, Xe = Math.sqrt(Ae * Ae - 1 + me.y * me.y), Te = {
    sunSlope: { value: new be(me.x / Xe, me.z / Xe) },
    sunOnPool: { value: de.texture },
    viewScale: Y,
    mirrorScale: { value: new be(1, 1) },
    ...V.uniforms,
    ...X.uniforms,
    ...w.uniforms,
    ...R.uniforms,
    ...l?.uniforms,
    ...b.uniforms,
    ...S.uniforms,
    surfaceMap: { value: L ?? R.uniforms.reliefMap.value },
    planarActive: { value: 0 },
    planarLevel: { value: a?.level ?? -100 },
    pavementMirror: { value: null },
    studioStrength: { value: e.pbr?.studio ?? 0 },
    packedLight: re,
    fine: { value: 1 },
    screenLight: {
      value: new D(o.occlusion, o.bounce, o.radius)
    },
    roadWater: { value: new be(-1, 0) },
    aa: { value: 1 },
    refraction: { value: 1 },
    waterDepth: { value: d.depth },
    ior: { value: Ae },
    lanePitch: { value: d.lanePitch ?? 2.8 },
    absorption: {
      value: new D(...d.absorption ?? [0.44, 0.132, 0.075])
    },
    basin: {
      value: new D(d.width * 0.5, d.length * 0.5, d.level)
    },
    slopes: { value: _d() },
    samples: { value: 24 },
    inverseVP: { value: new Ye() },
    roomColor: { value: Oe.texture },
    scatterMap: { value: Je.texture },
    backdropDepth: { value: Oe.depthTexture },
    clipWater: { value: -100 },
    time: { value: 0 },
    reflections: { value: 1 },
    resolution: { value: new be() },
    mirror: { value: Re.texture }
  }, C = new ht(
    $.geometry,
    new st({
      uniforms: {
        image: { value: Oe.texture },
        ...F.uniforms,
        packedLight: re,
        ...V.uniforms,
        ev: Te.ev,
        backdropDepth: Te.backdropDepth,
        resolution: Te.resolution,
        scatterMap: Te.scatterMap
      },
      vertexShader: $.material.vertexShader,
      fragmentShader: wp,
      depthTest: !1,
      depthWrite: !1
    })
  );
  C.frustumCulled = !1;
  const Ze = new st({
    uniforms: {
      ...V.uniforms,
      ...X.uniforms,
      ev: Te.ev,
      image: { value: F.target.texture }
    },
    vertexShader: $.material.vertexShader,
    fragmentShader: yi + ar + `varying vec2 st;uniform sampler2D image;
       void main(){
         vec3 v=texture2D(image,st).rgb;v*=v;
         gl_FragColor=vec4(displayLight(v/max(vec3(.015625),1.-v)),1.);
       }`,
    depthTest: !1,
    depthWrite: !1
  }), Fe = $.material, Ce = new ht(
    $.geometry,
    new st({
      vertexShader: $.material.vertexShader,
      fragmentShader: Ud,
      defines: e.screenLight ? { SCREEN_TAPS: f ? 4 : 8 } : {},
      uniforms: Te,
      depthTest: !1,
      depthWrite: !1
    })
  );
  Ce.frustumCulled = !1, Fe.vertexShader = jr(Fe.vertexShader), Ze.vertexShader = Fe.vertexShader, E.material.dispose(), E.material = new st({
    uniforms: Te,
    vertexShader: Wr,
    defines: l ? { OPAQUE_PBR: 1, ...b.defines, ...S.defines } : {},
    fragmentShader: Dd(!!l, u),
    side: 0
  });
  const _e = e.traffic ? Bd(e.traffic, We, Te, {
    ...b.defines,
    ...S.defines
  }) : void 0, et = s ? hd(We, Te, f) : void 0, he = Ad(Te);
  he.visible = !!H, p.add(E);
  const Be = l ? Kd(e.geometry) : void 0, lt = Be ? new ht(
    Be,
    new st({
      uniforms: Te,
      vertexShader: Wr,
      defines: { ...b.defines, ...S.defines },
      fragmentShader: ni + pd,
      transparent: !0,
      depthWrite: !1,
      side: 0
    })
  ) : void 0;
  lt && p.add(lt), e.skyBackground !== !1 && p.add(he);
  const je = new ht(
    new sn(d.width, d.length),
    new st({
      uniforms: Te,
      vertexShader: jr(Wr),
      fragmentShader: Pp
    })
  );
  je.rotation.x = -Math.PI / 2, je.position.y = d.level, e.pool && We.add(je);
  const A = Rp(Te, f);
  We.add(A);
  const _ = new ht(
    $.geometry,
    new st({
      uniforms: Te,
      vertexShader: C.material.vertexShader,
      fragmentShader: Cp,
      depthTest: !1,
      depthWrite: !1
    })
  );
  _.frustumCulled = !1;
  function B() {
    e.pool && (g.setRenderTarget(de), g.render(_, v), g.setRenderTarget(null));
  }
  H || B();
  const q = new Ap();
  let K = 1, z = "auto", ge = 1, J = 0, xe = !1, ye = !1;
  const ee = S.controls?.subscribe(() => {
    J = 0, F.reset();
  }), ae = l?.subscribe(() => {
    ye = !0, J = 0, F.reset();
  }), De = M.subscribe(() => {
    const ue = M.read();
    H && Object.keys(ue).every(
      (Le) => ue[Le] === H[Le]
    ) || (H = ue, ne = !0);
  });
  function Se() {
    if (!s) return;
    const { cloud: ue, turbidity: Le, wetness: vt, coverage: dt } = s.read();
    M.set({ cloud: ue, turbidity: Le }), Te.roadWater.value.set(vt, dt), F.reset(), J = 0;
  }
  const se = s?.subscribe(Se);
  Se();
  function ze() {
    if (!ne) return;
    if (ne = !1, w.applySky(M.sample()) || !he.visible || J === 0) {
      const Le = Math.sqrt(Ae * Ae - 1 + me.y * me.y);
      Te.sunSlope.value.set(me.x / Le, me.z / Le), B();
    }
    he.visible = !0, F.reset(), J = 0;
  }
  let U = !1, Q = !!P;
  function ie() {
    F.reset();
    const ue = W && z !== "eco" && (!f || z === "high"), Le = Math.min(
      g.capabilities.getMaxAnisotropy() || 1,
      z === "eco" ? 1 : z === "high" ? 8 : f ? 2 : 4,
      e.materials.anisotropy ?? 8
    );
    R.filter(Le), L && L.anisotropy !== Le && (L.anisotropy = Le, L.needsUpdate = !0);
    const vt = z === "eco" || f && z !== "high";
    vt !== !!je.material.defines.LIGHT_WATER && (je.material.defines.LIGHT_WATER = vt, je.material.needsUpdate = !0), re.value = ue ? 0 : 1;
    for (const _t of [Re, Oe]) {
      const pn = ue ? 1016 : 1009;
      _t.texture.type !== pn && (_t.dispose(), _t.texture.type = pn);
    }
    const dt = Math.max(1, i.clientWidth), Ct = Math.max(1, i.clientHeight);
    v.aspect = dt / Ct, v.fov = v.aspect < 0.75 ? n : t, v.updateProjectionMatrix();
    const $t = Math.min(devicePixelRatio, 2, Math.sqrt((z === "high" ? 33e5 : z === "eco" ? 57e4 : f ? 11e5 : 215e4) / dt / Ct)) * ge;
    g.setSize(Math.round(dt * $t), Math.round(Ct * $t), !1), g.getDrawingBufferSize(Te.resolution.value), V.uniforms.filmViewport.value.set(1 / i.width, 1 / i.height), Oe.setSize(i.width, i.height);
    const an = z === "high" ? 0.4 : z === "eco" ? 0.16 : f ? 0.225 : 0.28;
    Je.setSize(
      Math.max(1, Math.floor(i.width * an)),
      Math.max(1, Math.floor(i.height * an))
    ), Te.samples.value = z === "high" ? 44 : z === "eco" ? 14 : f ? 22 : 32;
    const yt = z === "high" ? 0.72 : z === "eco" ? 0.26 : f ? 0.415 : 0.55;
    Re.setSize(
      Math.max(1, Math.floor(i.width * yt)),
      Math.max(1, Math.floor(i.height * yt))
    ), J = 0;
  }
  const fe = new ResizeObserver(ie);
  fe.observe(i), ie();
  function Z(ue) {
    ue.preventDefault(), xe = !0;
  }
  function j() {
    E.geometry = e.geometry, X.reset(), w.restore(), P && (E.geometry = P.geometry), B(), F.reset(), J = 0, xe = !1;
  }
  i.addEventListener("webglcontextlost", Z), i.addEventListener("webglcontextrestored", j);
  const ve = new D();
  function Ne(ue, Le, vt = !1, dt = ue || 1 / 60) {
    if (xe) return;
    K !== ge && (ge = K, ie()), M.advance(
      Math.min(dt, 0.25),
      z === "eco" ? 3 : f ? 5 : 10
    ), X.step(dt), ze(), Te.time.value += Math.min(ue, 0.08), g.info.reset();
    const Ct = Le || J === 0 || U;
    Le && !vt && F.reset();
    const qt = !Ct && F.pending;
    if (Ct) {
      U = f && (vt || ye) && z !== "high", ye = !1;
      const yt = U ? z === "eco" ? 0.66 : 0.73 : 1;
      for (const _t of [Oe, Re]) {
        const pn = Math.max(1, Math.round(_t.width * yt)), An = Math.max(1, Math.round(_t.height * yt));
        _t.viewport.set(0, 0, pn, An), _t.scissor.copy(_t.viewport), _t.scissorTest = U;
      }
      Te.mirrorScale.value.set(
        Re.viewport.z / Re.width,
        Re.viewport.w / Re.height
      ), Y.value.set(
        Oe.viewport.z / Oe.width,
        Oe.viewport.w / Oe.height
      );
    }
    Te.fine.value = U || z === "eco" || f && s?.transitioning ? 0 : 1, Ct && (Ee = !!(e.pool || a && h()) && v.position.y > (a ?? d).level && ce(v, Re), je.visible = !!e.pool && Ee, Te.planarActive.value = 0, Te.pavementMirror.value = null);
    const $t = (e.detail ? e.detail.errorPixels : void 0) ?? (z === "high" ? 0.45 : z === "eco" ? 1 : 0.72);
    if (Ct && P?.update(v, Oe.viewport.w, $t, Q), Ee && Te.reflections.value && Ct && (m.copy(v), m.position.y = (a ?? d).level * 2 - v.position.y, v.getWorldDirection(ve), ve.y *= -1, m.lookAt(ve.add(m.position)), Te.clipWater.value = a ? a.level + 2e-3 : je.position.y, O && (O.update(m, Re.viewport.w, $t, Q), E.geometry = O.geometry), g.setRenderTarget(Re), g.render(p, m), E.geometry = P?.geometry ?? e.geometry, g.setRenderTarget(null), Te.clipWater.value = -100, a && (Te.planarActive.value = 1, Te.pavementMirror.value = Re.texture)), Ct || qt) {
      const yt = Te.aa.value > 0 && !U && z !== "eco" && !s?.transitioning;
      yt ? F.begin(
        v,
        i.width,
        i.height,
        Ep(f, z === "high"),
        vt
      ) : F.reset(Te.aa.value === 0), g.setRenderTarget(Oe), g.render(p, v), Ct && (Te.inverseVP.value.multiplyMatrices(
        v.matrixWorld,
        v.projectionMatrixInverse
      ), X.measure(
        g,
        v,
        Oe.texture,
        Y.value,
        re.value,
        H
      ), g.setRenderTarget(Je), g.render(Ce, v)), yt && (g.setRenderTarget(F.target), g.render(C, v), Ze.uniforms.image.value = F.target.texture, F.finish(v)), $.material = yt ? Ze : Fe, g.setRenderTarget(null);
    }
    A.visible = Te.sunRGB.value.x > 0.05 && z !== "eco" && Te.air.value > 0, _e?.sync(), et && s && et.sync(
      s.read().rain,
      s.raining ? performance.now() * 1e-3 : 0,
      z === "eco"
    ), g.render(We, v), J++;
    const an = q.sample(ue);
    if (an) {
      const { fps: yt, p95: _t } = an;
      return z === "auto" && J > 8 && (K = yt < 42 ? Math.max(0.62, ge - 0.1) : yt > 56 && _t < 22 ? Math.min(1, ge + 0.05) : ge), {
        fps: Math.round(yt),
        p95: _t,
        shaded: [Oe.viewport.z, Oe.viewport.w],
        ...g.info.render
      };
    }
  }
  return {
    camera: v,
    u: Te,
    render: Ne,
    environment: M,
    pbr: l,
    urban: S.controls,
    weather: s,
    setScreenLight(ue) {
      if (!e.screenLight)
        throw Error("Enable screenLight when constructing the scene");
      Object.assign(o, po({ ...o, ...ue })), Te.screenLight.value.set(o.occlusion, o.bounce, o.radius), F.reset(), J = 0;
    },
    traffic: _e?.control,
    get trafficHz() {
      return z === "eco" ? 15 : f ? 24 : 30;
    },
    art: pp(Te, () => {
      J = 0, F.reset();
    }),
    setLook(ue) {
      V.apply(ue), J = 0, F.reset();
    },
    setDetail(ue) {
      Q = ue, J = 0, F.reset();
    },
    get details() {
      return {
        primary: P?.stats,
        reflection: Ee && Te.reflections.value ? O?.stats : void 0
      };
    },
    get hdrFormat() {
      return re.value ? "HDR · 8 位压缩" : "HDR · 16 位浮点";
    },
    get needsRedraw() {
      return J === 0 || U || F.pending || X.pending || ne || M.playing;
    },
    resetStats() {
      q.reset();
    },
    setQuality(ue) {
      q.reset(), K = 1, z = ue, F.reset(ue === "eco"), ge = 1, ie();
    },
    dispose() {
      De(), ae?.(), lt?.material.dispose(), Be?.dispose(), se?.(), et?.dispose(), _e?.dispose(), ee?.(), S.dispose(), b.dispose(), L?.dispose(), fe.disconnect(), P?.dispose(), O?.dispose(), i.removeEventListener("webglcontextlost", Z), i.removeEventListener("webglcontextrestored", j);
      for (const ue of [
        X,
        he.geometry,
        he.material,
        _.material,
        de,
        R,
        w,
        F,
        Re,
        Oe,
        A.geometry,
        A.material,
        Je,
        Ce.material,
        Te.slopes.value,
        $.geometry,
        C.material,
        Ze,
        Fe,
        E.material,
        je.material,
        je.geometry,
        e.geometry,
        g
      ])
        ue.dispose();
    }
  };
}
function Lp(i, e, t, n, r) {
  const s = /* @__PURE__ */ new Set();
  let o = !1, a = 0, l;
  const c = /* @__PURE__ */ new Map(), u = window.matchMedia("(prefers-reduced-motion: reduce)");
  let h = 0, f = 0, d = 0, g = 0, v = !0;
  const m = new AbortController(), p = { signal: m.signal }, E = () => {
    i.rotation.set(f, h, 0, "YXZ"), v = !0, r?.();
  };
  function M(R) {
    a = (R + t.length) % t.length;
    const { eye: L, target: b } = t[o ? t[a].walkFrom ?? a : a];
    c.clear();
    const S = t[a].orbit;
    l = !o && S ? new vp(L, b, {
      ...S,
      onChange: r ?? S.onChange,
      damping: u.matches ? 0 : S.damping
    }) : void 0, i.position.set(...L), i.lookAt(...b);
    const P = new jt().setFromQuaternion(i.quaternion, "YXZ");
    return h = P.y, f = P.x, E(), l?.step(i, 0, !0), { index: a, name: t[a].name };
  }
  M(0), e.addEventListener(
    "pointerdown",
    (R) => {
      c.size >= (l ? 2 : 1) || (e.setPointerCapture(R.pointerId), c.set(R.pointerId, { x: R.clientX, y: R.clientY }));
    },
    p
  ), e.addEventListener(
    "pointermove",
    (R) => {
      const L = c.get(R.pointerId);
      if (!L) return;
      const b = 1.65 / Math.max(320, Math.min(e.clientHeight, e.clientWidth)), S = (R.clientX - L.x) * b, P = (R.clientY - L.y) * b;
      if (l && c.size === 2) {
        for (const O of c.values())
          if (O !== L) {
            const F = Math.hypot(L.x - O.x, L.y - O.y), W = Math.hypot(R.clientX - O.x, R.clientY - O.y);
            F > 5 && W > 5 && l.zoom(F / W);
          }
      } else l ? l.rotate(S, P) : (h += S, f = zt.clamp(f + P, -1.43, 1.43), E());
      L.x = R.clientX, L.y = R.clientY;
    },
    p
  );
  const x = (R) => {
    c.delete(R.pointerId);
  };
  e.addEventListener("lostpointercapture", x, p), e.addEventListener("pointerup", x, p), e.addEventListener("pointercancel", x, p), e.addEventListener(
    "wheel",
    (R) => {
      if (!l || R.ctrlKey) return;
      R.preventDefault();
      const L = R.deltaMode === 1 ? 16 : R.deltaMode === 2 ? e.clientHeight : 1;
      l.zoom(
        Math.exp(zt.clamp(R.deltaY * L * 12e-4, -0.65, 0.65))
      );
    },
    { ...p, passive: !1 }
  ), e.addEventListener("dblclick", () => l?.reset(), p), window.addEventListener(
    "keydown",
    (R) => {
      o && !R.altKey && !R.metaKey && !R.ctrlKey && s.add(R.code);
    },
    p
  ), window.addEventListener("keyup", (R) => s.delete(R.code), p);
  function T() {
    s.clear(), d = g = 0, c.clear();
  }
  window.addEventListener("blur", T, p);
  function w(R) {
    if (l?.step(i, R) && (v = !0), o) {
      const b = (F) => Number(s.has(F)), S = b("KeyD") - b("KeyA") + d, P = b("KeyS") - b("KeyW") + g, O = Math.min(R, 0.075) * 3 / Math.max(1, Math.hypot(S, P));
      if (S || P) {
        const F = i.position.clone();
        F.x += (Math.cos(h) * S + Math.sin(h) * P) * O, n(F) && (i.position.x = F.x), F.x = i.position.x, F.z += (Math.cos(h) * P - Math.sin(h) * S) * O, n(F) && (i.position.z = F.z), v = !0;
      }
    }
    const L = v;
    return v = !1, L;
  }
  return {
    show: M,
    step: w,
    get index() {
      return a;
    },
    get orbit() {
      return l;
    },
    get walking() {
      return o;
    },
    setWalk(R) {
      T(), o = R, (!R || t[a].walkFrom !== void 0) && M(a);
    },
    stick(R, L) {
      d = R, g = L;
    },
    dispose() {
      m.abort();
    }
  };
}
async function zp(i, e, t, n = "auto") {
  if (!t.length) throw Error("Provide at least one camera view");
  const r = await Dp(i, e);
  n !== "auto" && r.setQuality(n);
  let s = !0, o = 0, a = !0, l = !1, c = performance.now();
  function u() {
    !l && !o && a && !document.hidden && (o = requestAnimationFrame(O));
  }
  function h() {
    s = !0, u();
  }
  const f = Lp(r.camera, i, t, () => !1, u), d = r.art.subscribe(h), g = r.traffic, v = r.weather;
  let m = performance.now();
  const p = v?.subscribe(() => {
    m = performance.now(), h();
  });
  let E = performance.now(), M = !1;
  function x() {
    m = E = performance.now(), M = !0, u();
  }
  const T = g?.subscribe(x), w = r.urban?.subscribe(h), R = r.pbr?.subscribe(h), L = r.environment.subscribe(u), b = new ResizeObserver(h);
  b.observe(i);
  const S = new IntersectionObserver(([F]) => {
    a = F.isIntersecting, a && (x(), h());
  });
  S.observe(i);
  function P() {
    x(), h();
  }
  document.addEventListener("visibilitychange", P), i.addEventListener("webglcontextrestored", h);
  function O(F) {
    if (o = 0, l || !a || document.hidden) return;
    const W = Math.max(1e-3, (F - c) / 1e3), X = f.step(W);
    c = F;
    const H = (F - E) * 1e-3;
    v?.transitioning && F - m >= 1e3 / (r.trafficHz / 3) && v.advance(Math.min((F - m) * 1e-3, 0.3)), (g?.playing || v?.raining) && H >= 1 / r.trafficHz - 5e-4 && (g?.advance(Math.min(H, 0.25)), E = F, M = !0), (s || X || r.needsRedraw || M) && (M = !1, r.render(0, s || X, !s && X, W), s = !1), (X || r.needsRedraw || g?.playing || v?.transitioning || v?.raining) && u();
  }
  return u(), {
    environment: r.environment,
    pbr: r.pbr,
    urban: r.urban,
    traffic: g,
    weather: v,
    setScreenLight(F) {
      r.setScreenLight(F), h();
    },
    art: r.art,
    show(F) {
      return h(), f.show(F);
    },
    get orbit() {
      return f.orbit;
    },
    get details() {
      return r.details;
    },
    setLook(F) {
      r.setLook(F), h();
    },
    setDetail(F) {
      r.setDetail(F), h();
    },
    setExposure(F) {
      r.u.ev.value = F, h();
    },
    setQuality(F) {
      r.setQuality(F), h();
    },
    dispose() {
      p?.(), T?.(), w?.(), R?.(), d(), L(), l = !0, b.disconnect(), S.disconnect(), i.removeEventListener("webglcontextrestored", h), cancelAnimationFrame(o), document.removeEventListener("visibilitychange", P), f.dispose(), r.dispose();
    }
  };
}
export {
  Bp as Batch,
  gt as BufferGeometry,
  sr as CylinderGeometry,
  ut as Float32BufferAttribute,
  vp as OrbitRig,
  sn as PlaneGeometry,
  Zi as SphereGeometry,
  Qi as TorusGeometry,
  qo as adaptationGLSL,
  op as createEnvironment,
  Td as createExposureMeter,
  Rd as createLighting,
  $d as createMaterialLibrary,
  yd as createMaterials,
  Dp as createRenderer,
  Id as createTrafficController,
  zd as createUrbanController,
  ud as createWeatherController,
  Up as daylightField,
  $o as defaultEnvironment,
  $r as environments,
  mo as filmLooks,
  Xo as finishes,
  Ed as loadTransport,
  Op as mountArtEditor,
  Np as mountEnvironmentEditor,
  Ip as mountMaterialEditor,
  zp as mountSpace,
  Lp as navigation,
  Fp as pbrAlbedos,
  as as pbrDefaults,
  tn as pbrIds,
  er as pbrLimits,
  fp as presets,
  Ko as sampleSky,
  po as screenLightSettings,
  Yo as skyGLSL,
  Jd as surfaceLabels,
  rn as surfaceNames,
  xo as urbanDefaults,
  nr as validateEnvironment,
  ls as validateMaterial,
  tr as validatePBR,
  Qo as validateProfile,
  fo as weatherPresets
};
