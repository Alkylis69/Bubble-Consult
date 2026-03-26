const navbar =document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');

// Add shadow when page is scrolled
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// Toggle mobile menu open / close
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  sidebar.classList.toggle('active');
});

// Close mobile menu when any link inside it is clicked
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    sidebar.classList.remove('active');
  });
});

// Contact Form Validation
const contactForm = document.getElementById('contact-form');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const msgInput = document.getElementById('message');

const phoneError = document.querySelector('.phone-field .error-msg');
const emailError = document.querySelector('.email-field .error-msg');
const msgError = document.querySelector('.message-field .error-msg');

const contactsuccess = document.getElementById('contact-success');

// Validate Email (standard email structure)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Validate Phone (exactly 10 digits)
const phonePattern = /^[0-9]{10}$/;

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    let isValid = true;    

    if (!phonePattern.test(phoneInput.value)) {
      phoneError.style.display = 'block';
      phoneInput.classList.add('error');
      isValid = false;
    } 
    else {
      phoneError.style.display = 'none';
      phoneInput.classList.remove('error');
    }



    if (!emailPattern.test(emailInput.value)) {
      emailError.style.display = 'block';
      emailInput.classList.add('error');
      isValid = false;
    } 
    else {
      emailError.style.display = 'none';
      emailInput.classList.remove('error');
    }

    //Validate Message (not empty)
    if (msgInput.value.trim() === '') {
      msgError.style.display = 'block';
      msgInput.classList.add('error');
      isValid = false;
    } 
    else {
      msgError.style.display = 'none';
      msgInput.classList.remove('error');
    }

    // If any field is invalid, prevent the form from submitting
    if (!isValid) {
      e.preventDefault();
    }
    else {
      contactForm.reset();
      contactsuccess.style.display = 'block';
      setTimeout(() => {
        contactsuccess.style.display = 'none';
      }, 6000);
      contactForm.reset();
    }
  });
}

// Testimonial Slider
const slides = document.querySelectorAll('.testimonial-slide');
const leftBtn = document.getElementById('left-btn');
const rightBtn = document.getElementById('right-btn');


if(slides.length>0 && leftBtn && rightBtn)
{
  let current=0;
  let playinterval;
  
  const showSlide =(index)=>{
    slides.forEach(slide=>{slide.classList.remove('active');
    });
    slides[index].classList.add('active');
  };
  
  const nextSlide=()=>{
      current=(current+1)%slides.length;
      showSlide(current);
  };

  const prevSlide=()=>{
    current=(current+slides.length-1)%slides.length;
    showSlide(current);
  };

  const startplay=()=>{
    playinterval= setInterval(nextSlide,5000);
  }
  const resetplay=()=>{
    clearInterval(playinterval);
    startplay();
  };

  rightBtn.addEventListener('click',()=>{nextSlide();resetplay();});
  leftBtn.addEventListener('click',()=>{prevSlide();resetplay();});

  showSlide(current);
  startplay();
}

const newsForm = document.querySelector('.newsletter-form');
const newsEmail = document.getElementById('newsletter-email');
const newsError = document.querySelector('.newsletter-error');
const newsSuccess = document.getElementById('newsletter-success');
const newsDiv= document.querySelector('.newletter-inner');

if(newsEmail) {
  newsForm.addEventListener('submit',(e) => {

    let isValid = true;

    if(!emailPattern.test(newsEmail.value)) {
      newsError.style.display = 'block';
      isValid = false;
    }
    else {
      newsError.style.display = 'none';
    }

    if(!isValid){
      e.preventDefault();
    }
    else {
      newsSuccess.style.display = 'block';
      newsDiv.style.display = 'none';
      setTimeout(() => {
        newsSuccess.style.display = 'none';
      }, 6000);
      newsForm.reset();
    }
  });
}