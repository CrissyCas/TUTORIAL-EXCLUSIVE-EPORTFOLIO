

{
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading')
    const success = document.querySelector('.modal__overlay--success')
    emailjs
      .sendForm(
       'service_l4z48mj', 
       'template_ay3c3mi',
       event.target,
       'BHvnPHQOSb5vc2cGb'
    )
    .then((response) => {
        loading.classList += " modal__overlay--visible"
        success.classList += " modal__overlay--visible"
    }).catch((error) => {
       loading.classList.remove(" modal__overlay--visible");
       alert(
        "The email service is temporarily unavailable. Please contact me directly at crissycas@gmail.com"
       )
   });
}
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading')
    const success = document.querySelector('.modal__overlay--success')
    emailjs
      .sendForm(
       'service_l4z48mj', 
       'template_ay3c3mi',
       event.target,
       'BHvnPHQOSb5vc2cGb'
    )
    .then((response) => {
        loading.classList += " modal__overlay--visible"
        success.classList += " modal__overlay--visible"
    }).catch((error) => {
       loading.classList.remove(" modal__overlay--visible");
       alert(
        "The email service is temporarily unavailable. Please contact me directly at crissycas@gmail.com"
       )
   });

loading.classList += " modal__overlay--visible"
setTimeout(() => {
    
    console.log('it worked 1')
}, 1000);
