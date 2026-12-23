// ==========================================================
// Chapter 27. 컬렉션 함수 (filter, map, forEach) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch27_collection_functions/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {

    // ----- [따라 쓰기 1] forEach -----
    // val fruits = listOf("사과", "바나나", "포도")
    // fruits.forEach { println(it) }


    // ----- [따라 쓰기 2] filter -----
    // val scores = listOf(45, 82, 67, 91, 58, 73)
    // val passed = scores.filter { it >= 60 }
    // println(passed)
    // println(scores)


    // ----- [따라 쓰기 3] map -----
    // val prices = listOf(1000, 2500, 4000)
    // println(prices.map { it * 9 / 10 })
    // val names = listOf("kim", "lee", "park")
    // println(names.map { it.uppercase() })
    // println(names.map { it.length })


    // ----- [따라 쓰기 4] 계산 함수 -----
    // val numbers = listOf(5, 3, 8, 1, 9, 2)
    // println(numbers.sum())
    // println(numbers.average())
    // println(numbers.max())
    // println(numbers.min())
    // println(numbers.count { it > 4 })


    // ----- [따라 쓰기 5] 정렬 -----
    // println(numbers.sorted())
    // println(numbers.sortedDescending())
    // val words = listOf("바나나", "사과", "키위")
    // println(words.sortedBy { it.length })


    // ----- [따라 쓰기 6] any, all, find -----
    // val ages = listOf(15, 22, 31, 17)
    // println(ages.any { it >= 30 })
    // println(ages.all { it >= 18 })
    // println(ages.find { it >= 20 })
    // println(ages.find { it >= 50 })


    // ----- [따라 쓰기 7] 체이닝 -----
    // val result = scores
    //     .filter { it >= 60 }
    //     .map { it + 5 }
    //     .sortedDescending()
    // println(result)


    // ----- [따라 쓰기 8] forEachIndexed -----
    // val menu = listOf("김밥", "라면", "떡볶이")
    // menu.forEachIndexed { index, item ->
    //     println("${index + 1}. $item")
    // }


    // ----- [따라 쓰기 9] sumOf, maxByOrNull -----
    // val texts = listOf("kotlin", "is", "fun", "and", "powerful")
    // println(texts.sumOf { it.length })
    // println(texts.maxByOrNull { it.length })
    // println(texts.minByOrNull { it.length })


    // ----- [따라 쓰기 10] Map 에도 쓰기 -----
    // val menuPrices = mapOf("김밥" to 3000, "라면" to 4000, "떡볶이" to 5000)
    // println(menuPrices.filter { it.value >= 4000 })
    // println(menuPrices.maxByOrNull { it.value }?.key)
    // menuPrices.forEach { (name, price) -> println("$name: ${price}원") }


    // ==================== 연습 문제 ====================

    // [연습 1] 1부터 20까지의 리스트에서 3의 배수만 filter 로 골라 출력해 보세요.
    //          힌트: (1..20).toList() 로 리스트를 만들 수 있어요.


    // [연습 2] 섭씨 온도 리스트 listOf(0.0, 15.0, 30.0, 100.0) 을 map 으로 화씨로 바꿔 보세요.
    //          화씨 = 섭씨 × 1.8 + 32


    // [연습 3] 점수 listOf(78, 92, 65, 88, 54, 95, 71) 의
    //          합계, 평균, 최고, 최저, 80점 이상 인원, 높은 순 정렬을 출력해 보세요.


    // [연습 4] 단어 listOf("kotlin", "is", "fun", "and", "powerful") 에서
    //          4글자 이상만 골라내기 / 모두 대문자로 / "p"로 시작하는 단어가 있는지 / 3글자인 첫 단어
    //          를 출력해 보세요. 힌트: it.startsWith("p")


    // [연습 5] (도전) 가격 listOf(12000, 3500, 8000, 25000, 4500, 15000) 에서
    //          5000원 이상만 골라 → 20% 할인 → 싼 순으로 정렬한 결과와 그 합계를 출력해 보세요.
    //          체이닝으로 한 번에 써 보세요.


    // [연습 6] listOf("코틀린 공부", "운동", "장보기") 를 forEachIndexed 로 "1. 코틀린 공부" 처럼 출력해 보세요.


    // [연습 7] listOf("cat", "elephant", "dog", "tiger") 에서
    //          가장 긴 단어, 가장 짧은 단어, 전체 글자 수를 출력해 보세요.
    //          힌트: maxByOrNull { it.length }, minByOrNull, sumOf


    // [연습 8] 장바구니 mapOf("우유" to 2500, "빵" to 3000, "계란" to 6000) 의
    //          총액 / 3000원 이상인 물건 이름들 / 가장 비싼 물건 이름 을 출력해 보세요.
    //          힌트: cart.values.sum(), filter { it.value >= 3000 }.keys, maxByOrNull { it.value }?.key


}
