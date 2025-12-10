/* ========== DATA: stories (full content as you provided) ========== */
const stories = [
  {
    id: "katty",
    title: "Cuộc phiêu lưu của Katty",
    illustrationSVG: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="58" fill="#fff8f0"/><g transform="translate(20,18)" fill="#ffb380"><ellipse cx="30" cy="50" rx="22" ry="12" fill="#fff3e6"/><circle cx="20" cy="30" r="8" fill="#fff"/><circle cx="40" cy="30" r="8" fill="#fff"/><circle cx="19" cy="30" r="3" fill="#2b2b2b"/><circle cx="39" cy="30" r="3" fill="#2b2b2b"/><path d="M18 42 q12 10 24 0" stroke="#ff8c42" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`,
    chapters: [
      {
        title: "Khởi đầu",
        text:
`Tại ngôi làng Hoa Hồng thanh bình, có một chú mèo nhỏ tên là Katty – thông minh, nhanh nhẹn, miệng lúc nào cũng huyên thuyên. Tuy vậy, Katty lại vô cùng bướng bỉnh, thích làm theo ý mình và chẳng mấy khi nghe lời người lớn.

Dù đôi lúc gây ra đủ chuyện dở khóc dở cười, mọi người trong làng vẫn yêu quý Katty, vì cậu có trái tim rất trong sáng.
Một ngày nọ, nhóm bạn từ làng bên ghé thăm, kể cho Katty nghe về những khu rừng rộng lớn, những ngọn núi biết hát, và cả dòng sông phát sáng vào ban đêm.

Cả ngày hôm đó, Katty chỉ nghĩ về thế giới rộng lớn ngoài kia. Cậu háo hức, tò mò, và… quyết định lén rời khỏi nhà để tự mình khám phá.`,
        lesson: "Hãy lắng nghe người lớn và suy nghĩ trước khi hành động."
      },
      {
        title: "Cuộc gặp gỡ Bác Gió",
        text:
`Katty đi giữa con đường đầy hoa dại, miệng hát líu lo, tay đuổi bướm, chân nhảy nhót. Mãi một lúc lâu, cậu mới bắt đầu thấy đói, rồi khát, rồi mệt rũ.

Cậu nhớ mẹ. Nhớ bữa ăn nóng. Nhớ chiếc khăn bố hay đắp mỗi tối.

Nhưng dù nhiều người đi ngang qua, Katty lại không dám mở lời nhờ giúp đỡ. Một phần vì ngại, phần vì nghĩ: "Họ biết mình là Katty quậy phá, chắc chẳng ai muốn giúp đâu…"

Katty ngồi thở dài dưới một gốc cây lớn. Đúng lúc ấy, một làn gió nhẹ thổi tới kèm theo giọng nói trầm ấm: “Katty? Cháu làm gì ở đây một mình thế này?”

Đó là bác Gió, người ai trong vùng cũng kính trọng vì sự hiền hậu và hiểu biết.

Bác Gió nói: "Khi cháu bước ra khỏi vòng tay bố mẹ là rất nhiều điều khó khăn sẽ tìm đến cháu… khi gặp khó khăn, phải biết nhờ giúp đỡ; một lời chào lịch sự và một câu nhờ vả, người ta sẽ sẵn sàng giúp đỡ."`,
        lesson: "Khi gặp khó khăn, đừng ngại nhờ giúp đỡ; một câu lịch sự mở lòng người khác."
      },
      {
        title: "Ở nhà Bác Gió",
        text:
`Bác Gió đưa Katty về nhà mình – một căn nhà nhỏ đầy gọn gàng và ấm cúng. Bác nấu cho Katty một bữa ăn ngon lành, còn chuẩn bị chăn ấm cho cậu nghỉ.

Nhưng ăn xong, Katty chỉ nằm dài ra, chẳng động tay chân.

Bác Gió mỉm cười: "Cháu ăn xong rồi, vậy cháu định trả tiền cho bác chứ?"

Katty bật dậy: "Ơ… sao phải trả tiền ạ? Cháu… tưởng bác giúp cháu vì thương cháu…"

Bác Gió nhẹ nhàng dạy: "Người lớn làm việc nặng, người nhỏ làm việc nhỏ. Dù ở nhà hay nơi khác, ăn xong thì phải biết thu dọn, phải biết giúp đỡ."`,
        lesson: "Phải biết giúp đỡ và không làm phiền người khác khi họ đã giúp mình."
      },
      {
        title: "Trở về",
        text:
`Bác Gió đưa Katty về làng. Từ xa, Katty đã thấy bố mẹ đứng đợi – ánh mắt lo lắng nhưng đầy hy vọng.

Katty chạy đến ôm chầm lấy họ: "Con xin lỗi… Con sai rồi. Con sẽ thay đổi… con sẽ nghe lời hơn, chăm chỉ hơn…"

Chuyến đi ngắn ngủi ấy đã dạy Katty những bài học mà không lời nói nào dạy được.`,
        lesson: "Nhận lỗi và thay đổi là cách nhanh nhất để trưởng thành."
      }
    ]
  },

  {
    id: "milu",
    title: "Lời cảm ơn bị lãng quên",
    illustrationSVG: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="16" fill="#fffef6"/><g transform="translate(18,24)"><circle cx="24" cy="34" r="18" fill="#ffe0b2"/><ellipse cx="36" cy="38" rx="6" ry="8" fill="#3b2b2b"/><path d="M8 50 q20 14 40 0" stroke="#f4a261" stroke-width="3" fill="none"/></g></svg>`,
    chapters: [
      {
        title: "Sự vô tư của Milu",
        text:
`Milu là một cô chó nhỏ năng động trong làng Cỏ Xanh. Cô chạy nhảy suốt ngày, lúc nào cũng vui vẻ, nhưng có một tật rất… “đáng yêu nhưng khó chịu”: Milu luôn quên nói lời cảm ơn.

Con mèo Béo giúp Milu nhặt đồ rơi. Sóc Nâu cho Milu táo. Milu cầm lấy rồi chạy mất tiêu.`,
        lesson: "Một lời cảm ơn nhỏ làm ấm lòng người giúp đỡ."
      },
      {
        title: "Ngày không ai muốn giúp",
        text:
`Sáng hôm sau, Milu cần mượn kéo của mèo Béo nhưng Mèo Béo nói: "Mình đang bận rồi Milu." Sóc Nâu từ chối giúp. Đến trưa, khi Milu đánh rơi bánh xuống suối, không ai chạy đến giúp nữa.

Milu buồn bã tự hỏi: "Mọi người không thích mình nữa sao…?"`,
        lesson: "Biết trân trọng khiến cộng đồng gắn kết hơn."
      },
      {
        title: "Milu học nói cảm ơn",
        text:
`Chiều đó, Milu lần lượt đi tới nhà mèo Béo, sóc Nâu, Dê Trắng để xin lỗi và nói lời cảm ơn thật lòng. Mọi người xúc động và làng lại vui vẻ như trước.`,
        lesson: "Chân thành nói lời cảm ơn là tôn trọng và lan tỏa niềm vui."
      }
    ]
  },

  {
    id: "poco",
    title: "Poco và nghệ thuật nói lời từ chối",
    illustrationSVG: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" rx="16" fill="#fffdf8"/><g transform="translate(22,20)"><ellipse cx="26" cy="40" rx="18" ry="20" fill="#f7e7d7"/><circle cx="18" cy="30" r="5" fill="#000"/><circle cx="34" cy="30" r="5" fill="#000"/><path d="M12 48 q16 12 32 0" stroke="#d5a170" stroke-width="3" fill="none"/></g></svg>`,
    chapters: [
      {
        title: "Cậu thỏ không biết nói 'không'",
        text:
`Poco sống ở thị trấn Lá Mùa Thu, nơi ai cũng biết cậu là người tử tế nhất vùng. Nhưng Poco có một “vấn đề”: cậu không biết nói lời từ chối. Ai nhờ việc gì, Poco đều gật đầu.

Dần dần, Poco mệt mỏi vì nhận quá nhiều việc.`,
        lesson: "Biết giới hạn bản thân là cần thiết để không làm hại chính mình."
      },
      {
        title: "Poco không thể chịu nữa",
        text:
`Một hôm, Poco bê một bao đá rất nặng và trượt chân. Cậu ngã và bị thương. Mọi người lo lắng, và Bác Hươu nói: "Từ chối không phải là ích kỷ, mà là tôn trọng chính mình."`,
        lesson: "Từ chối đúng lúc để bảo vệ sức khỏe và khả năng giúp lâu dài."
      },
      {
        title: "Poco học cách nói KHÔNG",
        text:
`Poco bắt đầu tập nói "Xin lỗi, mình không thể" một cách lịch sự và đề xuất phương án khác. Mọi người tôn trọng quyết định của cậu và Poco thấy nhẹ nhõm hơn.`,
        lesson: "Từ chối lịch sự là biểu hiện của sự trưởng thành và tôn trọng bản thân."
      }
    ]
  }
];

