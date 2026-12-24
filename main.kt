// ==========================================================
// 코틀린 기초 문법 한눈에 보기 (요약본)
//
// 교재(chapters/) 1~34장에서 배우는 문법을 한 파일에 모아 둔 복습용 파일이에요.
// 각 부분 제목의 "→ N장"을 보면 자세한 설명이 있는 챕터를 찾을 수 있어요.
//
// ※ 처음 공부하는 중이라면 이 파일보다 chapters/ 의 교재를 순서대로 따라 하세요.
//   이 파일은 다 배운 뒤 "그게 뭐였더라?" 할 때 빠르게 찾아보는 용도예요.
// ※ 키보드 입력(7장), 코루틴(35~36장), 안드로이드(37~44장)는 따로 실행 환경이
//   필요해서 여기에는 넣지 않았어요. 해당 챕터를 보세요.
//
// [실행 방법] 터미널에 아래 두 줄을 입력하세요.
//   kotlinc main.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {
    println("Hello, World!")   // → 1장

    part1Basics()
    part2Flow()
    part3Functions()
    part4Collections()
    part5Classes()
    part6Advanced()
}


// ==================== 1부. 첫걸음 (1~10장) ====================

fun part1Basics() {
    println("\n===== 1부. 첫걸음 =====")

    // 주석과 출력 → 2장
    print("줄을 안 바꾸는 print, ")
    println("줄을 바꾸는 println")

    // 변수: val(바꿀 수 없음), var(바꿀 수 있음) → 3장
    val name = "코틀린"
    var age = 10
    age += 1
    println("name = $name, age = $age")

    // 자료형 → 4장
    val count: Int = 3
    val height: Double = 175.5
    val isStudent: Boolean = true
    val grade: Char = 'A'
    println("Int $count, Double $height, Boolean $isStudent, Char $grade")

    // 연산자: 정수끼리 나누면 소수점이 버려져요 → 5장
    println("7 / 2 = ${7 / 2}, 7 % 2 = ${7 % 2}, 7.0 / 2 = ${7.0 / 2}")

    // 문자열 템플릿과 문자열 함수 → 6장
    val word = "Kotlin"
    println("${word}의 길이: ${word.length}, 대문자: ${word.uppercase()}")

    // 형 변환 → 8장
    val number = "42".toInt()
    println("\"42\".toInt() + 1 = ${number + 1}, 3.7.toInt() = ${3.7.toInt()}")

    // 비교·논리 연산자와 if → 9~10장
    val score = 85
    if (score >= 80 && score <= 100) {
        println("점수 $score: 우수")
    }
}


// ==================== 2부. 흐름 제어 (11~15장) ====================

fun part2Flow() {
    println("\n===== 2부. 흐름 제어 =====")

    // if 식: if의 결과를 변수에 담을 수 있어요 → 11장
    val score = 85
    val result = if (score >= 60) "합격" else "불합격"
    println("점수 $score → $result")

    // when → 12장
    val grade = when (score) {
        in 90..100 -> "A"
        in 80..89 -> "B"
        in 70..79 -> "C"
        else -> "F"
    }
    println("학점: $grade")

    // for와 범위 → 13장
    for (i in 1..3) print("$i ")              // 1 2 3
    println()
    for (i in 0 until 3) print("$i ")         // 0 1 2
    println()
    for (i in 10 downTo 0 step 5) print("$i ")  // 10 5 0
    println()

    // while → 14장
    var count = 0
    while (count < 3) {
        count++
    }
    println("while 반복 횟수: $count")

    // break, continue → 15장
    for (i in 1..10) {
        if (i % 2 == 0) continue   // 짝수는 건너뛰기
        if (i > 7) break           // 7보다 크면 멈추기
        print("$i ")               // 1 3 5 7
    }
    println()
}


// ==================== 3부. 함수 (16~20장) ====================

// 매개변수와 반환값 → 16~17장
fun add(a: Int, b: Int): Int {
    return a + b
}

// 한 줄 함수 → 19장
fun multiply(a: Int, b: Int) = a * b

// 기본 인자 → 18장
fun greet(name: String = "방문자") = "안녕하세요, ${name}님!"

fun part3Functions() {
    println("\n===== 3부. 함수 =====")
    println("add(2, 3) = ${add(2, 3)}")
    println("multiply(4, 5) = ${multiply(4, 5)}")
    println(greet())
    println(greet(name = "코틀린"))   // 이름 붙인 인자 → 18장
}


// ==================== 4부. 여러 값 다루기 (21~25장) ====================

