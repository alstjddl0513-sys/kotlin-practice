// ==========================================================
// Chapter 04. 자료형 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch04_data_types/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {

    // ----- [따라 쓰기 1] 자료형을 적지 않고 만들기 (타입 추론) -----
    // val age = 20
    // val height = 175.5
    // val name = "민수"
    // val grade = 'A'
    // val isAdult = true
    // println(age)
    // println(height)
    // println(name)
    // println(grade)
    // println(isAdult)


    // ----- [따라 쓰기 2] 자료형을 직접 적어서 만들기 -----
    // val score: Int = 95
    // val weight: Double = 60.5
    // val city: String = "서울"
    // val initial: Char = 'K'
    // val isRaining: Boolean = false
    // println(score)
    // println(weight)
    // println(city)
    // println(initial)
    // println(isRaining)


    // ----- [따라 쓰기 3] 큰 숫자와 자료형의 한계 -----
    // val money = 1_000_000
    // println(money)
    // println(Int.MAX_VALUE)
    // val big = 3_000_000_000
    // println(big)
    // println(0.1 + 0.2)


    // ==================== 연습 문제 ====================

    // [연습 1] 자료형을 직접 적어서 내 정보를 변수로 만들고 모두 출력해 보세요.
    //          이름(String), 나이(Int), 키(Double), 혈액형 첫 글자(Char), 학생인지(Boolean)


    // [연습 2] 아래 코드는 모두 에러가 나요. 주석을 풀고 맞게 고쳐 보세요.
    // val price: Int = "1500"
    // val pi: Int = 3.14
    // val firstLetter: Char = "K"
    // val isOpen: Boolean = "false"


    // [연습 3] var count = 10 을 만들고, 다음 줄에서 count = "열" 을 넣어 보세요.
    //          어떤 에러가 나는지 읽어 본 뒤, 에러가 나는 줄을 지우세요.


    // [연습 4] 온라인 쇼핑몰 상품 정보를 알맞은 자료형을 직접 적어서 변수로 만들어 보세요.
    //          상품 이름("무선 마우스"), 재고 개수(120), 가격(25000원), 평점(4.7),
    //          품절 여부(아니오), 사이즈('M'), 누적 판매액(50억 원)


    // [연습 5] 세계 인구(81억)와 한국 인구(5100만)를 밑줄(_)을 넣어 읽기 쉽게 변수로 만들고 출력해 보세요.


    // [연습 6] val max = Int.MAX_VALUE 를 만들고 max 와 max + 1 을 출력해 보세요.
    //          그다음 2147483647L (Long) 에 1 을 더해 출력하고, 결과를 비교해 보세요.


}
