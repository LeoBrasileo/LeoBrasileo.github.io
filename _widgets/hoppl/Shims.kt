// The few JVM names the interpreter uses, so its sources compile for JavaScript.
package java.util

class Random(seed: Long? = null) {
    private val r = if (seed == null) kotlin.random.Random.Default else kotlin.random.Random(seed)
    private var spare: Double? = null

    fun nextDouble(): Double = r.nextDouble()
    fun nextInt(bound: Int): Int = r.nextInt(bound)
    fun nextLong(): Long = r.nextLong()

    // Marsaglia polar method, as in java.util.Random
    fun nextGaussian(): Double {
        spare?.let { spare = null; return it }
        while (true) {
            val a = 2 * r.nextDouble() - 1
            val b = 2 * r.nextDouble() - 1
            val s = a * a + b * b
            if (s >= 1 || s == 0.0) continue
            val k = kotlin.math.sqrt(-2 * kotlin.math.ln(s) / s)
            spare = b * k
            return a * k
        }
    }
}
