console.log("AETHER_OS v1.0.4 - System Initialized");

// Sekme Değiştirme Fonksiyonu
function showTab(tabId) {
    // Tüm içerikleri gizle
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    // Tüm nav linklerinden active sınıfını kaldır
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => link.classList.remove('active'));

    // Seçilen sekmeyi göster
    document.getElementById(tabId).classList.add('active');

    // Tıklanan butonu aktif yap
    event.currentTarget.classList.add('active');

    // Sayfayı en üste kaydır (Sanki yeni sayfa açılmış gibi)
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// Navigasyon Blur Efekti (Kaydırınca opaklık değişsin)
window.addEventListener('scroll', () => {
    const header = document.querySelector('.glass-nav');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(5, 5, 8, 0.95)';
    } else {
        header.style.background = 'rgba(5, 5, 8, 0.8)';
    }
});