/* ================= UI state ================= */
let currentStoryIndex = 0;
let currentChapterIndex = 0;
let typingTimer = null;

/* ================= DOM elements ================= */
const storyListEl = document.getElementById("storyList");
const storyTitleEl = document.getElementById("storyTitle");
const chapterCounterEl = document.getElementById("chapterCounter");
const illustrationEl = document.getElementById("illustration");
const chapterTitleEl = document.getElementById("chapterTitle");
const textContentEl = document.getElementById("textContent");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const lessonBox = document.getElementById("lessonBox");
const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("musicToggle");

/* ================= Initialize list ================= */
function init() {
  storyListEl.innerHTML = "";
  stories.forEach((s,i) => {
    const btn = document.createElement("button");
    btn.className = "story-item";
    btn.textContent = s.title;
    btn.onclick = ()=> selectStory(i);
    if(i===0) btn.classList.add("active");
    storyListEl.appendChild(btn);
  });
  // select first story
  selectStory(0);

  // music toggle: user must click to start in some browsers
  musicToggle.addEventListener("click", toggleMusic);

  // prev/next
  prevBtn.addEventListener("click", ()=> {
    if(currentChapterIndex > 0) { currentChapterIndex--; renderChapter(); }
  });
  nextBtn.addEventListener("click", ()=> {
    const s = stories[currentStoryIndex];
    if(currentChapterIndex < s.chapters.length - 1) {
      currentChapterIndex++;
      renderChapter();
    } else {
      // end of story
      showEndMessage();
    }
  });
}

