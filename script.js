// ============================================================
// HYPERDRIVE 10,000K - CORE JAVASCRIPT SYSTEM
// ============================================================

// --- 1. SYSTEMS & INTERFACES (ระบบควบคุมเมนูมือถือ) ---
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

// ดักจับการคลิกปุ่มสามขีดเพื่อเปิด/ปิดเมนูสไตล์ Cyber ดึงเข้า-ออก
hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// ฟังก์ชันสำหรับปิดเมนูทันทีเมื่อผู้ใช้กดลิงก์วาร์ปไปยังส่วนต่างๆ ของหน้าเว็บ
function closeMenu() {
    hamburgerBtn.classList.remove('active');
    navMenu.classList.remove('active');
}


// --- 2. ULTRA-HD LIGHTBOX GALLERY (ระบบขยายรูปภาพความละเอียดสูง) ---
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.getElementById('closeModal');
const galleryImages = document.querySelectorAll('.gallery-img');

// ค้นหาและดักจับการคลิกที่รูปภาพรถทุกรูปเพื่อสั่งป๊อปอัพเรืองแสง
galleryImages.forEach(img => {
    img.addEventListener('click', function() {
        modal.style.display = 'flex'; // แสดงผลกล่องโมดอลกึ่งกลางหน้าจอ
        modalImg.src = this.src;       // ดึงที่อยู่ไฟล์รูปภาพสปอร์ตมาแสดงผลแบบเต็มพิกเซล
    });
});

// เปิดโอกาสให้ผู้ใช้ปิดหน้าต่างป๊อปอัพได้ 2 ช่องทาง:
// ช่องทางที่ 1: คลิกปุ่มกากบาท (X) มุมขวาบน
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// ช่องทางที่ 2: คลิกพื้นที่ว่างๆ สีดำด้านนอกตัวรูปภาพเพื่อปิดอย่างรวดเร็ว
modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});


// --- 3. SYSTEM TERMINAL FORM (ระบบตอบรับฟอร์มจองสิทธิ์ขับ) ---
function handleFormSubmit(event) {
    event.preventDefault(); // บล็อกระบบไม่ให้หน้าเว็บโหลดรีเฟรชตัวเอง เพื่อความต่อเนื่อง
    
    // ดึงค่าชื่อของผู้ขับขี่จากช่องกรอกข้อมูล
    const userName = document.getElementById('name').value;
    
    // แสดงกล่องข้อความตอบรับในสไตล์แผงควบคุมอัจฉริยะ (Cyber Terminal)
    alert(`[SYSTEM] ถอดรหัสข้อมูลสำเร็จ!\n----------------------------------------\nคุณ ${userName} ได้รับสิทธิ์เข้าถึงคิวพิเศษระดับ 10,000K ของ HyperDrive เรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อกลับผ่านระบบดิจิทัลเมล์ของคุณโดยเร็วที่สุด`);
    
    event.target.reset(); // ล้างข้อมูลในช่องกรอกทั้งหมดหลังจากส่งข้อมูลเสร็จสิ้น
}