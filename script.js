(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();
    // about section
    document.addEventListener("DOMContentLoaded", function () {
  const reveals = document.querySelectorAll(".reveal-text");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach((el) => observer.observe(el));
});
    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Experience
    $('.experience').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Modal Video
    var $videoSrc;
    $('.btn-play').click(function () {
        $videoSrc = $(this).data("src");
    });
    console.log($videoSrc);
    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })
    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })
  //features 
  document.addEventListener('DOMContentLoaded', () => {
      const section = document.querySelector('.feature');
      if (!section) return;

      const counters = section.querySelectorAll('[data-toggle="counter-up"]');
      const progressBars = section.querySelectorAll('.progress-bar');
      const percentCounters = section.querySelectorAll('.counter');

      let animated = false;

      function animateCounters() {
        counters.forEach(counter => {
          const target = +counter.innerText.replace(/\D/g, '');
          let count = 0;
          const speed = Math.ceil(target / 100);

          function update() {
            count += speed;
            if (count > target) count = target;
            counter.innerText = count;
            if (count < target) {
              requestAnimationFrame(update);
            }
          }
          update();
        });
      }

      function animatePercentCounters() {
        percentCounters.forEach(counter => {
          const target = +counter.getAttribute('aria-valuenow') || 0;
          let count = 0;
          const speed = Math.ceil(target / 100);

          function update() {
            count += speed;
            if (count > target) count = target;
            counter.innerText = count + '%';
            if (count < target) {
              requestAnimationFrame(update);
            }
          }
          update();
        });
      }

      function animateProgressBars() {
        progressBars.forEach(bar => {
          const value = bar.getAttribute('aria-valuenow');
          bar.style.width = value + '%';
        });
      }

      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
              animateCounters();
              animatePercentCounters();
              animateProgressBars();
              animated = true;
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(section);
    });

  // Testimonial carousel
        $(".testimonial-carousel").owlCarousel({
            autoplay: true,
            smartSpeed: 1000,
            items: 1,
            loop: true,
            dots: false,
            nav: true,
            navText: [
                '<i class="bi bi-arrow-left btn-sm "></i>',
                '<i class="bi bi-arrow-right btn-sm"></i>'
            ]
        });
    
})(jQuery);
