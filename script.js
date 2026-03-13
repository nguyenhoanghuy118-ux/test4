// Hiệu ứng cuộn mượt khi bấm menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hiệu ứng thông báo khi bấm Mua hàng (Demo)
const buyButtons = document.querySelectorAll('.btn-buy');
buyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Cảm ơn bạn! Sản phẩm đã được thêm vào giỏ hàng nông sản sạch.');
    });
});

// Thay đổi header khi cuộn trang
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
    } else {
        header.style.padding = '20px 0';
    }
});