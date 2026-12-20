//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.tanh === 'undefined') {
  var epsilon = 2.220446049250313E-16;
  var taylor_2_bound = Math.sqrt(epsilon);
  var taylor_n_bound = Math.sqrt(taylor_2_bound);
  Math.tanh = function (x) {
    if (Math.abs(x) < taylor_n_bound) {
      var result = x;
      if (Math.abs(x) > taylor_2_bound) {
        result -= x * x * x / 3;
      }
      return result;
    } else {
      var a = Math.exp(+x), b = Math.exp(-x);
      return a === Infinity ? 1 : b === Infinity ? -1 : (a - b) / (a + b);
    }
  };
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis.hoppl = factory(typeof hoppl === 'undefined' ? {} : hoppl);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var tanh = Math.tanh;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(Char, 'Char');
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(MutableIterable, 'MutableIterable');
  initMetadataForCompanion(Companion);
  initMetadataForClass(Long, 'Long', VOID, Number_0);
  initMetadataForClass(arrayIterator$1);
  initMetadataForObject(Digit, 'Digit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, Collection, MutableIterable]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, Collection, MutableIterable, KtList]);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList, [AbstractMutableList, RandomAccess]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtSet, Collection, MutableIterable]);
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, Collection, MutableIterable, KtList, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
  initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [KtSet, Collection, MutableIterable, AbstractMutableSet]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection, MutableIterable, AbstractMutableCollection]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection, MutableIterable, AbstractMutableSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashMapKeysDefault$iterator$1);
  initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, KtSet, Collection, MutableIterable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = m.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'kotlin.collections.InternalMap.containsAllEntries.<anonymous>' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.e6(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, KtSet, Collection, MutableIterable]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(AbstractMap$keys$1$iterator$1);
  initMetadataForClass(AbstractMap$values$1$iterator$1);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(AbstractSet, 'AbstractSet', VOID, AbstractCollection, [AbstractCollection, KtSet]);
  initMetadataForClass(AbstractMap$keys$1, VOID, VOID, AbstractSet);
  initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
  initMetadataForCompanion(Companion_4);
  initMetadataForCompanion(Companion_5);
  initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque_init_$Create$, AbstractMutableList);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForClass(ArrayAsCollection, 'ArrayAsCollection', VOID, VOID, [Collection]);
  initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
  initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForClass(Random, 'Random');
  initMetadataForObject(Default, 'Default', VOID, Random);
  initMetadataForCompanion(Companion_6);
  initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(Random_2, 'Random', Random_2);
  initMetadataForClass(StepLimit, 'StepLimit', StepLimit, Exception);
  initMetadataForClass(Trace, 'Trace');
  initMetadataForClass(DivergentBreakpointException, 'DivergentBreakpointException', VOID, RuntimeException);
  initMetadataForClass(Distribution, 'Distribution');
  initMetadataForClass(Normal, 'Normal', VOID, Distribution);
  initMetadataForClass(LogNormal, 'LogNormal', VOID, Distribution);
  initMetadataForClass(Uniform, 'Uniform', VOID, Distribution);
  initMetadataForClass(Exponential, 'Exponential', VOID, Distribution);
  initMetadataForClass(Beta, 'Beta', VOID, Distribution);
  initMetadataForClass(Gamma, 'Gamma', VOID, Distribution);
  initMetadataForClass(Poisson, 'Poisson', VOID, Distribution);
  initMetadataForClass(Bernoulli, 'Bernoulli', VOID, Distribution);
  initMetadataForClass(Discrete, 'Discrete', VOID, Distribution);
  initMetadataForClass(UniformDiscrete, 'UniformDiscrete', VOID, Distribution);
  initMetadataForClass(Dirichlet, 'Dirichlet', VOID, Distribution);
  initMetadataForClass(HVal, 'HVal');
  initMetadataForClass(HInt, 'HInt', VOID, HVal);
  initMetadataForClass(HFloat, 'HFloat', VOID, HVal);
  initMetadataForClass(HBool, 'HBool', VOID, HVal);
  initMetadataForClass(HString, 'HString', VOID, HVal);
  initMetadataForClass(HVec, 'HVec', VOID, HVal);
  initMetadataForClass(HMap, 'HMap', VOID, HVal);
  initMetadataForClass(HMatrix, 'HMatrix', VOID, HVal);
  initMetadataForClass(HDist, 'HDist', VOID, HVal);
  initMetadataForObject(HNil_0, 'HNil', VOID, HVal);
  initMetadataForClass(Primitive, 'Primitive', VOID, HVal);
  initMetadataForClass(NameError, 'NameError', VOID, Exception);
  initMetadataForClass(Frame, 'Frame');
  initMetadataForClass(Ev, 'Ev', VOID, Frame);
  initMetadataForObject(Discard, 'Discard', VOID, Frame);
  initMetadataForClass(LetK, 'LetK', VOID, Frame);
  initMetadataForClass(IfK, 'IfK', VOID, Frame);
  initMetadataForClass(CallK, 'CallK', VOID, Frame);
  initMetadataForClass(SampleK, 'SampleK', VOID, Frame);
  initMetadataForClass(ObserveK, 'ObserveK', VOID, Frame);
  initMetadataForClass(StepResult, 'StepResult');
  initMetadataForClass(Sample, 'Sample', VOID, StepResult);
  initMetadataForClass(Observe, 'Observe', VOID, StepResult);
  initMetadataForClass(Done, 'Done', VOID, StepResult);
  initMetadataForClass(Closure, 'Closure', VOID, HVal);
  initMetadataForClass(M, 'M');
  initMetadataForClass(Symbol_0, 'Symbol');
  initMetadataForClass(StringToken, 'StringToken');
  initMetadataForClass(SyntaxError, 'SyntaxError', VOID, Exception);
  //endregion
  function CharSequence() {
  }
  function Number_0() {
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function get_indices(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex_0(_this__u8e3s4));
  }
  function max(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      throw NoSuchElementException_init_$Create$();
    var max = _this__u8e3s4[0];
    var inductionVariable = 1;
    var last = get_lastIndex_0(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var e = _this__u8e3s4[i];
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = max;
        max = Math.max(a, e);
      }
       while (!(i === last));
    return max;
  }
  function sum(_this__u8e3s4) {
    var sum = 0.0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
    }
    return sum;
  }
  function toList(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4[0]);
      default:
        return toMutableList(_this__u8e3s4);
    }
  }
  function zip(_this__u8e3s4, other) {
    // Inline function 'kotlin.collections.zip' call
    // Inline function 'kotlin.comparisons.minOf' call
    var a = _this__u8e3s4.length;
    var b = other.length;
    var size = Math.min(a, b);
    var list = ArrayList_init_$Create$_0(size);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.zip.<anonymous>' call
        var t1 = _this__u8e3s4[i];
        var t2 = other[i];
        var tmp$ret$1 = to(t1, t2);
        list.f(tmp$ret$1);
      }
       while (inductionVariable < size);
    return list;
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.g(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.g(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.g(truncated);
    }
    buffer.g(postfix);
    return buffer;
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.g(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.g(separator);
      }
      if (limit < 0 || count <= limit) {
        if (!(transform == null)) {
          buffer.g(transform(element));
        } else {
          buffer.g(element.toString());
        }
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.g(truncated);
    }
    buffer.g(postfix);
    return buffer;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function toMutableList(_this__u8e3s4) {
    var list = ArrayList_init_$Create$_0(_this__u8e3s4.length);
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      list.f(item);
    }
    return list;
  }
  function contains(_this__u8e3s4, element) {
    return indexOf(_this__u8e3s4, element) >= 0;
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.f(item);
    }
    return destination;
  }
  function joinToString_1(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_1(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_1(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.g(prefix);
    var count = 0;
    var tmp0_iterator = _this__u8e3s4.h();
    $l$loop: while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.g(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.g(truncated);
    }
    buffer.g(postfix);
    return buffer;
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.k() + elements.k() | 0);
      result.l(_this__u8e3s4);
      result.l(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function sum_0(_this__u8e3s4) {
    var sum = 0.0;
    var tmp0_iterator = _this__u8e3s4.h();
    while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      sum = sum + element;
    }
    return sum;
  }
  function toList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.h().j();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList_0(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_1(_this__u8e3s4));
  }
  function toDoubleArray(_this__u8e3s4) {
    var result = new Float64Array(_this__u8e3s4.k());
    var index = 0;
    var tmp0_iterator = _this__u8e3s4.h();
    while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      var tmp1 = index;
      index = tmp1 + 1 | 0;
      result[tmp1] = element;
    }
    return result;
  }
  function zip_0(_this__u8e3s4, other) {
    // Inline function 'kotlin.collections.zip' call
    var first = _this__u8e3s4.h();
    var second = other.h();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = collectionSizeOrDefault(_this__u8e3s4, 10);
    var b = collectionSizeOrDefault(other, 10);
    var tmp$ret$0 = Math.min(a, b);
    var list = ArrayList_init_$Create$_0(tmp$ret$0);
    while (first.i() && second.i()) {
      // Inline function 'kotlin.collections.zip.<anonymous>' call
      var t1 = first.j();
      var t2 = second.j();
      var tmp$ret$1 = to(t1, t2);
      list.f(tmp$ret$1);
    }
    return list;
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.n())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.m(get_lastIndex_1(_this__u8e3s4));
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(n >= 0)) {
      // Inline function 'kotlin.collections.drop.<anonymous>' call
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return toList_0(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.k() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last_0(_this__u8e3s4));
      list = ArrayList_init_$Create$_0(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last = _this__u8e3s4.k();
          if (inductionVariable < last)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.f(_this__u8e3s4.m(index));
            }
             while (inductionVariable < last);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var tmp1_iterator = _this__u8e3s4.o(n);
          while (tmp1_iterator.i()) {
            var item = tmp1_iterator.j();
            list.f(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList_init_$Create$();
    }
    var count = 0;
    var tmp2_iterator = _this__u8e3s4.h();
    while (tmp2_iterator.i()) {
      var item_0 = tmp2_iterator.j();
      if (count >= n) {
        list.f(item_0);
      } else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.k() : false) ? _this__u8e3s4.m(index) : null;
  }
  function toMutableList_0(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function toMutableList_1(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList_0(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function last_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.h();
      if (!iterator.i())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      var last_0 = iterator.j();
      while (iterator.i())
        last_0 = iterator.j();
      return last_0;
    }
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var tmp0_iterator = _this__u8e3s4.h();
    while (tmp0_iterator.i()) {
      var item = tmp0_iterator.j();
      destination.f(item);
    }
    return destination;
  }
  function toSet(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptySet();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.h().j();
          }

          tmp = setOf(tmp_0);
          break;
        default:
          tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.k())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_7().p_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function step(_this__u8e3s4, step) {
    checkStepIsPositive(step > 0, step);
    return Companion_instance_8.t(_this__u8e3s4.q_1, _this__u8e3s4.r_1, _this__u8e3s4.s_1 > 0 ? step : -step | 0);
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function plus_0(_this__u8e3s4, elements) {
    var tmp0_safe_receiver = collectionSizeOrNull(elements);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.collections.plus.<anonymous>' call
      tmp = _this__u8e3s4.k() + tmp0_safe_receiver | 0;
    }
    var tmp1_elvis_lhs = tmp;
    var result = LinkedHashSet_init_$Create$_1(mapCapacity(tmp1_elvis_lhs == null ? imul(_this__u8e3s4.k(), 2) : tmp1_elvis_lhs));
    result.l(_this__u8e3s4);
    addAll(result, elements);
    return result;
  }
  function minus(_this__u8e3s4, elements) {
    var other = convertToListIfNotCollection(elements);
    if (other.n())
      return toSet(_this__u8e3s4);
    if (isInterface(other, KtSet)) {
      // Inline function 'kotlin.collections.filterNotTo' call
      var destination = LinkedHashSet_init_$Create$();
      var tmp0_iterator = _this__u8e3s4.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'kotlin.collections.minus.<anonymous>' call
        if (!other.u(element)) {
          destination.f(element);
        }
      }
      return destination;
    }
    var result = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    result.v(other);
    return result;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function _Char___init__impl__6a9atx_0(code) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
    return _Char___init__impl__6a9atx(tmp$ret$0);
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char() {
  }
  function KtList() {
  }
  function Collection() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function KtSet() {
  }
  function MutableIterable() {
  }
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion() {
    Companion_instance = this;
    this.g1_1 = new Long(0, -2147483648);
    this.h1_1 = new Long(-1, 2147483647);
    this.i1_1 = 8;
    this.j1_1 = 64;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Long(low, high) {
    Companion_getInstance();
    Number_0.call(this);
    this.k1_1 = low;
    this.l1_1 = high;
  }
  protoOf(Long).m1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).n1 = function (other) {
    return add(this, other);
  };
  protoOf(Long).o1 = function (other) {
    return subtract(this, other);
  };
  protoOf(Long).p1 = function (other) {
    return multiply(this, other);
  };
  protoOf(Long).q1 = function (other) {
    return divide(this, other);
  };
  protoOf(Long).r1 = function () {
    return this.s1().n1(new Long(1, 0));
  };
  protoOf(Long).t1 = function (bitCount) {
    return shiftLeft(this, bitCount);
  };
  protoOf(Long).u1 = function (bitCount) {
    return shiftRight(this, bitCount);
  };
  protoOf(Long).s1 = function () {
    return new Long(~this.k1_1, ~this.l1_1);
  };
  protoOf(Long).v1 = function () {
    return this.k1_1;
  };
  protoOf(Long).w1 = function () {
    return toNumber(this);
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode_0(this);
  };
  protoOf(Long).valueOf = function () {
    return this.w1();
  };
  function implement(interfaces) {
    var maxSize = 1;
    var masks = [];
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var currentSize = maxSize;
      var tmp1_elvis_lhs = i.prototype.$imask$;
      var imask = tmp1_elvis_lhs == null ? i.$imask$ : tmp1_elvis_lhs;
      if (!(imask == null)) {
        masks.push(imask);
        currentSize = imask.length;
      }
      var iid = i.$metadata$.iid;
      var tmp;
      if (iid == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        // Inline function 'kotlin.js.implement.<anonymous>' call
        tmp = bitMaskWith(iid);
      }
      var iidImask = tmp;
      if (!(iidImask == null)) {
        masks.push(iidImask);
        currentSize = Math.max(currentSize, iidImask.length);
      }
      if (currentSize > maxSize) {
        maxSize = currentSize;
      }
    }
    return compositeBitMask(maxSize, masks);
  }
  function bitMaskWith(activeBit) {
    var numberIndex = activeBit >> 5;
    var intArray = new Int32Array(numberIndex + 1 | 0);
    var positionInNumber = activeBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
    return intArray;
  }
  function compositeBitMask(capacity, masks) {
    var tmp = 0;
    var tmp_0 = new Int32Array(capacity);
    while (tmp < capacity) {
      var tmp_1 = tmp;
      var result = 0;
      var inductionVariable = 0;
      var last = masks.length;
      while (inductionVariable < last) {
        var mask = masks[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (tmp_1 < mask.length) {
          result = result | mask[tmp_1];
        }
      }
      tmp_0[tmp_1] = result;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function isBitSet(_this__u8e3s4, possibleActiveBit) {
    var numberIndex = possibleActiveBit >> 5;
    if (numberIndex > _this__u8e3s4.length)
      return false;
    var positionInNumber = possibleActiveBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function arrayIterator(array) {
    return new arrayIterator$1(array);
  }
  function charArrayOf(arr) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'withType' call
    var type = 'CharArray';
    var array = new Uint16Array(arr);
    array.$type$ = type;
    return array;
  }
  function arrayIterator$1($array) {
    this.y1_1 = $array;
    this.x1_1 = 0;
  }
  protoOf(arrayIterator$1).i = function () {
    return !(this.x1_1 === this.y1_1.length);
  };
  protoOf(arrayIterator$1).j = function () {
    var tmp;
    if (!(this.x1_1 === this.y1_1.length)) {
      var tmp1 = this.x1_1;
      this.x1_1 = tmp1 + 1 | 0;
      tmp = this.y1_1[tmp1];
    } else {
      throw NoSuchElementException_init_$Create$_0('' + this.x1_1);
    }
    return tmp;
  };
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.js.lowIndex.<anonymous>' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.Char' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var code = a.charCodeAt(index);
      var tmp_0;
      // Inline function 'kotlin.code' call
      var this_0 = _Char___init__impl__6a9atx(0);
      if (code < Char__toInt_impl_vasixd(this_0)) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.code' call
        var this_1 = _Char___init__impl__6a9atx(65535);
        tmp_0 = code > Char__toInt_impl_vasixd(this_1);
      }
      if (tmp_0) {
        throw IllegalArgumentException_init_$Create$_0('Invalid Char code: ' + code);
      }
      tmp = numberToChar(code);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter});
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    return obj1 === obj2;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function hashCode(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var MASK = BigInt(4.294967295E9);
    var bigNumber = value < 0 ? -value : value;
    var hashCode = 0;
    var signum = value < 0 ? -1 : 1;
    while (bigNumber != 0) {
      // Inline function 'kotlin.js.unsafeCast' call
      var chunk = Number(bigNumber & MASK);
      hashCode = imul(31, hashCode) + chunk | 0;
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function extendThrowable(this_, message, cause) {
    Error.call(this_);
    setPropertiesToThrowableInstance(this_, message, cause);
  }
  function setPropertiesToThrowableInstance(this_, message, cause) {
    var errorInfo = calculateErrorInfo(Object.getPrototypeOf(this_));
    if ((errorInfo & 1) === 0) {
      var tmp;
      if (message == null) {
        var tmp_0;
        if (!(message === null)) {
          var tmp1_elvis_lhs = cause == null ? null : cause.toString();
          tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
        } else {
          tmp_0 = VOID;
        }
        tmp = tmp_0;
      } else {
        tmp = message;
      }
      this_.message = tmp;
    }
    if ((errorInfo & 2) === 0) {
      this_.cause = cause;
    }
    this_.name = Object.getPrototypeOf(this_).constructor.name;
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function get_ZERO() {
    _init_properties_longJs_kt__elc2w5();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_longJs_kt__elc2w5();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  function compare(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function add(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    var a48 = _this__u8e3s4.l1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.l1_1 & 65535;
    var a16 = _this__u8e3s4.k1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.k1_1 & 65535;
    var b48 = other.l1_1 >>> 16 | 0;
    var b32 = other.l1_1 & 65535;
    var b16 = other.k1_1 >>> 16 | 0;
    var b00 = other.k1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return add(_this__u8e3s4, other.r1());
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.l1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.l1_1 & 65535;
    var a16 = _this__u8e3s4.k1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.k1_1 & 65535;
    var b48 = other.l1_1 >>> 16 | 0;
    var b32 = other.l1_1 & 65535;
    var b16 = other.k1_1 >>> 16 | 0;
    var b00 = other.k1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(halfThis.q1(other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, rem.q1(other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = negate(_this__u8e3s4).q1(negate(other));
      } else {
        tmp = negate(negate(_this__u8e3s4).q1(other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(_this__u8e3s4.q1(negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.k1_1 << numBits_0, _this__u8e3s4.l1_1 << numBits_0 | (_this__u8e3s4.k1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.k1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.k1_1 >>> numBits_0 | 0 | _this__u8e3s4.l1_1 << (32 - numBits_0 | 0), _this__u8e3s4.l1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.l1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.l1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.l1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_longJs_kt__elc2w5();
    if (radix < 2 || 36 < radix) {
      throw Exception_init_$Create$_0('radix out of range: ' + radix);
    }
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = _this__u8e3s4.q1(radixLong);
        var rem = subtract(multiply(div, radixLong), _this__u8e3s4).v1();
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = rem_0.q1(radixToPower);
      var intval = subtract(rem_0, multiply(remDiv, radixToPower)).v1();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.l1_1 === other.l1_1 && _this__u8e3s4.k1_1 === other.k1_1;
  }
  function hashCode_0(l) {
    _init_properties_longJs_kt__elc2w5();
    return l.k1_1 ^ l.l1_1;
  }
  function fromInt(value) {
    _init_properties_longJs_kt__elc2w5();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.l1_1 < 0;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.l1_1 === 0 && _this__u8e3s4.k1_1 === 0;
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return (_this__u8e3s4.k1_1 & 1) === 1;
  }
  function negate(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.r1();
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) < 0;
  }
  function fromNumber(value) {
    _init_properties_longJs_kt__elc2w5();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.k1_1 >= 0 ? _this__u8e3s4.k1_1 : 4.294967296E9 + _this__u8e3s4.k1_1;
  }
  var properties_initialized_longJs_kt_4syf89;
  function _init_properties_longJs_kt__elc2w5() {
    if (!properties_initialized_longJs_kt_4syf89) {
      properties_initialized_longJs_kt_4syf89 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
    }
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    var iid = kind === 'interface' ? generateInterfaceId() : VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    if (!(interfaces == null)) {
      var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
      receiver.$imask$ = implement(interfaces);
    }
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = a.v1();
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToLong(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
    return _Char___init__impl__6a9atx_0(tmp$ret$0);
  }
  function toLong(a) {
    return fromInt(a);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isInterface(obj, iface) {
    return isInterfaceImpl(obj, iface.$metadata$.iid);
  }
  function isInterfaceImpl(obj, iface) {
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var mask = tmp;
    return isBitSet(mask, iface);
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function calculateErrorInfo(proto) {
    var tmp0_safe_receiver = proto.constructor;
    var metadata = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.$metadata$;
    var tmp2_safe_receiver = metadata == null ? null : metadata.errorInfo;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      return tmp2_safe_receiver;
    }
    var result = 0;
    if (hasProp(proto, 'message'))
      result = result | 1;
    if (hasProp(proto, 'cause'))
      result = result | 2;
    if (!(result === 3)) {
      var parentProto = getPrototypeOf(proto);
      if (parentProto != Error.prototype) {
        result = result | calculateErrorInfo(parentProto);
      }
    }
    if (!(metadata == null)) {
      metadata.errorInfo = result;
    }
    return result;
  }
  function hasProp(proto, propName) {
    return proto.hasOwnProperty(propName);
  }
  function getPrototypeOf(obj) {
    return Object.getPrototypeOf(obj);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function toTypedArray(_this__u8e3s4) {
    return [].slice.call(_this__u8e3s4);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function contentEquals(_this__u8e3s4, other) {
    return contentEqualsInternal(_this__u8e3s4, other);
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(newSize >= 0)) {
      // Inline function 'kotlin.collections.copyOf.<anonymous>' call
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return fillFrom(_this__u8e3s4, new Int32Array(newSize));
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(newSize >= 0)) {
      // Inline function 'kotlin.collections.copyOf.<anonymous>' call
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function reverse(_this__u8e3s4) {
    var midPoint = (_this__u8e3s4.k() / 2 | 0) - 1 | 0;
    if (midPoint < 0)
      return Unit_instance;
    var reverseIndex = get_lastIndex_1(_this__u8e3s4);
    var inductionVariable = 0;
    if (inductionVariable <= midPoint)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _this__u8e3s4.m(index);
        _this__u8e3s4.z1(index, _this__u8e3s4.m(reverseIndex));
        _this__u8e3s4.z1(reverseIndex, tmp);
        reverseIndex = reverseIndex - 1 | 0;
      }
       while (!(index === midPoint));
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().a2_1, ch);
    var diff = ch - Digit_getInstance().a2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.a2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function isWhitespaceImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function terminateCollectionToArray(collectionSize, array) {
    return array;
  }
  function arrayOfNulls(reference, size) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.asDynamic' call
    return fillArrayVal(Array(size), null);
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function listOf(element) {
    return arrayListOf([element]);
  }
  function mapOf(pair) {
    return hashMapOf([pair]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_2.c2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_2.c2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function AbstractMutableCollection$removeAll$lambda($elements) {
    return function (it) {
      return $elements.u(it);
    };
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).l = function (elements) {
    this.d2();
    var modified = false;
    var tmp0_iterator = elements.h();
    while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      if (this.f(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).v = function (elements) {
    this.d2();
    var tmp = isInterface(this, MutableIterable) ? this : THROW_CCE();
    return removeAll(tmp, AbstractMutableCollection$removeAll$lambda(elements));
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).d2 = function () {
  };
  function IteratorImpl($outer) {
    this.g2_1 = $outer;
    this.e2_1 = 0;
    this.f2_1 = -1;
  }
  protoOf(IteratorImpl).i = function () {
    return this.e2_1 < this.g2_1.k();
  };
  protoOf(IteratorImpl).j = function () {
    if (!this.i())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var tmp1 = this.e2_1;
    this.e2_1 = tmp1 + 1 | 0;
    tmp.f2_1 = tmp1;
    return this.g2_1.m(this.f2_1);
  };
  protoOf(IteratorImpl).h2 = function () {
    // Inline function 'kotlin.check' call
    // Inline function 'kotlin.contracts.contract' call
    if (!!(this.f2_1 === -1)) {
      // Inline function 'kotlin.collections.IteratorImpl.remove.<anonymous>' call
      var message = 'Call next() or previous() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.g2_1.j2(this.f2_1);
    this.e2_1 = this.f2_1;
    this.f2_1 = -1;
  };
  function ListIteratorImpl($outer, index) {
    this.n2_1 = $outer;
    IteratorImpl.call(this, $outer);
    Companion_instance_2.o2(index, this.n2_1.k());
    this.e2_1 = index;
  }
  function SubList(list, fromIndex, toIndex) {
    AbstractMutableList.call(this);
    this.q2_1 = list;
    this.r2_1 = fromIndex;
    this.s2_1 = 0;
    Companion_instance_2.c2(this.r2_1, toIndex, this.q2_1.k());
    this.s2_1 = toIndex - this.r2_1 | 0;
  }
  protoOf(SubList).t2 = function (index, element) {
    Companion_instance_2.o2(index, this.s2_1);
    this.q2_1.t2(this.r2_1 + index | 0, element);
    this.s2_1 = this.s2_1 + 1 | 0;
  };
  protoOf(SubList).m = function (index) {
    Companion_instance_2.u2(index, this.s2_1);
    return this.q2_1.m(this.r2_1 + index | 0);
  };
  protoOf(SubList).j2 = function (index) {
    Companion_instance_2.u2(index, this.s2_1);
    var result = this.q2_1.j2(this.r2_1 + index | 0);
    this.s2_1 = this.s2_1 - 1 | 0;
    return result;
  };
  protoOf(SubList).z1 = function (index, element) {
    Companion_instance_2.u2(index, this.s2_1);
    return this.q2_1.z1(this.r2_1 + index | 0, element);
  };
  protoOf(SubList).k = function () {
    return this.s2_1;
  };
  protoOf(SubList).d2 = function () {
    return this.q2_1.d2();
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.i2_1 = 0;
  }
  protoOf(AbstractMutableList).f = function (element) {
    this.d2();
    this.t2(this.k(), element);
    return true;
  };
  protoOf(AbstractMutableList).h = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).u = function (element) {
    return this.v2(element) >= 0;
  };
  protoOf(AbstractMutableList).v2 = function (element) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var tmp0_iterator = this.h();
      while (tmp0_iterator.i()) {
        var item = tmp0_iterator.j();
        // Inline function 'kotlin.collections.AbstractMutableList.indexOf.<anonymous>' call
        if (equals(item, element)) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    return tmp$ret$1;
  };
  protoOf(AbstractMutableList).o = function (index) {
    return new ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).x = function (fromIndex, toIndex) {
    return new SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_2.w2(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_2.x2(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.a3_1 = null;
    this.b3_1 = null;
  }
  protoOf(AbstractMutableMap).c3 = function () {
    return new HashMapKeysDefault(this);
  };
  protoOf(AbstractMutableMap).d3 = function () {
    return new HashMapValuesDefault(this);
  };
  protoOf(AbstractMutableMap).d1 = function () {
    var tmp0_elvis_lhs = this.a3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.c3();
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.collections.AbstractMutableMap.<get-keys>.<anonymous>' call
      this.a3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).e1 = function () {
    var tmp0_elvis_lhs = this.b3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.d3();
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.collections.AbstractMutableMap.<get-values>.<anonymous>' call
      this.b3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).d2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_4.i3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_4.j3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(capacity >= 0)) {
      // Inline function 'kotlin.collections.arrayOfUninitializedElements.<anonymous>' call
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.asDynamic' call
    return fillArrayVal(Array(capacity), null);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  function Companion_0() {
    Companion_instance_0 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.Companion.Empty.<anonymous>' call
    this_0.e_1 = true;
    tmp.k3_1 = this_0;
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(initialCapacity >= 0)) {
      // Inline function 'kotlin.collections.ArrayList.<init>.<anonymous>' call
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.k();
    // Inline function 'kotlin.js.asDynamic' call
    $this.d_1.length = $this.k() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.ArrayList.rangeCheck.<anonymous>' call
    Companion_instance_2.u2(index, $this.k());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.ArrayList.insertionRangeCheck.<anonymous>' call
    Companion_instance_2.o2(index, $this.k());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_0();
    AbstractMutableList.call(this);
    this.d_1 = array;
    this.e_1 = false;
  }
  protoOf(ArrayList).k = function () {
    return this.d_1.length;
  };
  protoOf(ArrayList).m = function (index) {
    var tmp = this.d_1[rangeCheck(this, index)];
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).z1 = function (index, element) {
    this.d2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.d_1[index];
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.ArrayList.set.<anonymous>' call
    this.d_1[index] = element;
    var tmp = this_0;
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).f = function (element) {
    this.d2();
    // Inline function 'kotlin.js.asDynamic' call
    this.d_1.push(element);
    this.i2_1 = this.i2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).t2 = function (index, element) {
    this.d2();
    // Inline function 'kotlin.js.asDynamic' call
    this.d_1.splice(insertionRangeCheck(this, index), 0, element);
    this.i2_1 = this.i2_1 + 1 | 0;
  };
  protoOf(ArrayList).l = function (elements) {
    this.d2();
    if (elements.n())
      return false;
    var offset = increaseLength(this, elements.k());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var tmp0_iterator = elements.h();
    while (tmp0_iterator.i()) {
      var item = tmp0_iterator.j();
      // Inline function 'kotlin.collections.ArrayList.addAll.<anonymous>' call
      var tmp1 = index;
      index = tmp1 + 1 | 0;
      var index_0 = checkIndexOverflow(tmp1);
      this.d_1[offset + index_0 | 0] = item;
    }
    this.i2_1 = this.i2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).j2 = function (index) {
    this.d2();
    rangeCheck(this, index);
    this.i2_1 = this.i2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_1(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.d_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.d_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).v2 = function (element) {
    return indexOf(this.d_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.d_1);
  };
  protoOf(ArrayList).l3 = function () {
    return [].slice.call(this.d_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.l3();
  };
  protoOf(ArrayList).d2 = function () {
    if (this.e_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.q3_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashMap_init_$Create$_0(initialCapacity) {
    return HashMap_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_3(original, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_1(original), $this);
    return $this;
  }
  protoOf(HashMap).a1 = function (key) {
    return this.q3_1.s3(key);
  };
  protoOf(HashMap).b1 = function (value) {
    return this.q3_1.b1(value);
  };
  protoOf(HashMap).c3 = function () {
    return new HashMapKeys(this.q3_1);
  };
  protoOf(HashMap).d3 = function () {
    return new HashMapValues(this.q3_1);
  };
  protoOf(HashMap).f1 = function () {
    var tmp0_elvis_lhs = this.r3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.q3_1);
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.collections.HashMap.<get-entries>.<anonymous>' call
      this.r3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).c1 = function (key) {
    return this.q3_1.c1(key);
  };
  protoOf(HashMap).e3 = function (key, value) {
    return this.q3_1.e3(key, value);
  };
  protoOf(HashMap).k = function () {
    return this.q3_1.k();
  };
  protoOf(HashMap).t3 = function (from) {
    return this.q3_1.t3(from);
  };
  function HashMap() {
    this.r3_1 = null;
  }
  function HashMapKeys(backing) {
    AbstractMutableSet.call(this);
    this.u3_1 = backing;
  }
  protoOf(HashMapKeys).k = function () {
    return this.u3_1.k();
  };
  protoOf(HashMapKeys).n = function () {
    return this.u3_1.k() === 0;
  };
  protoOf(HashMapKeys).u = function (element) {
    return this.u3_1.s3(element);
  };
  protoOf(HashMapKeys).f = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapKeys).l = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapKeys).h = function () {
    return this.u3_1.v3();
  };
  protoOf(HashMapKeys).d2 = function () {
    return this.u3_1.w3();
  };
  function HashMapValues(backing) {
    AbstractMutableCollection.call(this);
    this.x3_1 = backing;
  }
  protoOf(HashMapValues).k = function () {
    return this.x3_1.k();
  };
  protoOf(HashMapValues).n = function () {
    return this.x3_1.k() === 0;
  };
  protoOf(HashMapValues).y3 = function (element) {
    return this.x3_1.b1(element);
  };
  protoOf(HashMapValues).u = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.y3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValues).z3 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).f = function (element) {
    return this.z3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValues).a4 = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).l = function (elements) {
    return this.a4(elements);
  };
  protoOf(HashMapValues).h = function () {
    return this.x3_1.b4();
  };
  protoOf(HashMapValues).d2 = function () {
    return this.x3_1.w3();
  };
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).h = function () {
    return this.d4_1.e4();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.d4_1 = backing;
  }
  protoOf(HashMapEntrySetBase).k = function () {
    return this.d4_1.k();
  };
  protoOf(HashMapEntrySetBase).n = function () {
    return this.d4_1.k() === 0;
  };
  protoOf(HashMapEntrySetBase).f4 = function (element) {
    return this.d4_1.h4(element);
  };
  protoOf(HashMapEntrySetBase).u = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.f4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).g4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).f = function (element) {
    return this.g4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).l = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).w = function (elements) {
    return this.d4_1.i4(elements);
  };
  protoOf(HashMapEntrySetBase).d2 = function () {
    return this.d4_1.w3();
  };
  function HashMapKeysDefault$iterator$1($entryIterator) {
    this.j4_1 = $entryIterator;
  }
  protoOf(HashMapKeysDefault$iterator$1).i = function () {
    return this.j4_1.i();
  };
  protoOf(HashMapKeysDefault$iterator$1).j = function () {
    return this.j4_1.j().y();
  };
  protoOf(HashMapKeysDefault$iterator$1).h2 = function () {
    return this.j4_1.h2();
  };
  function HashMapKeysDefault(backingMap) {
    AbstractMutableSet.call(this);
    this.k4_1 = backingMap;
  }
  protoOf(HashMapKeysDefault).l4 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
  };
  protoOf(HashMapKeysDefault).f = function (element) {
    return this.l4((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapKeysDefault).s3 = function (element) {
    return this.k4_1.a1(element);
  };
  protoOf(HashMapKeysDefault).u = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.s3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapKeysDefault).h = function () {
    var entryIterator = this.k4_1.f1().h();
    return new HashMapKeysDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapKeysDefault).k = function () {
    return this.k4_1.k();
  };
  protoOf(HashMapKeysDefault).d2 = function () {
    return this.k4_1.d2();
  };
  function HashMapValuesDefault$iterator$1($entryIterator) {
    this.m4_1 = $entryIterator;
  }
  protoOf(HashMapValuesDefault$iterator$1).i = function () {
    return this.m4_1.i();
  };
  protoOf(HashMapValuesDefault$iterator$1).j = function () {
    return this.m4_1.j().z();
  };
  protoOf(HashMapValuesDefault$iterator$1).h2 = function () {
    return this.m4_1.h2();
  };
  function HashMapValuesDefault(backingMap) {
    AbstractMutableCollection.call(this);
    this.n4_1 = backingMap;
  }
  protoOf(HashMapValuesDefault).z3 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
  };
  protoOf(HashMapValuesDefault).f = function (element) {
    return this.z3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValuesDefault).y3 = function (element) {
    return this.n4_1.b1(element);
  };
  protoOf(HashMapValuesDefault).u = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.y3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(HashMapValuesDefault).h = function () {
    var entryIterator = this.n4_1.f1().h();
    return new HashMapValuesDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapValuesDefault).k = function () {
    return this.n4_1.k();
  };
  protoOf(HashMapValuesDefault).d2 = function () {
    return this.n4_1.d2();
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.o4_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(elements, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.k()), $this);
    var tmp0_iterator = elements.h();
    while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      $this.o4_1.e3(element, true);
    }
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_3(initialCapacity, $this) {
    HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).f = function (element) {
    return this.o4_1.e3(element, true) == null;
  };
  protoOf(HashSet).u = function (element) {
    return this.o4_1.s3(element);
  };
  protoOf(HashSet).n = function () {
    return this.o4_1.k() === 0;
  };
  protoOf(HashSet).h = function () {
    return this.o4_1.v3();
  };
  protoOf(HashSet).k = function () {
    return this.o4_1.k();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_1, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity) {
    return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_1(original, $this) {
    InternalHashMap_init_$Init$_0(original.k(), $this);
    $this.t3(original);
    return $this;
  }
  function InternalHashMap_init_$Create$_1(original) {
    return InternalHashMap_init_$Init$_1(original, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(loadFactor > 0)) {
      // Inline function 'kotlin.collections.InternalHashMap.<init>.<anonymous>' call
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_2(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.p4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.s4_1.length;
  }
  function registerModification($this) {
    $this.w4_1 = $this.w4_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.u4_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.u4_1 | 0;
    var gaps = $this.u4_1 - $this.k() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_2.z4(_get_capacity__a9k9f3($this), minCapacity);
      $this.p4_1 = copyOfUninitializedElements($this.p4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.q4_1;
      tmp.q4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.r4_1 = copyOf($this.r4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_1, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.q4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.q4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode(key), -1640531527) >>> $this.v4_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.q4_1;
    while (i < $this.u4_1) {
      var hash = $this.r4_1[i];
      if (hash >= 0) {
        $this.p4_1[j] = $this.p4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.r4_1[j] = hash;
          $this.s4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.p4_1, j, $this.u4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.u4_1);
    }
    $this.u4_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.u4_1 > $this.x4_1) {
      compact($this, false);
    }
    $this.s4_1 = new Int32Array(newHashSize);
    $this.v4_1 = computeShift(Companion_instance_1, newHashSize);
    var i = 0;
    while (i < $this.u4_1) {
      var tmp0 = i;
      i = tmp0 + 1 | 0;
      if (!putRehash($this, tmp0)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.p4_1[i]);
    var probesLeft = $this.t4_1;
    while (true) {
      var index = $this.s4_1[hash_0];
      if (index === 0) {
        $this.s4_1[hash_0] = i + 1 | 0;
        $this.r4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var tmp0 = hash_0;
      hash_0 = tmp0 - 1 | 0;
      if (tmp0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.t4_1;
    while (true) {
      var index = $this.s4_1[hash_0];
      if (index === 0)
        return -1;
      if (index > 0 && equals($this.p4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var tmp0 = hash_0;
      hash_0 = tmp0 - 1 | 0;
      if (tmp0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findValue($this, value) {
    var i = $this.u4_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.r4_1[i] >= 0 && equals(ensureNotNull($this.q4_1)[i], value))
        return i;
    }
    return -1;
  }
  function addKey($this, key) {
    $this.w3();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.t4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.s4_1[hash_0];
        if (index <= 0) {
          if ($this.u4_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var tmp1 = $this.u4_1;
          $this.u4_1 = tmp1 + 1 | 0;
          var putIndex = tmp1;
          $this.p4_1[putIndex] = key;
          $this.r4_1[putIndex] = hash_0;
          $this.s4_1[hash_0] = putIndex + 1 | 0;
          $this.x4_1 = $this.x4_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.t4_1)
            $this.t4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.p4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var tmp4 = hash_0;
        hash_0 = tmp4 - 1 | 0;
        if (tmp4 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.p4_1, index);
    var tmp0_safe_receiver = $this.q4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.r4_1[index]);
    $this.r4_1[index] = -1;
    $this.x4_1 = $this.x4_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    var patchAttemptsLeft = coerceAtMost(imul($this.t4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    while (true) {
      var tmp0 = hash_0;
      hash_0 = tmp0 - 1 | 0;
      if (tmp0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.t4_1) {
        $this.s4_1[hole] = 0;
        return Unit_instance;
      }
      var index = $this.s4_1[hash_0];
      if (index === 0) {
        $this.s4_1[hole] = 0;
        return Unit_instance;
      }
      if (index < 0) {
        $this.s4_1[hole] = -1;
        hole = hash_0;
        probeDistance = 0;
      } else {
        var otherHash = hash($this, $this.p4_1[index - 1 | 0]);
        if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
          $this.s4_1[hole] = index;
          $this.r4_1[index - 1 | 0] = hole;
          hole = hash_0;
          probeDistance = 0;
        }
      }
      patchAttemptsLeft = patchAttemptsLeft - 1 | 0;
      if (patchAttemptsLeft < 0) {
        $this.s4_1[hole] = -1;
        return Unit_instance;
      }
    }
  }
  function contentEquals_0($this, other) {
    return $this.x4_1 === other.k() && $this.i4(other.f1());
  }
  function putEntry($this, entry) {
    var index = addKey($this, entry.y());
    var valuesArray = allocateValuesArray($this);
    if (index >= 0) {
      valuesArray[index] = entry.z();
      return true;
    }
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    if (!equals(entry.z(), oldValue)) {
      valuesArray[(-index | 0) - 1 | 0] = entry.z();
      return true;
    }
    return false;
  }
  function putAllEntries($this, from) {
    if (from.n())
      return false;
    ensureExtraCapacity($this, from.k());
    var it = from.h();
    var updated = false;
    while (it.i()) {
      if (putEntry($this, it.j()))
        updated = true;
    }
    return updated;
  }
  function Companion_1() {
    this.a5_1 = -1640531527;
    this.b5_1 = 8;
    this.c5_1 = 2;
    this.d5_1 = -1;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    return Companion_instance_1;
  }
  function Itr(map) {
    this.e5_1 = map;
    this.f5_1 = 0;
    this.g5_1 = -1;
    this.h5_1 = this.e5_1.w4_1;
    this.i5();
  }
  protoOf(Itr).i5 = function () {
    while (this.f5_1 < this.e5_1.u4_1 && this.e5_1.r4_1[this.f5_1] < 0) {
      this.f5_1 = this.f5_1 + 1 | 0;
    }
  };
  protoOf(Itr).i = function () {
    return this.f5_1 < this.e5_1.u4_1;
  };
  protoOf(Itr).h2 = function () {
    this.j5();
    // Inline function 'kotlin.check' call
    // Inline function 'kotlin.contracts.contract' call
    if (!!(this.g5_1 === -1)) {
      // Inline function 'kotlin.collections.Itr.remove.<anonymous>' call
      var message = 'Call next() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.e5_1.w3();
    removeEntryAt(this.e5_1, this.g5_1);
    this.g5_1 = -1;
    this.h5_1 = this.e5_1.w4_1;
  };
  protoOf(Itr).j5 = function () {
    if (!(this.e5_1.w4_1 === this.h5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).j = function () {
    this.j5();
    if (this.f5_1 >= this.e5_1.u4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var tmp1 = this.f5_1;
    this.f5_1 = tmp1 + 1 | 0;
    tmp.g5_1 = tmp1;
    var result = this.e5_1.p4_1[this.g5_1];
    this.i5();
    return result;
  };
  function ValuesItr(map) {
    Itr.call(this, map);
  }
  protoOf(ValuesItr).j = function () {
    this.j5();
    if (this.f5_1 >= this.e5_1.u4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var tmp1 = this.f5_1;
    this.f5_1 = tmp1 + 1 | 0;
    tmp.g5_1 = tmp1;
    var result = ensureNotNull(this.e5_1.q4_1)[this.g5_1];
    this.i5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).j = function () {
    this.j5();
    if (this.f5_1 >= this.e5_1.u4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var tmp1 = this.f5_1;
    this.f5_1 = tmp1 + 1 | 0;
    tmp.g5_1 = tmp1;
    var result = new EntryRef(this.e5_1, this.g5_1);
    this.i5();
    return result;
  };
  protoOf(EntriesItr).w5 = function () {
    if (this.f5_1 >= this.e5_1.u4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var tmp1 = this.f5_1;
    this.f5_1 = tmp1 + 1 | 0;
    tmp.g5_1 = tmp1;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.e5_1.p4_1[this.g5_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.e5_1.q4_1)[this.g5_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.i5();
    return result;
  };
  protoOf(EntriesItr).x5 = function (sb) {
    if (this.f5_1 >= this.e5_1.u4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var tmp1 = this.f5_1;
    this.f5_1 = tmp1 + 1 | 0;
    tmp.g5_1 = tmp1;
    var key = this.e5_1.p4_1[this.g5_1];
    if (equals(key, this.e5_1)) {
      sb.a6('(this Map)');
    } else {
      sb.z5(key);
    }
    sb.b6(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.e5_1.q4_1)[this.g5_1];
    if (equals(value, this.e5_1)) {
      sb.a6('(this Map)');
    } else {
      sb.z5(value);
    }
    this.i5();
  };
  function EntryRef(map, index) {
    this.c6_1 = map;
    this.d6_1 = index;
  }
  protoOf(EntryRef).y = function () {
    return this.c6_1.p4_1[this.d6_1];
  };
  protoOf(EntryRef).z = function () {
    return ensureNotNull(this.c6_1.q4_1)[this.d6_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.y(), this.y());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.z(), this.z());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.y();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.z();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.y()) + '=' + toString_0(this.z());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.p4_1 = keysArray;
    this.q4_1 = valuesArray;
    this.r4_1 = presenceArray;
    this.s4_1 = hashArray;
    this.t4_1 = maxProbeDistance;
    this.u4_1 = length;
    this.v4_1 = computeShift(Companion_instance_1, _get_hashSize__tftcho(this));
    this.w4_1 = 0;
    this.x4_1 = 0;
    this.y4_1 = false;
  }
  protoOf(InternalHashMap).k = function () {
    return this.x4_1;
  };
  protoOf(InternalHashMap).b1 = function (value) {
    return findValue(this, value) >= 0;
  };
  protoOf(InternalHashMap).c1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.q4_1)[index];
  };
  protoOf(InternalHashMap).s3 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).e3 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).t3 = function (from) {
    this.w3();
    putAllEntries(this, from.f1());
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals_0(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.e4();
    while (it.i()) {
      result = result + it.w5() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.x4_1, 3) | 0);
    sb.a6('{');
    var i = 0;
    var it = this.e4();
    while (it.i()) {
      if (i > 0) {
        sb.a6(', ');
      }
      it.x5(sb);
      i = i + 1 | 0;
    }
    sb.a6('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).w3 = function () {
    if (this.y4_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).h4 = function (entry) {
    var index = findKey(this, entry.y());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.q4_1)[index], entry.z());
  };
  protoOf(InternalHashMap).e6 = function (entry) {
    return this.h4(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).v3 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).b4 = function () {
    return new ValuesItr(this);
  };
  protoOf(InternalHashMap).e4 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_1(original, $this) {
    HashMap_init_$Init$_3(original, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_1(original) {
    return LinkedHashMap_init_$Init$_1(original, objectCreate(protoOf(LinkedHashMap)));
  }
  protoOf(LinkedHashMap).d2 = function () {
    return this.q3_1.w3();
  };
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(elements, $this) {
    HashSet_init_$Init$_1(elements, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(elements) {
    return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_1(initialCapacity) {
    return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).d2 = function () {
    return this.o4_1.w3();
  };
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function json(pairs) {
    var res = {};
    var inductionVariable = 0;
    var last = pairs.length;
    while (inductionVariable < last) {
      var tmp1_loop_parameter = pairs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var name = tmp1_loop_parameter.q6();
      var value = tmp1_loop_parameter.r6();
      res[name] = value;
    }
    return res;
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var tmp0 = index;
      index = tmp0 + 1 | 0;
      arr[tmp] = src[tmp0];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var tmp0 = index;
        index = tmp0 + 1 | 0;
        result[tmp0] = defaultValue;
      }
    }
    return result;
  }
  function get_INV_2_26() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_26;
  }
  var INV_2_26;
  function get_INV_2_53() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_53;
  }
  var INV_2_53;
  function doubleFromParts(hi26, low27) {
    _init_properties_PlatformRandom_kt__6kjv62();
    return hi26 * get_INV_2_26() + low27 * get_INV_2_53();
  }
  function defaultPlatformRandom() {
    _init_properties_PlatformRandom_kt__6kjv62();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
    return Random_1(tmp$ret$0);
  }
  var properties_initialized_PlatformRandom_kt_uibhw8;
  function _init_properties_PlatformRandom_kt__6kjv62() {
    if (!properties_initialized_PlatformRandom_kt_uibhw8) {
      properties_initialized_PlatformRandom_kt_uibhw8 = true;
      // Inline function 'kotlin.math.pow' call
      INV_2_26 = Math.pow(2.0, -26);
      // Inline function 'kotlin.math.pow' call
      INV_2_53 = Math.pow(2.0, -53);
    }
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.y5_1 = !(content === undefined) ? content : '';
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.y5_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.y5_1;
    // Inline function 'kotlin.contracts.contract' call
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).b6 = function (value) {
    this.y5_1 = this.y5_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).g = function (value) {
    this.y5_1 = this.y5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).z5 = function (value) {
    this.y5_1 = this.y5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).a6 = function (value) {
    var tmp = this;
    var tmp_0 = this.y5_1;
    tmp.y5_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.y5_1;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charSequenceGet(uppercase, 0);
  }
  function isWhitespace(_this__u8e3s4) {
    return isWhitespaceImpl(_this__u8e3s4);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toDoubleOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.takeIf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var this_0 = +_this__u8e3s4;
    // Inline function 'kotlin.contracts.contract' call
    var tmp;
    // Inline function 'kotlin.text.toDoubleOrNull.<anonymous>' call
    if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.text.digitOf.<anonymous>' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  function isNaN_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    switch (_this__u8e3s4.toLowerCase()) {
      case 'nan':
      case '+nan':
      case '-nan':
        return true;
      default:
        return false;
    }
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).u = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var tmp0_iterator = this.h();
      while (tmp0_iterator.i()) {
        var element_0 = tmp0_iterator.j();
        // Inline function 'kotlin.collections.AbstractCollection.contains.<anonymous>' call
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).w = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = elements.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'kotlin.collections.AbstractCollection.containsAll.<anonymous>' call
        if (!this.u(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).n = function () {
    return this.k() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_1(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function Companion_2() {
    this.b2_1 = 2147483639;
  }
  protoOf(Companion_2).u2 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_2).o2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_2).c2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_2).z4 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_2).x2 = function (c) {
    var hashCode_0 = 1;
    var tmp0_iterator = c.h();
    while (tmp0_iterator.i()) {
      var e = tmp0_iterator.j();
      var tmp = imul(31, hashCode_0);
      var tmp2_elvis_lhs = e == null ? null : hashCode(e);
      hashCode_0 = tmp + (tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs) | 0;
    }
    return hashCode_0;
  };
  protoOf(Companion_2).w2 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    var otherIterator = other.h();
    var tmp0_iterator = c.h();
    while (tmp0_iterator.i()) {
      var elem = tmp0_iterator.j();
      var elemOther = otherIterator.j();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function AbstractMap$keys$1$iterator$1($entryIterator) {
    this.s6_1 = $entryIterator;
  }
  protoOf(AbstractMap$keys$1$iterator$1).i = function () {
    return this.s6_1.i();
  };
  protoOf(AbstractMap$keys$1$iterator$1).j = function () {
    return this.s6_1.j().y();
  };
  function AbstractMap$values$1$iterator$1($entryIterator) {
    this.t6_1 = $entryIterator;
  }
  protoOf(AbstractMap$values$1$iterator$1).i = function () {
    return this.t6_1.i();
  };
  protoOf(AbstractMap$values$1$iterator$1).j = function () {
    return this.t6_1.j().z();
  };
  function toString_2($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.f1().h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'kotlin.collections.AbstractMap.implFindEntry.<anonymous>' call
        if (equals(element.y(), key)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function Companion_3() {
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function AbstractMap$keys$1(this$0) {
    this.u6_1 = this$0;
    AbstractSet.call(this);
  }
  protoOf(AbstractMap$keys$1).s3 = function (element) {
    return this.u6_1.a1(element);
  };
  protoOf(AbstractMap$keys$1).u = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.s3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(AbstractMap$keys$1).h = function () {
    var entryIterator = this.u6_1.f1().h();
    return new AbstractMap$keys$1$iterator$1(entryIterator);
  };
  protoOf(AbstractMap$keys$1).k = function () {
    return this.u6_1.k();
  };
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return this$0.v6(it);
    };
  }
  function AbstractMap$values$1(this$0) {
    this.w6_1 = this$0;
    AbstractCollection.call(this);
  }
  protoOf(AbstractMap$values$1).y3 = function (element) {
    return this.w6_1.b1(element);
  };
  protoOf(AbstractMap$values$1).u = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.y3((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(AbstractMap$values$1).h = function () {
    var entryIterator = this.w6_1.f1().h();
    return new AbstractMap$values$1$iterator$1(entryIterator);
  };
  protoOf(AbstractMap$values$1).k = function () {
    return this.w6_1.k();
  };
  function AbstractMap() {
    this.f3_1 = null;
    this.g3_1 = null;
  }
  protoOf(AbstractMap).a1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).b1 = function (value) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var this_0 = this.f1();
      var tmp;
      if (isInterface(this_0, Collection)) {
        tmp = this_0.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var tmp0_iterator = this_0.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'kotlin.collections.AbstractMap.containsValue.<anonymous>' call
        if (equals(element.z(), value)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).h3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.y();
    var value = entry.z();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).c1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).a1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.k() === other.k()))
      return false;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var this_0 = other.f1();
      var tmp;
      if (isInterface(this_0, Collection)) {
        tmp = this_0.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = this_0.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'kotlin.collections.AbstractMap.equals.<anonymous>' call
        if (!this.h3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).c1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.z();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode(this.f1());
  };
  protoOf(AbstractMap).n = function () {
    return this.k() === 0;
  };
  protoOf(AbstractMap).k = function () {
    return this.f1().k();
  };
  protoOf(AbstractMap).d1 = function () {
    if (this.f3_1 == null) {
      var tmp = this;
      tmp.f3_1 = new AbstractMap$keys$1(this);
    }
    return ensureNotNull(this.f3_1);
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.f1();
    return joinToString_1(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  protoOf(AbstractMap).v6 = function (entry) {
    return toString_2(this, entry.y()) + '=' + toString_2(this, entry.z());
  };
  protoOf(AbstractMap).e1 = function () {
    if (this.g3_1 == null) {
      var tmp = this;
      tmp.g3_1 = new AbstractMap$values$1(this);
    }
    return ensureNotNull(this.g3_1);
  };
  function Companion_4() {
  }
  protoOf(Companion_4).j3 = function (c) {
    var hashCode_0 = 0;
    var tmp0_iterator = c.h();
    while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      var tmp = hashCode_0;
      var tmp2_elvis_lhs = element == null ? null : hashCode(element);
      hashCode_0 = tmp + (tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs) | 0;
    }
    return hashCode_0;
  };
  protoOf(Companion_4).i3 = function (c, other) {
    if (!(c.k() === other.k()))
      return false;
    // Inline function 'kotlin.collections.containsAll' call
    return c.w(other);
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractSet() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_4.i3(this, other);
  };
  protoOf(AbstractSet).hashCode = function () {
    return Companion_instance_4.j3(this);
  };
  function ArrayDeque_init_$Init$($this) {
    AbstractMutableList.call($this);
    ArrayDeque.call($this);
    $this.z6_1 = Companion_getInstance_5().b7_1;
    return $this;
  }
  function ArrayDeque_init_$Create$() {
    return ArrayDeque_init_$Init$(objectCreate(protoOf(ArrayDeque)));
  }
  function ArrayDeque_init_$Init$_0(elements, $this) {
    AbstractMutableList.call($this);
    ArrayDeque.call($this);
    var tmp = $this;
    // Inline function 'kotlin.collections.toTypedArray' call
    tmp.z6_1 = copyToArray(elements);
    $this.a7_1 = $this.z6_1.length;
    // Inline function 'kotlin.collections.isEmpty' call
    if ($this.z6_1.length === 0)
      $this.z6_1 = Companion_getInstance_5().b7_1;
    return $this;
  }
  function ArrayDeque_init_$Create$_0(elements) {
    return ArrayDeque_init_$Init$_0(elements, objectCreate(protoOf(ArrayDeque)));
  }
  function ensureCapacity_0($this, minCapacity) {
    if (minCapacity < 0)
      throw IllegalStateException_init_$Create$_0('Deque is too big.');
    if (minCapacity <= $this.z6_1.length)
      return Unit_instance;
    if ($this.z6_1 === Companion_getInstance_5().b7_1) {
      var tmp = $this;
      // Inline function 'kotlin.arrayOfNulls' call
      var size = coerceAtLeast(minCapacity, 10);
      tmp.z6_1 = fillArrayVal(Array(size), null);
      return Unit_instance;
    }
    var newCapacity = Companion_instance_2.z4($this.z6_1.length, minCapacity);
    copyElements($this, newCapacity);
  }
  function copyElements($this, newCapacity) {
    // Inline function 'kotlin.arrayOfNulls' call
    var newElements = fillArrayVal(Array(newCapacity), null);
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = $this.z6_1;
    var startIndex = $this.y6_1;
    var endIndex = $this.z6_1.length;
    arrayCopy(this_0, newElements, 0, startIndex, endIndex);
    // Inline function 'kotlin.collections.copyInto' call
    var this_1 = $this.z6_1;
    var destinationOffset = $this.z6_1.length - $this.y6_1 | 0;
    var endIndex_0 = $this.y6_1;
    arrayCopy(this_1, newElements, destinationOffset, 0, endIndex_0);
    $this.y6_1 = 0;
    $this.z6_1 = newElements;
  }
  function positiveMod($this, index) {
    return index >= $this.z6_1.length ? index - $this.z6_1.length | 0 : index;
  }
  function incremented($this, index) {
    return index === get_lastIndex($this.z6_1) ? 0 : index + 1 | 0;
  }
  function decremented($this, index) {
    return index === 0 ? get_lastIndex($this.z6_1) : index - 1 | 0;
  }
  function copyCollectionElements($this, internalIndex, elements) {
    var iterator = elements.h();
    var inductionVariable = internalIndex;
    var last = $this.z6_1.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!iterator.i())
          break $l$loop;
        $this.z6_1[index] = iterator.j();
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    var last_0 = $this.y6_1;
    if (inductionVariable_0 < last_0)
      $l$loop_0: do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (!iterator.i())
          break $l$loop_0;
        $this.z6_1[index_0] = iterator.j();
      }
       while (inductionVariable_0 < last_0);
    $this.a7_1 = $this.a7_1 + elements.k() | 0;
  }
  function registerModification_0($this) {
    $this.i2_1 = $this.i2_1 + 1 | 0;
  }
  function Companion_5() {
    Companion_instance_5 = this;
    var tmp = this;
    // Inline function 'kotlin.emptyArray' call
    tmp.b7_1 = [];
    this.c7_1 = 10;
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    if (Companion_instance_5 == null)
      new Companion_5();
    return Companion_instance_5;
  }
  protoOf(ArrayDeque).k = function () {
    return this.a7_1;
  };
  protoOf(ArrayDeque).n = function () {
    return this.a7_1 === 0;
  };
  protoOf(ArrayDeque).d7 = function () {
    var tmp;
    if (this.n()) {
      throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = get_lastIndex_1(this);
      var internalIndex = positiveMod(this, this.y6_1 + index | 0);
      var tmp_0 = this.z6_1[internalIndex];
      tmp = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
    }
    return tmp;
  };
  protoOf(ArrayDeque).e7 = function (element) {
    registerModification_0(this);
    ensureCapacity_0(this, this.a7_1 + 1 | 0);
    this.y6_1 = decremented(this, this.y6_1);
    this.z6_1[this.y6_1] = element;
    this.a7_1 = this.a7_1 + 1 | 0;
  };
  protoOf(ArrayDeque).f7 = function (element) {
    registerModification_0(this);
    ensureCapacity_0(this, this.a7_1 + 1 | 0);
    var tmp = this.z6_1;
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.a7_1;
    tmp[positiveMod(this, this.y6_1 + index | 0)] = element;
    this.a7_1 = this.a7_1 + 1 | 0;
  };
  protoOf(ArrayDeque).g7 = function () {
    if (this.n())
      throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var internalIndex = this.y6_1;
    var tmp = this.z6_1[internalIndex];
    var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    this.z6_1[this.y6_1] = null;
    this.y6_1 = incremented(this, this.y6_1);
    this.a7_1 = this.a7_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).h7 = function () {
    if (this.n())
      throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = get_lastIndex_1(this);
    var internalLastIndex = positiveMod(this, this.y6_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var tmp = this.z6_1[internalLastIndex];
    var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    this.z6_1[internalLastIndex] = null;
    this.a7_1 = this.a7_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).f = function (element) {
    this.f7(element);
    return true;
  };
  protoOf(ArrayDeque).t2 = function (index, element) {
    Companion_instance_2.o2(index, this.a7_1);
    if (index === this.a7_1) {
      this.f7(element);
      return Unit_instance;
    } else if (index === 0) {
      this.e7(element);
      return Unit_instance;
    }
    registerModification_0(this);
    ensureCapacity_0(this, this.a7_1 + 1 | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = positiveMod(this, this.y6_1 + index | 0);
    if (index < (this.a7_1 + 1 | 0) >> 1) {
      var decrementedInternalIndex = decremented(this, internalIndex);
      var decrementedHead = decremented(this, this.y6_1);
      if (decrementedInternalIndex >= this.y6_1) {
        this.z6_1[decrementedHead] = this.z6_1[this.y6_1];
        // Inline function 'kotlin.collections.copyInto' call
        var this_0 = this.z6_1;
        var destination = this.z6_1;
        var destinationOffset = this.y6_1;
        var startIndex = this.y6_1 + 1 | 0;
        var endIndex = decrementedInternalIndex + 1 | 0;
        arrayCopy(this_0, destination, destinationOffset, startIndex, endIndex);
      } else {
        // Inline function 'kotlin.collections.copyInto' call
        var this_1 = this.z6_1;
        var destination_0 = this.z6_1;
        var destinationOffset_0 = this.y6_1 - 1 | 0;
        var startIndex_0 = this.y6_1;
        var endIndex_0 = this.z6_1.length;
        arrayCopy(this_1, destination_0, destinationOffset_0, startIndex_0, endIndex_0);
        this.z6_1[this.z6_1.length - 1 | 0] = this.z6_1[0];
        // Inline function 'kotlin.collections.copyInto' call
        var this_2 = this.z6_1;
        var destination_1 = this.z6_1;
        var endIndex_1 = decrementedInternalIndex + 1 | 0;
        arrayCopy(this_2, destination_1, 0, 1, endIndex_1);
      }
      this.z6_1[decrementedInternalIndex] = element;
      this.y6_1 = decrementedHead;
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index_0 = this.a7_1;
      var tail = positiveMod(this, this.y6_1 + index_0 | 0);
      if (internalIndex < tail) {
        // Inline function 'kotlin.collections.copyInto' call
        var this_3 = this.z6_1;
        var destination_2 = this.z6_1;
        var destinationOffset_1 = internalIndex + 1 | 0;
        arrayCopy(this_3, destination_2, destinationOffset_1, internalIndex, tail);
      } else {
        // Inline function 'kotlin.collections.copyInto' call
        var this_4 = this.z6_1;
        var destination_3 = this.z6_1;
        arrayCopy(this_4, destination_3, 1, 0, tail);
        this.z6_1[0] = this.z6_1[this.z6_1.length - 1 | 0];
        // Inline function 'kotlin.collections.copyInto' call
        var this_5 = this.z6_1;
        var destination_4 = this.z6_1;
        var destinationOffset_2 = internalIndex + 1 | 0;
        var endIndex_2 = this.z6_1.length - 1 | 0;
        arrayCopy(this_5, destination_4, destinationOffset_2, internalIndex, endIndex_2);
      }
      this.z6_1[internalIndex] = element;
    }
    this.a7_1 = this.a7_1 + 1 | 0;
  };
  protoOf(ArrayDeque).l = function (elements) {
    if (elements.n())
      return false;
    registerModification_0(this);
    ensureCapacity_0(this, this.a7_1 + elements.k() | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.a7_1;
    var tmp$ret$0 = positiveMod(this, this.y6_1 + index | 0);
    copyCollectionElements(this, tmp$ret$0, elements);
    return true;
  };
  protoOf(ArrayDeque).m = function (index) {
    Companion_instance_2.u2(index, this.a7_1);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = positiveMod(this, this.y6_1 + index | 0);
    var tmp = this.z6_1[internalIndex];
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayDeque).z1 = function (index, element) {
    Companion_instance_2.u2(index, this.a7_1);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = positiveMod(this, this.y6_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var tmp = this.z6_1[internalIndex];
    var oldElement = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    this.z6_1[internalIndex] = element;
    return oldElement;
  };
  protoOf(ArrayDeque).u = function (element) {
    return !(this.v2(element) === -1);
  };
  protoOf(ArrayDeque).v2 = function (element) {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.a7_1;
    var tail = positiveMod(this, this.y6_1 + index | 0);
    if (this.y6_1 < tail) {
      var inductionVariable = this.y6_1;
      if (inductionVariable < tail)
        do {
          var index_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (equals(element, this.z6_1[index_0]))
            return index_0 - this.y6_1 | 0;
        }
         while (inductionVariable < tail);
    } else if (this.y6_1 >= tail) {
      var inductionVariable_0 = this.y6_1;
      var last = this.z6_1.length;
      if (inductionVariable_0 < last)
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, this.z6_1[index_1]))
            return index_1 - this.y6_1 | 0;
        }
         while (inductionVariable_0 < last);
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < tail)
        do {
          var index_2 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (equals(element, this.z6_1[index_2]))
            return (index_2 + this.z6_1.length | 0) - this.y6_1 | 0;
        }
         while (inductionVariable_1 < tail);
    }
    return -1;
  };
  protoOf(ArrayDeque).j2 = function (index) {
    Companion_instance_2.u2(index, this.a7_1);
    if (index === get_lastIndex_1(this)) {
      return this.h7();
    } else if (index === 0) {
      return this.g7();
    }
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = positiveMod(this, this.y6_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var tmp = this.z6_1[internalIndex];
    var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    if (index < this.a7_1 >> 1) {
      if (internalIndex >= this.y6_1) {
        // Inline function 'kotlin.collections.copyInto' call
        var this_0 = this.z6_1;
        var destination = this.z6_1;
        var destinationOffset = this.y6_1 + 1 | 0;
        var startIndex = this.y6_1;
        arrayCopy(this_0, destination, destinationOffset, startIndex, internalIndex);
      } else {
        // Inline function 'kotlin.collections.copyInto' call
        var this_1 = this.z6_1;
        var destination_0 = this.z6_1;
        arrayCopy(this_1, destination_0, 1, 0, internalIndex);
        this.z6_1[0] = this.z6_1[this.z6_1.length - 1 | 0];
        // Inline function 'kotlin.collections.copyInto' call
        var this_2 = this.z6_1;
        var destination_1 = this.z6_1;
        var destinationOffset_0 = this.y6_1 + 1 | 0;
        var startIndex_0 = this.y6_1;
        var endIndex = this.z6_1.length - 1 | 0;
        arrayCopy(this_2, destination_1, destinationOffset_0, startIndex_0, endIndex);
      }
      this.z6_1[this.y6_1] = null;
      this.y6_1 = incremented(this, this.y6_1);
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index_0 = get_lastIndex_1(this);
      var internalLastIndex = positiveMod(this, this.y6_1 + index_0 | 0);
      if (internalIndex <= internalLastIndex) {
        // Inline function 'kotlin.collections.copyInto' call
        var this_3 = this.z6_1;
        var destination_2 = this.z6_1;
        var startIndex_1 = internalIndex + 1 | 0;
        var endIndex_0 = internalLastIndex + 1 | 0;
        arrayCopy(this_3, destination_2, internalIndex, startIndex_1, endIndex_0);
      } else {
        // Inline function 'kotlin.collections.copyInto' call
        var this_4 = this.z6_1;
        var destination_3 = this.z6_1;
        var startIndex_2 = internalIndex + 1 | 0;
        var endIndex_1 = this.z6_1.length;
        arrayCopy(this_4, destination_3, internalIndex, startIndex_2, endIndex_1);
        this.z6_1[this.z6_1.length - 1 | 0] = this.z6_1[0];
        // Inline function 'kotlin.collections.copyInto' call
        var this_5 = this.z6_1;
        var destination_4 = this.z6_1;
        var endIndex_2 = internalLastIndex + 1 | 0;
        arrayCopy(this_5, destination_4, 0, 1, endIndex_2);
      }
      this.z6_1[internalLastIndex] = null;
    }
    this.a7_1 = this.a7_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).i7 = function (array) {
    var tmp = array.length >= this.a7_1 ? array : arrayOfNulls(array, this.a7_1);
    var dest = isArray(tmp) ? tmp : THROW_CCE();
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.a7_1;
    var tail = positiveMod(this, this.y6_1 + index | 0);
    if (this.y6_1 < tail) {
      // Inline function 'kotlin.collections.copyInto' call
      var this_0 = this.z6_1;
      var startIndex = this.y6_1;
      arrayCopy(this_0, dest, 0, startIndex, tail);
    } else {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.n()) {
        // Inline function 'kotlin.collections.copyInto' call
        var this_1 = this.z6_1;
        var startIndex_0 = this.y6_1;
        var endIndex = this.z6_1.length;
        arrayCopy(this_1, dest, 0, startIndex_0, endIndex);
        // Inline function 'kotlin.collections.copyInto' call
        var this_2 = this.z6_1;
        var destinationOffset = this.z6_1.length - this.y6_1 | 0;
        arrayCopy(this_2, dest, destinationOffset, 0, tail);
      }
    }
    var tmp_0 = terminateCollectionToArray(this.a7_1, dest);
    return isArray(tmp_0) ? tmp_0 : THROW_CCE();
  };
  protoOf(ArrayDeque).l3 = function () {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.a7_1;
    var tmp$ret$0 = fillArrayVal(Array(size), null);
    return this.i7(tmp$ret$0);
  };
  protoOf(ArrayDeque).toArray = function () {
    return this.l3();
  };
  function ArrayDeque() {
    Companion_getInstance_5();
    this.y6_1 = 0;
    this.a7_1 = 0;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.n()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.k();
    var destination = fillArrayVal(Array(size), null);
    var iterator = collection.h();
    var index = 0;
    while (iterator.i()) {
      var tmp0 = index;
      index = tmp0 + 1 | 0;
      destination[tmp0] = iterator.j();
    }
    return destination;
  }
  function get_indices_0(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.k() - 1 | 0);
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.m(0));
      default:
        return _this__u8e3s4;
    }
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return _this__u8e3s4.k() - 1 | 0;
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.j7_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.n();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).k = function () {
    return 0;
  };
  protoOf(EmptyList).n = function () {
    return true;
  };
  protoOf(EmptyList).k7 = function (element) {
    return false;
  };
  protoOf(EmptyList).u = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.k7(tmp);
  };
  protoOf(EmptyList).l7 = function (elements) {
    return elements.n();
  };
  protoOf(EmptyList).w = function (elements) {
    return this.l7(elements);
  };
  protoOf(EmptyList).m = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).h = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).o = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).x = function (fromIndex, toIndex) {
    if (fromIndex === 0 && toIndex === 0)
      return this;
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex);
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function arrayListOf(elements) {
    return elements.length === 0 ? ArrayList_init_$Create$() : ArrayList_init_$Create$_1(new ArrayAsCollection(elements, true));
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).i = function () {
    return false;
  };
  protoOf(EmptyIterator).j = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function ArrayAsCollection(values, isVarargs) {
    this.m7_1 = values;
    this.n7_1 = isVarargs;
  }
  protoOf(ArrayAsCollection).k = function () {
    return this.m7_1.length;
  };
  protoOf(ArrayAsCollection).n = function () {
    // Inline function 'kotlin.collections.isEmpty' call
    return this.m7_1.length === 0;
  };
  protoOf(ArrayAsCollection).o7 = function (element) {
    return contains(this.m7_1, element);
  };
  protoOf(ArrayAsCollection).u = function (element) {
    if (!(element == null ? true : !(element == null)))
      return false;
    return this.o7((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  protoOf(ArrayAsCollection).p7 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = elements.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'kotlin.collections.ArrayAsCollection.containsAll.<anonymous>' call
        if (!this.o7(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(ArrayAsCollection).w = function (elements) {
    return this.p7(elements);
  };
  protoOf(ArrayAsCollection).h = function () {
    return arrayIterator(this.m7_1);
  };
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.k();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function collectionSizeOrNull(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.k();
    } else {
      tmp = null;
    }
    return tmp;
  }
  function getOrImplicitDefault(_this__u8e3s4, key) {
    if (isInterface(_this__u8e3s4, MapWithDefault))
      return _this__u8e3s4.q7(key);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.getOrElseNullable' call
      var value = _this__u8e3s4.c1(key);
      if (value == null && !_this__u8e3s4.a1(key)) {
        throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
      } else {
        tmp$ret$0 = (value == null ? true : !(value == null)) ? value : THROW_CCE();
        break $l$block;
      }
    }
    return tmp$ret$0;
  }
  function MapWithDefault() {
  }
  function getValue(_this__u8e3s4, key) {
    return getOrImplicitDefault(_this__u8e3s4, key);
  }
  function emptyMap() {
    var tmp = EmptyMap_getInstance();
    return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
  }
  function mapOf_0(pairs) {
    return pairs.length > 0 ? toMap_0(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
  }
  function plus_1(_this__u8e3s4, pair) {
    var tmp;
    if (_this__u8e3s4.n()) {
      tmp = mapOf(pair);
    } else {
      // Inline function 'kotlin.apply' call
      var this_0 = LinkedHashMap_init_$Create$_1(_this__u8e3s4);
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.collections.plus.<anonymous>' call
      this_0.e3(pair.o6_1, pair.p6_1);
      tmp = this_0;
    }
    return tmp;
  }
  function plus_2(_this__u8e3s4, pairs) {
    var tmp;
    if (_this__u8e3s4.n()) {
      tmp = toMap_1(pairs);
    } else {
      // Inline function 'kotlin.apply' call
      var this_0 = LinkedHashMap_init_$Create$_1(_this__u8e3s4);
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.collections.plus.<anonymous>' call
      putAll(this_0, pairs);
      tmp = this_0;
    }
    return tmp;
  }
  function toMutableMap(_this__u8e3s4) {
    return LinkedHashMap_init_$Create$_1(_this__u8e3s4);
  }
  function toMap(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.k()) {
      case 0:
        tmp = emptyMap();
        break;
      case 1:
        // Inline function 'kotlin.collections.toSingletonMap' call

        tmp = toMutableMap(_this__u8e3s4);
        break;
      default:
        tmp = toMutableMap(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  function plus_3(_this__u8e3s4, map) {
    // Inline function 'kotlin.apply' call
    var this_0 = LinkedHashMap_init_$Create$_1(_this__u8e3s4);
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.plus.<anonymous>' call
    this_0.t3(map);
    return this_0;
  }
  function EmptyMap() {
    EmptyMap_instance = this;
    this.r7_1 = new Long(-888910638, 1920087921);
  }
  protoOf(EmptyMap).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp = other.n();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyMap).hashCode = function () {
    return 0;
  };
  protoOf(EmptyMap).toString = function () {
    return '{}';
  };
  protoOf(EmptyMap).k = function () {
    return 0;
  };
  protoOf(EmptyMap).n = function () {
    return true;
  };
  protoOf(EmptyMap).s7 = function (key) {
    return false;
  };
  protoOf(EmptyMap).a1 = function (key) {
    if (!(key == null ? true : !(key == null)))
      return false;
    return this.s7((key == null ? true : !(key == null)) ? key : THROW_CCE());
  };
  protoOf(EmptyMap).t7 = function (key) {
    return null;
  };
  protoOf(EmptyMap).c1 = function (key) {
    if (!(key == null ? true : !(key == null)))
      return null;
    return this.t7((key == null ? true : !(key == null)) ? key : THROW_CCE());
  };
  protoOf(EmptyMap).f1 = function () {
    return EmptySet_getInstance();
  };
  protoOf(EmptyMap).d1 = function () {
    return EmptySet_getInstance();
  };
  protoOf(EmptyMap).e1 = function () {
    return EmptyList_getInstance();
  };
  var EmptyMap_instance;
  function EmptyMap_getInstance() {
    if (EmptyMap_instance == null)
      new EmptyMap();
    return EmptyMap_instance;
  }
  function toMap_0(_this__u8e3s4, destination) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.toMap.<anonymous>' call
    putAll_0(destination, _this__u8e3s4);
    return destination;
  }
  function toMap_1(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.k()) {
        case 0:
          tmp = emptyMap();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.h().j();
          }

          tmp = mapOf(tmp_0);
          break;
        default:
          tmp = toMap_2(_this__u8e3s4, LinkedHashMap_init_$Create$_0(mapCapacity(_this__u8e3s4.k())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyMap(toMap_2(_this__u8e3s4, LinkedHashMap_init_$Create$()));
  }
  function putAll(_this__u8e3s4, pairs) {
    var tmp0_iterator = pairs.h();
    while (tmp0_iterator.i()) {
      var tmp1_loop_parameter = tmp0_iterator.j();
      var key = tmp1_loop_parameter.q6();
      var value = tmp1_loop_parameter.r6();
      _this__u8e3s4.e3(key, value);
    }
  }
  function putAll_0(_this__u8e3s4, pairs) {
    var inductionVariable = 0;
    var last = pairs.length;
    while (inductionVariable < last) {
      var tmp1_loop_parameter = pairs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = tmp1_loop_parameter.q6();
      var value = tmp1_loop_parameter.r6();
      _this__u8e3s4.e3(key, value);
    }
  }
  function toMap_2(_this__u8e3s4, destination) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.toMap.<anonymous>' call
    putAll(destination, _this__u8e3s4);
    return destination;
  }
  function optimizeReadOnlyMap(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.k()) {
      case 0:
        tmp = emptyMap();
        break;
      case 1:
        // Inline function 'kotlin.collections.toSingletonMapOrSelf' call

        tmp = _this__u8e3s4;
        break;
      default:
        tmp = _this__u8e3s4;
        break;
    }
    return tmp;
  }
  function hashMapOf(pairs) {
    // Inline function 'kotlin.apply' call
    var this_0 = HashMap_init_$Create$_0(mapCapacity(pairs.length));
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.hashMapOf.<anonymous>' call
    putAll_0(this_0, pairs);
    return this_0;
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.l(elements);
    else {
      var result = false;
      var tmp1_iterator = elements.h();
      while (tmp1_iterator.i()) {
        var item = tmp1_iterator.j();
        if (_this__u8e3s4.f(item))
          result = true;
      }
      return result;
    }
  }
  function convertToListIfNotCollection(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4;
    } else {
      tmp = toList_0(_this__u8e3s4);
    }
    return tmp;
  }
  function removeAll(_this__u8e3s4, predicate) {
    return filterInPlace(_this__u8e3s4, predicate, true);
  }
  function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
    var result = false;
    // Inline function 'kotlin.with' call
    // Inline function 'kotlin.contracts.contract' call
    var $this$with = _this__u8e3s4.h();
    while ($this$with.i())
      if (predicate($this$with.j()) === predicateResultToRemove) {
        $this$with.h2();
        result = true;
      }
    return result;
  }
  function IntIterator() {
  }
  protoOf(IntIterator).j = function () {
    return this.u7();
  };
  function EmptySet() {
    EmptySet_instance = this;
    this.v7_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.n();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).k = function () {
    return 0;
  };
  protoOf(EmptySet).n = function () {
    return true;
  };
  protoOf(EmptySet).k7 = function (element) {
    return false;
  };
  protoOf(EmptySet).u = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.k7(tmp);
  };
  protoOf(EmptySet).l7 = function (elements) {
    return elements.n();
  };
  protoOf(EmptySet).w = function (elements) {
    return this.l7(elements);
  };
  protoOf(EmptySet).h = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function emptySet() {
    return EmptySet_getInstance();
  }
  function optimizeReadOnlySet(_this__u8e3s4) {
    switch (_this__u8e3s4.k()) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4.h().j());
      default:
        return _this__u8e3s4;
    }
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Default() {
    Default_instance = this;
    Random.call(this);
    this.w7_1 = defaultPlatformRandom();
  }
  protoOf(Default).x7 = function (bitCount) {
    return this.w7_1.x7(bitCount);
  };
  protoOf(Default).u7 = function () {
    return this.w7_1.u7();
  };
  protoOf(Default).y7 = function (until) {
    return this.w7_1.y7(until);
  };
  protoOf(Default).z7 = function (from, until) {
    return this.w7_1.z7(from, until);
  };
  protoOf(Default).a8 = function () {
    return this.w7_1.a8();
  };
  protoOf(Default).b8 = function () {
    return this.w7_1.b8();
  };
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Random() {
    Default_getInstance();
  }
  protoOf(Random).u7 = function () {
    return this.x7(32);
  };
  protoOf(Random).y7 = function (until) {
    return this.z7(0, until);
  };
  protoOf(Random).z7 = function (from, until) {
    checkRangeBounds(from, until);
    var n = until - from | 0;
    if (n > 0 || n === -2147483648) {
      var tmp;
      if ((n & (-n | 0)) === n) {
        var bitCount = fastLog2(n);
        tmp = this.x7(bitCount);
      } else {
        var v;
        do {
          var bits = this.u7() >>> 1 | 0;
          v = bits % n | 0;
        }
         while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
        tmp = v;
      }
      var rnd = tmp;
      return from + rnd | 0;
    } else {
      while (true) {
        var rnd_0 = this.u7();
        if (from <= rnd_0 ? rnd_0 < until : false)
          return rnd_0;
      }
    }
  };
  protoOf(Random).a8 = function () {
    // Inline function 'kotlin.Long.plus' call
    var this_0 = toLong(this.u7()).t1(32);
    var other = this.u7();
    return this_0.n1(toLong(other));
  };
  protoOf(Random).b8 = function () {
    return doubleFromParts(this.x7(26), this.x7(27));
  };
  function Random_0(seed) {
    return XorWowRandom_init_$Create$(seed.v1(), seed.u1(32).v1());
  }
  function checkRangeBounds(from, until) {
    // Inline function 'kotlin.contracts.contract' call
    var tmp;
    if (!(until > from)) {
      // Inline function 'kotlin.random.checkRangeBounds.<anonymous>' call
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return tmp;
  }
  function fastLog2(value) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return 31 - clz32(value) | 0;
  }
  function boundsErrorMessage(from, until) {
    return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
  }
  function Random_1(seed) {
    return XorWowRandom_init_$Create$(seed, seed >> 31);
  }
  function takeUpperBits(_this__u8e3s4, bitCount) {
    return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
  }
  function XorWowRandom_init_$Init$(seed1, seed2, $this) {
    XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
    return $this;
  }
  function XorWowRandom_init_$Create$(seed1, seed2) {
    return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
  }
  function Companion_6() {
    Companion_instance_6 = this;
    this.c8_1 = new Long(0, 0);
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    if (Companion_instance_6 == null)
      new Companion_6();
    return Companion_instance_6;
  }
  function XorWowRandom(x, y, z, w, v, addend) {
    Companion_getInstance_6();
    Random.call(this);
    this.d8_1 = x;
    this.e8_1 = y;
    this.f8_1 = z;
    this.g8_1 = w;
    this.h8_1 = v;
    this.i8_1 = addend;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!!((this.d8_1 | this.e8_1 | this.f8_1 | this.g8_1 | this.h8_1) === 0)) {
      // Inline function 'kotlin.random.XorWowRandom.<anonymous>' call
      var message = 'Initial state must have at least one non-zero element.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.repeat' call
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.random.XorWowRandom.<anonymous>' call
        this.u7();
      }
       while (inductionVariable < 64);
  }
  protoOf(XorWowRandom).u7 = function () {
    var t = this.d8_1;
    t = t ^ (t >>> 2 | 0);
    this.d8_1 = this.e8_1;
    this.e8_1 = this.f8_1;
    this.f8_1 = this.g8_1;
    var v0 = this.h8_1;
    this.g8_1 = v0;
    t = t ^ t << 1 ^ v0 ^ v0 << 4;
    this.h8_1 = t;
    this.i8_1 = this.i8_1 + 362437 | 0;
    return t + this.i8_1 | 0;
  };
  protoOf(XorWowRandom).x7 = function (bitCount) {
    return takeUpperBits(this.u7(), bitCount);
  };
  function Companion_7() {
    Companion_instance_7 = this;
    this.p_1 = new IntRange(1, 0);
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 == null)
      new Companion_7();
    return Companion_instance_7;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_7();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).n = function () {
    return this.q_1 > this.r_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.n() && other.n() || (this.q_1 === other.q_1 && this.r_1 === other.r_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.n() ? -1 : imul(31, this.q_1) + this.r_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.q_1 + '..' + this.r_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.m8_1 = step;
    this.n8_1 = last;
    this.o8_1 = this.m8_1 > 0 ? first <= last : first >= last;
    this.p8_1 = this.o8_1 ? first : this.n8_1;
  }
  protoOf(IntProgressionIterator).i = function () {
    return this.o8_1;
  };
  protoOf(IntProgressionIterator).u7 = function () {
    var value = this.p8_1;
    if (value === this.n8_1) {
      if (!this.o8_1)
        throw NoSuchElementException_init_$Create$();
      this.o8_1 = false;
    } else {
      this.p8_1 = this.p8_1 + this.m8_1 | 0;
    }
    return value;
  };
  function Companion_8() {
  }
  protoOf(Companion_8).t = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_8;
  function Companion_getInstance_8() {
    return Companion_instance_8;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.q_1 = start;
    this.r_1 = getProgressionLastElement(start, endInclusive, step);
    this.s_1 = step;
  }
  protoOf(IntProgression).h = function () {
    return new IntProgressionIterator(this.q_1, this.r_1, this.s_1);
  };
  protoOf(IntProgression).n = function () {
    return this.s_1 > 0 ? this.q_1 > this.r_1 : this.q_1 < this.r_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.n() && other.n() || (this.q_1 === other.q_1 && this.r_1 === other.r_1 && this.s_1 === other.s_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.n() ? -1 : imul(31, imul(31, this.q_1) + this.r_1 | 0) + this.s_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.s_1 > 0 ? '' + this.q_1 + '..' + this.r_1 + ' step ' + this.s_1 : '' + this.q_1 + ' downTo ' + this.r_1 + ' step ' + (-this.s_1 | 0);
  };
  function checkStepIsPositive(isPositive, step) {
    if (!isPositive)
      throw IllegalArgumentException_init_$Create$_0('Step must be positive, was: ' + toString_1(step) + '.');
  }
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null)) {
      _this__u8e3s4.g(transform(element));
    } else {
      if (element == null ? true : isCharSequence(element)) {
        _this__u8e3s4.g(element);
      } else {
        if (element instanceof Char) {
          _this__u8e3s4.b6(element.q8_1);
        } else {
          _this__u8e3s4.g(toString_0(element));
        }
      }
    }
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = toString(thisUpper).toLowerCase();
      var tmp_0 = charSequenceGet(tmp$ret$2, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$6 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charSequenceGet(tmp$ret$6, 0);
    }
    return tmp;
  }
  function toLongOrNull(_this__u8e3s4) {
    return toLongOrNull_0(_this__u8e3s4, 10);
  }
  function toLongOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charSequenceGet(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = new Long(0, -2147483648);
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = new Long(1, -2147483648);
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = new Long(1, -2147483648);
    }
    // Inline function 'kotlin.Long.div' call
    var limitForMaxRadix = (new Long(1, -2147483648)).q1(toLong(36));
    var limitBeforeMul = limitForMaxRadix;
    var result = new Long(0, 0);
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charSequenceGet(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result.m1(limitBeforeMul) < 0) {
          if (limitBeforeMul.equals(limitForMaxRadix)) {
            // Inline function 'kotlin.Long.div' call
            limitBeforeMul = limit.q1(toLong(radix));
            if (result.m1(limitBeforeMul) < 0) {
              return null;
            }
          } else {
            return null;
          }
        }
        // Inline function 'kotlin.Long.times' call
        result = result.p1(toLong(radix));
        var tmp = result;
        // Inline function 'kotlin.Long.plus' call
        var tmp$ret$3 = limit.n1(toLong(digit));
        if (tmp.m1(tmp$ret$3) < 0)
          return null;
        // Inline function 'kotlin.Long.minus' call
        result = result.o1(toLong(digit));
      }
       while (inductionVariable < length);
    return isNegative ? result : result.r1();
  }
  function contains_0(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return indexOf_0(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
  }
  function indexOf_0(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_2(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$4;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'kotlin.text.indexOfAny.<anonymous>' call
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$4 = true;
              break $l$block;
            }
          }
          tmp$ret$4 = false;
        }
        if (tmp$ret$4)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function get_lastIndex_2(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function isBlank(_this__u8e3s4) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
        var element = charSequenceGet(_this__u8e3s4, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.text.isBlank.<anonymous>' call
        if (!isWhitespace(element)) {
          tmp$ret$1 = false;
          break $l$block;
        }
      }
      tmp$ret$1 = true;
    }
    return tmp$ret$1;
  }
  function Pair(first, second) {
    this.o6_1 = first;
    this.p6_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.o6_1) + ', ' + toString_0(this.p6_1) + ')';
  };
  protoOf(Pair).q6 = function () {
    return this.o6_1;
  };
  protoOf(Pair).r6 = function () {
    return this.p6_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.o6_1 == null ? 0 : hashCode(this.o6_1);
    result = imul(result, 31) + (this.p6_1 == null ? 0 : hashCode(this.p6_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    var tmp0_other_with_cast = other instanceof Pair ? other : THROW_CCE();
    if (!equals(this.o6_1, tmp0_other_with_cast.o6_1))
      return false;
    if (!equals(this.p6_1, tmp0_other_with_cast.p6_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function _UShort___init__impl__jigrne(data) {
    return data;
  }
  function _UShort___get_data__impl__g0245($this) {
    return $this;
  }
  function Random_2(seed) {
    seed = seed === VOID ? null : seed;
    this.r8_1 = seed == null ? Default_getInstance() : Random_0(seed);
    this.s8_1 = null;
  }
  protoOf(Random_2).b8 = function () {
    return this.r8_1.b8();
  };
  protoOf(Random_2).y7 = function (bound) {
    return this.r8_1.y7(bound);
  };
  protoOf(Random_2).a8 = function () {
    return this.r8_1.a8();
  };
  protoOf(Random_2).t8 = function () {
    var tmp0_safe_receiver = this.s8_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      this.s8_1 = null;
      return tmp0_safe_receiver;
    }
    $l$loop: while (true) {
      var a = 2 * this.r8_1.b8() - 1;
      var b = 2 * this.r8_1.b8() - 1;
      var s = a * a + b * b;
      if (s >= 1 || s === 0.0)
        continue $l$loop;
      // Inline function 'kotlin.math.sqrt' call
      // Inline function 'kotlin.math.ln' call
      var x = -2 * Math.log(s) / s;
      var k = Math.sqrt(x);
      this.s8_1 = b * k;
      return a * k;
    }
  };
  function runOnce(program) {
    var t = run(initialMachine(program));
    // Inline function 'kotlin.collections.map' call
    var this_0 = t.v8_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.k());
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this_0.f1().h();
    while (tmp0_iterator.i()) {
      var item = tmp0_iterator.j();
      // Inline function 'hoppl.web.runOnce.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var a = item.y();
      // Inline function 'kotlin.collections.component2' call
      var v = item.z();
      var tmp$ret$3 = json([to('kind', 'sample'), to('addr', showAddr(a)), to('value', show(v)), to('logp', getValue(t.w8_1, a))]);
      destination.f(tmp$ret$3);
    }
    var tmp = destination;
    // Inline function 'kotlin.collections.map' call
    var this_1 = t.x8_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(this_1.k());
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_0 = this_1.f1().h();
    while (tmp0_iterator_0.i()) {
      var item_0 = tmp0_iterator_0.j();
      // Inline function 'hoppl.web.runOnce.<anonymous>' call
      // Inline function 'kotlin.collections.component1' call
      var a_0 = item_0.y();
      // Inline function 'kotlin.collections.component2' call
      var lp = item_0.z();
      var tmp$ret$9 = json([to('kind', 'observe'), to('addr', showAddr(a_0)), to('value', ''), to('logp', lp)]);
      destination_0.f(tmp$ret$9);
    }
    var rows = plus(tmp, destination_0);
    var tmp_0 = to('value', show(t.u8_1));
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$12 = copyToArray(rows);
    return json([tmp_0, to('trace', tmp$ret$12), to('logW', sum_0(t.x8_1.e1()))]);
  }
  function infer(program, algorithm, n) {
    var rng = new Random_2();
    if (algorithm === 'mh')
      return json([to('nums', toTypedArray(runSingleSiteMH(program, rng, n)))]);
    var values;
    var weights = null;
    if (algorithm === 'smc')
      values = runSMC(program, n, rng.a8());
    else {
      var _destruct__k2r9zo = runLikelihoodWeighting(program, rng, n);
      var v = _destruct__k2r9zo.q6();
      var w = _destruct__k2r9zo.r6();
      values = v;
      weights = toTypedArray(w);
    }
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var this_0 = values;
      var tmp;
      if (isInterface(this_0, Collection)) {
        tmp = this_0.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = this_0.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'hoppl.web.infer.<anonymous>' call
        var tmp_0;
        var tmp_1;
        if (element instanceof HInt) {
          tmp_1 = true;
        } else {
          tmp_1 = element instanceof HFloat;
        }
        if (tmp_1) {
          tmp_0 = true;
        } else {
          tmp_0 = element instanceof HBool;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    var numeric = tmp$ret$0;
    var tmp_2;
    if (numeric) {
      // Inline function 'kotlin.collections.toTypedArray' call
      // Inline function 'kotlin.collections.map' call
      var this_1 = values;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var tmp0_iterator_0 = this_1.h();
      while (tmp0_iterator_0.i()) {
        var item = tmp0_iterator_0.j();
        // Inline function 'hoppl.web.infer.<anonymous>' call
        var tmp$ret$2 = item.w1();
        destination.f(tmp$ret$2);
      }
      var tmp$ret$5 = copyToArray(destination);
      tmp_2 = json([to('nums', tmp$ret$5), to('weights', weights)]);
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      // Inline function 'kotlin.collections.map' call
      var this_2 = values;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var tmp0_iterator_1 = this_2.h();
      while (tmp0_iterator_1.i()) {
        var item_0 = tmp0_iterator_1.j();
        // Inline function 'hoppl.web.infer.<anonymous>' call
        var tmp$ret$6 = show(item_0);
        destination_0.f(tmp$ret$6);
      }
      var tmp$ret$9 = copyToArray(destination_0);
      tmp_2 = json([to('labels', tmp$ret$9), to('weights', weights)]);
    }
    return tmp_2;
  }
  function traceSteps(program, limit) {
    var steps = ArrayList_init_$Create$();
    var m = initialMachine(program);
    var truncated = false;
    set_onStep(traceSteps$lambda(steps, limit));
    try {
      run(m);
      traceSteps$snap(steps, m);
    } catch ($p) {
      if ($p instanceof StepLimit) {
        var e = $p;
        truncated = true;
      } else {
        throw $p;
      }
    }
    finally {
      set_onStep(null);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(steps);
    return json([to('steps', tmp$ret$0), to('truncated', truncated)]);
  }
  function num(d) {
    var s = d.toString();
    return !(toLongOrNull(s) == null) ? s + '.0' : s;
  }
  function show(v) {
    var tmp;
    if (v instanceof HInt) {
      tmp = v.h9_1.toString();
    } else {
      if (v instanceof HFloat) {
        tmp = num(v.g9_1);
      } else {
        if (v instanceof HBool) {
          tmp = v.f9_1.toString();
        } else {
          if (v instanceof HString) {
            tmp = '"' + v.e9_1 + '"';
          } else {
            if (v instanceof HVec) {
              tmp = joinToString_1(v.d9_1, ' ', '[', ']', VOID, VOID, show$lambda);
            } else {
              if (v instanceof HMap) {
                var tmp_0 = v.c9_1.f1();
                tmp = joinToString_1(tmp_0, ', ', '{', '}', VOID, VOID, show$lambda_0);
              } else {
                if (v instanceof HMatrix) {
                  tmp = joinToString(v.b9_1, '\n', VOID, VOID, VOID, VOID, show$lambda_1);
                } else {
                  if (v instanceof HDist) {
                    tmp = toString_1(v.a9_1);
                  } else {
                    if (v instanceof HNil_0) {
                      tmp = 'nil';
                    } else {
                      if (v instanceof Primitive) {
                        tmp = v.y8_1;
                      } else {
                        if (v instanceof Closure) {
                          tmp = v.toString();
                        } else {
                          noWhenBranchMatchedException();
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function showAddr(a) {
    return joinToString_1(a, ' ', '(', ')');
  }
  function StepLimit() {
    Exception_init_$Init$(this);
    captureStack(this, StepLimit);
  }
  function traceSteps$snap(steps, m) {
    // Inline function 'kotlin.collections.toTypedArray' call
    // Inline function 'kotlin.collections.map' call
    var this_0 = m.k9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.h();
    while (tmp0_iterator.i()) {
      var item = tmp0_iterator.j();
      // Inline function 'hoppl.web.traceSteps.snap.<anonymous>' call
      var _destruct__k2r9zo = describeFrame(item);
      var k = _destruct__k2r9zo.q6();
      var text = _destruct__k2r9zo.r6();
      var tmp$ret$0 = json([to('kind', k), to('text', text)]);
      destination.f(tmp$ret$0);
    }
    var tmp$ret$3 = copyToArray(destination);
    var tmp = to('c', tmp$ret$3);
    // Inline function 'kotlin.collections.toTypedArray' call
    // Inline function 'kotlin.collections.map' call
    var this_1 = m.l9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var tmp0_iterator_0 = this_1.h();
    while (tmp0_iterator_0.i()) {
      var item_0 = tmp0_iterator_0.j();
      // Inline function 'hoppl.web.traceSteps.snap.<anonymous>' call
      var tmp$ret$4 = show(item_0);
      destination_0.f(tmp$ret$4);
    }
    var tmp$ret$7 = copyToArray(destination_0);
    steps.f(json([tmp, to('v', tmp$ret$7)]));
  }
  function traceSteps$lambda($steps, $limit) {
    return function (it) {
      var tmp;
      if ($steps.k() >= $limit) {
        throw new StepLimit();
      }
      traceSteps$snap($steps, it);
      return Unit_instance;
    };
  }
  function show$lambda(it) {
    return show(it);
  }
  function show$lambda_0(it) {
    return show(it.y()) + ' ' + show(it.z());
  }
  function show$lambda_1(row) {
    return joinToString_0(row, ' ', '[', ']', VOID, VOID, show$lambda$lambda);
  }
  function show$lambda$lambda(it) {
    return num(it);
  }
  function runLikelihoodWeighting(program, rng, n) {
    var values = ArrayList_init_$Create$_0(n);
    var logW = new Float64Array(n);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _destruct__k2r9zo = likelihoodWeighting(initialMachine(program, rng));
        var value = _destruct__k2r9zo.q6();
        var w = _destruct__k2r9zo.r6();
        values.f(value);
        logW[i] = w;
      }
       while (inductionVariable < n);
    return to(values, softmax(logW));
  }
  function likelihoodWeighting(m) {
    var t = run(m);
    return to(t.u8_1, sum_0(t.x8_1.e1()));
  }
  function mhLogAlpha(cur, prop, a0) {
    var fwd = plus_0(setOf(a0), minus(prop.v8_1.d1(), cur.v8_1.d1()));
    var rev = plus_0(setOf(a0), minus(cur.v8_1.d1(), prop.v8_1.d1()));
    // Inline function 'kotlin.collections.filterKeys' call
    var this_0 = prop.w8_1;
    var result = LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator = this_0.f1().h();
    while (tmp0_iterator.i()) {
      var entry = tmp0_iterator.j();
      // Inline function 'hoppl.controllers.mhLogAlpha.<anonymous>' call
      var it = entry.y();
      if (!fwd.u(it)) {
        result.e3(entry.y(), entry.z());
      }
    }
    var num = sum_0(result.e1()) + sum_0(prop.x8_1.e1());
    // Inline function 'kotlin.collections.filterKeys' call
    var this_1 = cur.w8_1;
    var result_0 = LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.iterator' call
    var tmp0_iterator_0 = this_1.f1().h();
    while (tmp0_iterator_0.i()) {
      var entry_0 = tmp0_iterator_0.j();
      // Inline function 'hoppl.controllers.mhLogAlpha.<anonymous>' call
      var it_0 = entry_0.y();
      if (!rev.u(it_0)) {
        result_0.e3(entry_0.y(), entry_0.z());
      }
    }
    var den = sum_0(result_0.e1()) + sum_0(cur.x8_1.e1());
    // Inline function 'kotlin.math.ln' call
    var x = cur.v8_1.k();
    var tmp = Math.log(x);
    // Inline function 'kotlin.math.ln' call
    var x_0 = prop.v8_1.k();
    return tmp - Math.log(x_0) + (num - den);
  }
  function runSingleSiteMH(program, rng, steps, warmup) {
    warmup = warmup === VOID ? 2000 : warmup;
    var cur = {_v: run(initialMachine(program, rng))};
    if (cur._v.v8_1.n()) {
      var tmp = 0;
      var tmp_0 = new Float64Array(steps);
      while (tmp < steps) {
        tmp_0[tmp] = cur._v.u8_1.w1();
        tmp = tmp + 1 | 0;
      }
      return tmp_0;
    }
    var chain = ArrayList_init_$Create$_0(steps);
    var inductionVariable = 0;
    var last = steps + warmup | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var addrs = toList_0(cur._v.v8_1.d1());
        var a0 = addrs.m(rng.y7(addrs.k()));
        var prop = run(initialMachine(program, rng), a0, cur._v.v8_1);
        // Inline function 'kotlin.math.ln' call
        var x = rng.b8();
        if (Math.log(x) < mhLogAlpha(cur._v, prop, a0)) {
          cur._v = prop;
        }
        if (i >= warmup) {
          chain.f(cur._v.u8_1.w1());
        }
      }
       while (inductionVariable < last);
    return toDoubleArray(chain);
  }
  function Trace(value, x, s, o) {
    this.u8_1 = value;
    this.v8_1 = x;
    this.w8_1 = s;
    this.x8_1 = o;
  }
  protoOf(Trace).toString = function () {
    return 'Trace(value=' + this.u8_1.toString() + ', x=' + toString_1(this.v8_1) + ', s=' + toString_1(this.w8_1) + ', o=' + toString_1(this.x8_1) + ')';
  };
  protoOf(Trace).hashCode = function () {
    var result = hashCode(this.u8_1);
    result = imul(result, 31) + hashCode(this.v8_1) | 0;
    result = imul(result, 31) + hashCode(this.w8_1) | 0;
    result = imul(result, 31) + hashCode(this.x8_1) | 0;
    return result;
  };
  protoOf(Trace).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Trace))
      return false;
    var tmp0_other_with_cast = other instanceof Trace ? other : THROW_CCE();
    if (!equals(this.u8_1, tmp0_other_with_cast.u8_1))
      return false;
    if (!equals(this.v8_1, tmp0_other_with_cast.v8_1))
      return false;
    if (!equals(this.w8_1, tmp0_other_with_cast.w8_1))
      return false;
    if (!equals(this.x8_1, tmp0_other_with_cast.x8_1))
      return false;
    return true;
  };
  function run(m, x0, cache) {
    x0 = x0 === VOID ? null : x0;
    cache = cache === VOID ? emptyMap() : cache;
    var x = LinkedHashMap_init_$Create$();
    var s = LinkedHashMap_init_$Create$();
    var o = LinkedHashMap_init_$Create$();
    while (true) {
      var msg = resume(m);
      if (msg instanceof Sample) {
        var a = msg.v9_1;
        var d = msg.w9_1.t9();
        var tmp;
        var tmp_0;
        if (equals(a, x0)) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.collections.contains' call
          // Inline function 'kotlin.collections.containsKey' call
          tmp_0 = !(isInterface(cache, KtMap) ? cache : THROW_CCE()).a1(a);
        }
        if (tmp_0) {
          tmp = d.y9(msg.x9_1.i9_1);
        } else {
          tmp = getValue(cache, a);
        }
        var value = tmp;
        // Inline function 'kotlin.collections.set' call
        x.e3(a, value);
        // Inline function 'kotlin.collections.set' call
        var value_0 = d.u9(value);
        s.e3(a, value_0);
        send(msg.x9_1, value);
      } else {
        if (msg instanceof Observe) {
          // Inline function 'kotlin.collections.set' call
          var key = msg.p9_1;
          var value_1 = msg.q9_1.t9().u9(msg.r9_1);
          o.e3(key, value_1);
          send(msg.s9_1, msg.r9_1);
        } else {
          if (msg instanceof Done)
            return new Trace(msg.n9_1, x, s, o);
          else {
            noWhenBranchMatchedException();
          }
        }
      }
    }
  }
  function advance(m) {
    var msg = resume(m);
    $l$loop: while (msg instanceof Sample) {
      send(msg.x9_1, msg.w9_1.t9().y9(msg.x9_1.i9_1));
      msg = resume(msg.x9_1);
    }
    return msg;
  }
  function sampleCategorical(rng, probs) {
    var r = rng.b8();
    var inductionVariable = 0;
    var last = probs.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        r = r - probs[i];
        if (r <= 0.0)
          return i;
      }
       while (inductionVariable <= last);
    return probs.length - 1 | 0;
  }
  function runSMC(program, n, seed) {
    var master = new Random_2(seed);
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(n);
    // Inline function 'kotlin.repeat' call
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.MutableList.<anonymous>' call
        // Inline function 'hoppl.controllers.runSMC.<anonymous>' call
        var tmp$ret$0 = new Random_2(master.a8());
        list.f(tmp$ret$0);
      }
       while (inductionVariable < n);
    return runSMC_0(program, list, n);
  }
  function runSMC_0(program, rngs, n) {
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(n);
    // Inline function 'kotlin.repeat' call
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.MutableList.<anonymous>' call
        // Inline function 'hoppl.controllers.runSMC.<anonymous>' call
        var tmp$ret$0 = initialMachine(program, rngs.m(index));
        list.f(tmp$ret$0);
      }
       while (inductionVariable < n);
    var particles = list;
    while (true) {
      // Inline function 'kotlin.collections.map' call
      var this_0 = particles;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var tmp0_iterator = this_0.h();
      while (tmp0_iterator.i()) {
        var item = tmp0_iterator.j();
        // Inline function 'hoppl.controllers.runSMC.<anonymous>' call
        var tmp$ret$3 = advance(item);
        destination.f(tmp$ret$3);
      }
      var messages = destination;
      var tmp$ret$6;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp;
        if (isInterface(messages, Collection)) {
          tmp = messages.n();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$6 = true;
          break $l$block_0;
        }
        var tmp0_iterator_0 = messages.h();
        while (tmp0_iterator_0.i()) {
          var element = tmp0_iterator_0.j();
          // Inline function 'hoppl.controllers.runSMC.<anonymous>' call
          if (!(element instanceof Done)) {
            tmp$ret$6 = false;
            break $l$block_0;
          }
        }
        tmp$ret$6 = true;
      }
      if (tmp$ret$6) {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(messages, 10));
        var tmp0_iterator_1 = messages.h();
        while (tmp0_iterator_1.i()) {
          var item_0 = tmp0_iterator_1.j();
          // Inline function 'hoppl.controllers.runSMC.<anonymous>' call
          var tmp$ret$8 = (item_0 instanceof Done ? item_0 : THROW_CCE()).n9_1;
          destination_0.f(tmp$ret$8);
        }
        return destination_0;
      }
      var tmp$ret$11;
      $l$block_2: {
        // Inline function 'kotlin.collections.all' call
        var tmp_0;
        if (isInterface(messages, Collection)) {
          tmp_0 = messages.n();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$11 = true;
          break $l$block_2;
        }
        var tmp0_iterator_2 = messages.h();
        while (tmp0_iterator_2.i()) {
          var element_0 = tmp0_iterator_2.j();
          // Inline function 'hoppl.controllers.runSMC.<anonymous>' call
          if (!(element_0 instanceof Observe)) {
            tmp$ret$11 = false;
            break $l$block_2;
          }
        }
        tmp$ret$11 = true;
      }
      if (!tmp$ret$11)
        throw new DivergentBreakpointException('particles reached different breakpoints');
      var logInc = new Float64Array(n);
      var paused = ArrayList_init_$Create$_0(n);
      var iterator = messages.h();
      var index_0 = 0;
      while (iterator.i()) {
        var k = index_0;
        index_0 = index_0 + 1 | 0;
        var msg = iterator.j();
        if (!(msg instanceof Observe))
          THROW_CCE();
        var lp = msg.q9_1.t9().u9(msg.r9_1);
        var _receiver__tnumb7 = msg.s9_1;
        _receiver__tnumb7.j9_1 = _receiver__tnumb7.j9_1 + lp;
        logInc[k] = lp;
        send(msg.s9_1, msg.r9_1);
        paused.f(msg.s9_1);
      }
      var probs = softmax(logInc);
      var tmp_1 = 0;
      var tmp_2 = new Int32Array(n);
      while (tmp_1 < n) {
        tmp_2[tmp_1] = sampleCategorical(rngs.m(0), probs);
        tmp_1 = tmp_1 + 1 | 0;
      }
      var ancestors = tmp_2;
      // Inline function 'kotlin.collections.List' call
      // Inline function 'kotlin.collections.MutableList' call
      var list_0 = ArrayList_init_$Create$_0(n);
      // Inline function 'kotlin.repeat' call
      // Inline function 'kotlin.contracts.contract' call
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < n)
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          // Inline function 'kotlin.collections.MutableList.<anonymous>' call
          // Inline function 'hoppl.controllers.runSMC.<anonymous>' call
          var tmp$ret$14 = paused.m(ancestors[index_1]).z9(rngs.m(index_1));
          list_0.f(tmp$ret$14);
        }
         while (inductionVariable_0 < n);
      particles = list_0;
    }
  }
  function DivergentBreakpointException(message) {
    RuntimeException_init_$Init$_0(message, this);
    captureStack(this, DivergentBreakpointException);
  }
  function get_DISTRIBUTIONS() {
    _init_properties_Distributions_kt__7nluv1();
    return DISTRIBUTIONS;
  }
  var DISTRIBUTIONS;
  function Distribution() {
  }
  function softmax(v) {
    _init_properties_Distributions_kt__7nluv1();
    var m = max(v);
    var tmp = 0;
    var tmp_0 = v.length;
    var tmp_1 = new Float64Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      // Inline function 'kotlin.math.exp' call
      var x = v[tmp_2] - m;
      tmp_1[tmp_2] = Math.exp(x);
      tmp = tmp + 1 | 0;
    }
    var e = tmp_1;
    var s = sum(e);
    var tmp_3 = 0;
    var tmp_4 = v.length;
    var tmp_5 = new Float64Array(tmp_4);
    while (tmp_3 < tmp_4) {
      var tmp_6 = tmp_3;
      tmp_5[tmp_6] = e[tmp_6] / s;
      tmp_3 = tmp_3 + 1 | 0;
    }
    return tmp_5;
  }
  function Normal(mu, sigma) {
    Distribution.call(this);
    this.aa_1 = mu;
    this.ba_1 = sigma;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.ba_1 > 0)) {
      // Inline function 'hoppl.distributions.Normal.<anonymous>' call
      var message = 'normal: sigma must be > 0';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.ca_1 = 'normal';
  }
  protoOf(Normal).y9 = function (rng) {
    return hFloat(this.aa_1 + this.ba_1 * rng.t8());
  };
  protoOf(Normal).u9 = function (x) {
    var z = (x.w1() - this.aa_1) / this.ba_1;
    var tmp = -0.5 * (1.8378770664093453 + z * z);
    // Inline function 'kotlin.math.ln' call
    var x_0 = this.ba_1;
    return tmp - Math.log(x_0);
  };
  protoOf(Normal).toString = function () {
    return '(normal ' + this.aa_1 + ' ' + this.ba_1 + ')';
  };
  function LogNormal(mu, sigma) {
    Distribution.call(this);
    this.da_1 = mu;
    this.ea_1 = sigma;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.ea_1 > 0)) {
      // Inline function 'hoppl.distributions.LogNormal.<anonymous>' call
      var message = 'log-normal: sigma must be > 0';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.fa_1 = 'log-normal';
  }
  protoOf(LogNormal).y9 = function (rng) {
    // Inline function 'kotlin.math.exp' call
    var x = this.da_1 + this.ea_1 * rng.t8();
    var tmp$ret$0 = Math.exp(x);
    return hFloat(tmp$ret$0);
  };
  protoOf(LogNormal).u9 = function (x) {
    var xd = x.w1();
    if (xd <= 0.0)
      return -Infinity;
    // Inline function 'kotlin.math.ln' call
    var z = (Math.log(xd) - this.da_1) / this.ea_1;
    var tmp = -0.5 * (1.8378770664093453 + z * z);
    // Inline function 'kotlin.math.ln' call
    var x_0 = this.ea_1;
    var tmp_0 = tmp - Math.log(x_0);
    // Inline function 'kotlin.math.ln' call
    return tmp_0 - Math.log(xd);
  };
  protoOf(LogNormal).toString = function () {
    return '(log-normal ' + this.da_1 + ' ' + this.ea_1 + ')';
  };
  function Uniform(a, b) {
    Distribution.call(this);
    this.ga_1 = a;
    this.ha_1 = b;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.ha_1 > this.ga_1)) {
      // Inline function 'hoppl.distributions.Uniform.<anonymous>' call
      var message = 'uniform-continuous: requires b > a';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.ia_1 = 'uniform-continuous';
  }
  protoOf(Uniform).y9 = function (rng) {
    return hFloat(this.ga_1 + rng.b8() * (this.ha_1 - this.ga_1));
  };
  protoOf(Uniform).u9 = function (x) {
    var xd = x.w1();
    var tmp;
    var containsLower = this.ga_1;
    if (xd <= this.ha_1 ? containsLower <= xd : false) {
      // Inline function 'kotlin.math.ln' call
      var x_0 = this.ha_1 - this.ga_1;
      tmp = -Math.log(x_0);
    } else {
      tmp = -Infinity;
    }
    return tmp;
  };
  protoOf(Uniform).toString = function () {
    return '(uniform-continuous ' + this.ga_1 + ' ' + this.ha_1 + ')';
  };
  function Exponential(rate) {
    Distribution.call(this);
    this.ja_1 = rate;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.ja_1 > 0)) {
      // Inline function 'hoppl.distributions.Exponential.<anonymous>' call
      var message = 'exponential: rate must be > 0';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.ka_1 = 'exponential';
  }
  protoOf(Exponential).y9 = function (rng) {
    // Inline function 'kotlin.math.ln' call
    var x = rng.b8();
    var tmp$ret$0 = Math.log(x);
    return hFloat(-tmp$ret$0 / this.ja_1);
  };
  protoOf(Exponential).u9 = function (x) {
    var xd = x.w1();
    var tmp;
    if (xd < 0.0) {
      tmp = -Infinity;
    } else {
      // Inline function 'kotlin.math.ln' call
      var x_0 = this.ja_1;
      tmp = Math.log(x_0) - this.ja_1 * xd;
    }
    return tmp;
  };
  protoOf(Exponential).toString = function () {
    return '(exponential ' + this.ja_1 + ')';
  };
  function Beta(alpha, beta) {
    Distribution.call(this);
    this.la_1 = alpha;
    this.ma_1 = beta;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.la_1 > 0 && this.ma_1 > 0)) {
      // Inline function 'hoppl.distributions.Beta.<anonymous>' call
      var message = 'beta: parameters must be > 0';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.na_1 = 'beta';
  }
  protoOf(Beta).y9 = function (rng) {
    var ga = sampleGamma(rng, this.la_1);
    var gb = sampleGamma(rng, this.ma_1);
    return hFloat(ga / (ga + gb));
  };
  protoOf(Beta).u9 = function (x) {
    var xd = x.w1();
    if (xd <= 0.0 || xd >= 1.0)
      return -Infinity;
    var logB = lgamma(this.la_1) + lgamma(this.ma_1) - lgamma(this.la_1 + this.ma_1);
    var tmp = this.la_1 - 1;
    // Inline function 'kotlin.math.ln' call
    var tmp_0 = tmp * Math.log(xd);
    var tmp_1 = this.ma_1 - 1;
    // Inline function 'kotlin.math.ln' call
    var x_0 = 1.0 - xd;
    return tmp_0 + tmp_1 * Math.log(x_0) - logB;
  };
  protoOf(Beta).toString = function () {
    return '(beta ' + this.la_1 + ' ' + this.ma_1 + ')';
  };
  function Gamma(shape, rate) {
    Distribution.call(this);
    this.oa_1 = shape;
    this.pa_1 = rate;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.oa_1 > 0 && this.pa_1 > 0)) {
      // Inline function 'hoppl.distributions.Gamma.<anonymous>' call
      var message = 'gamma: parameters must be > 0';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.qa_1 = 'gamma';
  }
  protoOf(Gamma).y9 = function (rng) {
    return hFloat(sampleGamma(rng, this.oa_1) / this.pa_1);
  };
  protoOf(Gamma).u9 = function (x) {
    var xd = x.w1();
    if (xd <= 0.0)
      return -Infinity;
    // Inline function 'kotlin.math.ln' call
    var x_0 = this.pa_1;
    var tmp$ret$0 = Math.log(x_0);
    var tmp = this.oa_1 * tmp$ret$0 - lgamma(this.oa_1);
    var tmp_0 = this.oa_1 - 1;
    // Inline function 'kotlin.math.ln' call
    return tmp + tmp_0 * Math.log(xd) - this.pa_1 * xd;
  };
  protoOf(Gamma).toString = function () {
    return '(gamma ' + this.oa_1 + ' ' + this.pa_1 + ')';
  };
  function Poisson(lam) {
    Distribution.call(this);
    this.ra_1 = lam;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.ra_1 > 0)) {
      // Inline function 'hoppl.distributions.Poisson.<anonymous>' call
      var message = 'poisson: rate must be > 0';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.sa_1 = 'poisson';
  }
  protoOf(Poisson).y9 = function (rng) {
    var k = 0;
    var p = rng.b8();
    // Inline function 'kotlin.math.exp' call
    var x = -this.ra_1;
    var target = Math.exp(x);
    while (p > target) {
      p = p * rng.b8();
      k = k + 1 | 0;
    }
    return hInt(toLong(k));
  };
  protoOf(Poisson).u9 = function (x) {
    var k = x.ta();
    if (k.m1(new Long(0, 0)) < 0)
      return -Infinity;
    // Inline function 'kotlin.Long.times' call
    // Inline function 'kotlin.math.ln' call
    var x_0 = this.ra_1;
    var other = Math.log(x_0);
    var tmp = k.w1() * other - this.ra_1;
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$2 = k.n1(toLong(1));
    return tmp - lgamma(tmp$ret$2.w1());
  };
  protoOf(Poisson).toString = function () {
    return '(poisson ' + this.ra_1 + ')';
  };
  function Bernoulli(p) {
    Distribution.call(this);
    this.ua_1 = p;
    // Inline function 'kotlin.require' call
    var containsArg = this.ua_1;
    // Inline function 'kotlin.contracts.contract' call
    if (!(0.0 <= containsArg ? containsArg <= 1.0 : false)) {
      // Inline function 'hoppl.distributions.Bernoulli.<anonymous>' call
      var message = 'flip: p must be in [0,1]';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.va_1 = 'flip';
  }
  protoOf(Bernoulli).y9 = function (rng) {
    return hBool(rng.b8() < this.ua_1);
  };
  protoOf(Bernoulli).u9 = function (x) {
    var xb = x.wa();
    var tmp;
    if (xb) {
      var tmp_0;
      if (this.ua_1 > 0) {
        // Inline function 'kotlin.math.ln' call
        var x_0 = this.ua_1;
        tmp_0 = Math.log(x_0);
      } else {
        tmp_0 = -Infinity;
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (this.ua_1 < 1) {
        // Inline function 'kotlin.math.ln' call
        var x_1 = 1.0 - this.ua_1;
        tmp_1 = Math.log(x_1);
      } else {
        tmp_1 = -Infinity;
      }
      tmp = tmp_1;
    }
    return tmp;
  };
  protoOf(Bernoulli).toString = function () {
    return '(flip ' + this.ua_1 + ')';
  };
  function Discrete(probs) {
    Distribution.call(this);
    var arr = toDoubleArray(probs);
    // Inline function 'kotlin.require' call
    var tmp;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.all' call
      var inductionVariable = 0;
      var last = arr.length;
      while (inductionVariable < last) {
        var element = arr[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'hoppl.distributions.Discrete.<anonymous>' call
        if (!(element >= 0)) {
          tmp$ret$1 = false;
          break $l$block;
        }
      }
      tmp$ret$1 = true;
    }
    if (tmp$ret$1) {
      tmp = sum(arr) > 0;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.contracts.contract' call
    if (!tmp) {
      // Inline function 'hoppl.distributions.Discrete.<anonymous>' call
      var message = 'discrete: invalid probability vector';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var s = sum(arr);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = arr.length;
    var tmp_3 = new Float64Array(tmp_2);
    while (tmp_1 < tmp_2) {
      var tmp_4 = tmp_1;
      tmp_3[tmp_4] = arr[tmp_4] / s;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.xa_1 = tmp_3;
    this.ya_1 = 'discrete';
  }
  protoOf(Discrete).y9 = function (rng) {
    var r = rng.b8();
    var inductionVariable = 0;
    var last = this.xa_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        r = r - this.xa_1[i];
        if (r <= 0.0)
          return hInt(toLong(i));
      }
       while (inductionVariable <= last);
    return hInt(toLong(this.xa_1.length - 1 | 0));
  };
  protoOf(Discrete).u9 = function (x) {
    var k = x.ta().v1();
    var tmp;
    if ((0 <= k ? k <= (this.xa_1.length - 1 | 0) : false) && this.xa_1[k] > 0) {
      // Inline function 'kotlin.math.ln' call
      var x_0 = this.xa_1[k];
      tmp = Math.log(x_0);
    } else {
      tmp = -Infinity;
    }
    return tmp;
  };
  protoOf(Discrete).toString = function () {
    return '(discrete ' + toString_1(toList(this.xa_1)) + ')';
  };
  function UniformDiscrete(lo, hi) {
    Distribution.call(this);
    this.za_1 = lo;
    this.ab_1 = hi;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!(this.ab_1 > this.za_1)) {
      // Inline function 'hoppl.distributions.UniformDiscrete.<anonymous>' call
      var message = 'uniform-discrete: requires hi > lo';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.bb_1 = 'uniform-discrete';
  }
  protoOf(UniformDiscrete).y9 = function (rng) {
    return hInt(toLong(this.za_1 + rng.y7(this.ab_1 - this.za_1 | 0) | 0));
  };
  protoOf(UniformDiscrete).u9 = function (x) {
    var k = x.ta().v1();
    var tmp;
    var containsLower = this.za_1;
    if (k < this.ab_1 ? containsLower <= k : false) {
      // Inline function 'kotlin.math.ln' call
      var x_0 = this.ab_1 - this.za_1 | 0;
      tmp = -Math.log(x_0);
    } else {
      tmp = -Infinity;
    }
    return tmp;
  };
  protoOf(UniformDiscrete).toString = function () {
    return '(uniform-discrete ' + this.za_1 + ' ' + this.ab_1 + ')';
  };
  function Dirichlet(alphas) {
    Distribution.call(this);
    this.cb_1 = alphas;
    // Inline function 'kotlin.require' call
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.all' call
      var indexedObject = this.cb_1;
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var element = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'hoppl.distributions.Dirichlet.<anonymous>' call
        if (!(element > 0)) {
          tmp$ret$1 = false;
          break $l$block;
        }
      }
      tmp$ret$1 = true;
    }
    // Inline function 'kotlin.contracts.contract' call
    if (!tmp$ret$1) {
      // Inline function 'hoppl.distributions.Dirichlet.<anonymous>' call
      var message = 'dirichlet: alphas must be > 0';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    this.db_1 = 'dirichlet';
  }
  protoOf(Dirichlet).y9 = function (rng) {
    var tmp = 0;
    var tmp_0 = this.cb_1.length;
    var tmp_1 = new Float64Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = sampleGamma(rng, this.cb_1[tmp_2]);
      tmp = tmp + 1 | 0;
    }
    var gs = tmp_1;
    var s = sum(gs);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(gs.length);
    var inductionVariable = 0;
    var last = gs.length;
    while (inductionVariable < last) {
      var item = gs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'hoppl.distributions.Dirichlet.sample.<anonymous>' call
      var tmp$ret$1 = hFloat(item / s);
      destination.f(tmp$ret$1);
    }
    return hVec(destination);
  };
  protoOf(Dirichlet).u9 = function (x) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = x.eb();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.h();
    while (tmp0_iterator.i()) {
      var item = tmp0_iterator.j();
      // Inline function 'hoppl.distributions.Dirichlet.logProb.<anonymous>' call
      var tmp$ret$0 = item.w1();
      destination.f(tmp$ret$0);
    }
    var xs = toDoubleArray(destination);
    var tmp;
    if (!(xs.length === this.cb_1.length)) {
      tmp = true;
    } else {
      var tmp$ret$4;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable = 0;
        var last = xs.length;
        while (inductionVariable < last) {
          var element = xs[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'hoppl.distributions.Dirichlet.logProb.<anonymous>' call
          if (element <= 0) {
            tmp$ret$4 = true;
            break $l$block;
          }
        }
        tmp$ret$4 = false;
      }
      tmp = tmp$ret$4;
    }
    if (tmp)
      return -Infinity;
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var indexedObject = this.cb_1;
    var inductionVariable_0 = 0;
    var last_0 = indexedObject.length;
    while (inductionVariable_0 < last_0) {
      var element_0 = indexedObject[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var tmp_0 = sum_0;
      // Inline function 'hoppl.distributions.Dirichlet.logProb.<anonymous>' call
      sum_0 = tmp_0 + lgamma(element_0);
    }
    var logB = sum_0 - lgamma(sum(this.cb_1));
    // Inline function 'kotlin.collections.sumOf' call
    var sum_1 = 0;
    var progression = get_indices(xs);
    var inductionVariable_1 = progression.q_1;
    var last_1 = progression.r_1;
    if (inductionVariable_1 <= last_1)
      do {
        var element_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var tmp_1 = sum_1;
        // Inline function 'hoppl.distributions.Dirichlet.logProb.<anonymous>' call
        var it = element_1;
        var tmp_2 = this.cb_1[it] - 1;
        // Inline function 'kotlin.math.ln' call
        var x_0 = xs[it];
        sum_1 = tmp_1 + tmp_2 * Math.log(x_0);
      }
       while (!(element_1 === last_1));
    return sum_1 - logB;
  };
  protoOf(Dirichlet).toString = function () {
    return '(dirichlet ' + toString_1(toList(this.cb_1)) + ')';
  };
  function sampleGamma(rng, shape) {
    _init_properties_Distributions_kt__7nluv1();
    if (shape < 1.0) {
      var tmp = sampleGamma(rng, shape + 1.0);
      // Inline function 'kotlin.math.pow' call
      var this_0 = rng.b8();
      var x = 1.0 / shape;
      return tmp * Math.pow(this_0, x);
    }
    var d = shape - 1.0 / 3.0;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = 9.0 * d;
    var c = 1.0 / Math.sqrt(x_0);
    while (true) {
      var x_1;
      var v;
      do {
        x_1 = rng.t8();
        v = 1.0 + c * x_1;
      }
       while (v <= 0.0);
      v = v * v * v;
      var u = rng.b8();
      if (u < 1.0 - 0.0331 * (x_1 * x_1) * (x_1 * x_1))
        return d * v;
      // Inline function 'kotlin.math.ln' call
      var tmp_0 = Math.log(u);
      var tmp_1 = 0.5 * x_1 * x_1;
      var tmp_2 = 1.0 - v;
      // Inline function 'kotlin.math.ln' call
      var x_2 = v;
      if (tmp_0 < tmp_1 + d * (tmp_2 + Math.log(x_2)))
        return d * v;
    }
  }
  function lgamma(x) {
    _init_properties_Distributions_kt__7nluv1();
    // Inline function 'kotlin.math.ln' call
    var x_0 = gamma(x);
    return Math.log(x_0);
  }
  function gamma(x) {
    _init_properties_Distributions_kt__7nluv1();
    if (x < 0.5) {
      // Inline function 'kotlin.math.sin' call
      var x_0 = 3.141592653589793 * x;
      return 3.141592653589793 / (Math.sin(x_0) * gamma(1.0 - x));
    }
    var n = x - 1.0;
    var g = 7;
    // Inline function 'kotlin.doubleArrayOf' call
    var c = new Float64Array([0.9999999999998099, 676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9.984369578019572E-6, 1.5056327351493116E-7]);
    var x2 = n;
    var sum = c[0];
    var inductionVariable = 1;
    var last = g + 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sum = sum + c[i] / (x2 + i);
      }
       while (!(i === last));
    var t = x2 + g + 0.5;
    // Inline function 'kotlin.math.sqrt' call
    var x_1 = 2.0 * 3.141592653589793;
    var tmp = Math.sqrt(x_1);
    // Inline function 'kotlin.math.pow' call
    var x_2 = x2 + 0.5;
    var tmp_0 = tmp * Math.pow(t, x_2);
    // Inline function 'kotlin.math.exp' call
    var x_3 = -t;
    return tmp_0 * Math.exp(x_3) * sum;
  }
  function DISTRIBUTIONS$lambda(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Normal(a.m(0).w1(), a.m(1).w1());
  }
  function DISTRIBUTIONS$lambda_0(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new LogNormal(a.m(0).w1(), a.m(1).w1());
  }
  function DISTRIBUTIONS$lambda_1(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Beta(a.m(0).w1(), a.m(1).w1());
  }
  function DISTRIBUTIONS$lambda_2(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Gamma(a.m(0).w1(), a.m(1).w1());
  }
  function DISTRIBUTIONS$lambda_3(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Exponential(a.m(0).w1());
  }
  function DISTRIBUTIONS$lambda_4(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Uniform(a.m(0).w1(), a.m(1).w1());
  }
  function DISTRIBUTIONS$lambda_5(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Uniform(a.m(0).w1(), a.m(1).w1());
  }
  function DISTRIBUTIONS$lambda_6(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Poisson(a.m(0).w1());
  }
  function DISTRIBUTIONS$lambda_7(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Bernoulli(a.m(0).w1());
  }
  function DISTRIBUTIONS$lambda_8(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new Bernoulli(a.m(0).w1());
  }
  function DISTRIBUTIONS$lambda_9(a) {
    _init_properties_Distributions_kt__7nluv1();
    var tmp;
    var tmp_0;
    if (a.k() === 1) {
      var tmp_1 = a.m(0);
      tmp_0 = tmp_1 instanceof HVec;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      // Inline function 'kotlin.collections.map' call
      var tmp_2 = a.m(0);
      var this_0 = (tmp_2 instanceof HVec ? tmp_2 : THROW_CCE()).d9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var tmp0_iterator = this_0.h();
      while (tmp0_iterator.i()) {
        var item = tmp0_iterator.j();
        // Inline function 'hoppl.distributions.DISTRIBUTIONS.<anonymous>.<anonymous>' call
        var tmp$ret$0 = item.w1();
        destination.f(tmp$ret$0);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(a, 10));
      var tmp0_iterator_0 = a.h();
      while (tmp0_iterator_0.i()) {
        var item_0 = tmp0_iterator_0.j();
        // Inline function 'hoppl.distributions.DISTRIBUTIONS.<anonymous>.<anonymous>' call
        var tmp$ret$3 = item_0.w1();
        destination_0.f(tmp$ret$3);
      }
      tmp = destination_0;
    }
    var probs = tmp;
    return new Discrete(probs);
  }
  function DISTRIBUTIONS$lambda_10(a) {
    _init_properties_Distributions_kt__7nluv1();
    var tmp;
    var tmp_0;
    if (a.k() === 1) {
      var tmp_1 = a.m(0);
      tmp_0 = tmp_1 instanceof HVec;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      // Inline function 'kotlin.collections.map' call
      var tmp_2 = a.m(0);
      var this_0 = (tmp_2 instanceof HVec ? tmp_2 : THROW_CCE()).d9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var tmp0_iterator = this_0.h();
      while (tmp0_iterator.i()) {
        var item = tmp0_iterator.j();
        // Inline function 'hoppl.distributions.DISTRIBUTIONS.<anonymous>.<anonymous>' call
        var tmp$ret$0 = item.w1();
        destination.f(tmp$ret$0);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(a, 10));
      var tmp0_iterator_0 = a.h();
      while (tmp0_iterator_0.i()) {
        var item_0 = tmp0_iterator_0.j();
        // Inline function 'hoppl.distributions.DISTRIBUTIONS.<anonymous>.<anonymous>' call
        var tmp$ret$3 = item_0.w1();
        destination_0.f(tmp$ret$3);
      }
      tmp = destination_0;
    }
    var probs = tmp;
    return new Discrete(probs);
  }
  function DISTRIBUTIONS$lambda_11(a) {
    _init_properties_Distributions_kt__7nluv1();
    return new UniformDiscrete(a.m(0).ta().v1(), a.m(1).ta().v1());
  }
  function DISTRIBUTIONS$lambda_12(a) {
    _init_properties_Distributions_kt__7nluv1();
    var tmp;
    var tmp_0;
    if (a.k() === 1) {
      var tmp_1 = a.m(0);
      tmp_0 = tmp_1 instanceof HVec;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      // Inline function 'kotlin.collections.map' call
      var tmp_2 = a.m(0);
      var this_0 = (tmp_2 instanceof HVec ? tmp_2 : THROW_CCE()).d9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var tmp0_iterator = this_0.h();
      while (tmp0_iterator.i()) {
        var item = tmp0_iterator.j();
        // Inline function 'hoppl.distributions.DISTRIBUTIONS.<anonymous>.<anonymous>' call
        var tmp$ret$0 = item.w1();
        destination.f(tmp$ret$0);
      }
      tmp = toDoubleArray(destination);
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(a, 10));
      var tmp0_iterator_0 = a.h();
      while (tmp0_iterator_0.i()) {
        var item_0 = tmp0_iterator_0.j();
        // Inline function 'hoppl.distributions.DISTRIBUTIONS.<anonymous>.<anonymous>' call
        var tmp$ret$3 = item_0.w1();
        destination_0.f(tmp$ret$3);
      }
      tmp = toDoubleArray(destination_0);
    }
    var alphas = tmp;
    return new Dirichlet(alphas);
  }
  var properties_initialized_Distributions_kt_yczvnj;
  function _init_properties_Distributions_kt__7nluv1() {
    if (!properties_initialized_Distributions_kt_yczvnj) {
      properties_initialized_Distributions_kt_yczvnj = true;
      var tmp = to('normal', DISTRIBUTIONS$lambda);
      var tmp_0 = to('log-normal', DISTRIBUTIONS$lambda_0);
      var tmp_1 = to('beta', DISTRIBUTIONS$lambda_1);
      var tmp_2 = to('gamma', DISTRIBUTIONS$lambda_2);
      var tmp_3 = to('exponential', DISTRIBUTIONS$lambda_3);
      var tmp_4 = to('uniform-continuous', DISTRIBUTIONS$lambda_4);
      var tmp_5 = to('uniform', DISTRIBUTIONS$lambda_5);
      var tmp_6 = to('poisson', DISTRIBUTIONS$lambda_6);
      var tmp_7 = to('bernoulli', DISTRIBUTIONS$lambda_7);
      var tmp_8 = to('flip', DISTRIBUTIONS$lambda_8);
      var tmp_9 = to('discrete', DISTRIBUTIONS$lambda_9);
      var tmp_10 = to('categorical', DISTRIBUTIONS$lambda_10);
      var tmp_11 = to('uniform-discrete', DISTRIBUTIONS$lambda_11);
      DISTRIBUTIONS = mapOf_0([tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, to('dirichlet', DISTRIBUTIONS$lambda_12)]);
    }
  }
  function get_HNil() {
    _init_properties_Hval_kt__f9j8rr();
    return HNil;
  }
  var HNil;
  function HInt(v) {
    HVal.call(this);
    this.h9_1 = v;
  }
  protoOf(HInt).toString = function () {
    return 'HInt(v=' + this.h9_1.toString() + ')';
  };
  protoOf(HInt).hashCode = function () {
    return this.h9_1.hashCode();
  };
  protoOf(HInt).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HInt))
      return false;
    var tmp0_other_with_cast = other instanceof HInt ? other : THROW_CCE();
    if (!this.h9_1.equals(tmp0_other_with_cast.h9_1))
      return false;
    return true;
  };
  function HFloat(v) {
    HVal.call(this);
    this.g9_1 = v;
  }
  protoOf(HFloat).toString = function () {
    return 'HFloat(v=' + this.g9_1 + ')';
  };
  protoOf(HFloat).hashCode = function () {
    return getNumberHashCode(this.g9_1);
  };
  protoOf(HFloat).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HFloat))
      return false;
    var tmp0_other_with_cast = other instanceof HFloat ? other : THROW_CCE();
    if (!equals(this.g9_1, tmp0_other_with_cast.g9_1))
      return false;
    return true;
  };
  function HBool(v) {
    HVal.call(this);
    this.f9_1 = v;
  }
  protoOf(HBool).toString = function () {
    return 'HBool(v=' + this.f9_1 + ')';
  };
  protoOf(HBool).hashCode = function () {
    return getBooleanHashCode(this.f9_1);
  };
  protoOf(HBool).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HBool))
      return false;
    var tmp0_other_with_cast = other instanceof HBool ? other : THROW_CCE();
    if (!(this.f9_1 === tmp0_other_with_cast.f9_1))
      return false;
    return true;
  };
  function HString(v) {
    HVal.call(this);
    this.e9_1 = v;
  }
  protoOf(HString).toString = function () {
    return 'HString(v=' + this.e9_1 + ')';
  };
  protoOf(HString).hashCode = function () {
    return getStringHashCode(this.e9_1);
  };
  protoOf(HString).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HString))
      return false;
    var tmp0_other_with_cast = other instanceof HString ? other : THROW_CCE();
    if (!(this.e9_1 === tmp0_other_with_cast.e9_1))
      return false;
    return true;
  };
  function HVec(v) {
    HVal.call(this);
    this.d9_1 = v;
  }
  protoOf(HVec).toString = function () {
    return 'HVec(v=' + toString_1(this.d9_1) + ')';
  };
  protoOf(HVec).hashCode = function () {
    return hashCode(this.d9_1);
  };
  protoOf(HVec).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HVec))
      return false;
    var tmp0_other_with_cast = other instanceof HVec ? other : THROW_CCE();
    if (!equals(this.d9_1, tmp0_other_with_cast.d9_1))
      return false;
    return true;
  };
  function HMap(v) {
    HVal.call(this);
    this.c9_1 = v;
  }
  protoOf(HMap).toString = function () {
    return 'HMap(v=' + toString_1(this.c9_1) + ')';
  };
  protoOf(HMap).hashCode = function () {
    return hashCode(this.c9_1);
  };
  protoOf(HMap).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HMap))
      return false;
    var tmp0_other_with_cast = other instanceof HMap ? other : THROW_CCE();
    if (!equals(this.c9_1, tmp0_other_with_cast.c9_1))
      return false;
    return true;
  };
  function HMatrix(v) {
    HVal.call(this);
    this.b9_1 = v;
  }
  protoOf(HMatrix).toString = function () {
    return 'HMatrix(v=' + toString_1(this.b9_1) + ')';
  };
  protoOf(HMatrix).hashCode = function () {
    return hashCode(this.b9_1);
  };
  protoOf(HMatrix).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HMatrix))
      return false;
    var tmp0_other_with_cast = other instanceof HMatrix ? other : THROW_CCE();
    if (!equals(this.b9_1, tmp0_other_with_cast.b9_1))
      return false;
    return true;
  };
  function HDist(v) {
    HVal.call(this);
    this.a9_1 = v;
  }
  protoOf(HDist).toString = function () {
    return 'HDist(v=' + toString_1(this.a9_1) + ')';
  };
  protoOf(HDist).hashCode = function () {
    return hashCode(this.a9_1);
  };
  protoOf(HDist).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HDist))
      return false;
    var tmp0_other_with_cast = other instanceof HDist ? other : THROW_CCE();
    if (!equals(this.a9_1, tmp0_other_with_cast.a9_1))
      return false;
    return true;
  };
  function HNil_0() {
    HNil_instance = this;
    HVal.call(this);
  }
  var HNil_instance;
  function HNil_getInstance() {
    if (HNil_instance == null)
      new HNil_0();
    return HNil_instance;
  }
  function HVal$toString$lambda(it) {
    return it.y().toString() + ' ' + it.z().toString();
  }
  function HVal$toString$lambda_0(row) {
    return '[' + joinToString_0(row, ' ') + ']';
  }
  function HVal() {
  }
  protoOf(HVal).w1 = function () {
    var tmp;
    if (this instanceof HInt) {
      tmp = this.h9_1.w1();
    } else {
      if (this instanceof HFloat) {
        tmp = this.g9_1;
      } else {
        if (this instanceof HBool) {
          tmp = this.f9_1 ? 1.0 : 0.0;
        } else {
          var message = 'expected number, got ' + this.toString();
          throw IllegalStateException_init_$Create$_0(toString_1(message));
        }
      }
    }
    return tmp;
  };
  protoOf(HVal).ta = function () {
    var tmp;
    if (this instanceof HInt) {
      tmp = this.h9_1;
    } else {
      if (this instanceof HFloat) {
        tmp = numberToLong(this.g9_1);
      } else {
        if (this instanceof HBool) {
          tmp = this.f9_1 ? new Long(1, 0) : new Long(0, 0);
        } else {
          var message = 'expected integer, got ' + this.toString();
          throw IllegalStateException_init_$Create$_0(toString_1(message));
        }
      }
    }
    return tmp;
  };
  protoOf(HVal).wa = function () {
    var tmp;
    if (this instanceof HBool) {
      tmp = this.f9_1;
    } else {
      if (this instanceof HNil_0) {
        tmp = false;
      } else {
        tmp = true;
      }
    }
    return tmp;
  };
  protoOf(HVal).eb = function () {
    var tmp;
    if (this instanceof HVec) {
      tmp = this.d9_1;
    } else {
      var message = 'expected vector, got ' + this.toString();
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return tmp;
  };
  protoOf(HVal).fb = function () {
    var tmp;
    if (this instanceof HMatrix) {
      tmp = this.b9_1;
    } else {
      if (this instanceof HVec) {
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.collections.map' call
        var this_0 = this.d9_1;
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
        var tmp0_iterator = this_0.h();
        while (tmp0_iterator.i()) {
          var item = tmp0_iterator.j();
          // Inline function 'hoppl.interpreter.HVal.toMatrix.<anonymous>' call
          var tmp$ret$0 = item.w1();
          destination.f(tmp$ret$0);
        }
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [toDoubleArray(destination)];
      } else {
        var message = 'expected matrix, got ' + this.toString();
        throw IllegalStateException_init_$Create$_0(toString_1(message));
      }
    }
    return tmp;
  };
  protoOf(HVal).t9 = function () {
    var tmp;
    if (this instanceof HDist) {
      tmp = this.a9_1;
    } else {
      var message = 'expected distribution, got ' + this.toString();
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return tmp;
  };
  protoOf(HVal).toString = function () {
    var tmp;
    if (this instanceof HInt) {
      tmp = this.h9_1.toString();
    } else {
      if (this instanceof HFloat) {
        tmp = this.g9_1.toString();
      } else {
        if (this instanceof HBool) {
          tmp = this.f9_1 ? 'true' : 'false';
        } else {
          if (this instanceof HString) {
            tmp = '"' + this.e9_1 + '"';
          } else {
            if (this instanceof HVec) {
              tmp = '[' + joinToString_1(this.d9_1, ' ') + ']';
            } else {
              if (this instanceof HMap) {
                var tmp_0 = this.c9_1.f1();
                tmp = '{' + joinToString_1(tmp_0, ', ', VOID, VOID, VOID, VOID, HVal$toString$lambda) + '}';
              } else {
                if (this instanceof HMatrix) {
                  tmp = joinToString(this.b9_1, '\n', VOID, VOID, VOID, VOID, HVal$toString$lambda_0);
                } else {
                  if (this instanceof HDist) {
                    tmp = toString_1(this.a9_1);
                  } else {
                    if (this instanceof HNil_0) {
                      tmp = 'nil';
                    } else {
                      if (this instanceof Closure) {
                        tmp = this.toString();
                      } else {
                        if (this instanceof Primitive) {
                          tmp = this.toString();
                        } else {
                          noWhenBranchMatchedException();
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return tmp;
  };
  function hInt(v) {
    _init_properties_Hval_kt__f9j8rr();
    return new HInt(v);
  }
  function hInt_0(v) {
    _init_properties_Hval_kt__f9j8rr();
    return new HInt(toLong(v));
  }
  function hFloat(v) {
    _init_properties_Hval_kt__f9j8rr();
    return new HFloat(v);
  }
  function hBool(v) {
    _init_properties_Hval_kt__f9j8rr();
    return new HBool(v);
  }
  function hVec(v) {
    _init_properties_Hval_kt__f9j8rr();
    return new HVec(v);
  }
  function hMap(v) {
    _init_properties_Hval_kt__f9j8rr();
    return new HMap(v);
  }
  function hDist(d) {
    _init_properties_Hval_kt__f9j8rr();
    return new HDist(d);
  }
  var properties_initialized_Hval_kt_o766lh;
  function _init_properties_Hval_kt__f9j8rr() {
    if (!properties_initialized_Hval_kt_o766lh) {
      properties_initialized_Hval_kt_o766lh = true;
      HNil = HNil_getInstance();
    }
  }
  function set_onStep(_set____db54di) {
    onStep = _set____db54di;
  }
  var onStep;
  function ext(_this__u8e3s4, parts) {
    return plus(_this__u8e3s4, asList(parts));
  }
  function Primitive(name, fn) {
    HVal.call(this);
    this.y8_1 = name;
    this.z8_1 = fn;
  }
  protoOf(Primitive).toString = function () {
    return '(primitive ' + this.y8_1 + ')';
  };
  function NameError(name) {
    Exception_init_$Init$_0('unbound variable: ' + name, this);
    captureStack(this, NameError);
  }
  function Ev(expr, env, addr) {
    Frame.call(this);
    this.gb_1 = expr;
    this.hb_1 = env;
    this.ib_1 = addr;
  }
  function Discard() {
    Discard_instance = this;
    Frame.call(this);
  }
  var Discard_instance;
  function Discard_getInstance() {
    if (Discard_instance == null)
      new Discard();
    return Discard_instance;
  }
  function LetK(binds, i, body, env, addr) {
    Frame.call(this);
    this.jb_1 = binds;
    this.kb_1 = i;
    this.lb_1 = body;
    this.mb_1 = env;
    this.nb_1 = addr;
  }
  function IfK(then, els, env, addr) {
    Frame.call(this);
    this.ob_1 = then;
    this.pb_1 = els;
    this.qb_1 = env;
    this.rb_1 = addr;
  }
  function CallK(n, addr) {
    Frame.call(this);
    this.sb_1 = n;
    this.tb_1 = addr;
  }
  function SampleK(addr) {
    Frame.call(this);
    this.ub_1 = addr;
  }
  function ObserveK(addr) {
    Frame.call(this);
    this.vb_1 = addr;
  }
  function Sample(addr, dist, m) {
    StepResult.call(this);
    this.v9_1 = addr;
    this.w9_1 = dist;
    this.x9_1 = m;
  }
  protoOf(Sample).toString = function () {
    return 'Sample(addr=' + toString_1(this.v9_1) + ', dist=' + this.w9_1.toString() + ', m=' + this.x9_1.toString() + ')';
  };
  protoOf(Sample).hashCode = function () {
    var result = hashCode(this.v9_1);
    result = imul(result, 31) + hashCode(this.w9_1) | 0;
    result = imul(result, 31) + hashCode(this.x9_1) | 0;
    return result;
  };
  protoOf(Sample).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Sample))
      return false;
    var tmp0_other_with_cast = other instanceof Sample ? other : THROW_CCE();
    if (!equals(this.v9_1, tmp0_other_with_cast.v9_1))
      return false;
    if (!equals(this.w9_1, tmp0_other_with_cast.w9_1))
      return false;
    if (!equals(this.x9_1, tmp0_other_with_cast.x9_1))
      return false;
    return true;
  };
  function Observe(addr, dist, value, m) {
    StepResult.call(this);
    this.p9_1 = addr;
    this.q9_1 = dist;
    this.r9_1 = value;
    this.s9_1 = m;
  }
  protoOf(Observe).toString = function () {
    return 'Observe(addr=' + toString_1(this.p9_1) + ', dist=' + this.q9_1.toString() + ', value=' + this.r9_1.toString() + ', m=' + this.s9_1.toString() + ')';
  };
  protoOf(Observe).hashCode = function () {
    var result = hashCode(this.p9_1);
    result = imul(result, 31) + hashCode(this.q9_1) | 0;
    result = imul(result, 31) + hashCode(this.r9_1) | 0;
    result = imul(result, 31) + hashCode(this.s9_1) | 0;
    return result;
  };
  protoOf(Observe).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Observe))
      return false;
    var tmp0_other_with_cast = other instanceof Observe ? other : THROW_CCE();
    if (!equals(this.p9_1, tmp0_other_with_cast.p9_1))
      return false;
    if (!equals(this.q9_1, tmp0_other_with_cast.q9_1))
      return false;
    if (!equals(this.r9_1, tmp0_other_with_cast.r9_1))
      return false;
    if (!equals(this.s9_1, tmp0_other_with_cast.s9_1))
      return false;
    return true;
  };
  function Done(value, m) {
    StepResult.call(this);
    this.n9_1 = value;
    this.o9_1 = m;
  }
  protoOf(Done).toString = function () {
    return 'Done(value=' + this.n9_1.toString() + ', m=' + this.o9_1.toString() + ')';
  };
  protoOf(Done).hashCode = function () {
    var result = hashCode(this.n9_1);
    result = imul(result, 31) + hashCode(this.o9_1) | 0;
    return result;
  };
  protoOf(Done).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Done))
      return false;
    var tmp0_other_with_cast = other instanceof Done ? other : THROW_CCE();
    if (!equals(this.n9_1, tmp0_other_with_cast.n9_1))
      return false;
    if (!equals(this.o9_1, tmp0_other_with_cast.o9_1))
      return false;
    return true;
  };
  function StepResult() {
  }
  function resume(m) {
    $l$loop: while (true) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!!m.k9_1.n()) {
        break $l$loop;
      }
      var tmp0_safe_receiver = onStep;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(m);
      var f = m.wb();
      if (f instanceof Ev) {
        eval_0(m, f.gb_1, f.hb_1, f.ib_1);
      } else {
        if (f instanceof Discard)
          m.xb();
        else {
          if (f instanceof LetK) {
            stepLet(m, f);
          } else {
            if (f instanceof IfK) {
              var _destruct__k2r9zo = m.xb().wa() ? to(f.ob_1, 'then') : to(f.pb_1, 'else');
              var branch = _destruct__k2r9zo.q6();
              var tag = _destruct__k2r9zo.r6();
              m.yb(new Ev(branch, f.qb_1, ext(f.rb_1, [tag])));
            } else {
              if (f instanceof CallK) {
                stepCall(m, f);
              } else {
                if (f instanceof SampleK)
                  return new Sample(f.ub_1, m.xb(), m);
                else {
                  if (f instanceof ObserveK) {
                    var y = m.xb();
                    var d = m.xb();
                    return new Observe(f.vb_1, d, y, m);
                  } else {
                    noWhenBranchMatchedException();
                  }
                }
              }
            }
          }
        }
      }
    }
    return new Done(m.zb(), m);
  }
  function send(m, value) {
    return m.ac(value);
  }
  function eval_0(m, e, env, addr) {
    if (e instanceof Symbol_0) {
      var name = _Symbol___get_name__impl__k0qy2t(e.bc_1);
      if (env.a1(name)) {
        m.ac(getValue(env, name));
      } else if (isPrimitive(name)) {
        m.ac(new Primitive(name, getValue(get_PRIMITIVES(), name)));
      } else
        throw new NameError(name);
    } else {
      if (!(e == null) ? isInterface(e, KtList) : false) {
        evalList(m, e, env, addr);
      } else {
        m.ac(literal(e));
      }
    }
  }
  function evalList(m, e, env, addr) {
    var tmp = e.m(0);
    var tmp_0;
    if (tmp instanceof Symbol_0) {
      var tmp_1 = tmp;
      tmp_0 = tmp_1 == null ? null : tmp_1.bc_1;
    } else {
      tmp_0 = null;
    }
    var tmp0_safe_receiver = tmp_0;
    var tmp_2;
    var tmp_3 = tmp0_safe_receiver;
    if ((tmp_3 == null ? null : new Symbol_0(tmp_3)) == null) {
      tmp_2 = null;
    } else {
      tmp_2 = _Symbol___get_name__impl__k0qy2t(tmp0_safe_receiver);
    }
    switch (tmp_2) {
      case 'let':
        var tmp_4 = e.m(1);
        var binds = (!(tmp_4 == null) ? isInterface(tmp_4, KtList) : false) ? tmp_4 : THROW_CCE();
        var body = e.x(2, e.k());
        // Inline function 'kotlin.collections.isNotEmpty' call

        if (!binds.n()) {
          m.yb(new LetK(binds, 0, body, env, addr));
          m.yb(new Ev(binds.m(1), env, ext(addr, ['let', 0])));
        } else {
          pushBody(m, body, env, addr);
        }

        break;
      case 'if':
        m.yb(new IfK(e.m(2), e.m(3), env, addr));
        m.yb(new Ev(e.m(1), env, ext(addr, ['test'])));
        break;
      case 'fn':
        var params = paramNames(e.m(1));
        m.ac(new Closure(params, e.x(2, e.k()), env));
        break;
      case 'sample':
        m.yb(new SampleK(addr));
        m.yb(new Ev(e.m(1), env, ext(addr, ['d'])));
        break;
      case 'observe':
        m.yb(new ObserveK(addr));
        m.yb(new Ev(e.m(2), env, ext(addr, ['v'])));
        m.yb(new Ev(e.m(1), env, ext(addr, ['d'])));
        break;
      default:
        m.yb(new CallK(e.k() - 1 | 0, addr));
        var inductionVariable = e.k() - 1 | 0;
        if (1 <= inductionVariable)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + -1 | 0;
            m.yb(new Ev(e.m(i), env, ext(addr, [i - 1 | 0])));
          }
           while (1 <= inductionVariable);
        m.yb(new Ev(e.m(0), env, ext(addr, ['fn'])));
        break;
    }
  }
  function stepLet(m, f) {
    var tmp = f.jb_1.m(imul(2, f.kb_1));
    var name = _Symbol___get_name__impl__k0qy2t(tmp instanceof Symbol_0 ? tmp.bc_1 : THROW_CCE());
    var env = plus_1(f.mb_1, to(name, m.xb()));
    var next = f.kb_1 + 1 | 0;
    if (imul(2, next) < f.jb_1.k()) {
      m.yb(new LetK(f.jb_1, next, f.lb_1, env, f.nb_1));
      m.yb(new Ev(f.jb_1.m(imul(2, next) + 1 | 0), env, ext(f.nb_1, ['let', imul(2, next)])));
    } else {
      pushBody(m, f.lb_1, env, f.nb_1);
    }
  }
  function stepCall(m, f) {
    var args = ArrayList_init_$Create$_0(f.sb_1);
    // Inline function 'kotlin.repeat' call
    var times = f.sb_1;
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'hoppl.interpreter.stepCall.<anonymous>' call
        args.f(m.xb());
      }
       while (inductionVariable < times);
    reverse(args);
    var fn = m.xb();
    if (fn instanceof Closure) {
      pushBody(m, fn.dc_1, plus_2(fn.ec_1, zip_0(fn.cc_1, args)), f.tb_1);
    } else {
      if (fn instanceof Primitive) {
        m.ac(fn.z8_1(args));
      } else {
        var message = 'cannot call non-function: ' + fn.toString();
        throw IllegalStateException_init_$Create$_0(toString_1(message));
      }
    }
  }
  function pushBody(m, body, env, addr) {
    var seq = ArrayList_init_$Create$_0(imul(2, body.k()));
    var inductionVariable = 0;
    var last_0 = body.k() - 1 | 0;
    if (inductionVariable < last_0)
      do {
        var n = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        seq.f(new Ev(body.m(n), env, ext(addr, ['body', n])));
        seq.f(Discard_getInstance());
      }
       while (inductionVariable < last_0);
    seq.f(new Ev(last(body), env, ext(addr, ['body', body.k() - 1 | 0])));
    var inductionVariable_0 = seq.k() - 1 | 0;
    if (0 <= inductionVariable_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + -1 | 0;
        m.yb(seq.m(i));
      }
       while (0 <= inductionVariable_0);
  }
  function literal(e) {
    var tmp;
    if (e instanceof HVal) {
      tmp = e;
    } else {
      if (e instanceof Long) {
        tmp = hInt(e);
      } else {
        if (!(e == null) ? typeof e === 'number' : false) {
          tmp = hFloat(e);
        } else {
          if (!(e == null) ? typeof e === 'boolean' : false) {
            tmp = hBool(e);
          } else {
            if (!(e == null) ? typeof e === 'string' : false) {
              tmp = new HString(e);
            } else {
              if (e == null) {
                tmp = get_HNil();
              } else {
                var message = 'cannot evaluate literal: ' + toString_0(e);
                throw IllegalStateException_init_$Create$_0(toString_1(message));
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function paramNames(params) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = (!(params == null) ? isInterface(params, KtList) : false) ? params : THROW_CCE();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.h();
    while (tmp0_iterator.i()) {
      var item = tmp0_iterator.j();
      // Inline function 'hoppl.interpreter.paramNames.<anonymous>' call
      var tmp$ret$0 = _Symbol___get_name__impl__k0qy2t(item instanceof Symbol_0 ? item.bc_1 : THROW_CCE());
      destination.f(tmp$ret$0);
    }
    return destination;
  }
  function initialMachine(program, rng) {
    rng = rng === VOID ? new Random_2() : rng;
    var genv = LinkedHashMap_init_$Create$();
    var main = null;
    var _iterator__ex2g4s = parse(program).h();
    while (_iterator__ex2g4s.i()) {
      var form = _iterator__ex2g4s.j();
      var tmp;
      var tmp_0;
      if (!(form == null) ? isInterface(form, KtList) : false) {
        // Inline function 'kotlin.collections.isNotEmpty' call
        tmp_0 = !form.n();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        var tmp_1 = form.m(0);
        var tmp_2;
        if (tmp_1 instanceof Symbol_0) {
          var tmp_3 = tmp_1;
          tmp_2 = tmp_3 == null ? null : tmp_3.bc_1;
        } else {
          tmp_2 = null;
        }
        var tmp0_safe_receiver = tmp_2;
        var tmp_4;
        var tmp_5 = tmp0_safe_receiver;
        if ((tmp_5 == null ? null : new Symbol_0(tmp_5)) == null) {
          tmp_4 = null;
        } else {
          tmp_4 = _Symbol___get_name__impl__k0qy2t(tmp0_safe_receiver);
        }
        tmp = tmp_4 === 'defn';
      } else {
        tmp = false;
      }
      if (tmp) {
        var tmp_6 = form.m(1);
        var name = _Symbol___get_name__impl__k0qy2t(tmp_6 instanceof Symbol_0 ? tmp_6.bc_1 : THROW_CCE());
        var params = paramNames(form.m(2));
        var body = form.x(3, form.k());
        // Inline function 'kotlin.collections.set' call
        var value = new Closure(params, body, genv);
        genv.e3(name, value);
      } else {
        main = form;
      }
    }
    return new M(listOf(new Ev(main, genv, emptyList())), VOID, genv, rng);
  }
  function describeFrame(f) {
    var tmp;
    if (f instanceof Ev) {
      tmp = to('eval', formToString(f.gb_1));
    } else {
      if (f instanceof Discard) {
        tmp = to('discard', 'discard');
      } else {
        if (f instanceof LetK) {
          var tmp_0 = f.jb_1.m(imul(2, f.kb_1));
          tmp = to('let', 'bind ' + _Symbol___get_name__impl__k0qy2t(tmp_0 instanceof Symbol_0 ? tmp_0.bc_1 : THROW_CCE()));
        } else {
          if (f instanceof IfK) {
            tmp = to('if', 'choose branch');
          } else {
            if (f instanceof CallK) {
              tmp = to('call', 'call with ' + f.sb_1 + ' arg' + (f.sb_1 === 1 ? '' : 's'));
            } else {
              if (f instanceof SampleK) {
                tmp = to('sample', 'sample');
              } else {
                if (f instanceof ObserveK) {
                  tmp = to('observe', 'observe');
                } else {
                  tmp = to('other', toString_1(f));
                }
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function Closure(params, body, env) {
    HVal.call(this);
    this.cc_1 = params;
    this.dc_1 = body;
    this.ec_1 = env;
  }
  protoOf(Closure).toString = function () {
    return '(fn [' + joinToString_1(this.cc_1, ' ') + '] ...)';
  };
  function Frame() {
  }
  function M(C, V, env, rng, logW) {
    V = V === VOID ? emptyList() : V;
    env = env === VOID ? emptyMap() : env;
    rng = rng === VOID ? new Random_2() : rng;
    logW = logW === VOID ? 0.0 : logW;
    this.i9_1 = rng;
    this.j9_1 = logW;
    this.k9_1 = ArrayDeque_init_$Create$_0(C);
    this.l9_1 = ArrayDeque_init_$Create$_0(V);
    this.m9_1 = toMutableMap(env);
  }
  protoOf(M).z9 = function (rng) {
    var tmp = toList_0(this.k9_1);
    var tmp_0 = toList_0(this.l9_1);
    var tmp_1 = toMap(this.m9_1);
    return new M(tmp, tmp_0, tmp_1, rng == null ? this.i9_1 : rng, this.j9_1);
  };
  protoOf(M).yb = function (frame) {
    this.k9_1.f7(frame);
  };
  protoOf(M).wb = function () {
    return this.k9_1.h7();
  };
  protoOf(M).ac = function (v) {
    this.l9_1.f7(v);
  };
  protoOf(M).xb = function () {
    return this.l9_1.h7();
  };
  protoOf(M).zb = function () {
    return this.l9_1.d7();
  };
  protoOf(M).toString = function () {
    return 'M(C=' + this.k9_1.a7_1 + ' frames, V=' + this.l9_1.a7_1 + ' values, logW=' + this.j9_1 + ')';
  };
  function get_PRIMITIVES() {
    _init_properties_Primitives_kt__k0eto4();
    return PRIMITIVES;
  }
  var PRIMITIVES;
  function num_0(x) {
    _init_properties_Primitives_kt__k0eto4();
    return x.w1();
  }
  function primAdd(args) {
    _init_properties_Primitives_kt__k0eto4();
    if (args.n())
      return hInt_0(0);
    var tmp = args.m(0);
    if (tmp instanceof HMatrix) {
      var result = args.m(0).fb();
      var _iterator__ex2g4s = drop(args, 1).h();
      while (_iterator__ex2g4s.i()) {
        var a = _iterator__ex2g4s.j();
        result = primMatAdd(result, a.fb());
      }
      return new HMatrix(result);
    }
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_0;
      if (isInterface(args, Collection)) {
        tmp_0 = args.n();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = args.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'hoppl.interpreter.primAdd.<anonymous>' call
        if (!(element instanceof HInt)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0) {
      // Inline function 'kotlin.collections.sumOf' call
      var sum = new Long(0, 0);
      var tmp0_iterator_0 = args.h();
      while (tmp0_iterator_0.i()) {
        var element_0 = tmp0_iterator_0.j();
        var tmp_1 = sum;
        // Inline function 'hoppl.interpreter.primAdd.<anonymous>' call
        var tmp$ret$2 = (element_0 instanceof HInt ? element_0 : THROW_CCE()).h9_1;
        sum = tmp_1.n1(tmp$ret$2);
      }
      var tmp$ret$3 = sum;
      return hInt(tmp$ret$3);
    }
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var tmp0_iterator_1 = args.h();
    while (tmp0_iterator_1.i()) {
      var element_1 = tmp0_iterator_1.j();
      var tmp_2 = sum_0;
      // Inline function 'hoppl.interpreter.primAdd.<anonymous>' call
      sum_0 = tmp_2 + num_0(element_1);
    }
    var tmp$ret$5 = sum_0;
    return hFloat(tmp$ret$5);
  }
  function primSub(args) {
    _init_properties_Primitives_kt__k0eto4();
    if (args.k() === 1) {
      var tmp;
      var tmp_0 = args.m(0);
      if (tmp_0 instanceof HInt) {
        var tmp_1 = args.m(0);
        tmp = hInt((tmp_1 instanceof HInt ? tmp_1 : THROW_CCE()).h9_1.r1());
      } else {
        tmp = hFloat(-num_0(args.m(0)));
      }
      return tmp;
    }
    var head = num_0(args.m(0));
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var tmp0_iterator = drop(args, 1).h();
    while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      var tmp_2 = sum;
      // Inline function 'hoppl.interpreter.primSub.<anonymous>' call
      sum = tmp_2 + num_0(element);
    }
    var rest = sum;
    var result = head - rest;
    var tmp_3;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_4;
      if (isInterface(args, Collection)) {
        tmp_4 = args.n();
      } else {
        tmp_4 = false;
      }
      if (tmp_4) {
        tmp$ret$2 = true;
        break $l$block_0;
      }
      var tmp0_iterator_0 = args.h();
      while (tmp0_iterator_0.i()) {
        var element_0 = tmp0_iterator_0.j();
        // Inline function 'hoppl.interpreter.primSub.<anonymous>' call
        if (!(element_0 instanceof HInt)) {
          tmp$ret$2 = false;
          break $l$block_0;
        }
      }
      tmp$ret$2 = true;
    }
    if (tmp$ret$2) {
      tmp_3 = hInt(numberToLong(result));
    } else {
      tmp_3 = hFloat(result);
    }
    return tmp_3;
  }
  function primMul(args) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(args, Collection)) {
        tmp = args.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = args.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'hoppl.interpreter.primMul.<anonymous>' call
        if (!(element instanceof HInt)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0) {
      // Inline function 'kotlin.collections.fold' call
      var accumulator = new Long(1, 0);
      var tmp0_iterator_0 = args.h();
      while (tmp0_iterator_0.i()) {
        var element_0 = tmp0_iterator_0.j();
        // Inline function 'hoppl.interpreter.primMul.<anonymous>' call
        accumulator = accumulator.p1((element_0 instanceof HInt ? element_0 : THROW_CCE()).h9_1);
      }
      var tmp$ret$3 = accumulator;
      return hInt(tmp$ret$3);
    }
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1.0;
    var tmp0_iterator_1 = args.h();
    while (tmp0_iterator_1.i()) {
      var element_1 = tmp0_iterator_1.j();
      // Inline function 'hoppl.interpreter.primMul.<anonymous>' call
      accumulator_0 = accumulator_0 * num_0(element_1);
    }
    var tmp$ret$5 = accumulator_0;
    return hFloat(tmp$ret$5);
  }
  function primDiv(args) {
    _init_properties_Primitives_kt__k0eto4();
    if (args.k() === 1)
      return hFloat(1.0 / num_0(args.m(0)));
    var result = num_0(args.m(0));
    var _iterator__ex2g4s = drop(args, 1).h();
    while (_iterator__ex2g4s.i()) {
      var a = _iterator__ex2g4s.j();
      result = result / num_0(a);
    }
    return hFloat(result);
  }
  function primEq(a, b) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp;
    var tmp_0;
    if (a instanceof HMatrix) {
      tmp_0 = b instanceof HMatrix;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var tmp_1;
      if (a.b9_1.length === b.b9_1.length) {
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.all' call
          var this_0 = zip(a.b9_1, b.b9_1);
          var tmp_2;
          if (isInterface(this_0, Collection)) {
            tmp_2 = this_0.n();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var tmp0_iterator = this_0.h();
          while (tmp0_iterator.i()) {
            var element = tmp0_iterator.j();
            // Inline function 'hoppl.interpreter.primEq.<anonymous>' call
            var ra = element.q6();
            var rb = element.r6();
            if (!contentEquals(ra, rb)) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
          tmp$ret$0 = true;
        }
        tmp_1 = tmp$ret$0;
      } else {
        tmp_1 = false;
      }
      tmp = tmp_1;
    } else {
      var tmp_3;
      if (a instanceof HInt) {
        tmp_3 = b instanceof HInt;
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp = a.h9_1.equals(b.h9_1);
      } else {
        var tmp_4;
        if (a instanceof HBool) {
          tmp_4 = b instanceof HBool;
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp = a.f9_1 === b.f9_1;
        } else {
          tmp = equals(a, b);
        }
      }
    }
    return tmp;
  }
  function primGet(args) {
    _init_properties_Primitives_kt__k0eto4();
    var coll = args.m(0);
    var key = args.m(1);
    var tmp0_elvis_lhs = getOrNull(args, 2);
    var default_0 = tmp0_elvis_lhs == null ? get_HNil() : tmp0_elvis_lhs;
    var tmp;
    if (coll instanceof HMap) {
      var tmp2_elvis_lhs = coll.c9_1.c1(key);
      tmp = tmp2_elvis_lhs == null ? default_0 : tmp2_elvis_lhs;
    } else {
      if (coll instanceof HVec) {
        var i = key.ta().v1();
        tmp = (0 <= i ? i <= (coll.d9_1.k() - 1 | 0) : false) ? coll.d9_1.m(i) : default_0;
      } else {
        if (coll instanceof HMatrix) {
          // Inline function 'kotlin.arrayOf' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$2 = [coll.b9_1[key.ta().v1()]];
          tmp = new HMatrix(tmp$ret$2);
        } else {
          var message = 'get: not a collection: ' + coll.toString();
          throw IllegalStateException_init_$Create$_0(toString_1(message));
        }
      }
    }
    return tmp;
  }
  function primPut(args) {
    _init_properties_Primitives_kt__k0eto4();
    var coll = args.m(0);
    var key = args.m(1);
    var value = args.m(2);
    var tmp;
    if (coll instanceof HMap) {
      tmp = hMap(plus_3(coll.c9_1, mapOf(to(key, value))));
    } else {
      if (coll instanceof HVec) {
        // Inline function 'kotlin.also' call
        var this_0 = toMutableList_0(coll.d9_1);
        // Inline function 'kotlin.contracts.contract' call
        // Inline function 'hoppl.interpreter.primPut.<anonymous>' call
        this_0.z1(key.ta().v1(), value);
        tmp = hVec(this_0);
      } else {
        var message = 'put: not a collection: ' + coll.toString();
        throw IllegalStateException_init_$Create$_0(toString_1(message));
      }
    }
    return tmp;
  }
  function primHashMap(args) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.contracts.contract' call
    if (!((args.k() % 2 | 0) === 0)) {
      // Inline function 'hoppl.interpreter.primHashMap.<anonymous>' call
      var message = 'hash-map: odd number of arguments';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.collections.associate' call
    var this_0 = step(get_indices_0(args), 2);
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$_0(capacity);
    var inductionVariable = this_0.q_1;
    var last = this_0.r_1;
    var step_0 = this_0.s_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        // Inline function 'hoppl.interpreter.primHashMap.<anonymous>' call
        var i = element;
        var pair = to(args.m(i), args.m(i + 1 | 0));
        destination.e3(pair.o6_1, pair.p6_1);
      }
       while (!(element === last));
    return hMap(destination);
  }
  function primRange(args) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(args, 10));
    var tmp0_iterator = args.h();
    while (tmp0_iterator.i()) {
      var item = tmp0_iterator.j();
      // Inline function 'hoppl.interpreter.primRange.<anonymous>' call
      var tmp$ret$0 = item.ta().v1();
      destination.f(tmp$ret$0);
    }
    var a = destination;
    var tmp;
    switch (a.k()) {
      case 1:
        tmp = until(0, a.m(0));
        break;
      case 2:
        tmp = until(a.m(0), a.m(1));
        break;
      case 3:
        tmp = step(until(a.m(0), a.m(1)), a.m(2));
        break;
      default:
        var message = 'range: wrong number of args';
        throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    var range = tmp;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(range, 10));
    var inductionVariable = range.q_1;
    var last = range.r_1;
    var step_0 = range.s_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var item_0 = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        // Inline function 'hoppl.interpreter.primRange.<anonymous>' call
        var it = item_0;
        var tmp$ret$3 = hInt(toLong(it));
        destination_0.f(tmp$ret$3);
      }
       while (!(item_0 === last));
    return hVec(destination_0);
  }
  function toMat(x) {
    _init_properties_Primitives_kt__k0eto4();
    return x.fb();
  }
  function primMatAdd(a, b) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = 0;
    var tmp_0 = a.length;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = fillArrayVal(Array(tmp_0), null);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var tmp_3 = 0;
      var tmp_4 = a[tmp_2].length;
      var tmp_5 = new Float64Array(tmp_4);
      while (tmp_3 < tmp_4) {
        var tmp_6 = tmp_3;
        tmp_5[tmp_6] = a[tmp_2][tmp_6] + b[tmp_2][tmp_6];
        tmp_3 = tmp_3 + 1 | 0;
      }
      tmp_1[tmp_2] = tmp_5;
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  }
  function primMatMul(a, b) {
    _init_properties_Primitives_kt__k0eto4();
    var rows = a.length;
    var cols = b[0].length;
    var inner = b.length;
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = fillArrayVal(Array(rows), null);
    while (tmp < rows) {
      var tmp_1 = tmp;
      var tmp_2 = 0;
      var tmp_3 = new Float64Array(cols);
      while (tmp_2 < cols) {
        var tmp_4 = tmp_2;
        // Inline function 'kotlin.collections.sumOf' call
        var sum = 0;
        var progression = until(0, inner);
        var inductionVariable = progression.q_1;
        var last = progression.r_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var tmp_5 = sum;
            // Inline function 'hoppl.interpreter.primMatMul.<anonymous>' call
            var k = element;
            sum = tmp_5 + a[tmp_1][k] * b[k][tmp_4];
          }
           while (!(element === last));
        tmp_3[tmp_4] = sum;
        tmp_2 = tmp_2 + 1 | 0;
      }
      tmp_0[tmp_1] = tmp_3;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function primMatTranspose(a) {
    _init_properties_Primitives_kt__k0eto4();
    var rows = a.length;
    var cols = a[0].length;
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = fillArrayVal(Array(cols), null);
    while (tmp < cols) {
      var tmp_1 = tmp;
      var tmp_2 = 0;
      var tmp_3 = new Float64Array(rows);
      while (tmp_2 < rows) {
        var tmp_4 = tmp_2;
        tmp_3[tmp_4] = a[tmp_4][tmp_1];
        tmp_2 = tmp_2 + 1 | 0;
      }
      tmp_0[tmp_1] = tmp_3;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function primMatTanh(a) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = 0;
    var tmp_0 = a.length;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = fillArrayVal(Array(tmp_0), null);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var tmp_3 = 0;
      var tmp_4 = a[tmp_2].length;
      var tmp_5 = new Float64Array(tmp_4);
      while (tmp_3 < tmp_4) {
        var tmp_6 = tmp_3;
        // Inline function 'kotlin.math.tanh' call
        var x = a[tmp_2][tmp_6];
        tmp_5[tmp_6] = tanh(x);
        tmp_3 = tmp_3 + 1 | 0;
      }
      tmp_1[tmp_2] = tmp_5;
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  }
  function primMatRelu(a) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = 0;
    var tmp_0 = a.length;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = fillArrayVal(Array(tmp_0), null);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var tmp_3 = 0;
      var tmp_4 = a[tmp_2].length;
      var tmp_5 = new Float64Array(tmp_4);
      while (tmp_3 < tmp_4) {
        var tmp_6 = tmp_3;
        // Inline function 'kotlin.math.max' call
        var a_0 = a[tmp_2][tmp_6];
        tmp_5[tmp_6] = Math.max(a_0, 0.0);
        tmp_3 = tmp_3 + 1 | 0;
      }
      tmp_1[tmp_2] = tmp_5;
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  }
  function primMatRepmat(a, r, c) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = 0;
    var tmp_0 = imul(a.length, r);
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = fillArrayVal(Array(tmp_0), null);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var tmp_3 = 0;
      var tmp_4 = imul(a[0].length, c);
      var tmp_5 = new Float64Array(tmp_4);
      while (tmp_3 < tmp_4) {
        var tmp_6 = tmp_3;
        tmp_5[tmp_6] = a[tmp_2 % a.length | 0][tmp_6 % a[0].length | 0];
        tmp_3 = tmp_3 + 1 | 0;
      }
      tmp_1[tmp_2] = tmp_5;
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  }
  function isPrimitive(name) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_0 = get_PRIMITIVES();
    return (isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).a1(name);
  }
  function PRIMITIVES$lambda(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primAdd(it);
  }
  function PRIMITIVES$lambda_0(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primSub(it);
  }
  function PRIMITIVES$lambda_1(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primMul(it);
  }
  function PRIMITIVES$lambda_2(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primDiv(it);
  }
  function PRIMITIVES$lambda_3(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.sqrt' call
    var x = num_0(it.m(0));
    var tmp$ret$0 = Math.sqrt(x);
    return hFloat(tmp$ret$0);
  }
  function PRIMITIVES$lambda_4(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.exp' call
    var x = num_0(it.m(0));
    var tmp$ret$0 = Math.exp(x);
    return hFloat(tmp$ret$0);
  }
  function PRIMITIVES$lambda_5(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.ln' call
    var x = num_0(it.m(0));
    var tmp$ret$0 = Math.log(x);
    return hFloat(tmp$ret$0);
  }
  function PRIMITIVES$lambda_6(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.pow' call
    var this_0 = num_0(it.m(0));
    var x = num_0(it.m(1));
    var tmp$ret$0 = Math.pow(this_0, x);
    return hFloat(tmp$ret$0);
  }
  function PRIMITIVES$lambda_7(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.abs' call
    var x = num_0(it.m(0));
    var tmp$ret$0 = Math.abs(x);
    return hFloat(tmp$ret$0);
  }
  function PRIMITIVES$lambda_8(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.floor' call
    var x = num_0(it.m(0));
    var tmp$ret$0 = Math.floor(x);
    return hInt(numberToLong(tmp$ret$0));
  }
  function PRIMITIVES$lambda_9(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.ceil' call
    var x = num_0(it.m(0));
    var tmp$ret$0 = Math.ceil(x);
    return hInt(numberToLong(tmp$ret$0));
  }
  function PRIMITIVES$lambda_10(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.math.tanh' call
    var x = num_0(it.m(0));
    var tmp$ret$0 = tanh(x);
    return hFloat(tmp$ret$0);
  }
  function PRIMITIVES$lambda_11(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = it.h();
    if (!iterator.i())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>.<anonymous>.<anonymous>' call
    var v = iterator.j();
    var maxValue = num_0(v);
    while (iterator.i()) {
      // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>.<anonymous>.<anonymous>' call
      var v_0 = iterator.j();
      var v_1 = num_0(v_0);
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v_1);
    }
    var tmp$ret$3 = maxValue;
    return hFloat(tmp$ret$3);
  }
  function PRIMITIVES$lambda_12(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.collections.minOf' call
    var iterator = it.h();
    if (!iterator.i())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>.<anonymous>.<anonymous>' call
    var v = iterator.j();
    var minValue = num_0(v);
    while (iterator.i()) {
      // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>.<anonymous>.<anonymous>' call
      var v_0 = iterator.j();
      var v_1 = num_0(v_0);
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v_1);
    }
    var tmp$ret$3 = minValue;
    return hFloat(tmp$ret$3);
  }
  function PRIMITIVES$lambda_13(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hFloat(num_0(it.m(0)) % num_0(it.m(1)));
  }
  function PRIMITIVES$lambda_14(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(primEq(it.m(0), it.m(1)));
  }
  function PRIMITIVES$lambda_15(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(primEq(it.m(0), it.m(1)));
  }
  function PRIMITIVES$lambda_16(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(!primEq(it.m(0), it.m(1)));
  }
  function PRIMITIVES$lambda_17(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(num_0(it.m(0)) < num_0(it.m(1)));
  }
  function PRIMITIVES$lambda_18(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(num_0(it.m(0)) > num_0(it.m(1)));
  }
  function PRIMITIVES$lambda_19(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(num_0(it.m(0)) <= num_0(it.m(1)));
  }
  function PRIMITIVES$lambda_20(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(num_0(it.m(0)) >= num_0(it.m(1)));
  }
  function PRIMITIVES$lambda_21(it) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(it, Collection)) {
        tmp = it.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var tmp0_iterator = it.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>.<anonymous>.<anonymous>' call
        if (!element.wa()) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return hBool(tmp$ret$0);
  }
  function PRIMITIVES$lambda_22(it) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(it, Collection)) {
        tmp = it.n();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var tmp0_iterator = it.h();
      while (tmp0_iterator.i()) {
        var element = tmp0_iterator.j();
        // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>.<anonymous>.<anonymous>' call
        if (element.wa()) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return hBool(tmp$ret$0);
  }
  function PRIMITIVES$lambda_23(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(!it.m(0).wa());
  }
  function PRIMITIVES$lambda_24(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hVec(it);
  }
  function PRIMITIVES$lambda_25(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hVec(it);
  }
  function PRIMITIVES$lambda_26(it) {
    _init_properties_Primitives_kt__k0eto4();
    return it.m(0).eb().m(0);
  }
  function PRIMITIVES$lambda_27(it) {
    _init_properties_Primitives_kt__k0eto4();
    return it.m(0).eb().m(1);
  }
  function PRIMITIVES$lambda_28(it) {
    _init_properties_Primitives_kt__k0eto4();
    return last(it.m(0).eb());
  }
  function PRIMITIVES$lambda_29(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hVec(drop(it.m(0).eb(), 1));
  }
  function PRIMITIVES$lambda_30(it) {
    _init_properties_Primitives_kt__k0eto4();
    return it.m(0).eb().m(it.m(1).ta().v1());
  }
  function PRIMITIVES$lambda_31(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hInt(toLong(it.m(0).eb().k()));
  }
  function PRIMITIVES$lambda_32(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hBool(it.m(0).eb().n());
  }
  function PRIMITIVES$lambda_33(it) {
    _init_properties_Primitives_kt__k0eto4();
    return last(it.m(0).eb());
  }
  function PRIMITIVES$lambda_34(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primRange(it);
  }
  function PRIMITIVES$lambda_35(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hVec(plus(it.m(0).eb(), drop(it, 1)));
  }
  function PRIMITIVES$lambda_36(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hVec(plus(listOf(it.m(0)), it.m(1).eb()));
  }
  function PRIMITIVES$lambda_37(it) {
    _init_properties_Primitives_kt__k0eto4();
    return hVec(plus(it.m(0).eb(), drop(it, 1)));
  }
  function PRIMITIVES$lambda_38(it) {
    _init_properties_Primitives_kt__k0eto4();
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = it.h();
    while (tmp0_iterator.i()) {
      var element = tmp0_iterator.j();
      // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>.<anonymous>.<anonymous>' call
      var list = element.eb();
      addAll(destination, list);
    }
    return hVec(destination);
  }
  function PRIMITIVES$lambda_39(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primHashMap(it);
  }
  function PRIMITIVES$lambda_40(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primGet(it);
  }
  function PRIMITIVES$lambda_41(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primPut(it);
  }
  function PRIMITIVES$lambda_42(it) {
    _init_properties_Primitives_kt__k0eto4();
    return primPut(it);
  }
  function PRIMITIVES$lambda_43(it) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = it.m(0);
    return hBool(tmp instanceof HVec);
  }
  function PRIMITIVES$lambda_44(it) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = it.m(0);
    return hBool(tmp instanceof HMap);
  }
  function PRIMITIVES$lambda_45(it) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp;
    var tmp_0 = it.m(0);
    if (tmp_0 instanceof HInt) {
      tmp = true;
    } else {
      var tmp_1 = it.m(0);
      tmp = tmp_1 instanceof HFloat;
    }
    return hBool(tmp);
  }
  function PRIMITIVES$lambda_46(it) {
    _init_properties_Primitives_kt__k0eto4();
    return new HMatrix(primMatMul(toMat(it.m(0)), toMat(it.m(1))));
  }
  function PRIMITIVES$lambda_47(it) {
    _init_properties_Primitives_kt__k0eto4();
    return new HMatrix(primMatAdd(toMat(it.m(0)), toMat(it.m(1))));
  }
  function PRIMITIVES$lambda_48(it) {
    _init_properties_Primitives_kt__k0eto4();
    return new HMatrix(primMatTranspose(toMat(it.m(0))));
  }
  function PRIMITIVES$lambda_49(it) {
    _init_properties_Primitives_kt__k0eto4();
    return new HMatrix(primMatTanh(toMat(it.m(0))));
  }
  function PRIMITIVES$lambda_50(it) {
    _init_properties_Primitives_kt__k0eto4();
    return new HMatrix(primMatRelu(toMat(it.m(0))));
  }
  function PRIMITIVES$lambda_51(it) {
    _init_properties_Primitives_kt__k0eto4();
    return new HMatrix(primMatRepmat(toMat(it.m(0)), it.m(1).ta().v1(), it.m(2).ta().v1()));
  }
  function PRIMITIVES$lambda_52($ctor) {
    return function (args) {
      return hDist($ctor(args));
    };
  }
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    if (!properties_initialized_Primitives_kt_6dpii6) {
      properties_initialized_Primitives_kt_6dpii6 = true;
      // Inline function 'kotlin.also' call
      // Inline function 'kotlin.collections.mutableMapOf' call
      var this_0 = LinkedHashMap_init_$Create$();
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'hoppl.interpreter.PRIMITIVES.<anonymous>' call
      // Inline function 'kotlin.collections.set' call
      var value = PRIMITIVES$lambda;
      this_0.e3('+', value);
      // Inline function 'kotlin.collections.set' call
      var value_0 = PRIMITIVES$lambda_0;
      this_0.e3('-', value_0);
      // Inline function 'kotlin.collections.set' call
      var value_1 = PRIMITIVES$lambda_1;
      this_0.e3('*', value_1);
      // Inline function 'kotlin.collections.set' call
      var value_2 = PRIMITIVES$lambda_2;
      this_0.e3('/', value_2);
      // Inline function 'kotlin.collections.set' call
      var value_3 = PRIMITIVES$lambda_3;
      this_0.e3('sqrt', value_3);
      // Inline function 'kotlin.collections.set' call
      var value_4 = PRIMITIVES$lambda_4;
      this_0.e3('exp', value_4);
      // Inline function 'kotlin.collections.set' call
      var value_5 = PRIMITIVES$lambda_5;
      this_0.e3('log', value_5);
      // Inline function 'kotlin.collections.set' call
      var value_6 = PRIMITIVES$lambda_6;
      this_0.e3('pow', value_6);
      // Inline function 'kotlin.collections.set' call
      var value_7 = PRIMITIVES$lambda_7;
      this_0.e3('abs', value_7);
      // Inline function 'kotlin.collections.set' call
      var value_8 = PRIMITIVES$lambda_8;
      this_0.e3('floor', value_8);
      // Inline function 'kotlin.collections.set' call
      var value_9 = PRIMITIVES$lambda_9;
      this_0.e3('ceil', value_9);
      // Inline function 'kotlin.collections.set' call
      var value_10 = PRIMITIVES$lambda_10;
      this_0.e3('tanh', value_10);
      // Inline function 'kotlin.collections.set' call
      var value_11 = PRIMITIVES$lambda_11;
      this_0.e3('max', value_11);
      // Inline function 'kotlin.collections.set' call
      var value_12 = PRIMITIVES$lambda_12;
      this_0.e3('min', value_12);
      // Inline function 'kotlin.collections.set' call
      var value_13 = PRIMITIVES$lambda_13;
      this_0.e3('mod', value_13);
      // Inline function 'kotlin.collections.set' call
      var value_14 = PRIMITIVES$lambda_14;
      this_0.e3('=', value_14);
      // Inline function 'kotlin.collections.set' call
      var value_15 = PRIMITIVES$lambda_15;
      this_0.e3('==', value_15);
      // Inline function 'kotlin.collections.set' call
      var value_16 = PRIMITIVES$lambda_16;
      this_0.e3('!=', value_16);
      // Inline function 'kotlin.collections.set' call
      var value_17 = PRIMITIVES$lambda_17;
      this_0.e3('<', value_17);
      // Inline function 'kotlin.collections.set' call
      var value_18 = PRIMITIVES$lambda_18;
      this_0.e3('>', value_18);
      // Inline function 'kotlin.collections.set' call
      var value_19 = PRIMITIVES$lambda_19;
      this_0.e3('<=', value_19);
      // Inline function 'kotlin.collections.set' call
      var value_20 = PRIMITIVES$lambda_20;
      this_0.e3('>=', value_20);
      // Inline function 'kotlin.collections.set' call
      var value_21 = PRIMITIVES$lambda_21;
      this_0.e3('and', value_21);
      // Inline function 'kotlin.collections.set' call
      var value_22 = PRIMITIVES$lambda_22;
      this_0.e3('or', value_22);
      // Inline function 'kotlin.collections.set' call
      var value_23 = PRIMITIVES$lambda_23;
      this_0.e3('not', value_23);
      // Inline function 'kotlin.collections.set' call
      var value_24 = PRIMITIVES$lambda_24;
      this_0.e3('vector', value_24);
      // Inline function 'kotlin.collections.set' call
      var value_25 = PRIMITIVES$lambda_25;
      this_0.e3('list', value_25);
      // Inline function 'kotlin.collections.set' call
      var value_26 = PRIMITIVES$lambda_26;
      this_0.e3('first', value_26);
      // Inline function 'kotlin.collections.set' call
      var value_27 = PRIMITIVES$lambda_27;
      this_0.e3('second', value_27);
      // Inline function 'kotlin.collections.set' call
      var value_28 = PRIMITIVES$lambda_28;
      this_0.e3('last', value_28);
      // Inline function 'kotlin.collections.set' call
      var value_29 = PRIMITIVES$lambda_29;
      this_0.e3('rest', value_29);
      // Inline function 'kotlin.collections.set' call
      var value_30 = PRIMITIVES$lambda_30;
      this_0.e3('nth', value_30);
      // Inline function 'kotlin.collections.set' call
      var value_31 = PRIMITIVES$lambda_31;
      this_0.e3('count', value_31);
      // Inline function 'kotlin.collections.set' call
      var value_32 = PRIMITIVES$lambda_32;
      this_0.e3('empty?', value_32);
      // Inline function 'kotlin.collections.set' call
      var value_33 = PRIMITIVES$lambda_33;
      this_0.e3('peek', value_33);
      // Inline function 'kotlin.collections.set' call
      var value_34 = PRIMITIVES$lambda_34;
      this_0.e3('range', value_34);
      // Inline function 'kotlin.collections.set' call
      var value_35 = PRIMITIVES$lambda_35;
      this_0.e3('conj', value_35);
      // Inline function 'kotlin.collections.set' call
      var value_36 = PRIMITIVES$lambda_36;
      this_0.e3('cons', value_36);
      // Inline function 'kotlin.collections.set' call
      var value_37 = PRIMITIVES$lambda_37;
      this_0.e3('append', value_37);
      // Inline function 'kotlin.collections.set' call
      var value_38 = PRIMITIVES$lambda_38;
      this_0.e3('concat', value_38);
      // Inline function 'kotlin.collections.set' call
      var key = 'hash-map';
      var value_39 = PRIMITIVES$lambda_39;
      this_0.e3(key, value_39);
      // Inline function 'kotlin.collections.set' call
      var value_40 = PRIMITIVES$lambda_40;
      this_0.e3('get', value_40);
      // Inline function 'kotlin.collections.set' call
      var value_41 = PRIMITIVES$lambda_41;
      this_0.e3('put', value_41);
      // Inline function 'kotlin.collections.set' call
      var value_42 = PRIMITIVES$lambda_42;
      this_0.e3('assoc', value_42);
      // Inline function 'kotlin.collections.set' call
      var value_43 = PRIMITIVES$lambda_43;
      this_0.e3('vector?', value_43);
      // Inline function 'kotlin.collections.set' call
      var value_44 = PRIMITIVES$lambda_44;
      this_0.e3('map?', value_44);
      // Inline function 'kotlin.collections.set' call
      var value_45 = PRIMITIVES$lambda_45;
      this_0.e3('number?', value_45);
      // Inline function 'kotlin.collections.set' call
      var value_46 = PRIMITIVES$lambda_46;
      this_0.e3('mat-mul', value_46);
      // Inline function 'kotlin.collections.set' call
      var value_47 = PRIMITIVES$lambda_47;
      this_0.e3('mat-add', value_47);
      // Inline function 'kotlin.collections.set' call
      var key_0 = 'mat-transpose';
      var value_48 = PRIMITIVES$lambda_48;
      this_0.e3(key_0, value_48);
      // Inline function 'kotlin.collections.set' call
      var key_1 = 'mat-tanh';
      var value_49 = PRIMITIVES$lambda_49;
      this_0.e3(key_1, value_49);
      // Inline function 'kotlin.collections.set' call
      var key_2 = 'mat-relu';
      var value_50 = PRIMITIVES$lambda_50;
      this_0.e3(key_2, value_50);
      // Inline function 'kotlin.collections.set' call
      var key_3 = 'mat-repmat';
      var value_51 = PRIMITIVES$lambda_51;
      this_0.e3(key_3, value_51);
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = get_DISTRIBUTIONS().f1().h();
      while (_iterator__ex2g4s.i()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.j();
        // Inline function 'kotlin.collections.component1' call
        var name = _destruct__k2r9zo.y();
        // Inline function 'kotlin.collections.component2' call
        var ctor = _destruct__k2r9zo.z();
        // Inline function 'kotlin.collections.set' call
        var value_52 = PRIMITIVES$lambda_52(ctor);
        this_0.e3(name, value_52);
      }
      PRIMITIVES = this_0;
    }
  }
  function _Symbol___init__impl__irnokp(name) {
    return name;
  }
  function _Symbol___get_name__impl__k0qy2t($this) {
    return $this;
  }
  function Symbol__toString_impl_8pqyx5($this) {
    return _Symbol___get_name__impl__k0qy2t($this);
  }
  function Symbol__hashCode_impl_d1exvq($this) {
    return getStringHashCode($this);
  }
  function Symbol__equals_impl_ly7bca($this, other) {
    if (!(other instanceof Symbol_0))
      return false;
    if (!($this === (other instanceof Symbol_0 ? other.bc_1 : THROW_CCE())))
      return false;
    return true;
  }
  function Symbol_0(name) {
    this.bc_1 = name;
  }
  protoOf(Symbol_0).toString = function () {
    return Symbol__toString_impl_8pqyx5(this.bc_1);
  };
  protoOf(Symbol_0).hashCode = function () {
    return Symbol__hashCode_impl_d1exvq(this.bc_1);
  };
  protoOf(Symbol_0).equals = function (other) {
    return Symbol__equals_impl_ly7bca(this.bc_1, other);
  };
  function StringToken(value) {
    this.fc_1 = value;
  }
  function tokenize(text) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokens = ArrayList_init_$Create$();
    var i = 0;
    var n = text.length;
    while (i < n) {
      var tmp0_subject = charSequenceGet(text, i);
      if (contains_0(' \t\n\r,', tmp0_subject)) {
        i = i + 1 | 0;
      } else if (tmp0_subject === _Char___init__impl__6a9atx(59)) {
        while (i < n && !(charSequenceGet(text, i) === _Char___init__impl__6a9atx(10))) {
          i = i + 1 | 0;
        }
      } else if (tmp0_subject === _Char___init__impl__6a9atx(40) || tmp0_subject === _Char___init__impl__6a9atx(91)) {
        tokens.f('(');
        i = i + 1 | 0;
      } else if (tmp0_subject === _Char___init__impl__6a9atx(41) || tmp0_subject === _Char___init__impl__6a9atx(93)) {
        tokens.f(')');
        i = i + 1 | 0;
      } else if (tmp0_subject === _Char___init__impl__6a9atx(34)) {
        var buf = StringBuilder_init_$Create$_0();
        i = i + 1 | 0;
        while (i < n && !(charSequenceGet(text, i) === _Char___init__impl__6a9atx(34))) {
          if (charSequenceGet(text, i) === _Char___init__impl__6a9atx(92) && (i + 1 | 0) < n) {
            i = i + 1 | 0;
          }
          buf.b6(charSequenceGet(text, i));
          i = i + 1 | 0;
        }
        if (i >= n)
          throw new SyntaxError('unterminated string literal');
        i = i + 1 | 0;
        tokens.f(new StringToken(buf.toString()));
      } else {
        var start = i;
        while (i < n && !contains_0(' \t\n\r,()[];"', charSequenceGet(text, i))) {
          i = i + 1 | 0;
        }
        // Inline function 'kotlin.text.substring' call
        var endIndex = i;
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$2 = text.substring(start, endIndex);
        tokens.f(tmp$ret$2);
      }
    }
    return tokens;
  }
  function atom(token) {
    var tmp;
    if (token instanceof StringToken) {
      tmp = token.fc_1;
    } else {
      if (typeof token === 'string') {
        var tmp_0;
        switch (token) {
          case 'true':
            tmp_0 = true;
            break;
          case 'false':
            tmp_0 = false;
            break;
          case 'nil':
            tmp_0 = null;
            break;
          default:
            var tmp2_elvis_lhs = toLongOrNull(token);
            var tmp3_elvis_lhs = tmp2_elvis_lhs == null ? toDoubleOrNull(token) : tmp2_elvis_lhs;
            tmp_0 = tmp3_elvis_lhs == null ? new Symbol_0(_Symbol___init__impl__irnokp(token)) : tmp3_elvis_lhs;
            break;
        }
        tmp = tmp_0;
      } else {
        var message = 'unexpected token type: ' + toString_1(token);
        throw IllegalStateException_init_$Create$_0(toString_1(message));
      }
    }
    return tmp;
  }
  function readForm(tokens, pos) {
    if (pos >= tokens.k())
      throw new SyntaxError('unexpected end of input');
    var tok = tokens.m(pos);
    var tmp;
    if (equals(tok, '(')) {
      // Inline function 'kotlin.collections.mutableListOf' call
      var form = ArrayList_init_$Create$();
      var cur = pos + 1 | 0;
      while (true) {
        if (cur >= tokens.k())
          throw new SyntaxError('missing closing parenthesis');
        if (equals(tokens.m(cur), ')'))
          return to(form, cur + 1 | 0);
        var _destruct__k2r9zo = readForm(tokens, cur);
        var sub = _destruct__k2r9zo.q6();
        var next = _destruct__k2r9zo.r6();
        form.f(sub);
        cur = next;
      }
      tmp = to(form, pos);
    } else if (equals(tok, ')')) {
      throw new SyntaxError('unexpected )');
    } else {
      tmp = to(atom(tok), pos + 1 | 0);
    }
    return tmp;
  }
  function parse(text) {
    var tokens = tokenize(text);
    // Inline function 'kotlin.collections.mutableListOf' call
    var forms = ArrayList_init_$Create$();
    var pos = 0;
    while (pos < tokens.k()) {
      var _destruct__k2r9zo = readForm(tokens, pos);
      var form = _destruct__k2r9zo.q6();
      var next = _destruct__k2r9zo.r6();
      forms.f(form);
      pos = next;
    }
    return forms;
  }
  function formToString(form) {
    var tmp;
    if (form == null) {
      tmp = 'nil';
    } else {
      if (!(form == null) ? typeof form === 'boolean' : false) {
        tmp = form ? 'true' : 'false';
      } else {
        if (form instanceof Symbol_0) {
          tmp = _Symbol___get_name__impl__k0qy2t(form.bc_1);
        } else {
          if (!(form == null) ? typeof form === 'string' : false) {
            tmp = '"' + form + '"';
          } else {
            if (!(form == null) ? isInterface(form, KtList) : false) {
              tmp = '(' + joinToString_1(form, ' ', VOID, VOID, VOID, VOID, formToString$lambda) + ')';
            } else {
              tmp = toString_1(form);
            }
          }
        }
      }
    }
    return tmp;
  }
  function SyntaxError(message) {
    Exception_init_$Init$_0(message, this);
    captureStack(this, SyntaxError);
  }
  function formToString$lambda(it) {
    return formToString(it);
  }
  //region block: post-declaration
  protoOf(InternalHashMap).i4 = containsAllEntries;
  //endregion
  //region block: init
  Unit_instance = new Unit();
  Companion_instance_1 = new Companion_1();
  Companion_instance_2 = new Companion_2();
  Companion_instance_3 = new Companion_3();
  Companion_instance_4 = new Companion_4();
  EmptyIterator_instance = new EmptyIterator();
  Companion_instance_8 = new Companion_8();
  onStep = null;
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var $hoppl = _.hoppl || (_.hoppl = {});
    var $hoppl$web = $hoppl.web || ($hoppl.web = {});
    $hoppl$web.runOnce = runOnce;
    $hoppl$web.infer = infer;
    $hoppl$web.traceSteps = traceSteps;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}));
