---
title: "A high order probabilistic programming language interpreter"
subtitle: "How a small probabilistic language runs, with a shell to try it"
---

<link rel="stylesheet" href="/blog/hoppl-interpreter/widgets.css">

HOPPL is a small Lisp-like language for writing probabilistic models. It comes from the book
[An Introduction to Probabilistic Programming](https://arxiv.org/abs/1809.10756) by van de Meent, Paige, Yang and Wood.
I wrote [an interpreter for it in Kotlin](https://github.com/LeoBrasileo/HOPPL-Interpreter), and this post explains how it works.

Most of HOPPL is what you would expect from a tiny Lisp: `let`, `if`, `fn`, `defn` and some primitives.
Two extra forms make it probabilistic:

- `(sample d)` draws a random value from the distribution `d`.
- `(observe d y)` says that the value `y` was seen, and that it came from `d`.

A program with both describes a Bayesian model. The samples are the prior, the observes are the data,
and the question is which return values are likely given that data.

## Try it

This is the same Kotlin code, compiled to JavaScript and running in your browser.
Pick an example or write your own program, then press Run (or Ctrl+Enter).

<div class="widget hoppl" id="hoppl-shell">
  <div class="hoppl-row">
    <label>Example <select name="example"></select></label>
  </div>
  <textarea rows="11" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="HOPPL program"></textarea>
  <div class="hoppl-row">
    <select name="algorithm" aria-label="How to run it">
      <option value="once">Run once</option>
      <option value="lw">Likelihood weighting</option>
      <option value="mh">Metropolis-Hastings</option>
      <option value="smc">Sequential Monte Carlo</option>
    </select>
    <label>samples <input name="n" type="number" min="1" max="100000" value="5000"></label>
    <button name="run" type="button">Run</button>
    <button name="stop" type="button" disabled>Stop</button>
  </div>
  <div class="hoppl-out" aria-live="polite"></div>
</div>

"Run once" executes the program a single time and shows its trace, meaning every random choice it made.
The other three run it many times to estimate the distribution of the result.
The sections below explain how both work.

## From text to forms

The reader turns the source text into nested lists. `(+ 1 (* 2 3))` becomes a list holding the symbol `+`,
the number 1 and another list. There is no separate syntax tree: the evaluator works directly on these lists.
Square brackets read exactly like parentheses, so `[x 3]` is only a visual hint.

## Two stacks instead of recursion

The obvious way to write an evaluator is a recursive function: to evaluate `(+ a b)`, call yourself on `a` and `b`.
The trouble is `sample`. I wanted the interpreter to stop there, ask someone else what value to use, and carry on later,
perhaps more than once from the same point. In a recursive evaluator, the work still to be done is buried in Kotlin's own
call stack, where I can't save it or copy it.

So the interpreter keeps that work in its own data. The machine has two stacks:

- **C**, the control stack, holds frames: the work still to do.
- **V**, the value stack, holds results waiting to be used.

The main loop pops a frame and handles it, until C is empty:

```kotlin
fun resume(m: M): StepResult {
    while (m.C.isNotEmpty()) {
        when (val f = m.popC()) {
            is Ev -> eval(m, f.expr, f.env, f.addr)
            is Discard -> m.popV()
            is LetK -> stepLet(m, f)
            is IfK -> { /* push the chosen branch */ }
            is CallK -> stepCall(m, f)
            is SampleK -> return StepResult.Sample(f.addr, m.popV(), m)
            is ObserveK -> { /* pop value and distribution, return Observe */ }
        }
    }
    return StepResult.Done(m.peekV(), m)
}
```

`Ev` means "evaluate this expression". The frames ending in `K` mean "once the value you need is on V, finish this".
To evaluate a call, the machine pushes a `CallK` and then one `Ev` for the function and for each argument.
When `CallK` comes up again, everything it needs is on V.

Step through it here. The top of each stack is drawn first.

<div class="widget hoppl" id="hoppl-stepper">
  <textarea rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Program to step through"></textarea>
  <div class="hoppl-row">
    <button name="load" type="button">Restart</button>
    <button name="back" type="button" disabled>Back</button>
    <button name="next" type="button" disabled>Next</button>
    <span class="hoppl-count"></span>
  </div>
  <input type="range" min="0" value="0" disabled aria-label="Step">
  <div class="hoppl-note" aria-live="polite"></div>
  <div class="hoppl-stacks">
    <div><strong>C</strong> (work to do)<ul class="hoppl-c"></ul></div>
    <div><strong>V</strong> (values)<ul class="hoppl-v"></ul></div>
  </div>
</div>

A deep recursion in a HOPPL program only makes C longer, so it can't overflow Kotlin's stack.

## Functions and environments

An environment is a map from names to values, and each `Ev` frame carries the one it should use.
Evaluating `(fn [x] ...)` creates a closure: the parameters, the body and the environment at that point.
Calling it evaluates the body in the closure's environment plus the arguments, not in the caller's. That gives lexical scope.

Every `defn` is stored in one global environment, and each of those functions keeps a reference to that same map.
By the time the program runs, all the definitions are in it, so functions can call themselves and each other in any order.

## Pausing at sample and observe

In `resume`, `SampleK` and `ObserveK` don't loop. They `return`. The interpreter knows how to build a distribution,
but it never decides what to do with it. It hands back a message and waits:

- `Sample(address, distribution)`: which value should I use?
- `Observe(address, distribution, value)`: this was seen, do what you need with it.
- `Done(value)`: the program finished.

The code on the other side is a controller. It answers by pushing a value onto V with `send`, then calls `resume` again.
The program continues as if `sample` had been an ordinary function call. All of the inference algorithms are controllers,
and none of them needed a change to the evaluator.

## Naming every random choice

To compare two runs of the same program, you need to know which random choices correspond.
Counting them in order doesn't work, because an `if` can add or remove some.

Instead, every `Ev` frame carries an address: the path taken to reach that expression.
Going into the test of an `if` adds `test`, going into an argument adds its position, and entering a function body adds to the
address of the call. Take this program:

```clojure
(defn geom []
  (if (sample (bernoulli 0.3))
    0
    (+ 1 (geom))))
(geom)
```

The first `sample` has address `(body 0 test)`. The second, one call deeper, has `(body 0 else 1 body 0 test)`.
It is the same line of code, but a different choice each time around. To see them, choose the geometric example
in the shell and use "Run once" until you get a result above 0.

## Three controllers

Write $$x$$ for the sampled values and $$y$$ for the observed ones. We want the posterior $$p(x \mid y)$$.

### Likelihood weighting

This is the simplest one. At each `sample`, draw from the distribution. At each `observe`, add the log probability of the data.
A run then gets the weight

$$
w = \prod_{j} p(y_j \mid x)
$$

and the answer is the weighted average over many independent runs. It works on any program, but if the prior rarely lands
near the data, a few runs end up with nearly all the weight.

### Single-site Metropolis-Hastings

This one starts from a previous run and changes it a little. It picks one address $$a_0$$ at random and runs the program again.
The choice at $$a_0$$ is drawn fresh, and every other address reuses its old value if it had one.
This is where the addresses pay off: the old values are a map from address to value.

The new run $$x'$$ replaces the old one with probability $$\min(1, \alpha)$$, where

$$
\log\alpha = \log\frac{|x|}{|x'|}
 + \log\frac{p(y \mid x')}{p(y \mid x)}
 + \sum_{a \in \text{reused}} \log\frac{p(x'_a)}{p(x_a)}
$$

Here $$|x|$$ is the number of random choices in a run. Choices that were drawn fresh, or that exist in only one
of the two runs, cancel out, so only the reused ones appear in the sum.

### Sequential Monte Carlo

SMC runs many copies of the program, called particles, at the same time. Each one advances to its next `observe` and stops.
They are weighted by how well they explain that observation, and then resampled: good particles are copied, bad ones disappear.
Then they all continue.

Copying a program that is halfway through sounds hard, but this is what the two stacks were for.
Everything left to do is in C and V, so a fork copies two lists:

```kotlin
fun fork(rng: Random? = null): M = M(
    C = C.toList(),
    V = V.toList(),
    env = env.toMap(),
    rng = rng ?: this.rng,
    logW = this.logW,
)
```

The catch is that all particles must stop at an `observe` together. If some finish while others are still observing,
the interpreter reports an error. The last example in the shell does this on purpose.

## Limitations

- Metropolis-Hastings runs the whole program again for every step, even though only one choice was redrawn.
- `and` and `or` are ordinary functions, so they always evaluate all their arguments.
- There is no built-in `map` or `reduce`. You write the recursion yourself, as the biased coin example does.
- Metropolis-Hastings only works on programs that return a number or a boolean.

The code is [on GitHub](https://github.com/LeoBrasileo/HOPPL-Interpreter). The evaluator described here is in
`Interpreter.kt` and `Machine.kt`, and the controllers have a file each.

<script src="/blog/hoppl-interpreter/widgets.js"></script>
