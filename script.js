document.addEventListener('DOMContentLoaded', () => {
    const videoOverlays = document.querySelectorAll('.video-overlay');
    const lightbox = document.getElementById('lightbox');
    const lightboxVideo = document.getElementById('lightbox-video');
    const closeLightbox = document.getElementById('close-lightbox');

    // Function to open the lightbox and play the video
    const openLightbox = (videoSrc) => {
        if (videoSrc) {
            lightboxVideo.src = videoSrc;
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
            lightboxVideo.play();
        }
    };

    // Function to close the lightbox
    const closeLightboxFunc = () => {
        lightbox.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scrolling
        lightboxVideo.pause();
        lightboxVideo.src = ''; // Clear the source
    };

    // Add click event listeners to all video overlays
    videoOverlays.forEach(overlay => {
        overlay.addEventListener('click', () => {
            const videoSrc = overlay.getAttribute('data-video-src');
            openLightbox(videoSrc);
        });
    });

    // Add click event listener to the close button
    closeLightbox.addEventListener('click', closeLightboxFunc);

    // Add click event listener to the lightbox background to close it
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightboxFunc();
        }
    });

    // Add keyboard event listener to close with the 'Escape' key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
            closeLightboxFunc();
        }
    });
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * 15; 
    const rotateY = ((x / rect.width) - 0.5) * -15;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    card.style.transition = "transform 0.1s ease-out";
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    card.style.transition = "transform 0.5s ease-in-out";
  });
});
});