/* ================= Select story ================= */
function selectStory(idx){
  currentStoryIndex = idx;
  currentChapterIndex = 0;
  // highlight active
  [...storyListEl.children].forEach((el,i)=> el.classList.toggle("active", i===idx));
  renderChapter();
}

/* ================= Render chapter with typing effect & transitions ================= */
function renderChapter(){
  const s = stories[currentStoryIndex];
  const chap = s.chapters[currentChapterIndex];

  // title & counter
  storyTitleEl.textContent = s.title;
  chapterCounterEl.textContent = `Chương ${currentChapterIndex+1} / ${s.chapters.length}`;

  // illustration (SVG)
  illustrationEl.innerHTML = s.illustrationSVG;

  // chapter title
  chapterTitleEl.textContent = chap.title;

  // hide lesson until text finished
  lessonBox.style.display = "none";
  lessonBox.textContent = "";

  // typing effect: clear previous timer & animate fade
  clearTimeout(typingTimer);
  textContentEl.classList.remove("fade-in");
  textContentEl.classList.add("fade-out");
  setTimeout(()=> {
    textContentEl.textContent = "";
    typeText(chap.text, 0, () => {
      // show lesson after typing finished
      lessonBox.style.display = "block";
      lessonBox.textContent = "Bài học rút ra: " + chap.lesson;
    });
    textContentEl.classList.remove("fade-out");
    textContentEl.classList.add("fade-in");
  }, 220);

  // update nav buttons state
  prevBtn.disabled = currentChapterIndex === 0;
  nextBtn.textContent = (currentChapterIndex < s.chapters.length - 1) ? "Tiếp →" : "Kết thúc";
}

/* typing function */
function typeText(str, pos, cb){
  const speed = 22; // ms per char
  if(pos >= str.length) {
    if(cb) cb();
    return;
  }
  // append char by char
  textContentEl.textContent += str.charAt(pos);
  typingTimer = setTimeout(()=> typeText(str, pos+1, cb), speed);
}

/* show end message */
function showEndMessage(){
  storyTitleEl.textContent = "Bạn đã đọc xong truyện!";
  chapterTitleEl.textContent = "";
  textContentEl.textContent = "🎉 Cảm ơn bạn đã đọc. Hãy quay lại chọn truyện khác.";
  lessonBox.style.display = "block";
  const s = stories[currentStoryIndex];
  lessonBox.textContent = "Tổng kết truyện: " + s.chapters.map(c=>c.lesson).join(" | ");
  prevBtn.disabled = false;
  nextBtn.disabled = true;
}

/* music control */
let musicOn = false;
function toggleMusic(){
  if(!musicOn){
    bgm.play().catch(()=>{}); // some browsers require user gesture
    musicToggle.textContent = "🔈 Tắt nhạc";
    musicOn = true;
    musicToggle.setAttribute("aria-pressed","true");
  } else {
    bgm.pause();
    musicToggle.textContent = "🔊 Bật nhạc";
    musicOn = false;
    musicToggle.setAttribute("aria-pressed","false");
  }
}

/* start */
document.addEventListener("DOMContentLoaded", init);
