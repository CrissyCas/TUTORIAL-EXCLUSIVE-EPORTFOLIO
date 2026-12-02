


{
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading')
    const success = document.querySelector('.modal__overlay--success')
    loading.classList += " modal__overlay--visible";
    emailjs
      .sendForm(
       "service_l4z48mj", 
       "template_ay3c3mi",
       event.target,
       "BHvnPHQOSb5vc2cGb"
    )
    .then(() => {
        loading.classList.add("modal__overlay--visible");
        success.classList.add("modal__overlay--visible");
    }).catch(() => {
       loading.classList.remove("modal__overlay--visible");
       alert(
        "The email service is temporarily unavailable. Please contact me directly at crissycas@gmail.com"
       )
   });
}

let isModalOpen = false;   
function toggleModal() {
    if (isModalOpen) {
        isModalOpen = false;
        return document.body.classList.remove("modal__open");
    }
    isModalOpen = true;
    document.body.classList += " modal__open";
}
