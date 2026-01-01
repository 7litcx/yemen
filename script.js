// حجز الموعد
const appointmentForm = document.getElementById('appointment-form');
if (appointmentForm) {
  appointmentForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('تم حجز موعدك بنجاح! ستصلك رسالة تأكيد بالبريد الإلكتروني.');
    appointmentForm.reset();
  });
}

// الاستعلام عن الحالة
const inquiryForm = document.getElementById('inquiry-form');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const statusDiv = document.querySelector('.status-result');
    statusDiv.innerHTML = '<p>تم استلام طلبك. الحالة الحالية: قيد المراجعة.</p>';
  });
}

// نموذج الاتصال
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('تم إرسال رسالتك بنجاح! سنقوم بالرد عليك قريبًا.');
    contactForm.reset();
  });
}

// شريط البحث
const searchBox = document.querySelector('.search-box');
if (searchBox) {
  searchBox.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    const links = document.querySelectorAll('.main-nav a, .service-links a');
    links.forEach(link => {
      const text = link.textContent.toLowerCase();
      link.style.display = text.includes(query) ? 'inline-block' : 'none';
    });
  });
}
