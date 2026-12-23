// ==========================================================
// Chapter 38. 레이아웃 (Column, Row, Box, Modifier) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [사용법] Android Studio 의 KotlinPractice 프로젝트에서
//   MainActivity.kt 내용을 전부 지우고 이 파일 내용을 붙여 넣으세요. (37장 참고)
//   "따라 쓰기"는 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//   @Preview 함수가 있는 곳은 오른쪽 Split 창에서 바로 확인할 수 있어요.
//
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ※ import 줄들은 지우지 마세요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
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
                    Column(modifier = Modifier.padding(innerPadding)) {

                        // ----- [따라 쓰기 6] 화면에 놓기 -----
                        // LayoutDemo()
                        // ModifierDemo()
                        // ProfileCard(name = "민수", job = "안드로이드 개발자")


                        // ----- [따라 쓰기 11] weight, 테두리, modifier 받기 화면에 놓기 -----
                        // WeightDemo()
                        // TagRow()
                        // TileRow()


                        // ===== 연습 문제: 만든 Composable 을 여기서 호출해 보세요 =====


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] Column 과 Row -----
// @Composable
// fun LayoutDemo() {
//     Column {
//         Text("첫째 줄")
//         Text("둘째 줄")
//         Row {
//             Text("왼쪽 ")
//             Text("가운데 ")
//             Text("오른쪽")
//         }
//     }
// }


// ----- [따라 쓰기 2] Modifier 순서 비교 -----
// @Composable
// fun ModifierDemo() {
//     Column(modifier = Modifier.padding(8.dp)) {
//         Text("배경 먼저", modifier = Modifier.background(Color.Yellow).padding(16.dp))
//         Spacer(modifier = Modifier.height(8.dp))
//         Text("여백 먼저", modifier = Modifier.padding(16.dp).background(Color.Yellow))
//     }
// }


// ----- [따라 쓰기 3] 정렬 -----
// @Composable
// fun AlignDemo() {
//     Column(
//         modifier = Modifier.fillMaxSize(),
//         verticalArrangement = Arrangement.Center,
//         horizontalAlignment = Alignment.CenterHorizontally
//     ) {
//         Text("화면 한가운데")
//         Row(
//             modifier = Modifier.fillMaxWidth().padding(16.dp),
//             horizontalArrangement = Arrangement.SpaceBetween
//         ) {
//             Text("왼쪽")
//             Text("오른쪽")
//         }
//     }
// }


// ----- [따라 쓰기 4] Box 로 겹치기 -----
// @Composable
// fun BoxDemo() {
//     Box(
//         modifier = Modifier.size(150.dp).background(Color.LightGray),
//         contentAlignment = Alignment.Center
//     ) {
//         Text("가운데 글자")
//         Text("오른쪽 아래", modifier = Modifier.align(Alignment.BottomEnd))
//     }
// }


// ----- [따라 쓰기 5] 프로필 카드 -----
// @Composable
// fun ProfileCard(name: String, job: String) {
//     Card(modifier = Modifier.fillMaxWidth().padding(8.dp)) {
//         Row(
//             modifier = Modifier.padding(16.dp),
//             verticalAlignment = Alignment.CenterVertically
//         ) {
//             Box(
//                 modifier = Modifier
//                     .size(48.dp)
//                     .clip(CircleShape)
//                     .background(Color(0xFF6200EE)),
//                 contentAlignment = Alignment.Center
//             ) {
//                 Text(text = name.first().toString(), color = Color.White)
//             }
//             Spacer(modifier = Modifier.width(16.dp))
//             Column {
//                 Text(text = name, fontWeight = FontWeight.Bold, fontSize = 18.sp)
//                 Text(text = job, color = Color.Gray)
//             }
//         }
//     }
// }


// ----- [따라 쓰기 7] 미리보기 -----
// @Preview(showBackground = true)
// @Composable
// fun AlignDemoPreview() {
//     AlignDemo()
// }
//
// @Preview(showBackground = true)
// @Composable
// fun BoxDemoPreview() {
//     BoxDemo()
// }


