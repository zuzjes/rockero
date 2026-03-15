// ==========================
// PHOTO GALLERY
// ==========================

// Full photo list (even hidden ones)
const allImages = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg",
    "images/photo7.jpg",
    "images/photo8.jpeg",
    "images/photo9.jpg",
    "images/photo10.jpg",
    "images/photo11.jpg",
    "images/photo12.jpeg",
    "images/photo13.jpeg",
    "images/photo14.jpeg",
    "images/photo15.jpeg",
    "images/photo16.jpeg",
    "images/photo17.jpg",
];

const thumbs = document.querySelectorAll(".gallery img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");

let currentIndex = 0;

// Open modal from thumbnail
thumbs.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        openImage();
    });
});

function openImage() {
    modal.style.display = "flex";
    modalImg.src = allImages[currentIndex];
}

// Close photo modal
closeBtn.onclick = () => modal.style.display = "none";

modal.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
};

// Navigate photos
function showImage(index) {
    if (index < 0) index = allImages.length - 1;
    if (index >= allImages.length) index = 0;

    currentIndex = index;
    modalImg.src = allImages[currentIndex];
}

leftArrow.onclick = () => showImage(currentIndex - 1);
rightArrow.onclick = () => showImage(currentIndex + 1);


// ==========================
// VIDEO GALLERY
// ==========================

// Full video list (even hidden ones)
const allVideos = [
    "videos/video1.mp4",
    "videos/video2.mp4",
    "videos/video3.mp4",
    "videos/video4.mp4",
    "videos/video5.mp4"
];

const videoThumbs = document.querySelectorAll(".video-thumb");
const videoModal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");

const videoClose = document.querySelector(".video-close");
const videoLeft = document.querySelector(".video-left");
const videoRight = document.querySelector(".video-right");

let currentVideo = 0;

// Open video modal
videoThumbs.forEach((vid, index) => {
    vid.addEventListener("click", () => {
        currentVideo = index;
        openVideo();
    });
});

function openVideo() {
    videoModal.style.display = "flex";
    modalVideo.src = allVideos[currentVideo];
    modalVideo.play();
}

// Close video modal
videoClose.onclick = () => {
    videoModal.style.display = "none";
    modalVideo.pause();
    modalVideo.currentTime = 0;
};

videoModal.onclick = (e) => {
    if (e.target === videoModal) {
        videoModal.style.display = "none";
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }
};

// Navigate videos
function showVideo(index) {
    if (index < 0) index = allVideos.length - 1;
    if (index >= allVideos.length) index = 0;

    currentVideo = index;
    modalVideo.src = allVideos[currentVideo];
    modalVideo.play();
}

videoLeft.onclick = () => showVideo(currentVideo - 1);
videoRight.onclick = () => showVideo(currentVideo + 1);


// ==========================
// KEYBOARD SUPPORT
// ==========================

document.addEventListener("keydown", (e) => {

    // Photo modal controls
    if (modal.style.display === "flex") {
        if (e.key === "ArrowLeft") showImage(currentIndex - 1);
        if (e.key === "ArrowRight") showImage(currentIndex + 1);
        if (e.key === "Escape") modal.style.display = "none";
    }

    // Video modal controls
    if (videoModal.style.display === "flex") {
        if (e.key === "ArrowLeft") showVideo(currentVideo - 1);
        if (e.key === "ArrowRight") showVideo(currentVideo + 1);
        if (e.key === "Escape") {
            videoModal.style.display = "none";
            modalVideo.pause();
            modalVideo.currentTime = 0;
        }
    }
});