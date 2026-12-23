// ==========================================================
// Chapter 39. 상태와 버튼 (remember, mutableStateOf) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [사용법] Android Studio 의 KotlinPractice 프로젝트에서
//   MainActivity.kt 내용을 전부 지우고 이 파일 내용을 붙여 넣으세요. (37장 참고)
//   "따라 쓰기"는 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//   버튼은 미리보기에서 눌러지지 않아요. ▶ Run 으로 실행하거나, 미리보기의
//   "Start Interactive Mode"(손가락 모양 아이콘)를 켜면 눌러 볼 수 있어요.
//
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ※ import 줄들은 지우지 마세요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp


// ※ 앱의 시작점이에요. 그대로 두세요.
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Scaffold { innerPadding ->
                    Column(
                        modifier = Modifier.padding(innerPadding).padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(24.dp)
                    ) {

                        // ----- [따라 쓰기 6] 화면에 놓기 -----
                        // BrokenCounter()
                        // Counter()
                        // LightSwitch()
                        // DetailToggle()
                        // ButtonKinds()


                        // ----- [따라 쓰기 10] 상태 끌어올리기, enabled 화면에 놓기 -----
                        // CoffeeOrder()
                        // VoteBox()


                        // ===== 연습 문제: 만든 Composable 을 여기서 호출해 보세요 =====


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] 고장 난 카운터 (일부러 틀린 예) -----
// @Composable
// fun BrokenCounter() {
//     var count = 0
//     Column {
//         Text("고장 난 카운터: $count")
//         Button(onClick = { count++ }) {
//             Text("+1 (안 바뀌어요)")
//         }
//     }
// }


// ----- [따라 쓰기 2] 제대로 된 카운터 -----
// @Composable
// fun Counter() {
//     var count by remember { mutableStateOf(0) }
//
//     Column {
//         Text("눌린 횟수: $count", fontSize = 24.sp)
//         Button(onClick = { count++ }) {
//             Text("+1")
//         }
//     }
// }


// ----- [따라 쓰기 3] 전등 스위치 -----
// @Composable
// fun LightSwitch() {
//     var isOn by remember { mutableStateOf(false) }
//
//     Column(horizontalAlignment = Alignment.CenterHorizontally) {
//         Box(
//             modifier = Modifier
//                 .size(120.dp)
//                 .background(if (isOn) Color.Yellow else Color.DarkGray)
//         )
//         Spacer(modifier = Modifier.height(16.dp))
//         Text(if (isOn) "불이 켜졌어요" else "불이 꺼졌어요")
//         Button(onClick = { isOn = !isOn }) {
//             Text(if (isOn) "끄기" else "켜기")
//         }
//     }
// }


// ----- [따라 쓰기 4] 보이고 숨기기 -----
// @Composable
// fun DetailToggle() {
//     var showDetail by remember { mutableStateOf(false) }
//
//     Column {
//         Button(onClick = { showDetail = !showDetail }) {
//             Text(if (showDetail) "접기" else "자세히 보기")
//         }
//         if (showDetail) {
//             Text("숨겨져 있던 자세한 내용이에요!")
//         }
//     }
// }


// ----- [따라 쓰기 5] 버튼 종류 -----
// @Composable
// fun ButtonKinds() {
//     Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
//         Button(onClick = { }) { Text("확인") }
//         OutlinedButton(onClick = { }) { Text("취소") }
//         TextButton(onClick = { }) { Text("나중에") }
//     }
// }


// ----- [따라 쓰기 7] 미리보기 -----
// @Preview(showBackground = true)
// @Composable
// fun LightSwitchPreview() {
//     LightSwitch()
// }


// ----- [따라 쓰기 8] 상태 끌어올리기와 계산한 값 -----
// @Composable
// fun QuantityStepper(quantity: Int, onMinus: () -> Unit, onPlus: () -> Unit) {
//     Row(verticalAlignment = Alignment.CenterVertically) {
//         OutlinedButton(onClick = onMinus) { Text("-") }
//         Text(text = "$quantity", fontSize = 20.sp, modifier = Modifier.padding(horizontal = 16.dp))
//         OutlinedButton(onClick = onPlus) { Text("+") }
//     }
// }
//
// @Composable
// fun CoffeeOrder() {
//     var quantity by remember { mutableStateOf(1) }
//     val price = 4500
//     val total = price * quantity
//
//     Column {
//         Text("아메리카노 ${price}원")
//         QuantityStepper(
//             quantity = quantity,
//             onMinus = { if (quantity > 1) quantity-- },
//             onPlus = { quantity++ }
//         )
//         Text("합계: ${total}원", fontSize = 20.sp)
//     }
// }


// ----- [따라 쓰기 9] enabled 로 버튼 막기 -----
// @Composable
// fun VoteBox() {
//     var votesLeft by remember { mutableStateOf(3) }
//
//     Column {
//         Text("남은 투표권: $votesLeft")
//         Button(onClick = { votesLeft-- }, enabled = votesLeft > 0) {
//             Text(if (votesLeft > 0) "투표하기" else "투표 끝")
//         }
//     }
// }


// ==================== 연습 문제: Composable 만드는 곳 ====================

// [연습 1] 숫자를 크게 보여 주고, "-1", "+1", "초기화" 버튼이 가로로 놓인 FullCounter() 를 만들어 보세요.


// [연습 2] 누를 때마다 "♡ 좋아요 10" ↔ "♥ 좋아요 11" 로 바뀌는 LikeButton() 을 만들어 보세요.
//          힌트: 좋아요 눌렀는지(liked)와 개수(likeCount) 두 개의 상태가 필요해요.


// [연습 3] "담기", "빼기" 버튼으로 장바구니 개수를 바꾸는 SafeCounter() 를 만드세요.
//          0개일 때는 "빼기" 버튼이 비활성화되고(enabled), 5개 이상이면 빨간 안내 문구를 보여 줘요.


// [연습 4] (도전) "다음 신호" 버튼을 누를 때마다 빨강 → 초록 → 노랑 → 빨강... 으로 바뀌는
//          동그란 신호등 TrafficLightScreen() 을 만들어 보세요. 힌트: step = (step + 1) % 3


// [연습 5] liked 와 onToggle 을 받기만 하는 LikeToggle(liked, onToggle) 을 만들고,
//          상태는 PostScreen() 이 가지게 해 보세요. 버튼 아래에 좋아요 여부 안내 문구도 함께 바뀌어야 해요.


// [연습 6] 따라 쓰기 8의 QuantityStepper 를 두 번 써서 어른(10000원)·어린이(5000원) 표 수를 고르고
//          합계를 보여 주는 TicketScreen() 을 만들어 보세요. 합계는 상태가 아니라 val 로 계산해요.


// [연습 7] "☐ 약관에 동의합니다" 를 누르면 ☑ 로 바뀌고, 동의했을 때만 누를 수 있는 "시작하기" 버튼이 있는
//          AgreeScreen() 을 만들어 보세요. 시작하기를 누르면 "환영합니다!" 가 나타나요. 힌트: enabled = agreed
