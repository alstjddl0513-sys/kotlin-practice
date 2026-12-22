// 코틀린 기초 문법 예제

fun main() {
    println("hello, world!")

    variables()
    stringTemplates()
    conditionals()
    loops()
    collections()
    nullSafety()
    functions()
    classes()
}

// 1. 변수: val(변경 불가), var(변경 가능)
fun variables() {
    println("\n=== 1. 변수 ===")
    val name: String = "코틀린"   // 타입 명시
    var age = 10                  // 타입 추론 (Int)
    age += 1
    println("name = $name, age = $age")
}

// 2. 문자열 템플릿
fun stringTemplates() {
    println("\n=== 2. 문자열 템플릿 ===")
    val a = 3
    val b = 5
    println("$a + $b = ${a + b}")
}

// 3. 조건문: if와 when은 값을 반환하는 식(expression)
fun conditionals() {
    println("\n=== 3. 조건문 ===")
    val score = 85
    val result = if (score >= 60) "합격" else "불합격"
    println("점수 $score → $result")

    val grade = when (score) {
        in 90..100 -> "A"
        in 80..89 -> "B"
        in 70..79 -> "C"
        else -> "F"
    }
    println("학점: $grade")
}

// 4. 반복문
fun loops() {
    println("\n=== 4. 반복문 ===")
    for (i in 1..3) print("$i ")          // 1부터 3까지
    println()
    for (i in 10 downTo 0 step 5) print("$i ")  // 10, 5, 0
    println()

    var count = 0
    while (count < 3) {
        count++
    }
    println("while 반복 횟수: $count")
}

// 5. 컬렉션: List, MutableList, Map
fun collections() {
    println("\n=== 5. 컬렉션 ===")
    val fruits = listOf("사과", "바나나", "포도")
    println("과일: $fruits, 첫 번째: ${fruits[0]}")

    val numbers = mutableListOf(1, 2, 3)
    numbers.add(4)
    println("짝수만: ${numbers.filter { it % 2 == 0 }}")
    println("두 배: ${numbers.map { it * 2 }}")

    val capitals = mapOf("한국" to "서울", "일본" to "도쿄")
    for ((country, city) in capitals) {
        println("${country}의 수도는 $city")
    }
}

// 6. Null 안전성
fun nullSafety() {
    println("\n=== 6. Null 안전성 ===")
    val text: String? = null              // ?를 붙여야 null 허용
    println("길이: ${text?.length}")       // 안전 호출: null이면 null
    println("길이(기본값): ${text?.length ?: 0}")  // 엘비스 연산자
}

// 7. 함수
fun add(a: Int, b: Int): Int {
    return a + b
}

fun multiply(a: Int, b: Int) = a * b      // 단일 식 함수

fun greet(name: String = "방문자") = "안녕하세요, ${name}님!"  // 기본 인자

fun functions() {
    println("\n=== 7. 함수 ===")
    println("add(2, 3) = ${add(2, 3)}")
    println("multiply(4, 5) = ${multiply(4, 5)}")
    println(greet())
    println(greet("민성"))

    val square = { x: Int -> x * x }      // 람다
    println("square(6) = ${square(6)}")
}

// 8. 클래스
data class Person(val name: String, val age: Int)  // toString, equals 등 자동 생성

class Counter {
    var value = 0
        private set                       // 외부에서는 읽기만 가능

    fun increase() {
        value++
    }
}

fun classes() {
    println("\n=== 8. 클래스 ===")
    val person = Person("철수", 20)
    println(person)
    println("한 살 더 먹은 복사본: ${person.copy(age = 21)}")

    val counter = Counter()
    repeat(3) { counter.increase() }
    println("카운터 값: ${counter.value}")
}