// ----- [따라 쓰기 8] weight -----
// @Composable
// fun WeightDemo() {
//     Column {
//         Row(modifier = Modifier.fillMaxWidth()) {
//             Box(modifier = Modifier.weight(1f).height(60.dp).background(Color.Red))
//             Box(modifier = Modifier.weight(2f).height(60.dp).background(Color.Blue))
//         }
//         Row(
//             modifier = Modifier.fillMaxWidth().padding(8.dp),
//             verticalAlignment = Alignment.CenterVertically
//         ) {
//             Text(text = "알림 받기", modifier = Modifier.weight(1f))
//             Text(text = "켜짐", color = Color.Blue)
//         }
//     }
// }


// ----- [따라 쓰기 9] 테두리와 둥근 모서리 -----
// @Composable
// fun TagChip(label: String) {
//     Text(
//         text = label,
//         modifier = Modifier
//             .border(1.dp, Color.Gray, RoundedCornerShape(50))
//             .padding(horizontal = 12.dp, vertical = 4.dp)
//     )
// }
//
// @Composable
// fun TagRow() {
//     Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
//         TagChip("코틀린")
//         TagChip("안드로이드")
//         TagChip("Compose")
//     }
// }


// ----- [따라 쓰기 10] modifier 를 받는 Composable -----
// @Composable
// fun ColorTile(color: Color, modifier: Modifier = Modifier) {
//     Box(modifier = modifier.height(40.dp).background(color))
// }
//
// @Composable
// fun TileRow() {
//     Row(modifier = Modifier.fillMaxWidth()) {
//         ColorTile(Color.Red, Modifier.weight(1f))
//         ColorTile(Color.Green, Modifier.weight(1f))
//         ColorTile(Color.Blue, Modifier.weight(2f))
//     }
// }


// ==================== 연습 문제: Composable 만드는 곳 ====================

// [연습 1] 화면 한가운데에 "환영합니다!"(크고 굵게)와 회색 안내 문구를 세로로 보여 주는
//          WelcomeScreen() 을 만들어 보세요. 두 글자 사이에 Spacer 로 8dp 띄우기.


// [연습 2] 왼쪽에 상품 이름, 오른쪽 끝에 가격을 보여 주는 PriceRow(item, price) 를 만들고,
//          PriceRow 세 줄로 영수증 Receipt() 를 만들어 보세요. 힌트: Arrangement.SpaceBetween


// [연습 3] 빨강·초록·파랑 80dp 상자 세 개를 8dp 간격으로 가로로 놓는 ColorBoxes() 를 만들어 보세요.
//          힌트: Arrangement.spacedBy(8.dp)


// [연습 4] 회색 120dp 상자 가운데에 "알림", 오른쪽 위에 빨간 동그라미 안 "3" 을 겹쳐 놓는
//          BadgeBox() 를 만들어 보세요. 힌트: Modifier.align(Alignment.TopEnd), clip(CircleShape)


// [연습 5] (도전) ProfileCard 를 세 번 써서 팀원 목록 TeamList() 를 만들어 보세요.


// [연습 6] 왼쪽에 제목(weight(1f)), 오른쪽 끝에 회색 값을 보여 주는 SettingRow(title, value) 를 만들고,
//          세 줄을 쌓은 SettingsScreen() 을 만들어 보세요. ("알림 - 켜짐", "글자 크기 - 보통", "버전 - 1.0.0")


// [연습 7] 모서리가 12dp 둥근 보라색(Color(0xFF6200EE)) 상자 가운데에 흰색 굵은 "구매하기" 를 넣은
//          BuyButtonBox() 를 만들어 보세요. 힌트: clip 을 background 보다 먼저!


// [연습 8] (도전) title, body, modifier 를 받는 InfoCard 를 만들고,
//          InfoRow() 에서 Modifier.weight(1f) 를 넘겨 카드 두 개가 반반씩 나란히 보이게 해 보세요.
