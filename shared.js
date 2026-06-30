document.addEventListener("DOMContentLoaded", function () {
    const currentFilename = window.location.pathname.split("/").pop() || "index.html";

    // 1. Generate & Inject Header
    const headerHTML = `
    <header class="global-header">
        <div class="header-left">
            <div class="logo">
                <i class="fa-solid fa-dog"></i>
                <h2>Paws & Claws</h2>
            </div>
        </div>
        <nav class="top-nav">
            <ul class="nav-links">
                <li class="${currentFilename === 'index.html' ? 'active' : ''}"><a href="index.html"><i class="fa-solid fa-house"></i> Dashboard</a></li>
                <li class="${currentFilename === 'profiles.html' ? 'active' : ''}"><a href="profiles.html"><i class="fa-solid fa-paw"></i> Profiles</a></li>
                <li class="${currentFilename === 'bookings.html' ? 'active' : ''}"><a href="bookings.html"><i class="fa-solid fa-calendar-check"></i> Bookings</a></li>
                <li class="${currentFilename === 'records.html' ? 'active' : ''}"><a href="records.html"><i class="fa-solid fa-stethoscope"></i> Vet Records</a></li>
                <li class="${currentFilename === 'grooming.html' ? 'active' : ''}"><a href="grooming.html"><i class="fa-solid fa-scissors"></i> Grooming</a></li>
                <li class="${currentFilename === 'shop.html' ? 'active' : ''}"><a href="shop.html"><i class="fa-solid fa-basket-shopping"></i> Shop</a></li>
                <li class="${currentFilename === 'support.html' ? 'active' : ''}"><a href="support.html"><i class="fa-solid fa-envelope"></i> Support</a></li>
            </ul>
        </nav>
        <div class="header-actions">
            <div class="notification-badge">
                <i class="fa-solid fa-bell"></i>
                <span class="dot"></span>
            </div>
            <div class="user-profile">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ83pN5t5Uc050Z2emaq1cZp0ngjTWnbUKefA&s" alt="User Profile">
                <span>Rithi</span>
            </div>
        </div>
    </header>`;
    document.body.insertAdjacentHTML("afterbegin", headerHTML);

    // 2. Generate & Inject Footer
    const footerHTML = `
    <footer class="global-footer">
        <div class="footer-grid">
            <div class="footer-brand-col">
                <h3><i class="fa-solid fa-dog"></i> Paws & Claws</h3>
                <p>The ultimate health, grooming, and management core system engineered completely for modern pet parents.</p>
            </div>
            <div class="footer-links-col">
                <h4>Quick Access</h4>
                <ul>
                    <li><a href="index.html">Dashboard</a></li>
                    <li><a href="profiles.html">Pet Profiles</a></li>
                    <li><a href="bookings.html">Bookings</a></li>
                </ul>
            </div>
            <div class="footer-links-col">
                <h4>Services Ecosystem</h4>
                <ul>
                    <li><a href="grooming.html">Spa Clinic</a></li>
                    <li><a href="records.html">Veterinary Hub</a></li>
                    <li><a href="shop.html">E-Commerce Market</a></li>
                </ul>
            </div>
            <div class="footer-socials-col">
                <h4>Follow the Pack</h4>
                <div class="social-icons">
                    <a href="#"><i class="fa-brands fa-instagram"></i></a>
                    <a href="#"><i class="fa-brands fa-facebook"></i></a>
                    <a href="#"><i class="fa-brands fa-twitter"></i></a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Paws & Claws Management System. Built with clean code for dog owners everywhere.</p>
        </div>
    </footer>`;
    document.body.insertAdjacentHTML("beforeend", footerHTML);
});