let sliders = document.querySelectorAll('.slider');
        let dotsContainer = document.querySelector('.dots-container');
        let counter = document.querySelector('.counter');
        let nextBtn = document.querySelector('.nav.next');
        let prevBtn = document.querySelector('.nav.prev');
        let progressBar = document.querySelector('.progress-bar');
        let pauseBtn = document.querySelector('.pause-btn');
        let playBtn = document.querySelector('.play-btn');

        let currentIndex = 0;
        let autoPlayInterval;
        let progressInterval;
        let isPlaying = true;
        let autoPlayTime = 4000;

        // Show slider
        function showSlider(index) {
            sliders.forEach((slider, i) => {
                slider.classList.remove('active');
                if (dotsContainer.children[i]) {
                    dotsContainer.children[i].classList.remove('active');
                }
            });

            sliders[index].classList.add('active');
            if (dotsContainer.children[index]) {
                dotsContainer.children[index].classList.add('active');
            }

            counter.textContent = `${index + 1} / ${sliders.length}`;
        }

        // Next slider
        function nextSlider() {
            currentIndex = (currentIndex + 1) % sliders.length;
            showSlider(currentIndex);
        }

        // Previous slider
        function prevSlider() {
            currentIndex = (currentIndex - 1 + sliders.length) % sliders.length;
            showSlider(currentIndex);
        }

        // Progress Bar Animasi
        function startProgress() {
            let width = 0;
            progressInterval = setInterval(() => {
                width += 100 / (autoPlayTime / 50);
                progressBar.style.width = width + '%';
                
                if (width >= 100) {
                    width = 0;
                }
            }, 50);
        }

        // Start auto play
        function startAutoPlay() {
            if (!isPlaying) return;
            
            autoPlayInterval = setInterval(nextSlider, autoPlayTime);
            startProgress();
        }

        // Stop auto play
        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
            clearInterval(progressInterval);
            progressBar.style.width = '0%';
        }

        // Reset auto play
        function resetAutoPlay() {
            stopAutoPlay();
            if (isPlaying) startAutoPlay();
        }

        // Create dots
        function createDots() {
            sliders.forEach((_, i) => {
                let dot = document.createElement('span');
                dot.classList.add('dot');
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    showSlider(currentIndex);
                    resetAutoPlay();
                });
                dotsContainer.appendChild(dot);
            });
        }

        // Event listeners
        nextBtn.addEventListener('click', () => {
            nextSlider();
            resetAutoPlay();
        });

        prevBtn.addEventListener('click', () => {
            prevSlider();
            resetAutoPlay();
        });

        pauseBtn.addEventListener('click', () => {
            isPlaying = false;
            stopAutoPlay();
            pauseBtn.style.display = 'none';
            playBtn.style.display = 'block';
        });

        playBtn.addEventListener('click', () => {
            isPlaying = true;
            startAutoPlay();
            pauseBtn.style.display = 'block';
            playBtn.style.display = 'none';
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlider();
                resetAutoPlay();
            } else if (e.key === 'ArrowRight') {
                nextSlider();
                resetAutoPlay();
            } else if (e.key === ' ') {
                e.preventDefault();
                if (isPlaying) {
                    pauseBtn.click();
                } else {
                    playBtn.click();
                }
            }
        });

        // Initialize
        createDots();
        showSlider(currentIndex);
        startAutoPlay();