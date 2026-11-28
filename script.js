(function () {
    emailjs.init("wvRCZ9dmxUHP2dxQ9"); // Replace with your EmailJS User ID
  })();

  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm("service_lsr4sil", "template_yb11sqp", this)
      .then(() => {
        alert("✅ Message sent successfully!");
        this.reset();
      }, (err) => {
        alert("❌ Failed to send message. Please try again later.");
        console.error("EmailJS Error:", err);
      });
  });