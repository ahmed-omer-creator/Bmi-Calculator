import { useState, useEffect } from "react"

export function BmiPage() {
  const [unit, setUnit] = useState("metric")
  const [gender, setGender] = useState("male")
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [bmi, setBmi] = useState(null)
  const [category, setCategory] = useState("")
  const [idealRange, setIdealRange] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem("bmiResult")
    if (saved) {
      const data = JSON.parse(saved)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBmi(data.bmi)
      setCategory(data.category)
      setIdealRange(data.idealRange)
    }
  }, [])

  function calculateBMI() {
    let w = parseFloat(weight)
    let h = parseFloat(height)

    if (!w || !h) return

    if (unit === "imperial") {
      const result = ((w / (h * h)) * 703).toFixed(1)
      processResult(result, h)
    } else {
      const result = (w / ((h / 100) * (h / 100))).toFixed(1)
      processResult(result, h / 100)
    }
  }

  function processResult(result, heightMeters) {
    setBmi(result)

    let cat = ""
    if (result < 18.5) cat = "Underweight"
    else if (result < 25) cat = "Normal"
    else if (result < 30) cat = "Overweight"
    else cat = "Obese"

    setCategory(cat)

    const min = (18.5 * heightMeters * heightMeters).toFixed(1)
    const max = (24.9 * heightMeters * heightMeters).toFixed(1)
    setIdealRange(`${min}kg - ${max}kg`)

    localStorage.setItem(
      "bmiResult",
      JSON.stringify({ bmi: result, category: cat, idealRange: `${min}kg - ${max}kg` })
    )
  }

  function reset() {
    setWeight("")
    setHeight("")
    setBmi(null)
    setCategory("")
    setIdealRange(null)
    localStorage.removeItem("bmiResult")
  }

  const categoryColor =
    category === "Normal"
      ? "text-green-500"
      : category === "Underweight"
      ? "text-yellow-500"
      : category === "Overweight"
      ? "text-orange-500"
      : category === "Obese"
      ? "text-red-500"
      : ""

  const advice =
    category === "Underweight"
      ? "Increase calorie intake with healthy foods."
      : category === "Normal"
      ? "Maintain your balanced diet and activity."
      : category === "Overweight"
      ? "Increase activity and reduce sugar intake."
      : category === "Obese"
      ? "Consult a healthcare professional."
      : ""

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 md:p-10 transition-all duration-500">
        <h1 className="text-3xl font-bold text-center mb-8">Advanced BMI Calculator</h1>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setUnit("metric")}
            className={`px-4 py-2 rounded-xl ${unit === "metric" ? "bg-emerald-600 text-white" : "bg-gray-200"}`}
          >
            Metric
          </button>
          <button
            onClick={() => setUnit("imperial")}
            className={`px-4 py-2 rounded-xl ${unit === "imperial" ? "bg-emerald-600 text-white" : "bg-gray-200"}`}
          >
            Imperial
          </button>
        </div>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setGender("male")}
            className={`px-4 py-2 rounded-xl ${gender === "male" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Male
          </button>
          <button
            onClick={() => setGender("female")}
            className={`px-4 py-2 rounded-xl ${gender === "female" ? "bg-pink-500 text-white" : "bg-gray-200"}`}
          >
            Female
          </button>
        </div>

        <input
          value={weight}
          onChange={e => setWeight(e.target.value)}
          placeholder={unit === "metric" ? "Weight (kg)" : "Weight (lbs)"}
          className="w-full px-4 py-3 mb-4 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <input
          value={height}
          onChange={e => setHeight(e.target.value)}
          placeholder={unit === "metric" ? "Height (cm)" : "Height (inches)"}
          className="w-full px-4 py-3 mb-6 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <div className="flex gap-4">
          <button
            onClick={calculateBMI}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl transition"
          >
            Calculate
          </button>
          <button
            onClick={reset}
            className="flex-1 bg-gray-300 hover:bg-gray-400 py-3 rounded-xl transition"
          >
            Reset
          </button>
        </div>

        {bmi && (
          <div className="mt-8 text-center space-y-3 animate-pulse">
            <p className="text-2xl font-bold">BMI: {bmi}</p>
            <p className={`text-lg font-semibold ${categoryColor}`}>{category}</p>
            <p className="text-gray-600 text-sm">Healthy weight range: {idealRange}</p>
            <p className="text-sm mt-2 text-gray-700">{advice}</p>
          </div>
        )}
      </div>
    </div>
  )
}