fun part4Collections() {
    println("\n===== 4부. 여러 값 다루기 =====")

    // 배열 → 21장
    val scores = arrayOf(90, 85, 77)
    println("배열 첫 번째: ${scores[0]}, 크기: ${scores.size}")

    // 리스트 (읽기 전용) → 22장
    val fruits = listOf("사과", "바나나", "포도")
    println("과일: $fruits, 첫 번째: ${fruits[0]}")

    // 바꿀 수 있는 리스트 → 23장
    val numbers = mutableListOf(1, 2, 3)
    numbers.add(4)
    numbers.remove(1)       // 값 1을 지워요 (번호로 지우려면 removeAt)
    println("numbers: $numbers")

    // Set(중복 없음), Map(키-값) → 24장
    val tags = setOf("코틀린", "자바", "코틀린")
    println("Set: $tags")
    val capitals = mapOf("한국" to "서울", "일본" to "도쿄")
    for ((country, city) in capitals) {
        println("${country}의 수도는 $city")
    }

    // null 안전성 → 25장
    val text: String? = null
    println("길이: ${text?.length}")                // 안전 호출: null이면 null
    println("길이(기본값): ${text?.length ?: 0}")    // 엘비스 연산자
    println("\"abc\".toIntOrNull() = ${"abc".toIntOrNull()}")
}


// ==================== 5부. 한 단계 더 (26~30장) ====================

// 클래스와 private → 28장
class Counter {
    private var value = 0   // 클래스 안에서만 쓸 수 있어요

    fun increase() {
        value++
    }

    fun current() = value
}

// data class → 29장
data class Person(val name: String, val age: Int)

// 인터페이스와 상속 → 29장
interface Sound {
    fun sound(): String
}

open class Animal(val name: String) : Sound {
    override fun sound() = "..."
}

class Dog(name: String) : Animal(name) {
    override fun sound() = "멍멍"
}

fun part5Classes() {
    println("\n===== 5부. 한 단계 더 =====")

    // 람다 → 26장
    val square = { x: Int -> x * x }
    println("square(6) = ${square(6)}")

    // 컬렉션 함수 → 27장
    val numbers = listOf(1, 2, 3, 4, 5)
    println("짝수만: ${numbers.filter { it % 2 == 0 }}")
    println("두 배: ${numbers.map { it * 2 }}")
    println("합계: ${numbers.sum()}, 3보다 큰 개수: ${numbers.count { it > 3 }}")

    // 클래스와 객체 → 28장
    val counter = Counter()
    repeat(3) { counter.increase() }
    println("카운터 값: ${counter.current()}")

    // data class와 copy → 29장
    val person = Person("철수", 20)
    println(person)
    println("한 살 더 먹은 복사본: ${person.copy(age = 21)}")

    // 상속 → 29장
    val animals = listOf(Animal("동물"), Dog("바둑이"))
    for (animal in animals) {
        println("${animal.name}: ${animal.sound()}")
    }
}


// ==================== 6부. 안드로이드를 위한 코틀린 심화 (31~34장) ====================

// enum class → 32장
enum class Direction { UP, DOWN, LEFT, RIGHT }

// sealed: 화면 상태 나타내기 → 32장
sealed interface UiState {
    data class Success(val data: String) : UiState
    data class Error(val message: String) : UiState
    data object Loading : UiState
}

fun describe(state: UiState) = when (state) {
    is UiState.Success -> "성공: ${state.data}"
    is UiState.Error -> "실패: ${state.message}"
    is UiState.Loading -> "불러오는 중..."
}

// 확장 함수 → 33장
fun String.addExclamation() = "$this!"

// object (하나뿐인 객체) → 34장
object AppConfig {
    const val VERSION = "1.0"
}

fun part6Advanced() {
    println("\n===== 6부. 안드로이드를 위한 코틀린 심화 =====")

    // 예외 처리 → 31장
    try {
        val n = "숫자아님".toInt()
        println(n)
    } catch (e: NumberFormatException) {
        println("숫자로 바꿀 수 없어요")
    }

    // enum, sealed → 32장
    println("방향: ${Direction.UP}, 전체: ${Direction.entries}")
    println(describe(UiState.Success("날씨 맑음")))
    println(describe(UiState.Loading))

    // 확장 함수와 스코프 함수 → 33장
    println("안녕".addExclamation())
    val list = mutableListOf<Int>().apply {
        add(1)
        add(2)
    }
    println("apply로 만든 리스트: $list")
    val name: String? = "코틀린"
    name?.let { println("let 안에서: $it (길이 ${it.length})") }

    // object → 34장
    println("앱 버전: ${AppConfig.VERSION}")
}
