@file:OptIn(ExperimentalJsExport::class)
package hoppl.web

import hoppl.controllers.*
import hoppl.interpreter.*
import java.util.Random
import kotlin.js.json

private fun num(d: Double): String {
    val s = d.toString()
    return if (s.toLongOrNull() != null) "$s.0" else s   // JS drops the ".0" the JVM prints
}

private fun show(v: HVal): String = when (v) {
    is HVal.HInt -> v.v.toString()
    is HVal.HFloat -> num(v.v)
    is HVal.HBool -> v.v.toString()
    is HVal.HString -> "\"${v.v}\""
    is HVal.HVec -> v.v.joinToString(" ", "[", "]") { show(it) }
    is HVal.HMap -> v.v.entries.joinToString(", ", "{", "}") { "${show(it.key)} ${show(it.value)}" }
    is HVal.HMatrix -> v.v.joinToString("\n") { row -> row.joinToString(" ", "[", "]") { num(it) } }
    is HVal.HDist -> v.v.toString()
    is HVal.HNil -> "nil"
    is Primitive -> v.name
    is Closure -> v.toString()
}

private fun showAddr(a: Address) = a.joinToString(" ", "(", ")")

/** One execution: the value plus every sample and observe in the trace. */
@JsExport
fun runOnce(program: String): dynamic {
    val t = run(initialMachine(program))
    val rows = t.x.map { (a, v) -> json("kind" to "sample", "addr" to showAddr(a), "value" to show(v), "logp" to t.s.getValue(a)) } +
        t.o.map { (a, lp) -> json("kind" to "observe", "addr" to showAddr(a), "value" to "", "logp" to lp) }
    return json("value" to show(t.value), "trace" to rows.toTypedArray(), "logW" to t.o.values.sum())
}

/** Posterior draws. Numbers and booleans come back in `nums`, anything else as text in `labels`. */
@JsExport
fun infer(program: String, algorithm: String, n: Int): dynamic {
    val rng = Random()
    if (algorithm == "mh") return json("nums" to runSingleSiteMH(program, rng, n).toTypedArray())
    val values: List<HVal>
    var weights: Array<Double>? = null
    if (algorithm == "smc") values = runSMC(program, n, rng.nextLong())
    else {
        val (v, w) = runLikelihoodWeighting(program, rng, n)
        values = v
        weights = w.toTypedArray()
    }
    val numeric = values.all { it is HVal.HInt || it is HVal.HFloat || it is HVal.HBool }
    return if (numeric) json("nums" to values.map { it.toDouble() }.toTypedArray(), "weights" to weights)
    else json("labels" to values.map { show(it) }.toTypedArray(), "weights" to weights)
}

private class StepLimit : Exception()

/** The two stacks before every machine step, top of each stack last. */
@JsExport
fun traceSteps(program: String, limit: Int): dynamic {
    val steps = ArrayList<dynamic>()
    fun snap(m: M) {
        steps.add(json(
            "c" to m.C.map { val (k, text) = describeFrame(it); json("kind" to k, "text" to text) }.toTypedArray(),
            "v" to m.V.map { show(it) }.toTypedArray(),
        ))
    }
    val m = initialMachine(program)
    var truncated = false
    onStep = { if (steps.size >= limit) throw StepLimit(); snap(it) }
    try {
        run(m)
        snap(m)
    } catch (e: StepLimit) {
        truncated = true
    } finally {
        onStep = null
    }
    return json("steps" to steps.toTypedArray(), "truncated" to truncated)
}
