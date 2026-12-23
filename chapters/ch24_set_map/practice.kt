// ==========================================================
// Chapter 24. Set 과 Map — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch24_set_map/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {

    // ----- [따라 쓰기 1] Set -----
    // val numbers = setOf(1, 2, 2, 3, 3, 3)
    // println(numbers)
    // println(numbers.size)
    // println(2 in numbers)
    // val list = listOf("사과", "바나나", "사과", "포도", "바나나")
    // println(list.toSet())


    // ----- [따라 쓰기 2] 바꿀 수 있는 Set -----
    // val visitors = mutableSetOf<String>()
    // visitors.add("민수")
    // visitors.add("영희")
    // visitors.add("민수")
    // println(visitors)


    // ----- [따라 쓰기 3] Map -----
    // val prices = mapOf("김밥" to 3000, "라면" to 4000, "떡볶이" to 5000)
    // println(prices["라면"])
    // println(prices["피자"])
    // println(prices)
    // println(prices.keys)
    // println(prices.values)
    // for ((menu, price) in prices) {
    //     println("$menu: ${price}원")
    // }


    // ----- [따라 쓰기 4] 바꿀 수 있는 Map -----
    // val stock = mutableMapOf("사과" to 10, "배" to 5)
    // stock["귤"] = 20
    // stock["사과"] = 7
    // stock.remove("배")
    // println(stock)


    // ----- [따라 쓰기 5] 개수 세기 -----
    // val votes = listOf("짜장", "짬뽕", "짜장", "짜장", "짬뽕")
    // val count = mutableMapOf<String, Int>()
    // for (vote in votes) {
    //     count[vote] = count.getOrDefault(vote, 0) + 1
    // }
    // println(count)


    // ----- [따라 쓰기 6] Set 비교 -----
    // val myHobbies = setOf("축구", "독서", "게임")
    // val yourHobbies = setOf("게임", "요리", "축구")
    // println(myHobbies intersect yourHobbies)
    // println(myHobbies union yourHobbies)
    // println(myHobbies subtract yourHobbies)


    // ----- [따라 쓰기 7] Map 의 in 과 단어 수 세기 -----
    // println("김밥" in prices)
    // println(3000 in prices.values)
    // val sentence = "나는 사과 너는 사과 우리는 배"
    // val wordCount = mutableMapOf<String, Int>()
    // for (word in sentence.split(" ")) {
    //     wordCount[word] = wordCount.getOrDefault(word, 0) + 1
    // }
    // println(wordCount)


    // ==================== 연습 문제 ====================

    // [연습 1] listOf("민수", "영희", "철수", "민수", "영희", "지수") 에서 중복을 없애고
    //          출석한 사람과 인원 수를 출력해 보세요.


    // [연습 2] 영어 단어 → 뜻 Map 을 만들고, 단어를 입력받아 뜻을 알려 주세요.
    //          없는 단어면 "단어장에 없는 단어예요." 를 출력하세요.


    // [연습 3] 메뉴 → 가격 Map 을 만들고, 반복문으로 "라떼 ..... 4500원" 처럼 출력한 뒤
    //          모든 메뉴의 가격 합계도 출력해 보세요.


    // [연습 4] mutableMapOf("연필" to 10, "지우개" to 5) 에서
    //          "공책" 8개 추가 → 연필 3개 판매(빼기) → 지우개 삭제 후 출력해 보세요.


    // [연습 5] (도전) "banana" 에 각 글자가 몇 번 나오는지 Map 으로 세어 보세요.
    //          힌트: mutableMapOf<Char, Int>(), for (ch in text)


    // [연습 6] A반 취미 setOf("축구", "독서", "게임", "그림"), B반 취미 setOf("게임", "요리", "축구", "노래") 로
    //          두 반 모두 있는 취미 / 전체 취미 / A반에만 있는 취미를 출력해 보세요.


    // [연습 7] 성적표 mapOf("민수" to 82, "영희" to 95, "철수" to 70) 를 반복문으로 돌면서
    //          1등의 이름과 점수를 찾아 출력해 보세요. (정답: 영희, 95점)


    // [연습 8] 문장을 입력받아서 split(" ") 으로 나누고, 각 단어가 몇 번 나왔는지
    //          "오늘: 2번" 처럼 출력해 보세요.


}
