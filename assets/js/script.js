$(document).ready(function () {
  AOS.init();

  if (typeof flatpickr !== "undefined") {
    flatpickr("#customDate", {
      dateFormat: "d-m-Y",
      altInput: true,
      altFormat: "F j, Y",
    });
  }
  if (typeof Swiper !== "undefined") {
    var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 10,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
  }
  $('.lengthpara').each(function() {
    var text = $(this).text();
    if (text.length > 9) {
        $(this).text(text.slice(0, 9) + '...');
    }
});

  var file1 = document.querySelector('#file1');
  var files = document.querySelector('.files');
  var file2 = document.querySelector('#file2');
  var file3 = document.querySelector('#file3');
  var file4 = document.querySelector('#file4');
  var files_ = document.querySelector('.files_');
  var files3 = document.querySelector('.files3');
  var files4 = document.querySelector('.files4');
  var img1 = document.querySelector('.img1');
  var img2 = document.querySelector('.img2');
  var img3 = document.querySelector('.img3');
  var img4 = document.querySelector('.img4');
  var input_upload_image1 = document.querySelector('.input_upload_image1');
  var input_upload_image2 = document.querySelector('.input_upload_image2');
  var input_upload_image3 = document.querySelector('.input_upload_image3');
  var input_upload_image4 = document.querySelector('.input_upload_image4');
  var button_trash1 = document.querySelector('.button_trash1');
  var button_trash2 = document.querySelector('.button_trash2');
  var button_trash3 = document.querySelector('.button_trash3');
  var button_trash4 = document.querySelector('.button_trash4');
  // please create a event listener onchange ?
  if(file1){
    file1.onchange = ()=>{
    files.textContent =''
    files.textContent =file1.value
    img1.src = ''
    img1.src = '../../assets/images/Delete.svg'
    input_upload_image1.classList.add('bg-[#F5F5F5]')
    button_trash1.classList.add('trash_action1')
  }
  }
  if(file2){
     file2.onchange = ()=>{
    files_.textContent =''
    files_.textContent =file2.value
    img2.src = ''
    img2.src = '../../assets/images/Delete.svg'
    input_upload_image2.classList.add('bg-[#F5F5F5]')
    button_trash2.classList.add('trash_action2')
  }
  }

  if (file3){
    file3.onchange = ()=>{
    files3.textContent =''
    files3.textContent =file3.value
    img3.src = ''
    img3.src = '../../assets/images/Delete.svg'
    input_upload_image3.classList.add('bg-[#F5F5F5]')
    button_trash3.classList.add('trash_action3')
  }
}
  if (file4){
    file4.onchange = ()=>{
    files4.textContent =''
    files4.textContent =file4.value
    img4.src = ''
    img4.src = '../../assets/images/Delete.svg'
    input_upload_image4.classList.add('bg-[#F5F5F5]')
    button_trash4.classList.add('trash_action4')
  }
}
$('button').each((ele)=>{
  $(ele).css('outline' , 'none');
})
$('.arrow_btn').click(()=>{
  $('.arrow_menu').toggleClass('hidden')
})
  $(document).on('click', '.trash_action1', () => {
    files.textContent = '';
    files.textContent = 'Upload ID card';
    img1.src = '';
    img1.src = '../../assets/images/upload/Upload.svg';
    input_upload_image1.classList.remove('bg-[#F5F5F5]');
    input_upload_image1.classList.add('bg-[#fff]');
});

$(document).on('click', '.trash_action2', () => {
    files_.textContent = '';
    files_.textContent = 'Upload University ID';
    img2.src = '';
    img2.src = '../../assets/images/upload/Upload.svg';
    input_upload_image2.classList.remove('bg-[#F5F5F5]');
    input_upload_image2.classList.add('bg-[#fff]');
});

$(document).on('click', '.trash_action3', () => {
    files3.textContent = '';
    files3.textContent = 'Upload agreement';
    img3.src = '';
    img3.src = '../../assets/images/upload/Upload.svg';
    input_upload_image3.classList.remove('bg-[#F5F5F5]');
    input_upload_image3.classList.add('bg-[#fff]');
});
$(document).on('click', '.trash_action4', () => {
    files4.textContent = '';
    files4.textContent = 'Download Template';
    img4.src = '';
    img4.src = '../../assets/images/upload/Upload.svg';
    input_upload_image4.classList.remove('bg-[#F5F5F5]');
    input_upload_image4.classList.add('bg-[#fff]');
});

  $(".bio").hide();
  $(".p_number").hide();
  $(".popupMain").hide();
  $(".popupMain1").hide();
  $(".popup_Main").hide();
  $(".popupMain_").hide();
  $('.form-radio_pal').on('change', function() {
    if ($(this).prop('checked')) {
        $(".p_number").show();
        $(".bio").show();
    } else {
        $(".p_number").hide();
        $(".bio").hide();
    }
});

  $(".e_p").click(() => {
    $(".popupMain").fadeIn();
  });
  $(".submit_btn").click(() => {
    $(".popupMain_").fadeIn();
  });
  $(".delete_pop_btn").each((index, element) => {
    $(element).click(() => {
        $(".popup_Main").fadeIn();
    });
});

  $('._popupMain_').hide()
  $('.submit_proj').click(()=>{
    $('._popupMain_').fadeIn()
  });
  $('.closeProfile_').click(()=>{
    $('._popupMain_').fadeOut()
  });
  $('.__closeProfile__').click(()=>{
    $('.popup_Main').fadeOut()
  });
  $('._closeProfile_').click(()=>{
    $('.popupMain_').fadeOut()
  });
  $(".e_pass").click(() => {
    $(".popupMain1").fadeIn();
  });

  $(".closeProfile").click(() => {
    $(".popupMain").fadeOut();
  });
  $(".closePassword").click(() => {
    $(".popupMain1").fadeOut();
  });

  $(".loader").hide();
  $('input[type="password"]').each(function () {
    var $passwordInput = $(this);
    var $togglePasswordBtn = $passwordInput.next('button[type="button"]');
    var $passwordIcon = $togglePasswordBtn.find("#eye");

    $togglePasswordBtn.click(function () {
      if ($passwordInput.attr("type") === "password") {
        $passwordInput.attr("type", "text");
        $passwordIcon.removeClass("fa-eye").addClass("fa-eye-slash");
      } else {
        $passwordInput.attr("type", "password");
        $passwordIcon.removeClass("fa-eye-slash").addClass("fa-eye");
      }
    });
  });
  $('input[type="text"]').on("input", function () {
    if ($(this).val().length === 1) {
      $(this).next('input[type="text"]').focus();
    }
  });
  $counter = 59;
  $(".fiftynine_counter").text($counter);
  setInterval(() => {
    if ($counter == 0) {
      clearInterval(this);
      $(".fiftynine_counter").text("00");
    } else {
      $(".fiftynine_counter").text(--$counter);
    }
  }, 1000);

  $(".notify").click(() => {
    $(".notify_card").toggleClass("hidden");
  });
  $(".ActiveProject").fadeIn();
  $(".ActiveProject_btn").addClass("tab_active");
  $(".ProjectsSeekingPartners").fadeOut();
  $(".CompletedProjects").fadeOut();
  $(".new").fadeOut();
  $(".new").fadeOut();

  $(".ActiveProject_btn").click(() => {
    $(".ActiveProject_btn").addClass("tab_active");
    $(".ProjectsSeekingPartners_btn").removeClass("tab_active");
    $(".CompletedProjects_btn").removeClass("tab_active");
    $(".new_btn").removeClass("tab_active");
    $(".ActiveProject").fadeIn();
    $(".ProjectsSeekingPartners").fadeOut();
    $(".CompletedProjects").fadeOut();
    $(".new").fadeOut();
  });
  $(".ProjectsSeekingPartners_btn").click(() => {
    $(".ActiveProject_btn").removeClass("tab_active");
    $(".ProjectsSeekingPartners_btn").addClass("tab_active");
    $(".CompletedProjects_btn").removeClass("tab_active");
    $(".new_btn").removeClass("tab_active");
    $(".ActiveProject").fadeOut();
    $(".ProjectsSeekingPartners").fadeIn();
    $(".CompletedProjects").fadeOut();
    $(".new").fadeOut();
  });
  $(".CompletedProjects_btn").click(() => {
    $(".ActiveProject_btn").removeClass("tab_active");
    $(".ProjectsSeekingPartners_btn").removeClass("tab_active");
    $(".CompletedProjects_btn").addClass("tab_active");
    $(".new_btn").removeClass("tab_active");
    $(".ActiveProject").fadeOut();
    $(".new").fadeOut();
    $(".ProjectsSeekingPartners").fadeOut();
    $(".CompletedProjects").fadeIn();
  });
  $(".new_btn").click(() => {
    $(".ActiveProject_btn").removeClass("tab_active");
    $(".ProjectsSeekingPartners_btn").removeClass("tab_active");
    $(".CompletedProjects_btn").removeClass("tab_active");
    $(".new_btn").addClass("tab_active");
    $(".ActiveProject").fadeOut();
    $(".ProjectsSeekingPartners").fadeOut();
    $(".CompletedProjects").fadeOut();
    $(".new").fadeIn();
  });
  
  // const hamburgerBtn = document.querySelector(".hamburger");
  // if (hamburgerBtn) {
  //   hamburgerBtn.click(() => {
  //     hamburgerBtn.classList.toggle("is-active");
  //   });

    $('.hamburger').click(() => {
      $('.hamburger').toggleClass("is-active");
    })


    $(".hamburger").click(() => {
      $(".mobile_menu").toggleClass("translate-x-full");
    });
  // }
  const button = document.getElementById("userTypeButton");
  const dropdown = document.getElementById("userTypeDropdown");
  const options = document.querySelectorAll('input[name="userType"]');
  const selectedText = document.getElementById("selectedOption");
  
  // إظهار/إخفاء القائمة عند الضغط
  button.addEventListener("click", function () {
    dropdown.classList.toggle("hidden");
  });
  
  // تحديث النص عند اختيار الخيار
  options.forEach((option) => {
    option.addEventListener("change", function () {
      selectedText.textContent = this.value;
      dropdown.classList.add("hidden"); 
    });
  });
  
  
});
