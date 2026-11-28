function Open() {
    uni.style.display = "inline-block";
    _uni.style.display = "inline-block";
    aa.style.display = "none";
    cls.style.display = "inline-block";
    body.style.background = "transparent";
  }

  function Close() {
    uni.style.display = "none";
    _uni.style.display = "none";
    aa.style.display = "inline-block";
    cls.style.display = "none";
  }

  function html() {
    htm.style.background = "#E34F26";
  }

  function cs() {
    css.style.background = "#2965F1";
  }

  function js() {
    jav.style.background = "#264DE4";
    jav.style.color = "#fffff";
  }

  function ph() {
    php.style.background = "purple";
  }

  function mysq() {
    mys.style.background = "orange";
  }

  function ca() {
    cl.style.background = "#5C6BC0";
  }

  function caa() {
    cll.style.background = "#004482";
  }

  function java() {
    ja.style.background = "#5382A1";
  }
  function py() {
    p.style.background = "#FFD43B";
  }

  function git() {
    gi.style.background = "white";
    gi.style.color = "black";
  }
  function wp() {
    w.style.background = "#444140";

  }
  function sp() {
    s.style.background = "#5E8E3E";
    // gi.style.color = "black";
  }

  function hm() {

    window.location.href = "https://www.linkedin.com/in/bharatbhatt444/";
  }

  function pro1() {
    window.location.href = "https://bharatbhattemedical.wuaze.com";
  }

  function pro2() {
    window.location.href = "https://bharatbhatt101.github.io/amazon.in/";
  }

  function pro3() {
    window.location.href = "https://bharatbhatt101.github.io/whatsapp.in/";
  }

  function pro4() {
    window.location.href = "https://bharatbhatt101.github.io/calculator.in/";
  }
  function pro5() {
    window.location.href = "https://3mensuit.com/";
  }
  function pro6() {
    window.location.href = "https://bharatbhatt101.github.io/DineEase/";
  }
  function pro7() {
    window.location.href = "https://bharatbhatt101.github.io/EventHub/";
  }

  function messg() {
    window.location.href = "mailto:bharatbhatt2003bk@gmail.com";
  }


  function int() {
    window.location.href = "#";
  }
  function pro() {
    window.location.href = "#pro";
  }
  function abt() {
    window.location.href = "#abme";
  }
  function res() {
    window.location.href = "#res";
  }
  function con() {
    window.location.href = "#coon";
  }


  const savedTheme = localStorage.getItem("theme") || "dark";
  document.body.className = savedTheme;

  const btn = document.querySelector(".toggle-btn");
  btn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  function toggleTheme() {
    if (document.body.classList.contains("light")) {
      document.body.className = "dark";
      btn.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      document.body.className = "light";
      btn.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  }


  AOS.init();
