document.addEventListener("DOMContentLoaded", function () {
    const requiredSelections = 6;

    // تأكد عند تغيير أي checkbox
    window.toggleCheckBox = function (event) {
        const checkboxes = document.querySelectorAll('.container input[type="checkbox"]');
        const checkedCount = Array.from(checkboxes).filter(checkbox => checkbox.checked).length;

        if (checkedCount > requiredSelections) {
            alert(`⚠️ يجب اختيار بالضبط ${requiredSelections} بطاقات.`);
            event.target.checked = false;
        }
    }

    // تأكد عند إرسال النموذج (submit)
    const form = document.querySelectorAll('form');
    form.addEventListener('submit', function (e) {
        const checkboxes = document.querySelectorAll('.container input[type="checkbox"]');
        const checkedCount = Array.from(checkboxes).filter(checkbox => checkbox.checked).length;

        if (checkedCount !== requiredSelections) {
            e.preventDefault();
            alert(`⚠️ يجب اختيار بالضبط ${requiredSelections} بطاقات قبل الإرسال.`);
        }
    });
});



function toggleCheckBox(){
       var boxesWork = document.querySelectorAll('input[type="checkbox"]');

       for (let i = 0; i < 5; i++) {
              boxesWork[i].cheked = boxesWork;
            }
            
}