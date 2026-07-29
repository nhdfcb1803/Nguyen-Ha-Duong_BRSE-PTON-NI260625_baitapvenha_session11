let year = Number(prompt('Nhập số năm cần kiểm tra: '));
if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    alert(`${year} là năm nhuận`);
} else {
    alert(`${year} không phải năm nhuận`);
    }