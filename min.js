const students = [
  {
    name: "Ahmed",
    age: 17,
    grade: "A",
    subject: "Math",
    teacher: "Mr. Khaled",
    isPresent: true,
    absences: 1,
    score: 92,
  },
  {
    name: "Mahmoud",
    age: 18,
    grade: "B",
    subject: "Physics",
    teacher: "Ms. Salma",
    isPresent: true,
    absences: 2,
    score: 85,
  },
  {
    name: "Sara",
    age: 17,
    grade: "A+",
    subject: "English",
    teacher: "Mr. Tamer",
    isPresent: false,
    absences: 0,
    score: 98,
  },
  {
    name: "Omar",
    age: 16,
    grade: "C",
    subject: "History",
    teacher: "Mrs. Dina",
    isPresent: false,
    absences: 4,
    score: 67,
  },
  {
    name: "Nour",
    age: 17,
    grade: "B+",
    subject: "Biology",
    teacher: "Mr. Yasser",
    isPresent: true,
    absences: 1,
    score: 89,
  },
  {
    name: "Youssef",
    age: 18,
    grade: "A-",
    subject: "Chemistry",
    teacher: "Ms. Fatma",
    isPresent: true,
    absences: 0,
    score: 91,
  },
  {
    name: "Hala",
    age: 16,
    grade: "C+",
    subject: "Geography",
    teacher: "Mr. Ahmed",
    isPresent: false,
    absences: 3,
    score: 72,
  },
];

// ====================================================== while ================================
let i = 0;
let absentCount = 0;
let topStudents = 0;

// ✅ استخدام while loop
while (i < students.length) {
  if (!students[i].isPresent) {
    absentCount++;
  }
  if (students[i].score >= 90) {
    topStudents++;
  }
  i++;
}
document.body.innerHTML = `
<div class="stats">
  <h2>📊 الإحصائيات</h2>
</div>
<div class="stats-data">
  <p class=stat1>عدد الغائبين: <strong>${absentCount}</strong></p>
  <p class=stat2>عدد المتفوقين: <strong>${topStudents}</strong></p>
</div>
`;

// ====================================================== for of ===============================
document.write(`<div class="container">`);

for (const student of students) {
  // إضافة div لكل طالب ككارت منفصل
  document.write(`<div class="student">`);
  
  document.write(`
    <h2 class=nmm>${student.name}</h2>
    <hr>
    <h3>  العمر: ${student.age}</h3>
    <h3>  الماده: ${student.subject}</h3>
    <h3>  المعلم : ${student.teacher}</h3>
    <h3>  الدرجات: ${student.score}</h3>
    <h3>  الغياب : ${student.absences}</h3>
  `);

  // ===================================================== if else ===========================
  if (student.isPresent === true) {
    document.write(`<h3 class=hader> حاضر ✅ </h3>`);
  } else {
    document.write(`<h3 class=gaeb> غائب ❌ </h3>`);
  }

  if (student.absences > 3 || student.score < 50) {
    document.write(`<h2 class=need> ⚠️ Needs Tracking </h2>`);
  } else {
    document.write(`<h2 class=new> 🆕 New Student </h2>`);
  }

  if (student.score >= 90) {
    document.write(`<h2 class=exce> 🏅 Excellent Student </h2>`);
  }

  // ===================================================== switch case ===========================
  switch (student.grade) {
    case "A":
      document.write(`<h3 class=card1> 🥇 ممتاز </h3>`);
      break;
    case "A+":
      document.write(`<h3 class=card2> 🎉 ممتاز جدًا جدًا </h3>`);
      break;
    case "A-":
      document.write(`<h3 class=card3> 🥈 جيد جدًا </h3>`);
      break;
    case "B+":
      document.write(`<h3 class=card4> 👍 جيد </h3>`);
      break;
    case "B":
      document.write(`<h3 class=card5> 🙂 مقبول </h3>`);
      break;
    case "C+":
      document.write(`<h3 class=card6> ⚠️ تحت المتوسط </h3>`);
      break;
    case "C":
      document.write(`<h3 class=card7> ❌ ضعيف </h3>`);
      break;
    default:
      document.write(`<h3 class=card8> 📚 غير مصنف </h3>`);
  }

  // إغلاق div الكارت
  document.write(`</div>`);
}

document.write(`</div>`);  // إغلاق الـ container