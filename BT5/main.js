let weight = Number(prompt('Nhập vào số cân nặng (kg) của bạn'));
let height = Number(prompt('Nhập vào chiều cao (m) của bạn'));
let BMI = weight / (height ** 2);

if (BMI < 18.5) {
    alert(`BMI của bạn là ${BMI.toFixed(2)} - Cân nặng thấp (gầy)`);
} else if (BMI < 25) {
    alert(`BMI của bạn là ${BMI.toFixed(2)} - Bình thường`);
} else if (BMI >= 25) {
    alert(`BMI của bạn là ${BMI.toFixed(2)} - Thừa cân`);
} else if (BMI < 30) {
    alert(`BMI của bạn là ${BMI.toFixed(2)} - Tiền béo phì`);
} else if (BMI < 35) {
    alert(`BMI của bạn là ${BMI.toFixed(2)} - Béo phì độ I`);
} else if (BMI < 40) {
    alert(`BMI của bạn là ${BMI.toFixed(2)} - Béo phì độ II`);
} else {
    alert(`BMI của bạn là ${BMI.toFixed(2)} - Béo phì độ III`);
}