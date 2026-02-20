// โหลด YouTube IFrame Player API
var player;

function onYouTubeIframeAPIReady() {
    // ID วิดีโอใหม่ที่คุณส่งมาคือ P7o0bNUGif8
    const videoId = 'P7o0bNUGif8'; 

    player = new YT.Player('player', {
        videoId: videoId,
        playerVars: {
            'autoplay': 1,       // เริ่มเล่นทันทีที่โหลดเสร็จ
            'controls': 0,       // ไม่แสดงแถบควบคุม
            'showinfo': 0,       
            'modestbranding': 1, 
            'loop': 1,           // ตั้งค่าให้เล่นวนซ้ำ
            'playlist': videoId, // จำเป็นต้องมีเพื่อให้การ Loop สมบูรณ์
            'fs': 0,             
            'cc_load_policy': 0, 
            'iv_load_policy': 3, 
            'autohide': 0,       
            'mute': 1            // สำคัญ: ต้องเปิดไว้เพื่อให้ Autoplay ทำงานบน Google Chrome
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    event.target.playVideo();
}

// ระบบเลื่อนหน้าจอแบบนุ่มนวล (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});