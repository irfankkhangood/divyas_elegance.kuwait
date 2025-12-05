
        // Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.querySelector('i').classList.toggle('fa-bars');
            menuToggle.querySelector('i').classList.toggle('fa-times');
        });
        
        // Dropdown Menu
        const dropdowns = document.querySelectorAll('.dropdown');
        
        dropdowns.forEach(dropdown => {
            dropdown.addEventListener('click', (e) => {
                if (window.innerWidth < 992) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                }
            });
        });
        
        // Hero Slider
        const slider = document.querySelector('.slider');
        const slides = document.querySelectorAll('.slider img');
        let currentSlide = 0;
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        
        setInterval(nextSlide, 3000);
        
        // Back to Top
        const backToTop = document.querySelector('.back-to-top');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });
        
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    
        


           // Video player functionality
        const video = document.getElementById('myVideo');
        const playPauseBtn = document.getElementById('playPauseBtn');
        const muteBtn = document.getElementById('muteBtn');
        const progress = document.getElementById('progress');
        const videoPlayer = document.querySelector('.video-player');
        const playOverlay = document.querySelector('.play-overlay');
        const playIcon = document.querySelector('.play-icon');
        const videoInfo = document.querySelector('.video-info');
        
        // Play/Pause functionality
        function togglePlayPause() {
            if (video.paused) {
                video.play();
                playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                videoPlayer.classList.add('playing');
                videoInfo.textContent = 'Now playing: Product Demo';
            } else {
                video.pause();
                playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                videoPlayer.classList.remove('playing');
                videoInfo.textContent = 'Video paused';
            }
        }
        
        // Click on video to play/pause
        videoPlayer.addEventListener('click', togglePlayPause);
        
        // Play/Pause button
        playPauseBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering video click event
            togglePlayPause();
        });
        
        // Mute/Unmute functionality
        muteBtn.addEventListener('click', function() {
            video.muted = !video.muted;
            muteBtn.innerHTML = video.muted ? 
                '<i class="fas fa-volume-mute"></i>' : 
                '<i class="fas fa-volume-up"></i>';
        });
        
        // Update progress bar
        video.addEventListener('timeupdate', function() {
            const value = (video.currentTime / video.duration) * 100;
            progress.style.width = value + '%';
        });
        
        // Click on progress bar to seek
        document.querySelector('.progress-bar').addEventListener('click', function(e) {
            const progressBar = this.getBoundingClientRect();
            const clickPosition = (e.clientX - progressBar.left) / progressBar.width;
            video.currentTime = clickPosition * video.duration;
        });
        
        // Reset UI when video ends
        video.addEventListener('ended', function() {
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            videoPlayer.classList.remove('playing');
            videoInfo.textContent = 'Click to replay the demo video';
            playIcon.textContent = '↻';
        });
        
        // Button click animation
        const ctaButton = document.querySelector('.cta-button');
        ctaButton.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-play-circle"></i> Get Started Today';
            
            }, 1500);
        });