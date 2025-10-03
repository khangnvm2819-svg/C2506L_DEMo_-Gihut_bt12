let student = {
  name: "Nguyen Van A",
  age: 20,
  gender: "male",
  scores: { math: 8, english: 7, science: 9 }
};

let out = document.getElementById("output");

// In tên và tuổi
out.innerHTML += "Tên: " + student.name + ", Tuổi: " + student.age + "<br>";

// Điểm trung bình
let avg = (student.scores.math + student.scores.english + student.scores.science) / 3;
out.innerHTML += "Điểm trung bình: " + avg + "<br>";

// Thêm address
student.address = "Ha Noi";
out.innerHTML += "Địa chỉ: " + student.address + "<br>";

// Xoá gender
delete student.gender;
out.innerHTML += "Thông tin còn lại:<br>";
out.innerHTML += "Tên: " + student.name + "<br>";
out.innerHTML += "Tuổi: " + student.age + "<br>";
out.innerHTML += "Điểm Toán: " + student.scores.math + "<br>";
out.innerHTML += "Điểm Anh: " + student.scores.english + "<br>";
out.innerHTML += "Điểm Lý: " + student.scores.science + "<br>";
out.innerHTML += "Địa chỉ: " + student.address + "<br>";
